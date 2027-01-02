import { Head } from '@inertiajs/react';
import { store } from '@/actions/App/Http/Controllers/FsrReportController';
import FsrReportForm from '@/components/fsr-report-form';
import AppLayout from '@/layouts/app-layout';

export default function FsrReportCreate() {
    return (
        <AppLayout>
            <Head title="Create FSR Report" />
            <div className="p-6">
                <FsrReportForm
                    submitUrl={store.url()}
                    method="post"
                    submitLabel="Save FSR Report"
                    processingLabel="Saving..."
                />
            </div>
        </AppLayout>
    );
}
