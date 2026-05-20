<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TypingTest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TypingTestController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'language' => 'required|string|in:english,spanish',
            'mode' => 'required|string|in:time,zen',
            'mode_value' => 'nullable|integer|min:1|max:3600',
            'wpm' => 'required|numeric|min:0|max:300',
            'raw_wpm' => 'required|numeric|min:0|max:300',
            'accuracy' => 'required|numeric|min:0|max:100',
            'characters_typed' => 'required|integer|min:0',
            'correct_characters' => 'required|integer|min:0',
            'incorrect_characters' => 'required|integer|min:0',
            'missed_characters' => 'required|integer|min:0',
            'consistency' => 'nullable|numeric|min:0|max:100',
            'typed_text' => 'nullable|string',
            'test_duration' => 'required|numeric|min:0',
        ]);

        $validated['user_id'] = $request->user()?->id;
        $validated['completed_at'] = now();

        $test = TypingTest::create($validated);

        return response()->json($test, 201);
    }

    public function index(Request $request): JsonResponse
    {
        $query = TypingTest::query();

        if ($request->user()) {
            $query->where('user_id', $request->user()->id);
        }

        if ($request->filled('language')) {
            $query->where('language', $request->language);
        }

        if ($request->filled('mode')) {
            $query->where('mode', $request->mode);
        }

        $tests = $query->orderBy('created_at', 'desc')
            ->limit($request->integer('limit', 50))
            ->get();

        return response()->json($tests);
    }
}
