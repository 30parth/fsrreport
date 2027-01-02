import { Head } from '@inertiajs/react';
import { FileDown, Printer } from 'lucide-react';
import { FsrReportDetails } from '@/components/fsr-report-details';
import type { FsrReportRecord } from '@/components/fsr-report-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type PublicFsrReportShowProps = {
    report: FsrReportRecord;
};

export default function PublicFsrReportShow({
    report,
}: PublicFsrReportShowProps) {
    return (
        <>
            <Head title={`FSR Report - ${report.fsr_number}`} />
            <div className="min-h-screen bg-background p-4 text-foreground sm:p-6">
                <div className="mx-auto max-w-5xl space-y-5 sm:space-y-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                                    {report.customer_name}
                                </h1>
                                <Badge variant="outline">
                                    {report.fsr_number}
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Field Service Report
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 print:hidden">
                            <Button
                                variant="outline"
                                onClick={() => window.print()}
                            >
                                <Printer className="mr-2 size-4" />
                                Print
                            </Button>
                            {report.share_token && (
                                <Button asChild>
                                    <a
                                        href={`/report/${report.share_token}/pdf`}
                                        download
                                    >
                                        <FileDown className="mr-2 size-4" />
                                        Download PDF
                                    </a>
                                </Button>
                            )}
                        </div>
                    </div>

                    <FsrReportDetails report={report} />
                </div>
            </div>
        </>
    );
}
