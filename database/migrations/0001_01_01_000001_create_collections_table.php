<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Saved & liked articles. The full article payload is stored as JSON so a
     * saved story still renders after the live feed has moved on.
     */
    public function up(): void
    {
        Schema::create('collections', function (Blueprint $table) {
            $table->string('user_id', 64);
            $table->enum('kind', ['saved', 'liked']);
            $table->string('article_id', 96);
            $table->json('article');
            $table->timestamp('created_at')->useCurrent();

            $table->primary(['user_id', 'kind', 'article_id']);
            $table->index(['user_id', 'kind', 'created_at'], 'idx_user_kind');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('collections');
    }
};
