<?php

namespace App\Http\Controllers;

use App\Models\Account;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Throwable;

/**
 * Email + password accounts. No framework auth guard — the app is a same-origin
 * JSON SPA, so we issue a random bearer `token` the client stores. Each account
 * owns a canonical `user_id` that keys its collections/settings.
 *
 * On sign-up the account adopts the signing-up device's UUID as its user_id, so
 * the device's existing saves become the account's with no migration. On login
 * from another device, that device's saves are merged into the account.
 */
class AuthController extends Controller
{
    /** POST /api/auth/register — create an account, return {token, user}. */
    public function register(Request $request): JsonResponse
    {
        try {
            $data = $request->validate([
                'email' => ['required', 'email', 'max:190'],
                'password' => ['required', 'string', 'min:6', 'max:200'],
                'name' => ['nullable', 'string', 'max:120'],
                'deviceId' => ['nullable', 'string', 'max:64'],
            ]);
        } catch (ValidationException $e) {
            return response()->json(['error' => 'invalid_input', 'messages' => $e->errors()], 422);
        }

        $email = mb_strtolower(trim($data['email']));

        try {
            if (Account::where('email', $email)->exists()) {
                return response()->json(['error' => 'email_taken'], 409);
            }

            // Adopt the device's UUID as the canonical id so its saves/settings
            // carry over; fall back to a fresh UUID if the client sent none.
            $userId = $data['deviceId'] ?? (string) Str::uuid();
            User::firstOrCreate(['id' => $userId]);
            if (! empty($data['name'])) {
                User::where('id', $userId)->update(['name' => $data['name']]);
            }

            $token = $this->newToken();
            $account = Account::create([
                'email' => $email,
                'password' => Hash::make($data['password']),
                'name' => $data['name'] ?? null,
                'user_id' => $userId,
                'token' => $token,
            ]);

            return response()->json($this->authPayload($account));
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    /** POST /api/auth/login — verify credentials, merge device saves, return {token, user}. */
    public function login(Request $request): JsonResponse
    {
        try {
            $data = $request->validate([
                'email' => ['required', 'email', 'max:190'],
                'password' => ['required', 'string', 'max:200'],
                'deviceId' => ['nullable', 'string', 'max:64'],
            ]);
        } catch (ValidationException $e) {
            return response()->json(['error' => 'invalid_input', 'messages' => $e->errors()], 422);
        }

        $email = mb_strtolower(trim($data['email']));

        try {
            $account = Account::where('email', $email)->first();
            if (! $account || ! Hash::check($data['password'], $account->password)) {
                return response()->json(['error' => 'invalid_credentials'], 401);
            }

            // Merge any saves/likes made on this device (while logged out) into
            // the account, then clear the device rows.
            if (! empty($data['deviceId'])) {
                $this->mergeDevice(substr($data['deviceId'], 0, 64), $account->user_id);
            }

            $account->token = $this->newToken();
            $account->save();

            return response()->json($this->authPayload($account));
        } catch (Throwable $e) {
            return $this->dbUnavailable($e);
        }
    }

    /** POST /api/auth/logout — invalidate the current token (best-effort). */
    public function logout(Request $request): JsonResponse
    {
        $token = $this->bearer($request);
        if ($token) {
            try {
                Account::where('token', $token)->update(['token' => null]);
            } catch (Throwable) {
                // ignore — logging out is best-effort
            }
        }

        return response()->json(['ok' => true]);
    }

    /** Move a device's collection rows into the account's canonical user_id. */
    private function mergeDevice(string $deviceId, string $accountUserId): void
    {
        if ($deviceId === '' || $deviceId === $accountUserId) {
            return;
        }

        $rows = DB::table('collections')->where('user_id', $deviceId)->get();
        foreach ($rows as $r) {
            DB::table('collections')->updateOrInsert(
                ['user_id' => $accountUserId, 'kind' => $r->kind, 'article_id' => $r->article_id],
                ['article' => $r->article, 'created_at' => $r->created_at],
            );
        }
        DB::table('collections')->where('user_id', $deviceId)->delete();
    }

    private function authPayload(Account $account): array
    {
        return [
            'token' => $account->token,
            'user' => [
                'userId' => $account->user_id,
                'email' => $account->email,
                'name' => $account->name,
            ],
        ];
    }

    private function newToken(): string
    {
        return Str::random(60);
    }

    private function bearer(Request $request): ?string
    {
        $header = $request->header('Authorization', '');

        return str_starts_with($header, 'Bearer ') ? substr($header, 7) : null;
    }

    private function dbUnavailable(Throwable $e): JsonResponse
    {
        return response()->json(['error' => 'database_unavailable', 'detail' => $e->getMessage()], 503);
    }
}
