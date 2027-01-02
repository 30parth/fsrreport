<?php

use App\Http\Controllers\FsrReportController;
use App\Http\Controllers\NumberFormatController;
use App\Models\FsrReport;
use App\Models\NumberFormat;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::prefix('admin')->name('admin.')->group(function () {

    Route::get('/dashboard', function () {
        return inertia('admin/dashboard', [
            'totalReports' => FsrReport::query()->count(),
            'totalCustomers' => FsrReport::query()
                ->distinct('customer_name')
                ->count('customer_name'),
            'nextFsrNumber' => NumberFormat::current()->formattedNumber(),
            'recentReports' => FsrReport::query()
                ->latest()
                ->limit(5)
                ->get(),
        ]);
    })->name('dashboard');

    Route::resource('fsrreport', FsrReportController::class);

    Route::resource('setting', NumberFormatController::class);
});
