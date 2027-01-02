import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, FileDown, Pencil, Printer } from 'lucide-react';
import {
    edit,
    index,
} from '@/actions/App/Http/Controllers/FsrReportController';
import { FsrReportDetails } from '@/components/fsr-report-details';
import type { FsrReportRecord } from '@/components/fsr-report-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import AppLayout from '@/layouts/app-layout';
import { buildFsrWhatsAppUrl } from '@/lib/whatsapp';

type FsrReportShowProps = {
    report: FsrReportRecord;
};

export default function FsrReportShow({ report }: FsrReportShowProps) {
    const whatsappUrl = buildFsrWhatsAppUrl(report);

    return (
        <AppLayout>
            <Head title={`FSR Report - ${report.fsr_number}`} />
            <div className="space-y-6 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-semibold tracking-tight">
                                {report.customer_name}
                            </h1>
                            <Badge variant="outline">{report.fsr_number}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Field Service Report Details
                        </p>
                    </div>

                    <div className="flex items-center gap-2 print:hidden">
                        <Button variant="outline" asChild>
                            <Link href={index.url()}>
                                <ArrowLeft className="mr-2 size-4" />
                                Back
                            </Link>
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => window.print()}
                        >
                            <Printer className="mr-2 size-4" />
                            Print
                        </Button>
                        <Button variant="outline" asChild>
                            <a
                                href={`/admin/fsrreport/${report.id}/pdf`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FileDown className="mr-2 size-4" />
                                Download PDF
                            </a>
                        </Button>
                        {whatsappUrl && (
                            <Button
                                variant="outline"
                                className="border-emerald-600/30 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                                asChild
                            >
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <WhatsAppIcon className="mr-2 size-4" />
                                    Send WhatsApp
                                </a>
                            </Button>
                        )}
                        <Button asChild>
                            <Link href={edit.url(report.id)}>
                                <Pencil className="mr-2 size-4" />
                                Edit
                            </Link>
                        </Button>
                    </div>
                </div>

                <FsrReportDetails report={report} />
            </div>
        </AppLayout>
    );
}
