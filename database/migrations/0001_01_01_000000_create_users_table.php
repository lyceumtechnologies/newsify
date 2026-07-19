<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * One row per device/user: profile + settings + interests.
     * `id` is a client-generated UUID (no auth yet), so it is a string PK.
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->string('id', 64)->primary();
            $table->string('name', 120)->default('Aria Khan');
            $table->string('handle', 80)->default('@aria');
            $table->string('theme', 10)->nullable();
            $table->string('app_lang', 5)->nullable();
            $table->string('news_lang', 5)->nullable();
            $table->string('region', 8)->nullable();
            $table->boolean('notifications')->default(true);
            $table->json('interests')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
