<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Day-streak tracking: `streak` is the count of consecutive days the user
     * has opened the app; `last_active` is the last day counted (so the streak
     * increments once per day, resets after a missed day).
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->unsignedInteger('streak')->default(0)->after('notifications');
            $table->date('last_active')->nullable()->after('streak');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['streak', 'last_active']);
        });
    }
};
