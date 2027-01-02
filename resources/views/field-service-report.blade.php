{{-- resources/views/field-service-report.blade.php
     Pass $report (array or object) to pre-fill; omit it to print a blank form. --}}
@php
    $r = $report ?? [];
    $v = fn(string $key) => data_get($r, $key);
    // Highlights the chosen option (job type, experience, etc.)
    $on = fn(string $key, string $option) => in_array($option, (array) data_get($r, $key)) ? 'on' : '';
    $isPdf = $isPdf ?? false;
    $signImage = $v('customer_sign_image');
    $signStoragePath = $signImage ? storage_path('app/public/' . $signImage) : null;
    $signPublicPath = $signImage ? public_path('storage/' . $signImage) : null;
    $signResolvedPath = ($signStoragePath && file_exists($signStoragePath))
        ? $signStoragePath
        : (($signPublicPath && file_exists($signPublicPath)) ? $signPublicPath : null);
    $signSrc = null;
    if ($signResolvedPath) {
        if ($isPdf) {
            $mime = mime_content_type($signResolvedPath) ?: 'image/png';
            $signSrc = 'data:' . $mime . ';base64,' . base64_encode((string) file_get_contents($signResolvedPath));
        } else {
            $signSrc = asset('storage/' . $signImage);
        }
    }
@endphp
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Field Service Report {{ $v('fsr_no') }}</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 0;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: "Times New Roman", Times, serif;
            font-size: 11.5pt;
            color: #000;
            background: #ddd;
        }

        .page {
            width: 210mm;
            min-height: 296mm;
            margin: 10px auto;
            padding: 8mm;
            background: #fff;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
        }

        td {
            border: 1px solid #000;
            padding: 0.6mm 1.5mm;
            vertical-align: top;
            overflow: hidden;
        }

        table+table td {
            border-top: 0;
        }

        .head+table td {
            border-top: 1px solid #000;
        }

        .head {
            margin-bottom: 2mm;
        }

        .head td {
            border: 0;
            vertical-align: middle;
            overflow: visible;
        }

        .company {
            font: bold 22pt Arial, Helvetica, sans-serif;
            text-align: center;
            white-space: nowrap;
        }

        .title {
            font: bold 12pt Arial, Helvetica, sans-serif;
            text-align: center;
            text-decoration: underline;
        }

        .fsr {
            display: inline-block;
            border: 1px solid #000;
            padding: 1mm 2mm;
            white-space: nowrap;
            text-align: left;
        }

        .fsr b {
            font: bold 13pt Arial, sans-serif;
            margin-left: 1mm;
        }

        .val {
            font-family: Arial, Helvetica, sans-serif;
            font-size: 10pt;
        }

        .box {
            white-space: pre-line;
        }

        .row td {
            height: 7mm;
            vertical-align: middle;
            white-space: nowrap;
        }

        .mid {
            text-align: center;
            vertical-align: middle;
        }

        .on {
            font-weight: bold;
            text-decoration: underline;
        }

        .big {
            font: bold 12pt Arial, Helvetica, sans-serif;
        }

        .foot {
            text-align: center;
            font: 10pt Arial, Helvetica, sans-serif;
            margin-top: 4mm;
            line-height: 1.5;
        }

        .print-btn {
            display: block;
            margin: 10px auto;
            padding: 8px 24px;
            font-size: 14px;
            cursor: pointer;
        }

        @media print {
            body {
                background: #fff;
            }

            .page {
                margin: 0;
            }

            .print-btn {
                display: none;
            }
        }
    </style>
</head>

<body>
    @unless ($isPdf)
        <button type="button" class="print-btn" onclick="window.print()">Print</button>
    @endunless

    <div class="page">
        <table class="head">
            <colgroup>
                <col style="width:14%">
                <col style="width:58%">
                <col style="width:28%">
            </colgroup>
            <tr>
                <td>
                    @if (file_exists(public_path('images/fsr/logo.png')))
                        <img src="{{ $isPdf ? public_path('images/fsr/logo.png') : asset('images/fsr/logo.png') }}" alt="Shakti Engineering Works logo"
                            style="max-width:100%;max-height:22mm">
                    @endif
                </td>
                <td>
                    <div class="company">Shakti Engineering Works</div>
                    <div class="title">FIELD SERVICE REPORT</div>
                </td>
                <td style="text-align:right;vertical-align:bottom;padding-bottom:2mm">
                    <span class="fsr">FSR No.<b>{{ $v('fsr_no') }}</b></span>
                </td>
            </tr>
        </table>

        <table>
            <colgroup>
                <col style="width:45%">
                <col style="width:55%">
            </colgroup>
            <tr style="height:28mm">
                <td style="height:28mm">Customer Name : <div class="val">{{ $v('customer_name') }}</div>
                </td>
                <td>Address : <div class="val box">{{ $v('address') }}</div>
                </td>
            </tr>
        </table>

        <table class="row">
            <colgroup>
                <col style="width:46%">
                <col style="width:31%">
                <col style="width:23%">
            </colgroup>
            <tr>
                <td>Contact Person : <span class="val">{{ $v('contact_person') }}</span></td>
                <td>Mo. <span class="val">{{ $v('mobile') }}</span></td>
                <td>Date : <span class="val">{!! $v('date') ? e($v('date')) : '&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;/' !!}</span></td>
            </tr>
        </table>

        <table class="row">
            <colgroup>
                <col style="width:13%">
                <col style="width:11%">
                <col style="width:6%">
                <col style="width:9%">
                <col style="width:6%">
                <col style="width:17%">
                <col style="width:15%">
                <col style="width:23%">
            </colgroup>
            <tr>
                <td class="{{ $on('dg_type', 'new') }}">New DG <small>set</small></td>
                <td colspan="2" class="{{ $on('job', 'installation') }}">Installation</td>
                <td colspan="2" class="mid {{ $on('job', 'complain') }}">Complain</td>
                <td class="{{ $on('job', 'paid') }}">Paid Service</td>
                <td rowspan="2" class="mid {{ $on('job', 'amc') }}">AMC</td>
                <td rowspan="2">Visit No. <span class="val">{{ $v('visit_no') }}</span></td>
            </tr>
            <tr>
                <td class="{{ $on('dg_type', 'old') }}">Old DG <small>set</small></td>
                <td class="{{ $on('job', 'loading') }}">Loading</td>
                <td colspan="2" class="{{ $on('job', 'unloading') }}">Unloading</td>
                <td colspan="2" class="{{ $on('job', 'wet_dry') }}">Wet / Dry Service</td>
            </tr>
        </table>

        <table class="row">
            <colgroup>
                <col style="width:30%">
                <col style="width:32%">
                <col style="width:27%">
                <col style="width:11%">
            </colgroup>
            <tr>
                <td>Esn : <span class="val">{{ $v('esn') }}</span></td>
                <td>Model : <span class="val">{{ $v('model') }}</span></td>
                <td>E.Make : <span class="val">{{ $v('engine_make') }}</span></td>
                <td>Hp : <span class="val">{{ $v('hp') }}</span></td>
            </tr>
        </table>
        <table class="row">
            <colgroup>
                <col style="width:30%">
                <col style="width:47%">
                <col style="width:12%">
                <col style="width:11%">
            </colgroup>
            <tr>
                <td>Alt Make : <span class="val">{{ $v('alt_make') }}</span></td>
                <td>Frame Size : <span class="val">{{ $v('frame_size') }}</span></td>
                <td>Kva : <span class="val">{{ $v('kva') }}</span></td>
                <td>Kw : <span class="val">{{ $v('kw') }}</span></td>
            </tr>
        </table>
        <table class="row">
            <colgroup>
                <col style="width:17%">
                <col style="width:28%">
                <col style="width:18%">
                <col style="width:37%">
            </colgroup>
            <tr>
                <td><span class="{{ $on('mode', 'auto') }}">Auto</span> / <span
                        class="{{ $on('mode', 'manual') }}">Manual</span></td>
                <td>Controller Type : <span class="val">{{ $v('controller_type') }}</span></td>
                <td>Hours : <span class="val">{{ $v('hours') }}</span></td>
                <td>Battery Voltage : <span class="val">{{ $v('battery_voltage') }}</span><span
                        style="float:right">V.DC</span></td>
            </tr>
        </table>
        <table class="row">
            <colgroup>
                <col style="width:15%">
                <col style="width:17%">
                <col style="width:25%">
                <col style="width:20%">
                <col style="width:23%">
            </colgroup>
            <tr>
                <td>Rpm : <span class="val">{{ $v('rpm') }}</span></td>
                <td>Voltage : <span class="val">{{ $v('voltage') }}</span></td>
                <td>Coolant Temp. <span class="val">{{ $v('coolant_temp') }}</span></td>
                <td>Oil Temp. <span class="val">{{ $v('oil_temp') }}</span></td>
                <td>Oil pressure : <span class="val">{{ $v('oil_pressure') }}</span></td>
            </tr>
        </table>
        <table class="row">
            <colgroup>
                <col style="width:21%">
                <col style="width:19%">
                <col style="width:19%">
                <col style="width:20%">
                <col style="width:11%">
                <col style="width:10%">
            </colgroup>
            <tr>
                <td>Load : <span class="{{ $on('phase', '1') }}">1Ph</span> / <span
                        class="{{ $on('phase', '3') }}">3Ph</span></td>
                <td>R <span class="val">{{ $v('load_r') }}</span></td>
                <td>Y <span class="val">{{ $v('load_y') }}</span></td>
                <td>B <span class="val">{{ $v('load_b') }}</span></td>
                <td>Fz : <span class="val">{{ $v('frequency') }}</span></td>
                <td>Pf : <span class="val">{{ $v('pf') }}</span></td>
            </tr>
        </table>

        <table>
            <tr>
                <td style="height:26mm">Customer Complain : <div class="val box">{{ $v('complaint') }}</div>
                </td>
            </tr>
        </table>
        <table>
            <tr>
                <td style="height:58mm">Inspection / Work Done In Brief : <div class="val box">{{ $v('work_done') }}
                    </div>
                </td>
            </tr>
        </table>
        <table>
            <tr>
                <td style="height:30mm">Recommendation / Suggestion : <div class="val box">{{ $v('recommendation') }}
                    </div>
                </td>
            </tr>
        </table>

        <table class="row">
            <colgroup>
                <col style="width:45%">
                <col style="width:55%">
            </colgroup>
            <tr>
                <td class="big">Next Service Hour <span class="val">{{ $v('next_service_hour') }}</span></td>
                <td class="big">Next Service Date <span class="val">{{ $v('next_service_date') }}</span></td>
            </tr>
        </table>
        <table class="row">
            <colgroup>
                <col style="width:29%">
                <col style="width:16%">
                <col style="width:15%">
                <col style="width:18%">
                <col style="width:22%">
            </colgroup>
            <tr>
                <td>Customer Experience</td>
                <td class="mid {{ $on('experience', 'delighted') }}">Delighted</td>
                <td class="mid {{ $on('experience', 'satisfied') }}">Satisfied</td>
                <td class="mid {{ $on('experience', 'average') }}">Average</td>
                <td class="mid {{ $on('experience', 'dissatisfied') }}">Dis-Satisfied</td>
            </tr>
        </table>
        <table>
            <colgroup>
                <col style="width:29%">
                <col style="width:32%">
                <col style="width:39%">
            </colgroup>
            <tr>
                <td style="height:25mm">Signature : <span style="float:right;margin-right:6mm">Date : <span
                            class="val">{{ $v('signature_date') }}</span></span></td>
                <td>Customer Name : <div class="val">{{ $v('signer_name') }}</div>
                </td>
                <td>
                    Customer Sign.
                    @if ($signSrc)
                        <div>
                            <img src="{{ $signSrc }}" alt="Customer Sign"
                                style="max-width:100%;max-height:15mm;margin-top:1mm">
                        </div>
                    @endif
                </td>
            </tr>
        </table>

        <div class="foot">
            SF – 4, Om Apartment, Bhau ni pole, Raipur Chakla, Raipur, Ahmedabad – 380001<br>
            Mo. 8866220316 / 8866110216 / Shakti.engworks44@gmail.com
        </div>
    </div>
</body>

</html>
