import { Head, Link, router } from '@inertiajs/react';
import {
    AlertTriangle,
    Boxes,
    CheckCircle2,
    Package,
    Plus,
    Search,
    Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { DeleteButton, Pagination } from '@/components/crud-page';
import ItemImagePlaceholder from '@/components/item-image-placeholder';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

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
};

type Props = {
    items: {
        data: Item[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    filters: {
        search: string;
        type: string;
        condition: string;
    };
    counts: {
        all: number;
        alat: number;
        bahan: number;
        perawatan: number;
    };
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

export default function ItemsIndex({ items, filters, counts }: Props) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/items',
            { ...filters, search },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleFilterType = (type: string) => {
        router.get(
            '/items',
            { ...filters, search, type },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleFilterCondition = (condition: string) => {
        router.get(
            '/items',
            {
                ...filters,
                search,
                condition: condition === 'all' ? '' : condition,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const getConditionBadge = (condition?: string | null) => {
        switch (condition) {
            case 'baik':
                return (
                    <Badge
                        variant="outline"
                        className="gap-1 border-emerald-500 bg-emerald-50/50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400"
                    >
                        <CheckCircle2 className="size-3" />
                        Baik / Siap Pakai
                    </Badge>
                );
            case 'rusak_ringan':
                return (
                    <Badge
                        variant="outline"
                        className="gap-1 border-amber-500 bg-amber-50/50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
                    >
                        <AlertTriangle className="size-3" />
                        Rusak Ringan
                    </Badge>
                );
            case 'butuh_perawatan':
                return (
                    <Badge variant="destructive" className="gap-1">
                        <Wrench className="size-3" />
                        Butuh Perawatan
                    </Badge>
                );
            default:
                return (
                    <Badge variant="secondary" className="text-xs">
                        {condition || 'Baik'}
                    </Badge>
                );
        }
    };

    return (
        <>
            <Head title="Master Inventaris Laboratorium" />
            <div className="mx-auto w-full max-w-7xl min-w-0 space-y-6 p-4 md:p-6">
                {/* Header Halaman */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                            <Boxes className="size-6 text-primary" />
                            <h1 className="text-2xl font-bold tracking-tight">
                                Master Inventaris Laboratorium
                            </h1>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Kelola data inventaris peralatan praktikum, bahan
                            habis pakai, stok fisik, dan status pemeliharaan.
                        </p>
                    </div>
                    <Button
                        asChild
                        className="shrink-0 gap-1.5 self-start sm:self-auto"
                    >
                        <Link href="/items/create">
                            <Plus className="size-4" />
                            Tambah Peralatan
                        </Link>
                    </Button>
                </div>

                {/* Filter Tabs Jenis & Perawatan */}
                <div className="flex flex-wrap items-center gap-2">
                    {[
                        {
                            label: 'Semua Item',
                            value: 'all',
                            count: counts.all,
                        },
                        {
                            label: 'Alat Praktik',
                            value: 'alat',
                            count: counts.alat,
                            icon: Wrench,
                        },
                        {
                            label: 'Bahan Habis Pakai',
                            value: 'bahan',
                            count: counts.bahan,
                            icon: Package,
                        },
                    ].map((tab) => (
                        <Button
                            key={tab.value}
                            variant={
                                filters.type === tab.value ||
                                (tab.value === 'all' && !filters.type)
                                    ? 'default'
                                    : 'outline'
                            }
                            size="sm"
                            className="gap-2"
                            onClick={() => handleFilterType(tab.value)}
                        >
                            {tab.icon && <tab.icon className="size-3.5" />}
                            <span>{tab.label}</span>
                            <Badge
                                variant="secondary"
                                className="px-1.5 py-0 text-xs"
                            >
                                {tab.count}
                            </Badge>
                        </Button>
                    ))}

                    {/* Filter Khusus Perawatan */}
                    <Button
                        variant={
                            filters.condition === 'perawatan'
                                ? 'default'
                                : 'outline'
                        }
                        size="sm"
                        className="gap-2 border-amber-500/50 text-amber-700 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950/20"
                        onClick={() =>
                            handleFilterCondition(
                                filters.condition === 'perawatan'
                                    ? 'all'
                                    : 'perawatan',
                            )
                        }
                    >
                        <AlertTriangle className="size-3.5 text-amber-500" />
                        <span>Perlu Perawatan</span>
                        <Badge
                            variant={
                                counts.perawatan > 0
                                    ? 'destructive'
                                    : 'secondary'
                            }
                            className="px-1.5 py-0 text-xs"
                        >
                            {counts.perawatan}
                        </Badge>
                    </Button>
                </div>

                {/* Search Bar & Filter Kondisi */}
                <Card>
                    <CardContent className="p-3 sm:p-4">
                        <form
                            onSubmit={handleSearch}
                            className="flex flex-col gap-3 sm:flex-row sm:items-center"
                        >
                            <div className="relative min-w-0 flex-1">
                                <Search className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
                                <Input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari kode barang atau nama peralatan praktikum..."
                                    className="pl-9 text-sm"
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <Select
                                    value={filters.condition || 'all'}
                                    onValueChange={handleFilterCondition}
                                >
                                    <SelectTrigger className="w-45 text-xs">
                                        <SelectValue placeholder="Kondisi Alat" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">
                                            Semua Kondisi
                                        </SelectItem>
                                        <SelectItem value="baik">
                                            Kondisi Baik
                                        </SelectItem>
                                        <SelectItem value="rusak_ringan">
                                            Rusak Ringan
                                        </SelectItem>
                                        <SelectItem value="butuh_perawatan">
                                            Butuh Perawatan
                                        </SelectItem>
                                    </SelectContent>
                                </Select>

                                <Button type="submit" className="shrink-0">
                                    Cari
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Tabel Master Inventaris */}
                <Card className="w-full overflow-hidden shadow-xs">
                    <div className="w-full overflow-x-auto">
                        <Table className="w-full min-w-212.5 text-sm">
                            <TableHeader>
                                <TableRow className="bg-muted/30">
                                    <TableHead className="w-19 font-semibold">
                                        Gambar
                                    </TableHead>
                                    <TableHead className="w-35 font-semibold">
                                        Kode Barang
                                    </TableHead>
                                    <TableHead className="min-w-60 font-semibold">
                                        Nama Peralatan &amp; Deskripsi
                                    </TableHead>
                                    <TableHead className="w-35 font-semibold">
                                        Jenis
                                    </TableHead>
                                    <TableHead className="w-35 font-semibold">
                                        Stok Fisik
                                    </TableHead>
                                    <TableHead className="w-50 font-semibold">
                                        Kondisi &amp; Pemeliharaan
                                    </TableHead>
                                    <TableHead className="w-45 pr-4 text-right font-semibold">
                                        Aksi
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {items.data.length > 0 ? (
                                    items.data.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="py-3 align-top">
                                                <ItemImagePlaceholder
                                                    src={item.image_url}
                                                    alt={item.item_name}
                                                    itemType={item.item_type}
                                                    variant="thumbnail"
                                                />
                                            </TableCell>

                                            <TableCell className="py-3 align-top whitespace-normal">
                                                <span className="font-mono text-xs font-semibold text-primary">
                                                    {item.item_code}
                                                </span>
                                            </TableCell>

                                            <TableCell className="py-3 align-top whitespace-normal">
                                                <div className="text-sm font-semibold text-foreground">
                                                    {item.item_name}
                                                </div>
                                                {item.description ? (
                                                    <div className="mt-1 line-clamp-2 max-w-sm text-xs leading-relaxed text-muted-foreground">
                                                        {item.description}
                                                    </div>
                                                ) : (
                                                    <div className="mt-0.5 text-xs text-muted-foreground italic">
                                                        Tidak ada deskripsi
                                                        tambahan
                                                    </div>
                                                )}
                                            </TableCell>

                                            <TableCell className="py-3 align-top whitespace-normal">
                                                <Badge
                                                    variant={
                                                        item.item_type ===
                                                        'alat'
                                                            ? 'outline'
                                                            : 'secondary'
                                                    }
                                                    className="text-xs font-medium capitalize"
                                                >
                                                    {item.item_type ===
                                                    'alat' ? (
                                                        <>
                                                            <Wrench className="mr-1 size-3 text-muted-foreground" />
                                                            Alat Praktik
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Package className="mr-1 size-3 text-muted-foreground" />
                                                            Bahan Habis
                                                        </>
                                                    )}
                                                </Badge>
                                            </TableCell>

                                            <TableCell className="py-3 align-top whitespace-normal">
                                                <div className="text-sm font-bold text-foreground">
                                                    {item.item_stock}{' '}
                                                    <span className="text-xs font-normal text-muted-foreground">
                                                        {item.item_unit}
                                                    </span>
                                                </div>
                                            </TableCell>

                                            <TableCell className="py-3 align-top whitespace-normal">
                                                <div className="space-y-1">
                                                    {getConditionBadge(
                                                        item.condition,
                                                    )}
                                                    {item.last_maintenance_date && (
                                                        <div className="text-[11px] text-muted-foreground">
                                                            Terakhir Servis:{' '}
                                                            <span className="font-medium text-foreground">
                                                                {formatDate(
                                                                    item.last_maintenance_date,
                                                                )}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </TableCell>

                                            <TableCell className="py-3 pr-4 text-right align-top whitespace-normal">
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        variant="ghost"
                                                        className="h-8 px-2 text-xs"
                                                    >
                                                        <Link
                                                            href={`/items/${item.id}`}
                                                        >
                                                            Detail
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        variant="outline"
                                                        className="h-8 px-2.5 text-xs"
                                                    >
                                                        <Link
                                                            href={`/items/${item.id}/edit`}
                                                        >
                                                            Edit
                                                        </Link>
                                                    </Button>
                                                    <DeleteButton
                                                        action={`/items/${item.id}`}
                                                    />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={7}
                                            className="py-12 text-center text-muted-foreground"
                                        >
                                            <div className="flex flex-col items-center justify-center space-y-2">
                                                <Boxes className="size-8 stroke-1 text-muted-foreground" />
                                                <p className="text-sm font-medium">
                                                    Peralatan tidak ditemukan
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Coba sesuaikan kata kunci
                                                    pencarian atau filter
                                                    kategori Anda.
                                                </p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </Card>

                <Pagination links={items.links} />
            </div>
        </>
    );
}

ItemsIndex.layout = {
    breadcrumbs: [{ title: 'Master Inventaris', href: '/items' }],
};
