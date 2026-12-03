import { Head, Link, router } from '@inertiajs/react';
import {
    CheckCircle,
    CheckCircle2,
    Clock,
    Package,
    RotateCcw,
    Search,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { DeleteButton, Pagination } from '@/components/crud-page';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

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
    user?: {
        id: number;
        name: string;
        nomor_induk: string;
        email: string;
    };
    details: TransactionItem[];
};

type Props = {
    transactions: {
        data: Transaction[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    filters: {
        status: string;
        search: string;
    };
    counts: {
        all: number;
        menunggu_verifikasi: number;
        dipinjam: number;
        dikembalikan: number;
        ditolak: number;
    };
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

export default function TransactionsIndex({
    transactions,
    filters,
    counts,
}: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [returnModalTx, setReturnModalTx] = useState<Transaction | null>(
        null,
    );
    const [returnNotes, setReturnNotes] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFilterStatus = (status: string) => {
        router.get(
            '/transactions',
            { ...filters, search, status },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/transactions',
            { ...filters, search },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleApprove = (tx: Transaction) => {
        if (
            confirm(
                `Setujui pengajuan peminjaman untuk ${tx.user?.name}? Status akan diubah menjadi "Dipinjam".`,
            )
        ) {
            router.post(
                `/transactions/${tx.id}/approve`,
                {},
                { preserveScroll: true },
            );
        }
    };

    const handleReject = (tx: Transaction) => {
        const reason = prompt(
            'Masukkan alasan penolakan (opsional):',
            'Peralatan sedang dalam pemeliharaan',
        );
        if (reason !== null) {
            router.post(
                `/transactions/${tx.id}/reject`,
                { admin_notes: reason },
                { preserveScroll: true },
            );
        }
    };

    const handleReturnSubmit = () => {
        if (!returnModalTx) return;
        setIsProcessing(true);
        router.post(
            `/transactions/${returnModalTx.id}/return`,
            { admin_notes: returnNotes },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setReturnModalTx(null);
                    setReturnNotes('');
                },
                onFinish: () => setIsProcessing(false),
            },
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
                        Menunggu Verifikasi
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
                        Dikembalikan
                    </Badge>
                );
            case 'ditolak':
                return (
                    <Badge variant="destructive" className="gap-1">
                        <XCircle className="size-3.5" />
                        Ditolak
                    </Badge>
                );
            default:
                return <Badge>{status}</Badge>;
        }
    };

    return (
        <>
            <Head title="Verifikasi & Transaksi Peminjaman" />
            <div className="mx-auto w-full max-w-7xl min-w-0 space-y-6 p-4 md:p-6">
                {/* Page Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                        <h1 className="text-2xl font-bold tracking-tight">
                            Verifikasi &amp; Transaksi Peminjaman
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Kelola persetujuan peminjaman alat laboratorium dan
                            konfirmasi pengembalian alat.
                        </p>
                    </div>
                    <Button
                        asChild
                        className="shrink-0 self-start sm:self-auto"
                    >
                        <Link href="/transactions/create">
                            + Buat Transaksi Manual
                        </Link>
                    </Button>
                </div>

                {/* Filter Tabs Status */}
                <div className="flex flex-wrap items-center gap-2">
                    {[
                        { label: 'Semua', value: 'all', count: counts.all },
                        {
                            label: 'Menunggu Verifikasi',
                            value: 'menunggu_verifikasi',
                            count: counts.menunggu_verifikasi,
                            alert: counts.menunggu_verifikasi > 0,
                        },
                        {
                            label: 'Sedang Dipinjam',
                            value: 'dipinjam',
                            count: counts.dipinjam,
                        },
                        {
                            label: 'Selesai Dikembalikan',
                            value: 'dikembalikan',
                            count: counts.dikembalikan,
                        },
                        {
                            label: 'Ditolak',
                            value: 'ditolak',
                            count: counts.ditolak,
                        },
                    ].map((tab) => (
                        <Button
                            key={tab.value}
                            variant={
                                filters.status === tab.value ||
                                (tab.value === 'all' && !filters.status)
                                    ? 'default'
                                    : 'outline'
                            }
                            size="sm"
                            className="gap-2"
                            onClick={() => handleFilterStatus(tab.value)}
                        >
                            <span>{tab.label}</span>
                            <Badge
                                variant={
                                    tab.alert ? 'destructive' : 'secondary'
                                }
                                className="px-1.5 py-0 text-xs"
                            >
                                {tab.count}
                            </Badge>
                        </Button>
                    ))}
                </div>

                {/* Search Bar */}
                <Card>
                    <CardContent className="p-3 sm:p-4">
                        <form
                            onSubmit={handleSearch}
                            className="flex items-center gap-2"
                        >
                            <div className="relative min-w-0 flex-1">
                                <Search className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
                                <Input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari kode transaksi, nama siswa, NIS, atau peralatan..."
                                    className="pl-9 text-sm"
                                />
                            </div>
                            <Button type="submit" className="shrink-0">
                                Cari
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Table Transaksi dengan wrapper overflow yang benar */}
                <Card className="w-full overflow-hidden shadow-xs">
                    <div className="w-full overflow-x-auto">
                        <Table className="w-full min-w-212.5 text-sm">
                            <TableHeader>
                                <TableRow className="bg-muted/30">
                                    <TableHead className="w-45 font-semibold">
                                        Kode &amp; Tanggal
                                    </TableHead>
                                    <TableHead className="w-55 font-semibold">
                                        Peminjam
                                    </TableHead>
                                    <TableHead className="min-w-60 font-semibold">
                                        Peralatan Praktik
                                    </TableHead>
                                    <TableHead className="w-42.5 font-semibold">
                                        Status
                                    </TableHead>
                                    <TableHead className="w-55 pr-4 text-right font-semibold">
                                        Aksi Verifikasi / Manajemen
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.data.length > 0 ? (
                                    transactions.data.map((tx) => (
                                        <TableRow key={tx.id}>
                                            <TableCell className="py-3 align-top whitespace-normal">
                                                <div className="font-mono text-sm font-semibold text-foreground">
                                                    {tx.transaction_code}
                                                </div>
                                                <div className="mt-1 text-xs text-muted-foreground">
                                                    Pinjam:{' '}
                                                    <span className="font-medium text-foreground">
                                                        {formatDate(
                                                            tx.transaction_date,
                                                        )}
                                                    </span>
                                                </div>
                                                {tx.return_date && (
                                                    <div className="text-xs text-muted-foreground">
                                                        Target:{' '}
                                                        <span className="font-medium text-foreground">
                                                            {formatDate(
                                                                tx.return_date,
                                                            )}
                                                        </span>
                                                    </div>
                                                )}
                                            </TableCell>

                                            <TableCell className="py-3 align-top whitespace-normal">
                                                <div className="text-sm font-semibold text-foreground">
                                                    {tx.user?.name || 'N/A'}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    NIS:{' '}
                                                    {tx.user?.nomor_induk ||
                                                        '-'}
                                                </div>
                                                {tx.purpose && (
                                                    <div className="mt-1 line-clamp-2 max-w-50 text-xs text-muted-foreground italic">
                                                        &ldquo;{tx.purpose}
                                                        &rdquo;
                                                    </div>
                                                )}
                                            </TableCell>

                                            <TableCell className="py-3 align-top whitespace-normal">
                                                <div className="max-w-65 space-y-1">
                                                    {tx.details.map((d) => (
                                                        <div
                                                            key={d.id}
                                                            className="flex items-center justify-between gap-2 rounded bg-muted/40 px-2 py-1 text-xs"
                                                        >
                                                            <span className="truncate font-medium">
                                                                {d.item
                                                                    ?.item_name ||
                                                                    'Item'}
                                                            </span>
                                                            <Badge
                                                                variant="outline"
                                                                className="shrink-0 text-[11px] font-semibold"
                                                            >
                                                                {d.quantity}{' '}
                                                                {
                                                                    d.item
                                                                        ?.item_unit
                                                                }
                                                            </Badge>
                                                        </div>
                                                    ))}
                                                </div>
                                            </TableCell>

                                            <TableCell className="py-3 align-top whitespace-normal">
                                                {getStatusBadge(tx.status)}
                                                {tx.actual_return_date && (
                                                    <div className="mt-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                                        Kembali:{' '}
                                                        {formatDate(
                                                            tx.actual_return_date,
                                                        )}
                                                    </div>
                                                )}
                                            </TableCell>

                                            <TableCell className="py-3 pr-4 text-right align-top whitespace-normal">
                                                <div className="flex flex-wrap items-center justify-end gap-1.5">
                                                    {/* Verifikasi Action: Menunggu Verifikasi */}
                                                    {tx.status ===
                                                        'menunggu_verifikasi' && (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                className="h-7 gap-1 bg-emerald-600 px-2.5 text-xs font-medium text-white hover:bg-emerald-700"
                                                                onClick={() =>
                                                                    handleApprove(
                                                                        tx,
                                                                    )
                                                                }
                                                            >
                                                                <CheckCircle className="size-3" />
                                                                Setujui
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="destructive"
                                                                className="h-7 gap-1 px-2.5 text-xs"
                                                                onClick={() =>
                                                                    handleReject(
                                                                        tx,
                                                                    )
                                                                }
                                                            >
                                                                <XCircle className="size-3" />
                                                                Tolak
                                                            </Button>
                                                        </>
                                                    )}

                                                    {/* Action Pengembalian: Dipinjam */}
                                                    {(tx.status ===
                                                        'dipinjam' ||
                                                        tx.status ===
                                                            'terlambat') && (
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="h-7 gap-1 border-blue-500 px-2.5 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20"
                                                            onClick={() =>
                                                                setReturnModalTx(
                                                                    tx,
                                                                )
                                                            }
                                                        >
                                                            <RotateCcw className="size-3" />
                                                            Kembali
                                                        </Button>
                                                    )}

                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        variant="ghost"
                                                        className="h-7 px-2 text-xs"
                                                    >
                                                        <Link
                                                            href={`/transactions/${tx.id}`}
                                                        >
                                                            Detail
                                                        </Link>
                                                    </Button>

                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        variant="ghost"
                                                        className="h-7 px-2 text-xs"
                                                    >
                                                        <Link
                                                            href={`/transactions/${tx.id}/edit`}
                                                        >
                                                            Edit
                                                        </Link>
                                                    </Button>

                                                    <DeleteButton
                                                        action={`/transactions/${tx.id}`}
                                                    />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="py-10 text-center text-muted-foreground"
                                        >
                                            Tidak ada data transaksi yang sesuai
                                            filter.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </Card>

                <Pagination links={transactions.links} />

                {/* Dialog Konfirmasi Pengembalian Alat */}
                <Dialog
                    open={!!returnModalTx}
                    onOpenChange={(open) => !open && setReturnModalTx(null)}
                >
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>
                                Konfirmasi Pengembalian Peralatan
                            </DialogTitle>
                            <DialogDescription>
                                Periksa apakah seluruh peralatan yang dipinjam
                                oleh{' '}
                                <strong className="text-foreground">
                                    {returnModalTx?.user?.name}
                                </strong>{' '}
                                telah dikembalikan ke laboratorium dengan
                                lengkap.
                            </DialogDescription>
                        </DialogHeader>

                        {returnModalTx && (
                            <div className="space-y-4 py-2">
                                <div className="space-y-2 rounded-md border p-3 text-xs">
                                    <p className="font-semibold text-foreground">
                                        Daftar Peralatan:
                                    </p>
                                    {returnModalTx.details.map((d) => (
                                        <div
                                            key={d.id}
                                            className="flex items-center justify-between text-muted-foreground"
                                        >
                                            <span>{d.item?.item_name}</span>
                                            <span className="font-semibold text-foreground">
                                                {d.quantity} {d.item?.item_unit}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-1.5">
                                    <Label
                                        htmlFor="admin-return-notes"
                                        className="text-xs"
                                    >
                                        Catatan Kondisi / Pemeriksaan (Opsional)
                                    </Label>
                                    <Input
                                        id="admin-return-notes"
                                        placeholder="Cth: Kembali lengkap dan kondisi baik, siap digunakan kembali..."
                                        value={returnNotes}
                                        onChange={(e) =>
                                            setReturnNotes(e.target.value)
                                        }
                                        className="text-xs"
                                    />
                                </div>
                            </div>
                        )}

                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => setReturnModalTx(null)}
                                disabled={isProcessing}
                            >
                                Batal
                            </Button>
                            <Button
                                onClick={handleReturnSubmit}
                                disabled={isProcessing}
                                className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                            >
                                <CheckCircle className="size-4" />
                                {isProcessing
                                    ? 'Memproses...'
                                    : 'Tandai Selesai Dikembalikan'}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </>
    );
}

TransactionsIndex.layout = {
    breadcrumbs: [{ title: 'Verifikasi & Transaksi', href: '/transactions' }],
};
