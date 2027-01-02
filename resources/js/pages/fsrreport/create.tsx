import { Head } from '@inertiajs/react';
import { store } from '@/actions/App/Http/Controllers/FsrReportController';
import FsrReportForm from '@/components/fsr-report-form';
import AppLayout from '@/layouts/app-layout';

type FsrReportCreateProps = {
    defaultFsrNo: string;
};

export default function FsrReportCreate({
    defaultFsrNo,
}: FsrReportCreateProps) {
    return (
        <AppLayout>
            <Head title="Create FSR Report" />
            <div className="p-4 sm:p-6">
                <FsrReportForm
                    defaultFsrNo={defaultFsrNo}
                    submitUrl={store.url()}
                    method="post"
                    submitLabel="Save FSR Report"
                    processingLabel="Saving..."
                />
            </div>
        </AppLayout>
    );
}
