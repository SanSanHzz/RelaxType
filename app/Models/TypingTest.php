<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TypingTest extends Model
{
    protected $fillable = [
        'user_id',
        'language',
        'mode',
        'mode_value',
        'wpm',
        'raw_wpm',
        'accuracy',
        'characters_typed',
        'correct_characters',
        'incorrect_characters',
        'missed_characters',
        'consistency',
        'typed_text',
        'test_duration',
        'completed_at',
    ];

    protected function casts(): array
    {
        return [
            'completed_at' => 'datetime',
            'mode_value' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
