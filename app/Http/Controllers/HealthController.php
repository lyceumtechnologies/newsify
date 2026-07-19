<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Throwable;

/**
 * Reports backend health: DB connectivity and whether a NewsAPI key is set.
 * Mirrors the Express /api/health endpoint the client can probe.
 */
class HealthController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $db = false;
        $dbError = null;

        try {
            DB::connection()->getPdo();
            $db = true;
        } catch (Throwable $e) {
            $dbError = $e->getMessage();
        }

        return response()->json([
            'ok' => true,
            'db' => $db,
            'news' => (bool) config('services.newsapi.key'),
            'dbError' => $db ? null : $dbError,
        ]);
    }
}
