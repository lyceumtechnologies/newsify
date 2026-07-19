<?php

use App\Http\Controllers\AlertController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\HealthController;
use App\Http\Controllers\NewsProxyController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Pages — the React app is injected into these Blade views via @vite.
|--------------------------------------------------------------------------
| "/"    → the two-frame showcase (iframes /app twice, light + dark)
| "/app" → the standalone newsify app (accepts ?theme=light|dark)
*/
Route::view('/', 'showcase');
Route::view('/app', 'app');

/*
|--------------------------------------------------------------------------
| Persistence API (MySQL). CSRF-exempt in bootstrap/app.php.
|--------------------------------------------------------------------------
*/
Route::get('/api/health', HealthController::class);

// Email + password accounts (bearer token issued to the client).
Route::post('/api/auth/register', [AuthController::class, 'register']);
Route::post('/api/auth/login', [AuthController::class, 'login']);
Route::post('/api/auth/logout', [AuthController::class, 'logout']);
Route::get('/api/user/{id}', [UserController::class, 'show']);
Route::put('/api/user/{id}', [UserController::class, 'update']);
Route::post('/api/user/{id}/visit', [UserController::class, 'visit']);
Route::put('/api/user/{id}/collection/{kind}/{articleId}', [UserController::class, 'putCollection']);
Route::delete('/api/user/{id}/collection/{kind}/{articleId}', [UserController::class, 'deleteCollection']);

// Breaking-news alerts (generated server-side from live headlines).
Route::get('/api/user/{id}/alerts', [AlertController::class, 'index']);
Route::post('/api/user/{id}/alerts/read', [AlertController::class, 'markRead']);

/*
|--------------------------------------------------------------------------
| NewsAPI proxy — the X-Api-Key is injected server-side, never sent to the browser.
|--------------------------------------------------------------------------
*/
Route::get('/newsapi/{path}', NewsProxyController::class)->where('path', '.*');
