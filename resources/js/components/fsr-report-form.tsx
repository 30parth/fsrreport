import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import InputLayout from '@/components/input-layout';
import { SignaturePad } from '@/components/signature-pad';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export type FsrFormData = {
    _method?: 'put';
    fsrNo: string;
    customerName: string;
    address: string;
    contactPerson: string;
    mo: string;
    date: string;
    DG: string;
    installation: string;
    complain: string;
    paidService: string;
    amc: string;
    visitNo: string;
    wetDryService: string;
    esn: string;
    model: string;
    eMake: string;
    hp: string;
    kva: string;
    kw: string;
    altMake: string;
    frameSize: string;
    autoManual: string;
    controllerType: string;
    hours: string;
    batteryVoltage: string;
    rpm: string;
    voltage: string;
    coolantTemp: string;
    oilTemp: string;
    oilPressure: string;
    phases: string;
    r: string;
    y: string;
    b: string;
    fz: string;
    pf: string;
    customerComplain: string;
    workDone: string;
    recommendation: string;
    nextServiceHour: string;
    nextServiceDate: string;
    experience: string;
    signature: string;
    signDate: string;
    engineerName: string;
    engineerContact: string;
    uploadedImage: File | null;
    drawnSignature: string;
};

type StringFieldKey = Exclude<
    keyof FsrFormData,
    'uploadedImage' | 'drawnSignature' | '_method'
>;

type JsonFieldKey = Exclude<
    StringFieldKey,
    'fsrNo' | 'customerName' | 'mo' | 'date' | 'contactPerson'
>;

export type FsrReportRecord = {
    id: number;
    share_token?: string | null;
    fsr_number: string;
    customer_name: string;
    mo: string | null;
    date: string | null;
    contact_person: string | null;
    data:
    | (Partial<Record<JsonFieldKey, string | null>> & {
        uploadedImage?: string | null;
    })
    | null;
};

type FieldConfig = {
    key: StringFieldKey;
    label: string;
    placeholder?: string;
    type?: string;
    isMandatory?: boolean;
    disabled?: boolean;
};

const FSR_FIELDS: FieldConfig[] = [
    {
        key: 'fsrNo',
        label: 'FSR No',
        placeholder: 'FSR00174',
        isMandatory: true,
        disabled: true,
    },
    { key: 'customerName', label: 'Customer Name', isMandatory: true },
    { key: 'address', label: 'Address' },
    { key: 'contactPerson', label: 'Contact Person' },
    { key: 'mo', label: 'Mo', type: 'number', isMandatory: true },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'DG', label: 'D G' },
    { key: 'installation', label: 'Installation' },
    { key: 'complain', label: 'Complain' },
    { key: 'paidService', label: 'Paid Service' },
    { key: 'amc', label: 'Amc' },
    { key: 'visitNo', label: 'Visit No' },
    { key: 'wetDryService', label: 'Wet Dry Service' },
    { key: 'esn', label: 'Esn' },
    { key: 'model', label: 'Model' },
    { key: 'eMake', label: 'E Make' },
    { key: 'hp', label: 'Hp' },
    { key: 'kva', label: 'Kva' },
    { key: 'kw', label: 'Kw' },
    { key: 'altMake', label: 'Alt Make' },
    { key: 'frameSize', label: 'Frame Size' },
    { key: 'autoManual', label: 'Auto Manual' },
    { key: 'controllerType', label: 'Controller Type' },
    { key: 'hours', label: 'Hours' },
    { key: 'batteryVoltage', label: 'Battery Voltage' },
    { key: 'rpm', label: 'Rpm' },
    { key: 'voltage', label: 'Voltage' },
    { key: 'coolantTemp', label: 'Coolant Temp' },
    { key: 'oilTemp', label: 'Oil Temp' },
    { key: 'oilPressure', label: 'Oil Pressure' },
    { key: 'phases', label: 'Phases' },
    { key: 'r', label: 'R' },
    { key: 'y', label: 'Y' },
    { key: 'b', label: 'B' },
    { key: 'fz', label: 'Fz' },
    { key: 'pf', label: 'Pf' },
    { key: 'customerComplain', label: 'Customer Complain' },
    { key: 'workDone', label: 'Work Done' },
    { key: 'recommendation', label: 'Recommendation' },
    { key: 'nextServiceHour', label: 'Next Service Hour' },
    { key: 'nextServiceDate', label: 'Next Service Date', type: 'date' },
    { key: 'experience', label: 'Experience' },
    { key: 'signature', label: 'Signature' },
    { key: 'signDate', label: 'Sign Date', type: 'date' },
    { key: 'engineerName', label: 'Engineer Name' },
    { key: 'engineerContact', label: 'Engineer Contact' },
];

function buildInitialData(
    report?: FsrReportRecord,
    method?: 'post' | 'put',
    defaultFsrNo?: string,
): FsrFormData {
    const json = report?.data ?? {};

    return {
        ...(method === 'put' ? { _method: 'put' as const } : {}),
        fsrNo: report?.fsr_number ?? defaultFsrNo ?? '',
        customerName: report?.customer_name ?? '',
        address: json.address ?? '',
        contactPerson: report?.contact_person ?? '',
        mo: report?.mo ?? '',
        date: report?.date ? report.date.slice(0, 10) : '',
        DG: json.DG ?? '',
        installation: json.installation ?? '',
        complain: json.complain ?? '',
        paidService: json.paidService ?? '',
        amc: json.amc ?? '',
        visitNo: json.visitNo ?? '',
        wetDryService: json.wetDryService ?? '',
        esn: json.esn ?? '',
        model: json.model ?? '',
        eMake: json.eMake ?? '',
        hp: json.hp ?? '',
        kva: json.kva ?? '',
        kw: json.kw ?? '',
        altMake: json.altMake ?? '',
        frameSize: json.frameSize ?? '',
        autoManual: json.autoManual ?? '',
        controllerType: json.controllerType ?? '',
        hours: json.hours ?? '',
        batteryVoltage: json.batteryVoltage ?? '',
        rpm: json.rpm ?? '',
        voltage: json.voltage ?? '',
        coolantTemp: json.coolantTemp ?? '',
        oilTemp: json.oilTemp ?? '',
        oilPressure: json.oilPressure ?? '',
        phases: json.phases ?? '',
        r: json.r ?? '',
        y: json.y ?? '',
        b: json.b ?? '',
        fz: json.fz ?? '',
        pf: json.pf ?? '',
        customerComplain: json.customerComplain ?? '',
        workDone: json.workDone ?? '',
        recommendation: json.recommendation ?? '',
        nextServiceHour: json.nextServiceHour ?? '',
        nextServiceDate: json.nextServiceDate
            ? json.nextServiceDate.slice(0, 10)
            : '',
        experience: json.experience ?? '',
        signature: json.signature ?? '',
        signDate: json.signDate ? json.signDate.slice(0, 10) : '',
        engineerName: json.engineerName ?? '',
        engineerContact: json.engineerContact ?? '',
        uploadedImage: null,
        drawnSignature: '',
    };
}

type FsrReportFormProps = {
    report?: FsrReportRecord;
    defaultFsrNo?: string;
    submitUrl: string;
    method?: 'post' | 'put';
    submitLabel: string;
    processingLabel: string;
};

export default function FsrReportForm({
    report,
    defaultFsrNo,
    submitUrl,
    method = 'post',
    submitLabel,
    processingLabel,
}: FsrReportFormProps) {
    const { data, setData, post, processing } = useForm<FsrFormData>(() =>
        buildInitialData(report, method, defaultFsrNo),
    );
    const [signatureMode, setSignatureMode] = useState<'upload' | 'draw'>(
        'upload',
    );

    const existingImage = report?.data?.uploadedImage;

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(submitUrl);
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 lg:grid-cols-3">
                {FSR_FIELDS.map((field) => (
                    <InputLayout
                        key={field.key}
                        className=""
                        labelName={field.label}
                        type={field.type ?? 'text'}
                        value={data[field.key] ?? ''}
                        placeholder={field.placeholder ?? field.label}
                        isMandatory={field.isMandatory}
                        disabled={field.disabled}
                        setData={(value) => setData(field.key, value)}
                    />
                ))}

                <div className="mb-4 sm:col-span-2 lg:col-span-1">
                    <div className="mb-2 flex items-center justify-between gap-2">
                        <Label htmlFor="customerSign" className="flex">
                            Customer Sign :
                        </Label>
                        <div className="inline-flex rounded-md border p-0.5">
                            <Button
                                type="button"
                                size="sm"
                                variant={
                                    signatureMode === 'upload'
                                        ? 'default'
                                        : 'ghost'
                                }
                                className="h-7 px-2.5 text-xs"
                                onClick={() => {
                                    setSignatureMode('upload');
                                    setData('drawnSignature', '');
                                }}
                            >
                                Upload
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant={
                                    signatureMode === 'draw'
                                        ? 'default'
                                        : 'ghost'
                                }
                                className="h-7 px-2.5 text-xs"
                                onClick={() => {
                                    setSignatureMode('draw');
                                    setData('uploadedImage', null);
                                }}
                            >
                                Draw Sign
                            </Button>
                        </div>
                    </div>

                    {signatureMode === 'upload' ? (
                        <Input
                            id="customerSign"
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                setData(
                                    'uploadedImage',
                                    e.target.files?.[0] ?? null,
                                );
                                setData('drawnSignature', '');
                            }}
                        />
                    ) : (
                        <SignaturePad
                            onChange={(dataUrl) => {
                                setData('drawnSignature', dataUrl);
                                setData('uploadedImage', null);
                            }}
                        />
                    )}

                    {existingImage && (
                        <img
                            src={`/storage/${existingImage}`}
                            alt="Customer Sign"
                            className="mt-2 h-20 rounded border object-contain"
                        />
                    )}
                </div>
            </div>

            <div className="flex justify-end">
                <Button
                    type="submit"
                    disabled={processing}
                    className="w-full sm:w-auto"
                >
                    {processing ? processingLabel : submitLabel}
                </Button>
            </div>
        </form>
    );
}
