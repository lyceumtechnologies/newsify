<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Real email + password accounts. Each account owns a canonical `user_id`
     * (a users.id / collections.user_id value) — on sign-up this is seeded from
     * the signing-up device's UUID, so the device's existing saves/settings
     * instantly belong to the account. `token` is a simple bearer credential the
     * client stores to stay signed in.
     */
    public function up(): void
    {
        Schema::create('accounts', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('email', 190)->unique();
            $table->string('password');
            $table->string('name', 120)->nullable();
            $table->string('user_id', 64)->index();
            $table->string('token', 64)->nullable()->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('accounts');
    }
};
