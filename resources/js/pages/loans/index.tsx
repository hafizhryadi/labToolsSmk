import { Head, Link, router } from '@inertiajs/react';
import {
    CheckCircle2,
    Clock,
    FileText,
    Package,
    PlusCircle,
    XCircle,
} from 'lucide-react';
import { Pagination } from '@/components/crud-page';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

type TransactionItem = {
    id: number;
    quantity: number;
    condition_on_borrow: string;
    condition_on_return: string | null;
    item: {
        id: number;
        item_code: string;
        item_name: string;
        item_unit: string;
    };
};

type Transaction = {
    id: number;
    transaction_code: string;
    transaction_date: string;
    return_date: string | null;
    actual_return_date: string | null;
    status:
        | 'menunggu_verifikasi'
        | 'dipinjam'
        | 'dikembalikan'
        | 'ditolak'
        | 'terlambat';
    purpose: string | null;
    admin_notes: string | null;
    details: TransactionItem[];
};

type Props = {
    loans: {
        data: Transaction[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    currentStatus: string;
};

const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '-';
    const clean = dateStr.split('T')[0];
    const parts = clean.split('-');
    if (parts.length === 3) {
        const months = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'Mei',
            'Jun',
            'Jul',
            'Agu',
            'Sep',
            'Okt',
            'Nov',
            'Des',
        ];
        const day = parseInt(parts[2], 10);
        const month = months[parseInt(parts[1], 10) - 1] || parts[1];
        const year = parts[0];
        return `${day} ${month} ${year}`;
    }
    return clean;
};

export default function LoansIndex({ loans, currentStatus }: Props) {
    const filterStatus = (status: string) => {
        router.get(
            '/my-loans',
            { status: status === 'all' ? '' : status },
            { preserveState: true, preserveScroll: true },
        );
    };

    const getStatusBadge = (status: Transaction['status']) => {
        switch (status) {
            case 'menunggu_verifikasi':
                return (
                    <Badge
                        variant="outline"
                        className="gap-1 border-amber-500 bg-amber-50/50 text-amber-600 dark:bg-amber-950/20"
                    >
                        <Clock className="size-3.5" />
                        Menunggu Verifikasi Admin
                    </Badge>
                );
            case 'dipinjam':
                return (
                    <Badge
                        variant="default"
                        className="gap-1 bg-blue-600 hover:bg-blue-600"
                    >
                        <Package className="size-3.5" />
                        Sedang Dipinjam
                    </Badge>
                );
            case 'dikembalikan':
                return (
                    <Badge
                        variant="outline"
                        className="gap-1 border-emerald-600 bg-emerald-50/50 text-emerald-600 dark:bg-emerald-950/20"
                    >
                        <CheckCircle2 className="size-3.5" />
                        Selesai Dikembalikan
                    </Badge>
                );
            case 'ditolak':
                return (
                    <Badge variant="destructive" className="gap-1">
                        <XCircle className="size-3.5" />
                        Pengajuan Ditolak
                    </Badge>
                );
            case 'terlambat':
                return (
                    <Badge variant="destructive" className="gap-1">
                        Terlambat
                    </Badge>
                );
            default:
                return <Badge>{status}</Badge>;
        }
    };

    return (
        <>
            <Head title="Riwayat Peminjaman Alat" />
            <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Riwayat Peminjaman Alat
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Pantau status verifikasi, masa peminjaman, dan
                            pengembalian alat praktikum Anda.
                        </p>
                    </div>
                    <Button asChild className="gap-2">
                        <Link href="/tools">
                            <PlusCircle className="size-4" />
                            Pinjam Alat Baru
                        </Link>
                    </Button>
                </div>

                {/* Filter Tab Status */}
                <div className="flex flex-wrap gap-2">
                    {[
                        { label: 'Semua Status', value: 'all' },
                        {
                            label: 'Menunggu Verifikasi',
                            value: 'menunggu_verifikasi',
                        },
                        { label: 'Sedang Dipinjam', value: 'dipinjam' },
                        { label: 'Sudah Dikembalikan', value: 'dikembalikan' },
                        { label: 'Ditolak', value: 'ditolak' },
                    ].map((tab) => (
                        <Button
                            key={tab.value}
                            variant={
                                currentStatus === tab.value ||
                                (tab.value === 'all' && !currentStatus)
                                    ? 'default'
                                    : 'outline'
                            }
                            size="sm"
                            onClick={() => filterStatus(tab.value)}
                        >
                            {tab.label}
                        </Button>
                    ))}
                </div>

                {loans.data.length > 0 ? (
                    <div className="space-y-4">
                        {loans.data.map((loan) => (
                            <Card
                                key={loan.id}
                                className="transition-all hover:border-sidebar-border"
                            >
                                <CardHeader className="pb-3">
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <CardTitle className="text-base font-semibold">
                                                    {loan.transaction_code}
                                                </CardTitle>
                                                {getStatusBadge(loan.status)}
                                            </div>
                                            <CardDescription className="text-xs">
                                                Tgl Pengajuan:{' '}
                                                {formatDate(
                                                    loan.transaction_date,
                                                )}
                                                {loan.return_date &&
                                                    ` · Rencana Kembali: ${formatDate(loan.return_date)}`}
                                                {loan.actual_return_date &&
                                                    ` · Dikembalikan Pada: ${formatDate(loan.actual_return_date)}`}
                                            </CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3 pt-0">
                                    {loan.purpose && (
                                        <div className="flex items-start gap-2 rounded-md bg-muted/40 p-2.5 text-xs">
                                            <FileText className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                            <div>
                                                <span className="font-semibold text-foreground">
                                                    Keperluan:{' '}
                                                </span>
                                                <span className="text-muted-foreground">
                                                    {loan.purpose}
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {loan.admin_notes && (
                                        <div className="rounded-md border border-amber-200/50 bg-amber-50/30 p-2.5 text-xs text-amber-800 dark:bg-amber-950/10 dark:text-amber-300">
                                            <span className="font-semibold">
                                                Catatan Admin:{' '}
                                            </span>
                                            {loan.admin_notes}
                                        </div>
                                    )}

                                    {/* List Items */}
                                    <div className="rounded-md border p-3">
                                        <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                            Peralatan Praktikum (
                                            {loan.details.length} Jenis):
                                        </p>
                                        <div className="grid gap-2 sm:grid-cols-2">
                                            {loan.details.map((detail) => (
                                                <div
                                                    key={detail.id}
                                                    className="flex items-center justify-between rounded bg-muted/30 p-2 text-xs"
                                                >
                                                    <span className="mr-2 truncate font-medium">
                                                        {detail.item
                                                            ?.item_name ||
                                                            'Item'}
                                                    </span>
                                                    <Badge
                                                        variant="secondary"
                                                        className="shrink-0 text-xs font-semibold"
                                                    >
                                                        {detail.quantity}{' '}
                                                        {detail.item
                                                            ?.item_unit ||
                                                            'unit'}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="py-12 text-center text-muted-foreground">
                            Belum ada transaksi peminjaman dalam status ini.
                        </CardContent>
                    </Card>
                )}

                <Pagination links={loans.links} />
            </div>
        </>
    );
}

LoansIndex.layout = {
    breadcrumbs: [{ title: 'Riwayat Peminjaman Saya', href: '/my-loans' }],
};
