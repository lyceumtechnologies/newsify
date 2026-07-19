<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Per-user breaking-news alerts. Rows are generated server-side from live
     * headlines (region + interests) and deduped per user via `alert_key`.
     * `read_at` null = unread. Article snapshot is stored so an alert still
     * renders after the live feed has moved on.
     */
    public function up(): void
    {
        Schema::create('alerts', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('user_id', 64);
            $table->string('alert_key', 40);
            $table->string('title', 300);
            $table->string('source', 120)->nullable();
            $table->string('url', 600)->nullable();
            $table->string('image', 600)->nullable();
            $table->string('cat', 20)->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('read_at')->nullable();

            $table->unique(['user_id', 'alert_key'], 'uniq_user_alert');
            $table->index(['user_id', 'created_at'], 'idx_user_created');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('alerts');
    }
};
