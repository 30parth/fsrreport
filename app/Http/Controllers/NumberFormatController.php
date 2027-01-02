<?php

namespace App\Http\Controllers;

use App\Models\NumberFormat;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NumberFormatController extends Controller
{
    /**
     * Display the single number format setting in edit format.
     */
    public function index(): Response
    {
        return Inertia::render('setting/edit', [
            'setting' => NumberFormat::current(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, NumberFormat $setting): RedirectResponse
    {
        $validated = $request->validate([
            'prefix' => ['nullable', 'string', 'max:50'],
            'number' => ['required', 'string', 'max:50'],
            'suffix' => ['nullable', 'string', 'max:50'],
        ]);

        $setting->update($validated);

        return to_route('admin.setting.index')
            ->with('success', 'Number format updated successfully.');
    }
}
