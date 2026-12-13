import { Head, router } from '@inertiajs/react';
import { Search, ShoppingBag, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useState } from 'react';
import ToolCard, { type Tool } from '@/components/tool-card';
import BorrowingSuspensionNotice from '@/components/borrowing-suspension-notice';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Pagination } from '@/components/crud-page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useCart } from '@/context/cart-context';

type Props = {
    items: {
        data: Tool[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    filters: {
        search: string;
        type: string;
        availability: string;
        sort: string;
    };
};

export default function ToolsIndex({ items, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const { totalCount, setIsOpen } = useCart();

    function submitSearch(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        router.get(
            '/tools',
            { ...filters, search },
            { preserveState: true, preserveScroll: true },
        );
    }

    function updateFilter(name: string, value: string) {
        router.get(
            '/tools',
            { ...filters, search, [name]: value },
            { preserveState: true, preserveScroll: true },
        );
    }

    return (
        <>
            <Head title="Katalog Alat Laboratorium" />
            <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Katalog Peralatan Praktik TKJ
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Pilih dan ajukan peminjaman alat atau bahan
                            praktikum laboratorium komputer &amp; jaringan.
                        </p>
                    </div>

                    {totalCount > 0 && (
                        <Button
                            onClick={() => setIsOpen(true)}
                            size="lg"
                            className="gap-2 font-semibold shadow-sm"
                        >
                            <ShoppingBag className="size-5" />
                            <span>Lihat Keranjang Pinjam</span>
                            <Badge
                                variant="secondary"
                                className="ml-1 px-2 py-0.5 text-xs"
                            >
                                {totalCount} Item
                            </Badge>
                        </Button>
                    )}
                </div>

                <BorrowingSuspensionNotice />

                {/* Banner Panduan Singkat */}
                <div className="flex flex-col items-start justify-between gap-3 rounded-xl border bg-linear-to-r from-primary/5 via-primary/10 to-transparent p-4 md:flex-row md:items-center">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/20 p-2 text-primary">
                            <Sparkles className="size-5" />
                        </div>
                        <div className="text-xs">
                            <p className="font-semibold text-foreground">
                                Sistem Prediktif &amp; Rekomendasi Apriori Aktif
                            </p>
                            <p className="text-muted-foreground">
                                Tambahkan alat ke keranjang untuk mendapatkan
                                saran peralatan pendukung yang sering digunakan
                                bersama.
                            </p>
                        </div>
                    </div>
                </div>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-sm font-medium">
                            <SlidersHorizontal className="size-4 text-muted-foreground" />
                            Pencarian &amp; Filter Alat
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3 md:flex-row">
                        <form
                            onSubmit={submitSearch}
                            className="flex flex-1 gap-2"
                        >
                            <Input
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Cari nama atau kode peralatan (cth: Crimping, Router, Fiber)..."
                            />
                            <Button type="submit">
                                <Search className="size-4" />
                                Cari
                            </Button>
                        </form>
                        <Select
                            value={filters.type || 'all'}
                            onValueChange={(value) =>
                                updateFilter(
                                    'type',
                                    value === 'all' ? '' : value,
                                )
                            }
                        >
                            <SelectTrigger
                                aria-label="Filter jenis tool"
                                className="w-35"
                            >
                                <SelectValue placeholder="Jenis tool" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Semua Jenis</SelectItem>
                                <SelectItem value="alat">
                                    Alat Praktik
                                </SelectItem>
                                <SelectItem value="bahan">
                                    Bahan Habis
                                </SelectItem>
                            </SelectContent>
                        </Select>
                        <Select
                            value={filters.availability || 'all'}
                            onValueChange={(value) =>
                                updateFilter(
                                    'availability',
                                    value === 'all' ? '' : value,
                                )
                            }
                        >
                            <SelectTrigger
                                aria-label="Filter ketersediaan"
                                className="w-37.5"
                            >
                                <SelectValue placeholder="Ketersediaan" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    Semua Status
                                </SelectItem>
                                <SelectItem value="available">
                                    Tersedia
                                </SelectItem>
                                <SelectItem value="empty">
                                    Sedang Kosong
                                </SelectItem>
                            </SelectContent>
                        </Select>
                        <Select
                            value={filters.sort || 'name'}
                            onValueChange={(value) =>
                                updateFilter('sort', value)
                            }
                        >
                            <SelectTrigger
                                aria-label="Urutkan tool"
                                className="w-37.5"
                            >
                                <SelectValue placeholder="Urutkan" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="name">Nama (A-Z)</SelectItem>
                                <SelectItem value="stock">
                                    Stok Terbanyak
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </CardContent>
                </Card>

                {items.data.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {items.data.map((tool) => (
                            <ToolCard key={tool.id} tool={tool} />
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="py-12 text-center text-muted-foreground">
                            Peralatan tidak ditemukan dengan kriteria pencarian
                            saat ini.
                        </CardContent>
                    </Card>
                )}

                <Pagination links={items.links} />
            </div>
        </>
    );
}

ToolsIndex.layout = {
    breadcrumbs: [{ title: 'Katalog Peralatan Praktik', href: '/tools' }],
};
