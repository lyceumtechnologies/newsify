<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

/**
 * Proxies /newsapi/* to NewsAPI with the X-Api-Key header injected here.
 * The key is read server-side (config/services.php) and never reaches the browser.
 */
class NewsProxyController extends Controller
{
    public function __invoke(Request $request, string $path = ''): Response
    {
        $base = config('services.newsapi.base');
        $key = config('services.newsapi.key');

        try {
            $upstream = Http::withHeaders([
                'X-Api-Key' => $key,
                'Accept' => 'application/json',
            ])->timeout(15)->get($base.'/'.ltrim($path, '/'), $request->query());

            return response(
                $upstream->body(),
                $upstream->status(),
            )->header('Content-Type', $upstream->header('Content-Type') ?: 'application/json');
        } catch (Throwable $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'news_proxy_failed',
                'detail' => $e->getMessage(),
            ], 502);
        }
    }
}
