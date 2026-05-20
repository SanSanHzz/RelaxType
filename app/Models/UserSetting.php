<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserSetting extends Model
{
    protected $fillable = [
        'user_id',
        'language',
        'mode',
        'mode_value',
        'theme',
        'animations_enabled',
        'show_keyboard_layout',
        'sound_enabled',
        'font_size',
    ];

    protected function casts(): array
    {
        return [
            'animations_enabled' => 'boolean',
            'show_keyboard_layout' => 'boolean',
            'sound_enabled' => 'boolean',
            'mode_value' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
