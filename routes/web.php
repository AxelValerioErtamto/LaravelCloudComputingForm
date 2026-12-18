<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RegistrationController;

Route::redirect('/', '/registration');

// Registration
Route::get('/registration', [RegistrationController::class, 'create'])
    ->name('registration.create');

// Login
Route::view('/login', 'login')->name('login');

// Dashboard
Route::view('/dashboard', 'dashboard')->name('dashboard');

// Preserve previously issued Laravel confirmation links
Route::get('/registration/confirm/{token}', [
    RegistrationController::class, 'confirm'
])->name('registration.confirm');