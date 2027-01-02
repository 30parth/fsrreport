<?php

use App\Http\Controllers\FsrReportController;
use App\Http\Controllers\NumberFormatController;
use App\Models\FsrReport;
use App\Models\NumberFormat;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');
Route::get('/report/{fsrreport:share_token}', [FsrReportController::class, 'publicShow'])->name('report.public');
Route::get('/report/{fsrreport:share_token}/pdf', [FsrReportController::class, 'downloadPdf'])->name('report.public.pdf');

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
    Route::get('fsrreport/{fsrreport}/pdf', [FsrReportController::class, 'downloadPdf'])->name('fsrreport.pdf');

    Route::resource('setting', NumberFormatController::class);
});
