<?php

namespace App\Http\Controllers;

use App\Models\FsrReport;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FsrReportController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $reports = FsrReport::all();

        return Inertia::render('fsrreport/index');
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(FsrReport $fsrReport)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(FsrReport $fsrReport)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, FsrReport $fsrReport)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(FsrReport $fsrReport)
    {
        //
    }
}
