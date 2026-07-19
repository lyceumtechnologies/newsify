<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Throwable;

/**
 * Per-user profile, settings & collections (saved / liked articles).
 *
 * Every DB access is wrapped: if the database is unreachable the route returns
 * 503 so the React client silently falls back to localStorage (offline-first).
 */
class UserController extends Controller
{
    /** Load the full user record: profile + settings + saved & liked articles. */
    public function show(string $id): JsonResponse
    {
        $id = substr($id, 0, 64);

        try {
            $user = User::firstOrCreate(['id' => $id]);
            // A freshly-created row doesn't reflect DB column defaults (name/handle)
            // on the in-memory instance — read them back so the response is complete.
            if ($user->wasRecentlyCreated) {
                $user->refresh();
            }

            $items = DB::table('collections')
                ->where('user_id', $id)
                ->orderByDesc('created_at')
                ->get(['kind', 'article']);

            $saved = [];
            $liked = [];
            foreach ($items as $row) {
                $article = json_decode($row->article, true);
                if (! $article) {
                    continue;
                }
                if ($row->kind === 'saved') {
                    $saved[] = $article;
                } else {
                    $liked[] = $article;
                }
            }

            return response()->json([
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'handle' => $user->handle,
                    'theme' => $user->theme,
                    'app_lang' => $user->app_lang,
                    'news_lang' => $user->news_lang,
                    'region' => $user->region,
                    'notifications' => $user->notifications,
                    'interests' => $user->interests ?? [],
                    'streak' => (int) $user->streak,
                ],
                'saved' => $saved,
                'liked' => $liked,
            ]);
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    /** Upsert profile / settings. Only provided fields are updated. */
    public function update(Request $request, string $id): JsonResponse
    {
        $id = substr($id, 0, 64);
        $b = $request->all();
        $data = [];

        if (is_string($b['name'] ?? null)) {
            $data['name'] = substr($b['name'], 0, 120);
        }
        if (is_string($b['handle'] ?? null)) {
            $data['handle'] = substr($b['handle'], 0, 80);
        }
        if (in_array($b['theme'] ?? null, ['light', 'dark'], true)) {
            $data['theme'] = $b['theme'];
        }
        if (is_string($b['appLang'] ?? null)) {
            $data['app_lang'] = substr($b['appLang'], 0, 5);
        }
        if (is_string($b['newsLang'] ?? null)) {
            $data['news_lang'] = substr($b['newsLang'], 0, 5);
        }
        if (is_string($b['region'] ?? null)) {
            $data['region'] = substr($b['region'], 0, 8);
        }
        if (array_key_exists('notifications', $b) && $b['notifications'] !== null) {
            $data['notifications'] = $b['notifications'] ? 1 : 0;
        }
        if (is_array($b['interests'] ?? null)) {
            $data['interests'] = array_slice(array_values($b['interests']), 0, 40);
        }

        if (empty($data)) {
            return response()->json(['ok' => true, 'updated' => 0]);
        }

        try {
            $user = User::firstOrCreate(['id' => $id]);
            $user->fill($data)->save();

            return response()->json(['ok' => true, 'updated' => count($data)]);
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    /**
     * Record an app open and return the day streak. Increments once per calendar
     * day; a same-day repeat is a no-op; a missed day resets the streak to 1.
     */
    public function visit(string $id): JsonResponse
    {
        $id = substr($id, 0, 64);

        try {
            $user = User::firstOrCreate(['id' => $id]);
            $today = now()->toDateString();
            $last = $user->last_active ? substr((string) $user->last_active, 0, 10) : null;

            if ($last !== $today) {
                $yesterday = now()->subDay()->toDateString();
                $user->streak = ($last === $yesterday) ? ((int) $user->streak + 1) : 1;
                $user->last_active = $today;
                $user->save();
            }

            return response()->json(['streak' => (int) $user->streak]);
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    /** Add/replace an article in a collection (saved | liked). */
    public function putCollection(Request $request, string $id, string $kind, string $articleId): JsonResponse
    {
        if (! in_array($kind, ['saved', 'liked'], true)) {
            return response()->json(['error' => 'bad_kind'], 400);
        }
        $article = $request->input('article');
        if (! is_array($article)) {
            return response()->json(['error' => 'missing_article'], 400);
        }

        $id = substr($id, 0, 64);
        $articleId = substr($articleId, 0, 96);

        try {
            User::firstOrCreate(['id' => $id]);
            DB::table('collections')->updateOrInsert(
                ['user_id' => $id, 'kind' => $kind, 'article_id' => $articleId],
                ['article' => json_encode($article, JSON_UNESCAPED_UNICODE)],
            );

            return response()->json(['ok' => true]);
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    /** Remove an article from a collection. */
    public function deleteCollection(string $id, string $kind, string $articleId): JsonResponse
    {
        if (! in_array($kind, ['saved', 'liked'], true)) {
            return response()->json(['error' => 'bad_kind'], 400);
        }

        $id = substr($id, 0, 64);
        $articleId = substr($articleId, 0, 96);

        try {
            DB::table('collections')
                ->where(['user_id' => $id, 'kind' => $kind, 'article_id' => $articleId])
                ->delete();

            return response()->json(['ok' => true]);
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    private function dbUnavailable(Throwable $e): JsonResponse
    {
        return response()->json(['error' => 'database_unavailable', 'detail' => $e->getMessage()], 503);
    }
}
