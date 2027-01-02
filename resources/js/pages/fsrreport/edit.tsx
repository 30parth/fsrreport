import { Head } from '@inertiajs/react';
import { update } from '@/actions/App/Http/Controllers/FsrReportController';
import FsrReportForm, {
    type FsrReportRecord,
} from '@/components/fsr-report-form';
import AppLayout from '@/layouts/app-layout';

type FsrReportEditProps = {
    report: FsrReportRecord;
};

export default function FsrReportEdit({ report }: FsrReportEditProps) {
    return (
        <AppLayout>
            <Head title={`Edit FSR Report - ${report.fsr_number}`} />
            <div className="p-4 sm:p-6">
                <FsrReportForm
                    report={report}
                    submitUrl={update.url(report.id)}
                    method="put"
                    submitLabel="Update FSR Report"
                    processingLabel="Updating..."
                />
            </div>
        </AppLayout>
    );
}
