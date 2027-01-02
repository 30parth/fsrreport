import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Eye,
    FileText,
    Hash,
    Pencil,
    Plus,
    Users,
} from 'lucide-react';
import {
    create,
    edit,
    index as fsrIndex,
    show,
} from '@/actions/App/Http/Controllers/FsrReportController';
import { index as settingIndex } from '@/actions/App/Http/Controllers/NumberFormatController';
import type { FsrReportRecord } from '@/components/fsr-report-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import AppLayout from '@/layouts/app-layout';
import { buildFsrWhatsAppUrl } from '@/lib/whatsapp';

type DashboardProps = {
    totalReports: number;
    totalCustomers: number;
    nextFsrNumber: string;
    recentReports: FsrReportRecord[];
};

export default function Dashboard({
    totalReports,
    totalCustomers,
    nextFsrNumber,
    recentReports,
}: DashboardProps) {
    return (
        <AppLayout>
            <Head title="Admin Dashboard" />
            <div className="space-y-6 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                            Admin Dashboard
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Overview of Field Service Reports and recent
                            activity.
                        </p>
                    </div>

                    <Button className="w-full sm:w-auto" asChild>
                        <Link href={create.url()}>
                            <Plus className="mr-2 size-4" />
                            New FSR Report
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Reports
                            </CardTitle>
                            <FileText className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">
                                {totalReports}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                All submitted FSR reports
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Customers
                            </CardTitle>
                            <Users className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">
                                {totalCustomers}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Unique service customers
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="sm:col-span-2 lg:col-span-1">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Next FSR Number
                            </CardTitle>
                            <Hash className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">
                                {nextFsrNumber}
                            </div>
                            <Link
                                href={settingIndex.url()}
                                className="text-xs text-primary hover:underline"
                            >
                                Configure number format
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <CardTitle>Recent FSR Reports</CardTitle>
                            <CardDescription>
                                Last 5 submitted field service reports
                            </CardDescription>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            className="w-full sm:w-auto"
                            asChild
                        >
                            <Link href={fsrIndex.url()}>
                                View All
                                <ArrowRight className="ml-2 size-4" />
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y md:hidden">
                            {recentReports.length === 0 ? (
                                <p className="p-6 text-center text-sm text-muted-foreground">
                                    No FSR reports yet.
                                </p>
                            ) : (
                                recentReports.map((report) => {
                                    const whatsappUrl =
                                        buildFsrWhatsAppUrl(report);

                                    return (
                                        <div
                                            key={report.id}
                                            className="space-y-3 p-4"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0 space-y-1">
                                                    <Badge variant="outline">
                                                        {report.fsr_number}
                                                    </Badge>
                                                    <p className="truncate font-medium">
                                                        {report.customer_name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {report.mo || '-'}
                                                        {report.date
                                                            ? ` • ${report.date.slice(0, 10)}`
                                                            : ''}
                                                    </p>
                                                </div>
                                                <div className="flex shrink-0 items-center gap-1.5">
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
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        <div className="hidden md:block">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>FSR No</TableHead>
                                        <TableHead>Customer Name</TableHead>
                                        <TableHead>Contact Person</TableHead>
                                        <TableHead>Mo</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">
                                            Actions
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {recentReports.length === 0 ? (
                                        <TableRow>
                                            <TableCell
                                                colSpan={6}
                                                className="h-24 text-center text-muted-foreground"
                                            >
                                                No FSR reports yet.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        recentReports.map((report) => {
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
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
