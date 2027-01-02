import { Head, Link, router } from '@inertiajs/react';
import { Eye, FileDown, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
    create,
    destroy,
    edit,
    show,
} from '@/actions/App/Http/Controllers/FsrReportController';
import type { FsrReportRecord } from '@/components/fsr-report-form';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { buildFsrWhatsAppUrl } from '@/lib/whatsapp';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';

type FsrReportIndexProps = {
    reports: FsrReportRecord[];
};

export default function FsrReportIndex({ reports }: FsrReportIndexProps) {
    const [search, setSearch] = useState('');

    const filteredReports = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) {
            return reports;
        }

        return reports.filter((report) => {
            const fields = [
                report.fsr_number,
                report.customer_name,
                report.contact_person ?? '',
                report.mo ?? '',
                report.data?.engineerName ?? '',
            ];

            return fields.some((value) => value.toLowerCase().includes(query));
        });
    }, [reports, search]);

    function handleDelete(report: FsrReportRecord) {
        if (!window.confirm(`Delete FSR Report ${report.fsr_number}?`)) {
            return;
        }

        router.delete(destroy.url(report.id), {
            preserveScroll: true,
        });
    }

    return (
        <AppLayout>
            <Head title="FSR Reports" />
            <div className="space-y-6 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            FSR Reports
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            View, search, edit, and manage Field Service
                            Reports.
                        </p>
                    </div>

                    <Button asChild>
                        <Link href={create.url()}>
                            <Plus className="mr-2 size-4" />
                            New FSR Report
                        </Link>
                    </Button>
                </div>

                <div className="flex items-center justify-between gap-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by FSR No, customer, contact, mo..."
                            className="pl-9"
                        />
                    </div>
                    <span className="text-sm text-muted-foreground">
                        {filteredReports.length} of {reports.length} reports
                    </span>
                </div>

                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>FSR No</TableHead>
                                    <TableHead>Customer Name</TableHead>
                                    <TableHead>Contact Person</TableHead>
                                    <TableHead>Mo</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Engineer</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredReports.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={7}
                                            className="h-24 text-center text-muted-foreground"
                                        >
                                            {reports.length === 0
                                                ? 'No FSR reports found. Click "New FSR Report" to create one.'
                                                : 'No matching FSR reports found.'}
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredReports.map((report) => {
                                        const whatsappUrl =
                                            buildFsrWhatsAppUrl(report);

                                        return (
                                            <TableRow key={report.id}>
                                                <TableCell className="font-medium">
                                                    <Badge variant="outline">
                                                        {report.fsr_number}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {report.customer_name}
                                                </TableCell>
                                                <TableCell>
                                                    {report.contact_person ||
                                                        '-'}
                                                </TableCell>
                                                <TableCell>
                                                    {report.mo || '-'}
                                                </TableCell>
                                                <TableCell>
                                                    {report.date
                                                        ? report.date.slice(
                                                              0,
                                                              10,
                                                          )
                                                        : '-'}
                                                </TableCell>
                                                <TableCell>
                                                    {report.data
                                                        ?.engineerName || '-'}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="inline-flex items-center gap-1.5">
                                                        {whatsappUrl && (
                                                            <Button
                                                                variant="outline"
                                                                size="icon"
                                                                className="border-emerald-600/30 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                                                                asChild
                                                            >
                                                                <a
                                                                    href={
                                                                        whatsappUrl
                                                                    }
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    title="Send WhatsApp"
                                                                    aria-label="Send WhatsApp"
                                                                >
                                                                    <WhatsAppIcon className="size-4" />
                                                                </a>
                                                            </Button>
                                                        )}
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            asChild
                                                        >
                                                            <a
                                                                href={`/admin/fsrreport/${report.id}/pdf`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                title="Download PDF"
                                                                aria-label="Download PDF"
                                                            >
                                                                <FileDown className="size-4" />
                                                            </a>
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            asChild
                                                        >
                                                            <Link
                                                                href={show.url(
                                                                    report.id,
                                                                )}
                                                                title="View"
                                                                aria-label="View"
                                                            >
                                                                <Eye className="size-4" />
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            asChild
                                                        >
                                                            <Link
                                                                href={edit.url(
                                                                    report.id,
                                                                )}
                                                                title="Edit"
                                                                aria-label="Edit"
                                                            >
                                                                <Pencil className="size-4" />
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            variant="destructive"
                                                            size="icon"
                                                            title="Delete"
                                                            aria-label="Delete"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    report,
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
