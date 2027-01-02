import type { FsrReportRecord } from '@/components/fsr-report-form';

/**
 * Normalize a phone number for wa.me links (defaults 10-digit numbers to India +91).
 */
function normalizeWhatsAppPhone(raw: string | null | undefined): string | null {
    if (!raw) {
        return null;
    }

    const digits = raw.replace(/\D/g, '');
    if (!digits) {
        return null;
    }

    if (digits.length === 10) {
        return `91${digits}`;
    }

    return digits;
}

/**
 * Build a WhatsApp click-to-chat URL with an FSR report summary and hashed public link.
 */
export function buildFsrWhatsAppUrl(report: FsrReportRecord): string | null {
    const phone = normalizeWhatsAppPhone(report.mo);
    if (!phone) {
        return null;
    }

    const data = report.data ?? {};
    const reportPath = report.share_token
        ? `/report/${report.share_token}`
        : null;
    const reportUrl =
        reportPath && typeof window !== 'undefined'
            ? `${window.location.origin}${reportPath}`
            : reportPath;

    const lines = [
        `*Field Service Report: ${report.fsr_number}*`,
        `Customer: ${report.customer_name}`,
        `Date: ${report.date ? report.date.slice(0, 10) : '-'}`,
        `Contact Person: ${report.contact_person || '-'}`,
        data.workDone ? `Work Done: ${data.workDone}` : null,
        data.recommendation ? `Recommendation: ${data.recommendation}` : null,
        data.nextServiceDate
            ? `Next Service Date: ${data.nextServiceDate.slice(0, 10)}`
            : null,
        data.engineerName ? `Engineer: ${data.engineerName}` : null,
        reportUrl ? `View Report: ${reportUrl}` : null,
    ].filter((line): line is string => line !== null);

    return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
