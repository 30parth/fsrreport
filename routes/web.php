<?php

use App\Http\Controllers\FsrReportController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::prefix('admin')->name('admin.')->group(function () {

    Route::get('/dashboard', function () {
        return inertia('admin/dashboard');
    })->name('dashboard');

    Route::resource('fsrreport', FsrReportController::class);
});
