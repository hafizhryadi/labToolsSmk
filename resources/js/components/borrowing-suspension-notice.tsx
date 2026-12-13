import { usePage } from '@inertiajs/react';
import { Clock } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { BorrowingSuspension } from '@/types/auth';

export default function BorrowingSuspensionNotice() {
    const { borrowingSuspension } = usePage<{
        borrowingSuspension: BorrowingSuspension;
    }>().props;

    if (!borrowingSuspension.active || !borrowingSuspension.until) {
        return null;
    }

    const availableAgainAt = new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'long',
        timeStyle: 'short',
        timeZone: 'Asia/Jakarta',
    }).format(new Date(borrowingSuspension.until));

    return (
        <Alert className="border-amber-500/40 bg-amber-50/60 text-amber-950 dark:bg-amber-950/20 dark:text-amber-100">
            <Clock />
            <AlertTitle>Peminjaman sementara dibekukan</AlertTitle>
            <AlertDescription className="text-amber-900/80 dark:text-amber-100/80">
                Pengembalian alat terlambat. Anda dapat mengajukan peminjaman
                kembali setelah {availableAgainAt}.
            </AlertDescription>
        </Alert>
    );
}
