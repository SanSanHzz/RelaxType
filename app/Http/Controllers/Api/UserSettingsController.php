<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserSettingsController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(null);
        }

        $settings = $user->settings;
        if (!$settings) {
            $settings = UserSetting::create(['user_id' => $user->id]);
        }

        return response()->json($settings);
    }

    public function update(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        $validated = $request->validate([
            'language' => 'sometimes|string|in:english,spanish',
            'mode' => 'sometimes|string|in:time,zen',
            'mode_value' => 'sometimes|integer|min:1|max:3600',
            'theme' => 'sometimes|string|in:dark,light',
            'animations_enabled' => 'sometimes|boolean',
            'show_keyboard_layout' => 'sometimes|boolean',
            'sound_enabled' => 'sometimes|boolean',
            'font_size' => 'sometimes|string|in:small,medium,large',
        ]);

        $settings = $user->settings()->firstOrCreate(['user_id' => $user->id]);
        $settings->update($validated);

        return response()->json($settings);
    }
}
