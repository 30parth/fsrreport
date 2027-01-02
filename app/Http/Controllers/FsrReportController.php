<?php

namespace App\Http\Controllers;

use App\Models\FsrReport;
use App\Models\NumberFormat;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Mpdf\Mpdf;
use Mpdf\Output\Destination;

class FsrReportController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $reports = FsrReport::query()->latest()->get();

        return Inertia::render('fsrreport/index', [
            'reports' => $reports,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('fsrreport/create', [
            'defaultFsrNo' => NumberFormat::current()->formattedNumber(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $numberFormat = NumberFormat::current();
        $payload = $this->extractReportPayload($request);
        $payload['fsr_number'] = $numberFormat->formattedNumber();

        FsrReport::query()->create($payload);
        $numberFormat->incrementNumber();

        return to_route('admin.fsrreport.index')
            ->with('success', 'FSR report created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(FsrReport $fsrreport): Response
    {
        return Inertia::render('fsrreport/show', [
            'report' => $fsrreport,
        ]);
    }

    /**
     * Display a read-only public report using its unique share token.
     */
    public function publicShow(FsrReport $fsrreport): Response
    {
        return Inertia::render('fsrreport/public-show', [
            'report' => $fsrreport,
        ]);
    }

    /**
     * Download the FSR report as a PDF file using mPDF.
     */
    public function downloadPdf(FsrReport $fsrreport): HttpResponse
    {
        $html = view('field-service-report', [
            'formData' => $this->buildBladeReportData($fsrreport),
            'isPdf' => true,
        ])->render();

        $tempDir = storage_path('app/mpdf');
        if (! is_dir($tempDir)) {
            mkdir($tempDir, 0755, true);
        }

        $mpdf = new Mpdf([
            'mode' => 'utf-8',
            'format' => 'A4',
            'orientation' => 'P',
            'margin_left' => 7,
            'margin_right' => 7,
            'margin_top' => 7,
            'margin_bottom' => 7,
            'tempDir' => $tempDir,
        ]);

        $mpdf->WriteHTML($html);

        $filename = "FSR-{$fsrreport->fsr_number}.pdf";
        $pdfContent = $mpdf->Output($filename, Destination::STRING_RETURN);

        return response($pdfContent, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(FsrReport $fsrreport): Response
    {
        return Inertia::render('fsrreport/edit', [
            'report' => $fsrreport,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, FsrReport $fsrreport): RedirectResponse
    {
        $fsrreport->update($this->extractReportPayload($request, $fsrreport));

        return to_route('admin.fsrreport.index')
            ->with('success', 'FSR report updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(FsrReport $fsrreport): RedirectResponse
    {
        $imagePath = $fsrreport->data['uploadedImage'] ?? null;

        if (is_string($imagePath) && $imagePath !== '') {
            Storage::disk('public')->delete($imagePath);
        }

        $fsrreport->delete();

        return to_route('admin.fsrreport.index')
            ->with('success', 'FSR report deleted successfully.');
    }

    /**
     * Validate the request and map fields into dedicated columns and JSON data.
     *
     * @return array<string, mixed>
     */
    private function extractReportPayload(Request $request, ?FsrReport $existing = null): array
    {
        $jsonKeys = [
            'address',
            'DG',
            'installation',
            'complain',
            'paidService',
            'amc',
            'visitNo',
            'wetDryService',
            'esn',
            'model',
            'eMake',
            'hp',
            'kva',
            'kw',
            'altMake',
            'frameSize',
            'autoManual',
            'controllerType',
            'hours',
            'batteryVoltage',
            'rpm',
            'voltage',
            'coolantTemp',
            'oilTemp',
            'oilPressure',
            'phases',
            'r',
            'y',
            'b',
            'fz',
            'pf',
            'customerComplain',
            'workDone',
            'recommendation',
            'nextServiceHour',
            'nextServiceDate',
            'experience',
            'signature',
            'signDate',
            'engineerName',
            'engineerContact',
        ];

        $rules = [
            'fsrNo' => ['required', 'string', 'max:255'],
            'customerName' => ['required', 'string', 'max:255'],
            'mo' => ['required', 'string', 'max:255'],
            'date' => ['nullable', 'date'],
            'contactPerson' => ['nullable', 'string', 'max:255'],
            'uploadedImage' => ['nullable', 'image', 'max:5120'],
            'drawnSignature' => ['nullable', 'string'],
        ];

        foreach ($jsonKeys as $key) {
            $rules[$key] = ['nullable', 'string', 'max:2000'];
        }

        $validated = $request->validate($rules);

        $data = [];
        foreach ($jsonKeys as $key) {
            $data[$key] = $validated[$key] ?? null;
        }

        $existingImage = $existing?->data['uploadedImage'] ?? null;
        $drawnSignature = (string) ($validated['drawnSignature'] ?? '');

        if ($request->hasFile('uploadedImage')) {
            if (is_string($existingImage) && $existingImage !== '') {
                Storage::disk('public')->delete($existingImage);
            }

            $data['uploadedImage'] = $request->file('uploadedImage')->store('fsr-signatures', 'public');
        } elseif (str_starts_with($drawnSignature, 'data:image/png;base64,')) {
            $binary = base64_decode(substr($drawnSignature, strlen('data:image/png;base64,')), true);

            if ($binary !== false) {
                if (is_string($existingImage) && $existingImage !== '') {
                    Storage::disk('public')->delete($existingImage);
                }

                $path = 'fsr-signatures/'.Str::random(32).'.png';
                Storage::disk('public')->put($path, $binary);
                $data['uploadedImage'] = $path;
            } else {
                $data['uploadedImage'] = $existingImage;
            }
        } else {
            $data['uploadedImage'] = $existingImage;
        }

        return [
            'fsr_number' => $validated['fsrNo'],
            'customer_name' => $validated['customerName'],
            'mo' => $validated['mo'] ?? null,
            'date' => $validated['date'] ?? null,
            'contact_person' => $validated['contactPerson'] ?? null,
            'data' => $data,
        ];
    }

    /**
     * Map an FsrReport model into the formData array expected by field-service-report.blade.php.
     *
     * @return array<string, mixed>
     */
    private function buildBladeReportData(FsrReport $fsrreport): array
    {
        $data = $fsrreport->data ?? [];

        return array_merge($data, [
            'fsrNo' => $fsrreport->fsr_number,
            'customerName' => $fsrreport->customer_name,
            'contactPerson' => $fsrreport->contact_person ?? '',
            'mo' => $fsrreport->mo ?? '',
            'date' => $fsrreport->date?->format('d/m/Y') ?? '',
        ]);
    }
}
