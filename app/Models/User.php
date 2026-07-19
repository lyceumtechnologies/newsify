<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * A device/user record: profile + settings + interests.
 *
 * There is no auth yet — the primary key is a client-generated UUID (string),
 * so auto-increment is disabled and the key type is string.
 *
 * @property string $id
 * @property string|null $name
 * @property string|null $handle
 * @property string|null $theme
 * @property string|null $app_lang
 * @property string|null $news_lang
 * @property string|null $region
 * @property bool $notifications
 * @property array $interests
 */
class User extends Model
{
    protected $keyType = 'string';

    public $incrementing = false;

    protected $fillable = [
        'id', 'name', 'handle', 'theme', 'app_lang', 'news_lang', 'region', 'notifications', 'interests',
        'streak', 'last_active',
    ];

    protected $casts = [
        'notifications' => 'boolean',
        'interests' => 'array',
        'streak' => 'integer',
    ];
}
