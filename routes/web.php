<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware('guest')->group(function () {
    Route::get('/', function () {
        return redirect()->route('login');
    });
});

Route::get('/auth-google-redirect', [AuthenticatedSessionController::class, 'google_redirect'])
    ->name('google.redirect');
Route::get('/auth-google-callback', [AuthenticatedSessionController::class, 'google_callback'])
    ->name('google.callback');

Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->middleware('guest')->name('login');

// Rute untuk pengguna yang sudah login
Route::middleware('auth')->group(function () {
    Route::get('/', function () {
        return redirect()->route('dashboard');
    });
});


Route::get('/dashboard', [DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/products/export', [ProductController::class, 'export'])
    ->middleware(['auth', 'verified'])->name('products.export');
Route::get('/products', [ProductController::class, 'index'])
    ->middleware(['auth', 'verified'])->name('products.index');

Route::get('/products/create', [ProductController::class, 'create'])->middleware(['auth', 'verified'])->name('form-products');

Route::get('/products/{product}', [ProductController::class, 'show'])
    ->middleware(['auth', 'verified'])->name('products.show');

Route::post('/products/store', [ProductController::class, 'store'])
    ->middleware(['auth', 'verified'])->name('products.store');

Route::get('/products/{product}/edit', [ProductController::class, 'edit'])
    ->middleware(['auth', 'verified'])->name('products.edit');
Route::put('/products/{product}/update', [ProductController::class, 'update'])
    ->middleware(['auth', 'verified'])->name('products.update');
Route::delete('/products/{product}', [ProductController::class, 'destroy'])
    ->middleware(['auth', 'verified'])->name('products.destroy');
Route::put('products/update-status/{products}', [ProductController::class, 'updateStatus'])
    ->middleware(['auth', 'verified'])->name('products.update-status');


Route::get('/user-management', [UserController::class, 'index'])
    ->middleware(['auth', 'verified'])->name('user-management');
Route::post('/user-management/store', [UserController::class, 'store'])
    ->middleware(['auth', 'verified'])->name('user-management.store');
Route::get('/user-management/edit/{user}', [UserController::class, 'edit'])
    ->middleware(['auth', 'verified'])->name('user-management.edit');
Route::put('/user-management/update/{user}', [UserController::class, 'update'])
    ->middleware(['auth', 'verified'])->name('user-management.update');
Route::delete('/user-management/delete/{user}', [UserController::class, 'destroy'])
    ->middleware(['auth', 'verified'])->name('user-management.destroy');
Route::put('/user-management/reset-password/{user}', [UserController::class, 'resetPassword'])
    ->middleware(['auth', 'verified'])->name('user-management.reset-password');



require __DIR__ . '/auth.php';
require __DIR__ . '/api.php';
