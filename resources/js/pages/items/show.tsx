import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Boxes,
    Calendar,
    Edit3,
    History,
    Wrench,
} from 'lucide-react';
import ItemImagePlaceholder from '@/components/item-image-placeholder';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

type TransactionDetailItem = {
    id: number;
    quantity: number;
    condition_on_borrow: string;
    condition_on_return: string | null;
    note: string | null;
    transaction?: {
        id: number;
        transaction_code: string;
        transaction_date: string;
        return_date: string | null;
        actual_return_date: string | null;
        status: string;
        user?: {
            name: string;
            nomor_induk: string;
        };
    };
};

type Item = {
    id: number;
    item_code: string;
    item_name: string;
    item_type: 'alat' | 'bahan';
    item_stock: number;
    item_unit: string;
    description?: string | null;
    condition?: 'baik' | 'rusak_ringan' | 'butuh_perawatan' | null;
    last_maintenance_date?: string | null;
    image_url?: string | null;
    transaction_details?: TransactionDetailItem[];
};

const formatDate = (dateStr?: string | null) => {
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

export default function ItemShow({ item }: { item: Item }) {
    const history = item.transaction_details || [];

    return (
        <>
            <Head title={`Detail ${item.item_name}`} />
            <div className="mx-auto w-full max-w-6xl min-w-0 space-y-6 p-4 md:p-6">
                {/* Header Back & Action */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button asChild variant="ghost" className="self-start px-0">
                        <Link href="/items">
                            <ArrowLeft className="mr-2 size-4" />
                            Kembali ke Master Inventaris
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="sm"
                        className="gap-1.5 self-start sm:self-auto"
                    >
                        <Link href={`/items/${item.id}/edit`}>
                            <Edit3 className="size-4" />
                            Edit Peralatan
                        </Link>
                    </Button>
                </div>

                {/* Detail Peralatan Card */}
                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs font-semibold text-primary">
                                        {item.item_code}
                                    </span>
                                    <Badge
                                        variant={
                                            item.item_type === 'alat'
                                                ? 'outline'
                                                : 'secondary'
                                        }
                                        className="text-xs capitalize"
                                    >
                                        {item.item_type === 'alat'
                                            ? 'Alat Praktik'
                                            : 'Bahan Habis'}
                                    </Badge>
                                </div>
                                <CardTitle className="mt-1.5 text-2xl">
                                    {item.item_name}
                                </CardTitle>
                            </div>

                            <Badge
                                variant={
                                    item.condition === 'butuh_perawatan'
                                        ? 'destructive'
                                        : item.condition === 'rusak_ringan'
                                          ? 'outline'
                                          : 'default'
                                }
                                className={`text-xs capitalize ${
                                    item.condition === 'baik'
                                        ? 'bg-emerald-600 text-white hover:bg-emerald-600'
                                        : item.condition === 'rusak_ringan'
                                          ? 'border-amber-500 bg-amber-50/50 text-amber-600 dark:bg-amber-950/20'
                                          : ''
                                }`}
                            >
                                Kondisi:{' '}
                                {(item.condition || 'baik').replace('_', ' ')}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                            <ItemImagePlaceholder
                                src={item.image_url}
                                alt={item.item_name}
                                itemType={item.item_type}
                                variant="detail"
                            />
                            <div className="min-w-0 flex-1 space-y-2">
                                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                    Deskripsi Peralatan
                                </p>
                                {item.description ? (
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        {item.description}
                                    </p>
                                ) : (
                                    <p className="text-sm text-muted-foreground italic">
                                        Belum ada deskripsi tambahan untuk
                                        peralatan ini.
                                    </p>
                                )}
                            </div>
                        </div>

                        <Separator />

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="flex items-center gap-3">
                                <Boxes className="size-8 stroke-1 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Total Stok Fisik
                                    </p>
                                    <p className="text-base font-bold">
                                        {item.item_stock} {item.item_unit}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Wrench className="size-8 stroke-1 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Status Pemeliharaan
                                    </p>
                                    <p className="text-base font-bold capitalize">
                                        {(item.condition || 'baik').replace(
                                            '_',
                                            ' ',
                                        )}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Calendar className="size-8 stroke-1 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Terakhir Servis / Perawatan
                                    </p>
                                    <p className="text-base font-bold">
                                        {formatDate(item.last_maintenance_date)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Riwayat Peminjaman Item Ini */}
                <Card>
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                            <History className="size-4 text-primary" />
                            <CardTitle className="text-base">
                                Riwayat Peminjaman Peralatan Ini (
                                {history.length} Catatan)
                            </CardTitle>
                        </div>
                        <CardDescription className="text-xs">
                            Data siswa atau pengajar yang pernah meminjam
                            peralatan ini untuk pemantauan tingkat pemakaian
                            (*wear and tear*).
                        </CardDescription>
                    </CardHeader>
                    <div className="w-full overflow-x-auto">
                        <Table className="min-w-162.5 text-sm">
                            <TableHeader>
                                <TableRow className="bg-muted/30">
                                    <TableHead className="w-40">
                                        Kode Transaksi
                                    </TableHead>
                                    <TableHead className="w-45">
                                        Peminjam
                                    </TableHead>
                                    <TableHead className="w-35">
                                        Tgl Pinjam
                                    </TableHead>
                                    <TableHead className="w-25">
                                        Jumlah
                                    </TableHead>
                                    <TableHead className="w-30">
                                        Status
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {history.length > 0 ? (
                                    history.map((record) => (
                                        <TableRow key={record.id}>
                                            <TableCell className="font-mono text-xs font-semibold">
                                                {record.transaction
                                                    ?.transaction_code || '-'}
                                            </TableCell>
                                            <TableCell>
                                                <div className="text-xs font-medium">
                                                    {record.transaction?.user
                                                        ?.name || 'N/A'}
                                                </div>
                                                <div className="text-[11px] text-muted-foreground">
                                                    {record.transaction?.user
                                                        ?.nomor_induk || ''}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-xs text-muted-foreground">
                                                {formatDate(
                                                    record.transaction
                                                        ?.transaction_date,
                                                )}
                                            </TableCell>
                                            <TableCell className="text-xs font-semibold">
                                                {record.quantity}{' '}
                                                {item.item_unit}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        record.transaction
                                                            ?.status ===
                                                        'dikembalikan'
                                                            ? 'outline'
                                                            : record.transaction
                                                                    ?.status ===
                                                                'dipinjam'
                                                              ? 'default'
                                                              : 'secondary'
                                                    }
                                                    className="text-xs capitalize"
                                                >
                                                    {record.transaction?.status?.replace(
                                                        '_',
                                                        ' ',
                                                    ) || '-'}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="py-8 text-center text-xs text-muted-foreground"
                                        >
                                            Belum ada catatan peminjaman untuk
                                            peralatan ini.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </Card>
            </div>
        </>
    );
}

ItemShow.layout = {
    breadcrumbs: [
        { title: 'Master Inventaris', href: '/items' },
        { title: 'Detail Peralatan', href: '#' },
    ],
};
