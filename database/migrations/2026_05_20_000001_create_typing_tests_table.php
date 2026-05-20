<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('typing_tests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('language', 20);               // 'english' | 'spanish'
            $table->string('mode', 20);                    // 'time' | 'zen'
            $table->unsignedInteger('mode_value')->nullable(); // seconds | null for zen
            $table->float('wpm');
            $table->float('raw_wpm');
            $table->float('accuracy', 5, 2);               // 0.00 - 100.00
            $table->unsignedInteger('characters_typed');
            $table->unsignedInteger('correct_characters');
            $table->unsignedInteger('incorrect_characters');
            $table->unsignedInteger('missed_characters');
            $table->float('consistency', 5, 2)->nullable();
            $table->text('typed_text')->nullable();
            $table->float('test_duration');                // actual seconds taken
            $table->timestamp('completed_at');
            $table->timestamps();

            $table->index(['user_id', 'completed_at']);
            $table->index(['language', 'mode']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('typing_tests');
    }
};
