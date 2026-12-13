import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Boxes,
    Check,
    CheckCircle,
    LogIn,
    Package,
    Plus,
    Search,
    ShoppingBag,
    Sparkles,
    Wrench,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import BorrowCartSheet from '@/components/borrow-cart-sheet';
import BorrowingSuspensionNotice from '@/components/borrowing-suspension-notice';
import ItemImagePlaceholder from '@/components/item-image-placeholder';
import type { Tool } from '@/components/tool-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { CartProvider, useCart } from '@/context/cart-context';
import { login, register } from '@/routes';
import type { BorrowingSuspension } from '@/types/auth';

type Props = {
    tools: Tool[];
    stats: {
        totalTools: number;
        availableCount: number;
        transactionsCount: number;
    };
};

function WelcomeContent({ tools, stats }: Props) {
    const { auth, borrowingSuspension } = usePage<{
        auth: { user: { role: string; name: string } | null };
        borrowingSuspension: BorrowingSuspension;
    }>().props;
    const isAdmin = auth.user?.role === 'admin';
    const isLoggedIn = !!auth.user;

    const {
        items: cartItems,
        addItem,
        totalCount,
        setIsOpen: setCartOpen,
    } = useCart();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<
        'all' | 'alat' | 'bahan'
    >('all');
    const [onlyAvailable, setOnlyAvailable] = useState(false);
    const [loginPromptOpen, setLoginPromptOpen] = useState(false);

    // Filter tools dynamically based on search and category
    const filteredTools = useMemo(() => {
        return tools.filter((tool) => {
            const matchesSearch =
                tool.item_name
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                tool.item_code
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase());

            const matchesCategory =
                selectedCategory === 'all' ||
                tool.item_type === selectedCategory;

            const matchesAvailability =
                !onlyAvailable || tool.available_stock > 0;

            return matchesSearch && matchesCategory && matchesAvailability;
        });
    }, [tools, searchQuery, selectedCategory, onlyAvailable]);

    const handleBorrowClick = (tool: Tool) => {
        if (borrowingSuspension.active) {
            return;
        }

        if (!isLoggedIn) {
            setLoginPromptOpen(true);
            return;
        }

        if (isAdmin) {
            // Admin diarahkan ke dashboard atau manajemen transaksi
            window.location.href = '/dashboard';
            return;
        }

        addItem(tool, 1);
    };

    return (
        <div className="flex min-h-screen flex-col bg-muted/20">
            <Head title="Peminjaman Alat Laboratorium TKJ" />

            {/* Header / Navbar */}
            <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary p-2 text-primary-foreground">
                            <Boxes className="size-5" />
                        </div>
                        <div>
                            <span className="text-base font-bold tracking-tight sm:text-lg">
                                LabTools TKJ
                            </span>
                            <span className="ml-2 hidden border-l pl-2 text-xs text-muted-foreground sm:inline-block">
                                SMK Jurusan Teknik Komputer &amp; Jaringan
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        {isLoggedIn && !isAdmin && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="relative gap-2 font-medium"
                                onClick={() => setCartOpen(true)}
                            >
                                <ShoppingBag className="size-4 text-primary" />
                                <span className="hidden sm:inline">
                                    Keranjang Pinjam
                                </span>
                                {totalCount > 0 && (
                                    <Badge
                                        variant="default"
                                        className="ml-1 flex size-5 items-center justify-center rounded-full p-0 text-xs"
                                    >
                                        {totalCount}
                                    </Badge>
                                )}
                            </Button>
                        )}

                        {!isLoggedIn && (
                            <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="hidden sm:inline-flex"
                            >
                                <Link href={register()}>Daftar Akun</Link>
                            </Button>
                        )}

                        <Button
                            asChild
                            variant={isLoggedIn ? 'secondary' : 'default'}
                            size="sm"
                        >
                            <Link
                                href={
                                    isLoggedIn
                                        ? isAdmin
                                            ? '/dashboard'
                                            : '/tools'
                                        : login()
                                }
                            >
                                {isLoggedIn ? (
                                    isAdmin ? (
                                        'Ruangan Admin'
                                    ) : (
                                        'Portal Siswa'
                                    )
                                ) : (
                                    <>
                                        <LogIn className="size-4" />
                                        Masuk / Login
                                    </>
                                )}
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-4 py-8 sm:px-6">
                <BorrowingSuspensionNotice />

                {/* Hero Section */}
                <section className="relative overflow-hidden rounded-2xl border bg-linear-to-b from-primary/10 via-background to-background p-6 shadow-xs sm:p-10">
                    <div className="max-w-3xl space-y-4">
                        <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-primary shadow-xs">
                            <Sparkles className="size-3.5" />
                            Sistem Cerdas Berbasis Algoritma Apriori
                        </div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                            Pilih &amp; Pinjam Alat Praktikum Laboratorium
                            Komputer &amp; Jaringan.
                        </h1>
                        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Cari peralatan atau bahan habis pakai seperti di
                            aplikasi e-commerce, dapatkan rekomendasi cerdas
                            bundle alat pendukung, lalu ajukan peminjaman secara
                            instan.
                        </p>

                        {/* Search Input Langsung di Hero */}
                        <div className="max-w-xl pt-2">
                            <div className="relative flex items-center">
                                <Search className="absolute left-3.5 size-5 text-muted-foreground" />
                                <Input
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Ketik nama alat (cth: Crimping, Router, Kabel UTP, Splicer)..."
                                    className="rounded-xl border-primary/30 bg-background py-6 pr-4 pl-11 text-base shadow-xs focus-visible:border-primary"
                                />
                                {searchQuery && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="absolute right-2 text-xs"
                                        onClick={() => setSearchQuery('')}
                                    >
                                        Hapus
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Statistik Singkat */}
                        <div className="grid grid-cols-3 gap-3 border-t border-border/60 pt-4 sm:max-w-lg">
                            <div>
                                <p className="text-xl font-bold text-foreground sm:text-2xl">
                                    {stats.totalTools}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Total Inventaris
                                </p>
                            </div>
                            <div>
                                <p className="text-xl font-bold text-emerald-600 sm:text-2xl dark:text-emerald-400">
                                    {stats.availableCount}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Siap Dipinjam
                                </p>
                            </div>
                            <div>
                                <p className="text-xl font-bold text-primary sm:text-2xl">
                                    {stats.transactionsCount}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Sesi Praktikum
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filter & Kontrol Katalog */}
                <section className="space-y-6">
                    <div className="flex flex-col gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">
                                Katalog Peralatan Praktikum
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Pilih peralatan yang Anda perlukan untuk sesi
                                praktikum hari ini.
                            </p>
                        </div>

                        {/* Filter Tabs */}
                        <div className="flex flex-wrap items-center gap-2">
                            <Button
                                variant={
                                    selectedCategory === 'all'
                                        ? 'default'
                                        : 'outline'
                                }
                                size="sm"
                                onClick={() => setSelectedCategory('all')}
                            >
                                Semua Item ({tools.length})
                            </Button>
                            <Button
                                variant={
                                    selectedCategory === 'alat'
                                        ? 'default'
                                        : 'outline'
                                }
                                size="sm"
                                onClick={() => setSelectedCategory('alat')}
                            >
                                <Wrench className="mr-1 size-3.5" />
                                Alat Praktik
                            </Button>
                            <Button
                                variant={
                                    selectedCategory === 'bahan'
                                        ? 'default'
                                        : 'outline'
                                }
                                size="sm"
                                onClick={() => setSelectedCategory('bahan')}
                            >
                                <Package className="mr-1 size-3.5" />
                                Bahan Habis Pakai
                            </Button>
                            <Button
                                variant={onlyAvailable ? 'secondary' : 'ghost'}
                                size="sm"
                                className="text-xs"
                                onClick={() => setOnlyAvailable(!onlyAvailable)}
                            >
                                <CheckCircle
                                    className={`mr-1 size-3.5 ${onlyAvailable ? 'text-emerald-600' : 'text-muted-foreground'}`}
                                />
                                Hanya Tersedia
                            </Button>
                        </div>
                    </div>

                    {/* Grid Daftar Peralatan */}
                    {filteredTools.length > 0 ? (
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {filteredTools.map((tool) => {
                                const inCart = cartItems.some(
                                    (i) => i.tool.id === tool.id,
                                );
                                const isAvailable = tool.available_stock > 0;

                                return (
                                    <Card
                                        key={tool.id}
                                        className="group flex flex-col overflow-hidden pt-0 transition-all duration-200 hover:border-primary/40 hover:shadow-md"
                                    >
                                        <ItemImagePlaceholder
                                            src={tool.image_url}
                                            alt={tool.item_name}
                                            itemType={tool.item_type}
                                            itemCode={tool.item_code}
                                            variant="card"
                                        />
                                        <CardHeader className="pb-3">
                                            <div className="flex items-start justify-between gap-2">
                                                <Badge
                                                    variant={
                                                        tool.item_type ===
                                                        'alat'
                                                            ? 'outline'
                                                            : 'secondary'
                                                    }
                                                    className="text-[11px] capitalize"
                                                >
                                                    {tool.item_type}
                                                </Badge>
                                                <Badge
                                                    variant={
                                                        isAvailable
                                                            ? 'default'
                                                            : 'destructive'
                                                    }
                                                    className={`text-[11px] font-semibold ${isAvailable ? 'bg-emerald-600 text-white hover:bg-emerald-600' : ''}`}
                                                >
                                                    {isAvailable
                                                        ? `${tool.available_stock} ${tool.item_unit} Tersedia`
                                                        : 'Habis Dipinjam'}
                                                </Badge>
                                            </div>
                                            <CardTitle className="mt-2 line-clamp-1 text-base font-bold tracking-tight transition-colors group-hover:text-primary">
                                                {tool.item_name}
                                            </CardTitle>
                                            <CardDescription className="text-xs">
                                                Kode: {tool.item_code}
                                            </CardDescription>
                                        </CardHeader>

                                        <CardContent className="flex-1 space-y-2 pb-3">
                                            {tool.description ? (
                                                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                                    {tool.description}
                                                </p>
                                            ) : (
                                                <p className="text-xs text-muted-foreground italic">
                                                    Peralatan standar praktikum
                                                    komputer &amp; jaringan.
                                                </p>
                                            )}

                                            <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/40 p-2 text-[11px]">
                                                <div>
                                                    <span className="text-muted-foreground">
                                                        Total Stok:{' '}
                                                    </span>
                                                    <span className="font-semibold">
                                                        {tool.item_stock}{' '}
                                                        {tool.item_unit}
                                                    </span>
                                                </div>
                                                <div>
                                                    <span className="text-muted-foreground">
                                                        Dipinjam:{' '}
                                                    </span>
                                                    <span className="font-semibold">
                                                        {tool.borrowed_stock}{' '}
                                                        {tool.item_unit}
                                                    </span>
                                                </div>
                                            </div>
                                        </CardContent>

                                        <CardFooter className="flex gap-2 pt-0">
                                            <Button
                                                type="button"
                                                size="sm"
                                                className="flex-1 gap-1.5 text-xs font-semibold"
                                                disabled={
                                                    !isAvailable ||
                                                    borrowingSuspension.active
                                                }
                                                variant={
                                                    inCart
                                                        ? 'secondary'
                                                        : 'default'
                                                }
                                                onClick={() =>
                                                    handleBorrowClick(tool)
                                                }
                                            >
                                                {borrowingSuspension.active ? (
                                                    <>Peminjaman Dibekukan</>
                                                ) : inCart ? (
                                                    <>
                                                        <Check className="size-3.5 text-emerald-600" />
                                                        Di Keranjang
                                                    </>
                                                ) : (
                                                    <>
                                                        <Plus className="size-3.5" />
                                                        + Pinjam Alat
                                                    </>
                                                )}
                                            </Button>
                                            <Button
                                                asChild
                                                size="sm"
                                                variant="outline"
                                                className="px-2.5"
                                            >
                                                <Link
                                                    href={
                                                        isLoggedIn && !isAdmin
                                                            ? `/tools/${tool.id}`
                                                            : login()
                                                    }
                                                    title="Lihat detail & rekomendasi Apriori"
                                                >
                                                    <ArrowRight className="size-4" />
                                                </Link>
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="space-y-3 rounded-xl border border-dashed p-12 text-center">
                            <Package className="mx-auto size-10 stroke-1 text-muted-foreground" />
                            <p className="text-base font-semibold">
                                Tidak ada peralatan yang sesuai
                            </p>
                            <p className="mx-auto max-w-sm text-xs text-muted-foreground">
                                Coba ubah kata kunci pencarian atau reset filter
                                kategori untuk melihat peralatan lainnya.
                            </p>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('all');
                                    setOnlyAvailable(false);
                                }}
                            >
                                Reset Pencarian
                            </Button>
                        </div>
                    )}
                </section>

                {/* Banner Edukasi Rekomendasi Apriori & Cara Kerja */}
                <section className="space-y-6 rounded-2xl border bg-card p-6 sm:p-8">
                    <div className="flex items-center gap-2">
                        <Sparkles className="size-5 text-primary" />
                        <h3 className="text-lg font-bold">
                            Cara Kerja Peminjaman Alat Praktikum
                        </h3>
                    </div>

                    <div className="grid gap-4 text-xs sm:grid-cols-3">
                        <div className="space-y-2 rounded-xl border p-4">
                            <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                                1
                            </div>
                            <p className="text-sm font-semibold text-foreground">
                                Pilih Alat &amp; Masukkan Keranjang
                            </p>
                            <p className="text-muted-foreground">
                                Pilih beberapa alat praktikum sekaligus. Sistem
                                Apriori akan memberikan saran perlengkapan
                                pendukung secara otomatis.
                            </p>
                        </div>

                        <div className="space-y-2 rounded-xl border p-4">
                            <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                                2
                            </div>
                            <p className="text-sm font-semibold text-foreground">
                                Verifikasi oleh Admin Laboran
                            </p>
                            <p className="text-muted-foreground">
                                Ajukan peminjaman dengan mengisi tanggal kembali
                                dan keperluan praktikum. Admin akan memeriksa
                                dan menyetujui pengajuan Anda.
                            </p>
                        </div>

                        <div className="space-y-2 rounded-xl border p-4">
                            <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                                3
                            </div>
                            <p className="text-sm font-semibold text-foreground">
                                Kembalikan &amp; Cek Kondisi
                            </p>
                            <p className="text-muted-foreground">
                                Setelah selesai praktikum, serahkan alat ke
                                laboratorium. Admin mengonfirmasi pengembalian
                                dan mencatat kondisi alat untuk jadwal
                                perawatan.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Floating Cart Button di Pojok Kanan Bawah untuk Pengguna */}
            {isLoggedIn && !isAdmin && totalCount > 0 && (
                <div className="fixed right-6 bottom-6 z-50">
                    <Button
                        size="lg"
                        className="gap-2 rounded-full bg-primary px-5 py-6 font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
                        onClick={() => setCartOpen(true)}
                    >
                        <ShoppingBag className="size-5" />
                        <span>Keranjang Pinjam</span>
                        <Badge
                            variant="secondary"
                            className="rounded-full px-2 py-0.5 text-xs"
                        >
                            {totalCount} Item
                        </Badge>
                    </Button>
                </div>
            )}

            {/* Dialog Ajakan Login Jika Pengunjung Belum Login */}
            <Dialog open={loginPromptOpen} onOpenChange={setLoginPromptOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <LogIn className="size-5 text-primary" />
                            Login Diperlukan untuk Meminjam
                        </DialogTitle>
                        <DialogDescription className="pt-2 text-xs leading-relaxed">
                            Untuk mengajukan peminjaman alat praktikum
                            laboratorium komputer &amp; jaringan, Anda harus
                            masuk menggunakan akun siswa atau guru Anda.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-1 rounded-lg bg-muted/40 p-3 text-xs">
                        <p className="font-semibold">Akun Uji Coba Cepat:</p>
                        <p className="text-muted-foreground">
                            Email Siswa:{' '}
                            <code className="font-mono text-foreground">
                                siswa@email.com
                            </code>
                        </p>
                        <p className="text-muted-foreground">
                            Password:{' '}
                            <code className="font-mono text-foreground">
                                password
                            </code>
                        </p>
                    </div>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button
                            variant="outline"
                            onClick={() => setLoginPromptOpen(false)}
                        >
                            Nanti Saja
                        </Button>
                        <Button asChild variant="secondary">
                            <Link href={register()}>Daftar Akun</Link>
                        </Button>
                        <Button asChild>
                            <Link href={login()}>Masuk Sekarang</Link>
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Footer */}
            <footer className="mt-12 border-t bg-background py-6 text-center text-xs text-muted-foreground">
                <div className="mx-auto max-w-7xl px-4">
                    Laboratorium Teknik Komputer dan Jaringan SMK • Sistem
                    Manajemen Prediktif &amp; Perawatan Inventaris
                </div>
            </footer>

            {/* Cart Drawer yang Selalu Siap */}
            <BorrowCartSheet />
        </div>
    );
}

export default function Welcome(props: Props) {
    return (
        <CartProvider>
            <WelcomeContent {...props} />
        </CartProvider>
    );
}
