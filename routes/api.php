<?php

use App\Http\Controllers\Api\TypingTestController;
use App\Http\Controllers\Api\UserSettingsController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', fn($r) => $r->user());

    Route::get('/settings', [UserSettingsController::class, 'show']);
    Route::put('/settings', [UserSettingsController::class, 'update']);

    Route::post('/typing-tests', [TypingTestController::class, 'store']);
    Route::get('/typing-tests', [TypingTestController::class, 'index']);
});

// Allow guest typing test submissions
Route::post('/typing-tests/guest', [TypingTestController::class, 'store']);
