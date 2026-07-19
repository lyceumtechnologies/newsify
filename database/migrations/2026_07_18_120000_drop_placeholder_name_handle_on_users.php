<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * The users table originally shipped with 'Aria Khan' / '@aria' placeholder
     * defaults. Profile name/handle are now user-set (editable on the profile
     * screen), so drop those column defaults and clear rows still holding the
     * placeholders so no one inherits the demo identity.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('name', 120)->nullable()->default(null)->change();
            $table->string('handle', 80)->nullable()->default(null)->change();
        });

        DB::table('users')->where('name', 'Aria Khan')->update(['name' => null]);
        DB::table('users')->where('handle', '@aria')->update(['handle' => null]);
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('name', 120)->default('Aria Khan')->change();
            $table->string('handle', 80)->default('@aria')->change();
        });
    }
};
