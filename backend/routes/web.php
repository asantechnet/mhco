<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->file(public_path('index.html'));
});

// The React app owns browser-side routes. API and Sanctum routes are registered
// separately and static assets are served directly by the web server.
Route::fallback(function () {
    return response()->file(public_path('index.html'));
});
