<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * An email + password account. `user_id` is the canonical identity that owns
 * this account's collections/settings (see the users + collections tables).
 *
 * @property int $id
 * @property string $email
 * @property string $password
 * @property string|null $name
 * @property string $user_id
 * @property string|null $token
 */
class Account extends Model
{
    protected $fillable = ['email', 'password', 'name', 'user_id', 'token'];

    protected $hidden = ['password', 'token'];
}
