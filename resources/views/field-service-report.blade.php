@php
    $isPdf = $isPdf ?? false;

    // Use direct file paths for mPDF to avoid exceeding pcre.backtrack_limit with large base64 strings
    $toDataUri = function (?string $src) use ($isPdf): ?string {
        if (empty($src)) {
            return null;
        }
        if (str_starts_with($src, 'data:image')) {
            return $src;
        }

        $candidates = [
            $src,
            storage_path('app/public/' . $src),
            public_path('storage/' . $src),
        ];

        foreach ($candidates as $path) {
            if (is_file($path)) {
                if ($isPdf) {
                    return $path;
                }

                $mime = mime_content_type($path) ?: 'image/png';

                return 'data:' . $mime . ';base64,' . base64_encode((string) file_get_contents($path));
            }
        }

        return null;
    };

    $logo = $toDataUri(public_path('new_logo-removebg-preview.png'));
    $stamp = $toDataUri(public_path('stemp.png'));
    $customerSign = $toDataUri(data_get($formData ?? [], 'uploadedImage'));

    // [section title => [label => formData key]]
    $sections = [
        'Customer information' => [
            'FSR No' => 'fsrNo',
            'Customer Name' => 'customerName',
            'Address' => 'address',
            'Contact Person' => 'contactPerson',
            'Mobile No.' => 'mo',
            'Date' => 'date',
        ],
        'Genset besic information' => [
            'DG Set' => 'DG',
            'Installation' => 'installation',
            'Nature Of Complain' => 'complain',
            'Paid Service' => 'paidService',
            'AMC' => 'amc',
            'Visit No.' => 'visitNo',
            'Wet/Dry Service' => 'wetDryService',
        ],
        'Genset information' => [
            'ESN' => 'esn',
            'Model' => 'model',
            'E.Make' => 'eMake',
            'HP' => 'hp',
            'KVA' => 'kva',
            'KW' => 'kw',
            'Alt Make' => 'altMake',
            'Frame Size' => 'frameSize',
            'Auto/Manual' => 'autoManual',
            'Controller Type' => 'controllerType',
            'Hours' => 'hours',
            'Battery Voltage' => 'batteryVoltage',
        ],
        'Genset parameters' => [
            'RPM' => 'rpm',
            'Voltage' => 'voltage',
            'Coolant Temp' => 'coolantTemp',
            'Oil Temp' => 'oilTemp',
            'Oil Pressure' => 'oilPressure',
            '1Ph / 3Ph' => 'phases',
            'R' => 'r',
            'Y' => 'y',
            'B' => 'b',
            'Fz' => 'fz',
            'Pf' => 'pf',
        ],
        'Complaint & Service Summary' => [
            'Customer Complain' => 'customerComplain',
            'Work Done' => 'workDone',
            'Recommendation' => 'recommendation',
        ],
        'Next Service' => [
            'Next Service Hour' => 'nextServiceHour',
            'Next Service Date' => 'nextServiceDate',
        ],
        // Signature block has no title
        '' => [
            'Signature' => 'signature',
            'Date' => 'signDate',
            'Engineer Name' => 'engineerName',
            'Engineer Contact Number' => 'engineerContact',
        ],
    ];
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Field Service Report</title>
    <style>
        @page { size: A4 portrait; margin: 20pt; }

        body {
            margin: 0;
            font-family: Helvetica, sans-serif;
            font-size: 10pt;
            line-height: 1.2;
            color: #000;
        }

        table { width: 100%; border-collapse: collapse; }
        td { vertical-align: top; }

        .header {
            border: 1pt solid #333;
            border-radius: 4pt;
            padding: 8pt;
            margin-bottom: 10pt;
        }
        .header td { vertical-align: middle; }
        .logo-cell { width: 33%; text-align: center; padding-right: 8pt; }
        .logo { width: 138pt; height: 138pt; }
        .details-cell { width: 67%; text-align: center; padding-left: 10pt; }
        .title {
            font-size: 16pt;
            font-weight: bold;
            color: #1f4e79;
            margin-bottom: 4pt;
        }
        .header-text { margin-bottom: 2pt; }

        .section {
            border: 1pt solid #333;
            border-radius: 4pt;
            padding: 8pt;
            margin-bottom: 10pt;
            background-color: #f9f9f9;
            page-break-inside: avoid;
        }
        .section-title {
            font-size: 12pt;
            font-weight: bold;
            color: #fff;
            background-color: #1f4e79;
            padding: 4pt;
            border-radius: 3pt;
            margin-bottom: 6pt;
        }
        .fields { table-layout: fixed; }
        .fields td { border-bottom: 0.5pt solid #ccc; padding: 2pt 0; }
        .label { width: 25%; font-weight: bold; color: #444; }
        .value { width: 75%; white-space: pre-line; word-wrap: break-word; }

        .signatures {
            border: 1pt solid #333;
            border-radius: 4pt;
            padding: 8pt;
            margin-top: 20pt;
            page-break-inside: avoid;
        }
        .signatures td { width: 50%; vertical-align: middle; font-size: 12pt; font-weight: bold; }
        .sign-left { text-align: left; }
        .sign-right { text-align: right; }
        .sign-block { display: inline-block; text-align: center; }
        .sign-image { width: 100pt; height: 100pt; margin: 8pt 0; }
    </style>
</head>
<body>

    <div class="header">
        <table>
            <tr>
                <td class="logo-cell">
                    @if ($logo)
                        <img src="{{ $logo }}" class="logo" alt="Logo">
                    @endif
                </td>
                <td class="details-cell">
                    <div class="title">SHAKTI ENGINEERING WORKS</div>
                    <div class="header-text">No 4, OM APPARTMENT, ANERAO NI KHADKI, BHOWNI POLE,</div>
                    <div class="header-text">RAIPUR CHAKLA, AHMEDABAD, GUJARAT, 380001</div>
                    <div class="header-text">8866220316</div>
                    <div class="header-text">shakti.engworks44&#64;gmail.com</div>
                    <div class="header-text">GSTIN : 24BECPP1328F1ZW</div>
                    <div class="header-text">PAN No: BECPP1328F</div>
                    <div class="header-text">MSME NO : UDYAM-GJ-01-0043848</div>
                </td>
            </tr>
        </table>
    </div>

    @foreach ($sections as $title => $fields)
        <div class="section">
            @if ($title !== '')
                <div class="section-title">{{ $title }}</div>
            @endif
            <table class="fields">
                @foreach ($fields as $label => $key)
                    <tr>
                        <td class="label">{{ $label }}</td>
                        <td class="value">{{ data_get($formData ?? [], $key) }}</td>
                    </tr>
                @endforeach
            </table>
        </div>
    @endforeach

    <div class="signatures">
        <table>
            <tr>
                <td class="sign-left">
                    <div class="sign-block">
                        @if ($customerSign)
                            <img src="{{ $customerSign }}" class="sign-image" alt="Customer signature">
                        @else
                            <div class="sign-image"></div>
                        @endif
                        <div>Customer Sign</div>
                    </div>
                </td>
                <td class="sign-right">
                    <div class="sign-block">
                        <div>For, Shakti Engineering Works</div>
                        @if ($stamp)
                            <img src="{{ $stamp }}" class="sign-image" alt="Company stamp">
                        @else
                            <div class="sign-image"></div>
                        @endif
                        <div>Authorised Signatory</div>
                    </div>
                </td>
            </tr>
        </table>
    </div>

</body>
</html>
