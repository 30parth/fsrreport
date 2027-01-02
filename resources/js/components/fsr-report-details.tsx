import type { FsrReportRecord } from '@/components/fsr-report-form';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

type DetailItem = {
    label: string;
    value: string | null | undefined;
};

function DetailSection({
    title,
    items,
}: {
    title: string;
    items: DetailItem[];
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {items.map((item) => (
                        <div key={item.label} className="space-y-1">
                            <dt className="text-xs font-medium text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="text-sm font-medium">
                                {item.value || '-'}
                            </dd>
                        </div>
                    ))}
                </dl>
            </CardContent>
        </Card>
    );
}

export function FsrReportDetails({ report }: { report: FsrReportRecord }) {
    const data = report.data ?? {};

    const customerDetails: DetailItem[] = [
        { label: 'FSR No', value: report.fsr_number },
        { label: 'Customer Name', value: report.customer_name },
        { label: 'Address', value: data.address },
        { label: 'Contact Person', value: report.contact_person },
        { label: 'Mo', value: report.mo },
        { label: 'Date', value: report.date ? report.date.slice(0, 10) : null },
    ];

    const serviceAndEquipment: DetailItem[] = [
        { label: 'D G', value: data.DG },
        { label: 'Installation', value: data.installation },
        { label: 'Complain', value: data.complain },
        { label: 'Paid Service', value: data.paidService },
        { label: 'Amc', value: data.amc },
        { label: 'Visit No', value: data.visitNo },
        { label: 'Wet Dry Service', value: data.wetDryService },
        { label: 'Esn', value: data.esn },
        { label: 'Model', value: data.model },
        { label: 'E Make', value: data.eMake },
        { label: 'Hp', value: data.hp },
        { label: 'Kva', value: data.kva },
        { label: 'Kw', value: data.kw },
        { label: 'Alt Make', value: data.altMake },
        { label: 'Frame Size', value: data.frameSize },
        { label: 'Auto Manual', value: data.autoManual },
        { label: 'Controller Type', value: data.controllerType },
    ];

    const readings: DetailItem[] = [
        { label: 'Hours', value: data.hours },
        { label: 'Battery Voltage', value: data.batteryVoltage },
        { label: 'Rpm', value: data.rpm },
        { label: 'Voltage', value: data.voltage },
        { label: 'Coolant Temp', value: data.coolantTemp },
        { label: 'Oil Temp', value: data.oilTemp },
        { label: 'Oil Pressure', value: data.oilPressure },
        { label: 'Phases', value: data.phases },
        { label: 'R', value: data.r },
        { label: 'Y', value: data.y },
        { label: 'B', value: data.b },
        { label: 'Fz', value: data.fz },
        { label: 'Pf', value: data.pf },
    ];

    const remarksAndSchedule: DetailItem[] = [
        { label: 'Customer Complain', value: data.customerComplain },
        { label: 'Work Done', value: data.workDone },
        { label: 'Recommendation', value: data.recommendation },
        { label: 'Next Service Hour', value: data.nextServiceHour },
        {
            label: 'Next Service Date',
            value: data.nextServiceDate
                ? data.nextServiceDate.slice(0, 10)
                : null,
        },
        { label: 'Experience', value: data.experience },
    ];

    const signOff: DetailItem[] = [
        { label: 'Signature', value: data.signature },
        {
            label: 'Sign Date',
            value: data.signDate ? data.signDate.slice(0, 10) : null,
        },
        { label: 'Engineer Name', value: data.engineerName },
        { label: 'Engineer Contact', value: data.engineerContact },
    ];

    return (
        <div className="space-y-6">
            <DetailSection
                title="Customer Information"
                items={customerDetails}
            />
            <DetailSection
                title="Service & Equipment Details"
                items={serviceAndEquipment}
            />
            <DetailSection
                title="Engine & Electrical Readings"
                items={readings}
            />
            <DetailSection
                title="Work Summary & Next Service"
                items={remarksAndSchedule}
            />

            <Card>
                <CardHeader>
                    <CardTitle className="text-base">
                        Sign-Off & Engineer Details
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                        {signOff.map((item) => (
                            <div key={item.label} className="space-y-1">
                                <dt className="text-xs font-medium text-muted-foreground">
                                    {item.label}
                                </dt>
                                <dd className="text-sm font-medium">
                                    {item.value || '-'}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    {data.uploadedImage && (
                        <div className="space-y-2">
                            <p className="text-xs font-medium text-muted-foreground">
                                Customer Sign
                            </p>
                            <img
                                src={`/storage/${data.uploadedImage}`}
                                alt="Customer Sign"
                                className="h-28 rounded border bg-white p-2 object-contain"
                            />
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
