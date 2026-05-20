<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete()->unique();
            $table->string('language', 20)->default('english');
            $table->string('mode', 20)->default('time');
            $table->unsignedInteger('mode_value')->default(30);
            $table->string('theme', 20)->default('dark');
            $table->boolean('animations_enabled')->default(true);
            $table->boolean('show_keyboard_layout')->default(true);
            $table->boolean('sound_enabled')->default(false);
            $table->string('font_size', 10)->default('medium');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_settings');
    }
};
