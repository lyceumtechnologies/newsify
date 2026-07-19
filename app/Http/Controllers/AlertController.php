<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Throwable;

/**
 * Per-user breaking-news alerts.
 *
 * GET  /api/user/{id}/alerts       — (best-effort) refresh from live headlines
 *                                     matching the user's region + interests,
 *                                     then return the stored list + unread count.
 * POST /api/user/{id}/alerts/read  — mark alerts read (all, or a given set of keys).
 *
 * Mirrors the client's region/category → NewsAPI mapping (src/app/news.ts) so
 * alerts are the same "breaking" stories the feed would surface. A NewsAPI
 * failure is swallowed (stored alerts are still returned); a DB failure → 503
 * so the client falls back to localStorage, consistent with UserController.
 */
class AlertController extends Controller
{
    /** How many alerts to keep per user (older rows are pruned). */
    private const KEEP = 40;

    /** NewsAPI /top-headlines supported country codes (else use /everything). */
    private const TH_COUNTRIES = [
        'ae', 'ar', 'at', 'au', 'be', 'bg', 'br', 'ca', 'ch', 'cn', 'co', 'cu', 'cz', 'de', 'eg', 'fr',
        'gb', 'gr', 'hk', 'hu', 'id', 'ie', 'il', 'in', 'it', 'jp', 'kr', 'lt', 'lv', 'ma', 'mx', 'my',
        'ng', 'nl', 'no', 'nz', 'ph', 'pl', 'pt', 'ro', 'rs', 'ru', 'sa', 'se', 'sg', 'si', 'sk', 'th',
        'tr', 'tw', 'ua', 'us', 've', 'za',
    ];

    private const LANG_MAP = ['en' => 'en', 'ur' => 'ud', 'ar' => 'ar'];

    private const REGION_TERM = [
        'pk' => 'Pakistan', 'us' => '"United States"', 'gb' => '"United Kingdom"',
        'in' => 'India', 'ae' => 'UAE OR Emirates', 'au' => 'Australia',
    ];

    private const CAT_TERM = [
        'ai' => 'AI OR "artificial intelligence"', 'crypto' => 'crypto OR cryptocurrency OR bitcoin',
        'climate' => 'climate', 'sport' => 'sport OR sports', 'biz' => 'business OR markets OR economy',
        'tech' => 'technology OR tech', 'world' => 'world', 'culture' => 'culture OR entertainment OR arts',
    ];

    public function index(string $id): JsonResponse
    {
        $id = substr($id, 0, 64);

        try {
            $user = User::firstOrCreate(['id' => $id]);
            $this->refresh($user); // best-effort; news failures are swallowed inside

            $alerts = DB::table('alerts')
                ->where('user_id', $id)
                ->orderByDesc('created_at')
                ->limit(self::KEEP)
                ->get(['alert_key', 'title', 'source', 'url', 'image', 'cat', 'published_at', 'created_at', 'read_at']);

            $unread = DB::table('alerts')->where('user_id', $id)->whereNull('read_at')->count();

            return response()->json([
                'alerts' => $alerts->map(fn ($a) => [
                    'key' => $a->alert_key,
                    'title' => $a->title,
                    'source' => $a->source,
                    'url' => $a->url,
                    'image' => $a->image,
                    'cat' => $a->cat,
                    'at' => $a->published_at ?: $a->created_at,
                    'read' => $a->read_at !== null,
                ])->all(),
                'unread' => $unread,
            ]);
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    public function markRead(Request $request, string $id): JsonResponse
    {
        $id = substr($id, 0, 64);
        $keys = $request->input('keys');

        try {
            $q = DB::table('alerts')->where('user_id', $id)->whereNull('read_at');
            if (is_array($keys) && $keys) {
                $q->whereIn('alert_key', array_slice(array_map('strval', $keys), 0, 100));
            }
            $updated = $q->update(['read_at' => now()]);

            return response()->json(['ok' => true, 'updated' => $updated]);
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    /**
     * Pull current breaking headlines for the user's region/interests and insert
     * any new ones (deduped by alert_key). NewsAPI errors are swallowed so the
     * caller still gets whatever is already stored; DB errors propagate → 503.
     */
    private function refresh(User $user): void
    {
        $key = config('services.newsapi.key');
        $base = config('services.newsapi.base');
        if (! $key) {
            return; // no news key configured → nothing to generate
        }

        [$path, $query] = $this->buildRequest($user);

        try {
            $res = Http::withHeaders(['X-Api-Key' => $key, 'Accept' => 'application/json'])
                ->timeout(12)
                ->get($base.'/'.$path, $query);
        } catch (Throwable $e) {
            return; // network/timeout → keep existing alerts
        }

        if (! $res->ok()) {
            return;
        }
        $data = $res->json();
        if (($data['status'] ?? null) !== 'ok' || ! is_array($data['articles'] ?? null)) {
            return;
        }

        $now = now();
        $rows = [];
        $seen = [];
        foreach ($data['articles'] as $n) {
            $title = trim((string) ($n['title'] ?? ''));
            $url = $n['url'] ?? null;
            if ($title === '' || $title === '[Removed]' || ! $url) {
                continue;
            }
            $alertKey = substr(sha1($url), 0, 40);
            if (isset($seen[$alertKey])) {
                continue;
            }
            $seen[$alertKey] = true;

            $image = (isset($n['urlToImage']) && preg_match('#^https?://#i', (string) $n['urlToImage']))
                ? mb_substr((string) $n['urlToImage'], 0, 600) : null;

            $rows[] = [
                'user_id' => $user->id,
                'alert_key' => $alertKey,
                'title' => mb_substr($title, 0, 300),
                'source' => mb_substr((string) ($n['source']['name'] ?? $n['author'] ?? 'News'), 0, 120),
                'url' => mb_substr((string) $url, 0, 600),
                'image' => $image,
                'cat' => null,
                'published_at' => $this->toTimestamp($n['publishedAt'] ?? null),
                'created_at' => $now,
            ];
            if (count($rows) >= 12) {
                break;
            }
        }

        if ($rows) {
            // insertOrIgnore skips rows whose (user_id, alert_key) already exist,
            // so existing alerts keep their read_at.
            DB::table('alerts')->insertOrIgnore($rows);
            $this->prune($user->id);
        }
    }

    /** Build [path, query] for NewsAPI, mirroring news.ts buildUrl(). */
    private function buildRequest(User $user): array
    {
        $region = $user->region ?: 'world';
        $lang = self::LANG_MAP[$user->news_lang ?? 'en'] ?? 'en';

        $interests = array_values(array_filter(
            is_array($user->interests) ? $user->interests : [],
            fn ($c) => isset(self::CAT_TERM[$c]),
        ));

        // Interests present → compose an /everything query (region AND any interest).
        if ($interests) {
            $catTerms = array_map(fn ($c) => '('.self::CAT_TERM[$c].')', array_slice($interests, 0, 4));
            $terms = [];
            if (isset(self::REGION_TERM[$region])) {
                $terms[] = '('.self::REGION_TERM[$region].')';
            }
            $terms[] = '('.implode(' OR ', $catTerms).')';

            return ['everything', [
                'q' => implode(' AND ', $terms),
                'language' => $lang,
                'sortBy' => 'publishedAt',
                'pageSize' => '20',
            ]];
        }

        // No interests but a headline-capable country → top-headlines.
        if ($region !== 'world' && in_array($region, self::TH_COUNTRIES, true)) {
            return ['top-headlines', ['country' => $region, 'pageSize' => '20']];
        }

        // Fallback: general breaking news via /everything.
        $q = isset(self::REGION_TERM[$region]) ? '('.self::REGION_TERM[$region].')' : 'breaking news';

        return ['everything', ['q' => $q, 'language' => $lang, 'sortBy' => 'publishedAt', 'pageSize' => '20']];
    }

    /** NewsAPI ISO-8601 → MySQL timestamp, or null. */
    private function toTimestamp(?string $iso): ?string
    {
        if (! $iso) {
            return null;
        }
        $ts = strtotime($iso);

        return $ts ? date('Y-m-d H:i:s', $ts) : null;
    }

    /** Keep only the newest KEEP alerts per user. */
    private function prune(string $userId): void
    {
        $keepIds = DB::table('alerts')
            ->where('user_id', $userId)
            ->orderByDesc('created_at')
            ->limit(self::KEEP)
            ->pluck('id');

        if ($keepIds->isNotEmpty()) {
            DB::table('alerts')
                ->where('user_id', $userId)
                ->whereNotIn('id', $keepIds)
                ->delete();
        }
    }

    private function dbUnavailable(Throwable $e): JsonResponse
    {
        return response()->json(['error' => 'database_unavailable', 'detail' => $e->getMessage()], 503);
    }
}
