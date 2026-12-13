import { Head, Link, router } from '@inertiajs/react';
import {
    Boxes,
    CheckCircle,
    Clock,
    Sparkles,
    TrendingUp,
    UserCheck,
    Users,
    Wrench,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

type Props = {
    stats: {
        total_items: number;
        total_stock: number;
        pending_verifications: number;
        active_loans: number;
        returned_loans: number;
        items_maintenance: number;
        apriori_rules_count: number;
        total_users: number;
        pending_users: number;
    };
    pendingUsers: Array<{
        id: number;
        name: string;
        nomor_induk: string;
        email: string;
        role: 'siswa' | 'guru' | 'admin';
        created_at: string;
    }>;
    pendingTransactions: Array<{
        id: number;
        transaction_code: string;
        transaction_date: string;
        purpose: string | null;
        user?: { name: string; nomor_induk: string };
        details: Array<{
            id: number;
            quantity: number;
            item?: { item_name: string; item_unit: string };
        }>;
    }>;
    activeTransactions: Array<{
        id: number;
        transaction_code: string;
        return_date: string | null;
        user?: { name: string };
        details: Array<{
            id: number;
            quantity: number;
            item?: { item_name: string; item_unit: string };
        }>;
    }>;
    insights: {
        high_wear_items: Array<{
            id: number;
            item_name: string;
            item_code: string;
            item_stock: number;
            total_borrowed_count: number;
            condition: string;
        }>;
        rule_insights: Array<{
            description: string;
            support: number;
            confidence: number;
            lift: number;
            risk: string;
            maintenance_action: string;
        }>;
    };
};

export default function Dashboard({
    stats,
    pendingTransactions,
    activeTransactions: _activeTransactions,
    pendingUsers,
    insights,
}: Props) {
    const handleQuickApprove = (txId: number) => {
        router.post(
            `/transactions/${txId}/approve`,
            {},
            { preserveScroll: true },
        );
    };

    const handleQuickVerifyUser = (userId: number) => {
        router.post(`/users/${userId}/verify`, {}, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Admin Dashboard - Lab TKJ" />
            <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Ruangan Admin Laboratorium TKJ
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Pusat kendali inventaris, verifikasi peminjaman alat
                            praktikum, dan analisis prediktif Apriori.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button asChild variant="outline" size="sm">
                            <Link href="/users">
                                <Users className="mr-1.5 size-4" />
                                Daftar Pengguna ({stats.total_users})
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/apriori-rules">
                                <Sparkles className="mr-1.5 size-4 text-primary" />
                                Algoritma Apriori ({stats.apriori_rules_count}{' '}
                                Rules)
                            </Link>
                        </Button>
                        <Button asChild size="sm">
                            <Link href="/transactions">Kelola Transaksi</Link>
                        </Button>
                    </div>
                </div>

                {/* Banner Peringatan Verifikasi Akun Pengguna Baru jika ada */}
                {stats.pending_users > 0 && (
                    <div className="flex flex-col gap-3 rounded-xl border border-blue-300 bg-blue-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-blue-900/60 dark:bg-blue-950/20">
                        <div className="flex items-center gap-3">
                            <UserCheck className="size-6 shrink-0 text-blue-600 dark:text-blue-400" />
                            <div>
                                <p className="font-semibold text-blue-900 dark:text-blue-200">
                                    {stats.pending_users} Akun Baru Menunggu
                                    Verifikasi Admin
                                </p>
                                <p className="text-xs text-blue-700 dark:text-blue-400">
                                    Pengguna baru telah mendaftar melalui form
                                    registrasi dan membutuhkan persetujuan Anda
                                    sebelum dapat login.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            {pendingUsers.slice(0, 2).map((u) => (
                                <Button
                                    key={u.id}
                                    size="sm"
                                    variant="outline"
                                    className="border-blue-300 bg-white text-xs text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300"
                                    onClick={() => handleQuickVerifyUser(u.id)}
                                >
                                    <CheckCircle className="mr-1 size-3.5" />
                                    Verifikasi {u.name}
                                </Button>
                            ))}
                            <Button
                                asChild
                                size="sm"
                                className="bg-blue-600 text-white hover:bg-blue-700"
                            >
                                <Link href="/users?status=pending">
                                    Kelola Pengguna
                                </Link>
                            </Button>
                        </div>
                    </div>
                )}

                {/* Banner Peringatan Verifikasi Tertunda jika ada */}
                {stats.pending_verifications > 0 && (
                    <div className="flex items-center justify-between rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
                        <div className="flex items-center gap-3">
                            <Clock className="size-6 text-amber-600 dark:text-amber-400" />
                            <div>
                                <p className="font-semibold text-amber-900 dark:text-amber-200">
                                    {stats.pending_verifications} Pengajuan
                                    Peminjaman Menunggu Verifikasi
                                </p>
                                <p className="text-xs text-amber-700 dark:text-amber-400">
                                    Siswa telah mengajukan peminjaman alat
                                    praktikum. Mohon verifikasi agar status
                                    berubah menjadi &quot;Dipinjam&quot;.
                                </p>
                            </div>
                        </div>
                        <Button
                            asChild
                            size="sm"
                            className="bg-amber-600 text-white hover:bg-amber-700"
                        >
                            <Link href="/transactions?status=menunggu_verifikasi">
                                Verifikasi Sekarang
                            </Link>
                        </Button>
                    </div>
                )}

                {/* KPI Metrics Grid */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-xs font-medium text-muted-foreground">
                                Total Inventaris Alat &amp; Bahan
                            </CardTitle>
                            <Boxes className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.total_items} Jenis
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Total fisik: {stats.total_stock} unit/pcs
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-xs font-medium text-muted-foreground">
                                Pengajuan Menunggu Verifikasi
                            </CardTitle>
                            <Clock className="size-4 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-amber-600">
                                {stats.pending_verifications}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Membutuhkan persetujuan admin
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-xs font-medium text-muted-foreground">
                                Alat Sedang Dipinjam
                            </CardTitle>
                            <TrendingUp className="size-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">
                                {stats.active_loans} Sesi
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {stats.returned_loans} transaksi telah
                                dikembalikan
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-xs font-medium text-muted-foreground">
                                Aturan Asosiasi Apriori
                            </CardTitle>
                            <Sparkles className="size-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-primary">
                                {stats.apriori_rules_count} Rules
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Pola peminjaman &amp; rekomendasi cerdas
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Antrean Verifikasi Peminjaman */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2 text-base">
                                        <Clock className="size-4 text-amber-500" />
                                        Antrean Verifikasi Peminjaman
                                    </CardTitle>
                                    <CardDescription className="text-xs">
                                        Pengajuan terbaru dari siswa yang perlu
                                        diperiksa
                                    </CardDescription>
                                </div>
                                <Button asChild variant="ghost" size="sm">
                                    <Link href="/transactions?status=menunggu_verifikasi">
                                        Lihat Semua
                                    </Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {pendingTransactions.length > 0 ? (
                                pendingTransactions.map((tx) => (
                                    <div
                                        key={tx.id}
                                        className="flex flex-col gap-2 rounded-lg border p-3 text-xs sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-foreground">
                                                    {tx.user?.name}
                                                </span>
                                                <span className="text-muted-foreground">
                                                    ({tx.user?.nomor_induk})
                                                </span>
                                            </div>
                                            <p className="line-clamp-1 text-muted-foreground italic">
                                                {tx.purpose || 'Praktikum TKJ'}
                                            </p>
                                            <div className="flex flex-wrap gap-1 pt-1">
                                                {tx.details.map((d) => (
                                                    <Badge
                                                        key={d.id}
                                                        variant="secondary"
                                                        className="text-[10px]"
                                                    >
                                                        {d.item?.item_name} (
                                                        {d.quantity})
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                        <Button
                                            size="sm"
                                            className="h-8 shrink-0 gap-1 bg-emerald-600 text-white hover:bg-emerald-700"
                                            onClick={() =>
                                                handleQuickApprove(tx.id)
                                            }
                                        >
                                            <CheckCircle className="size-3.5" />
                                            Setujui
                                        </Button>
                                    </div>
                                ))
                            ) : (
                                <p className="py-6 text-center text-xs text-muted-foreground">
                                    Tidak ada antrean verifikasi saat ini.
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Prediktif Ketersediaan & Pola Apriori */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2 text-base">
                                        <Sparkles className="size-4 text-primary" />
                                        Prediktif Ketersediaan &amp; Perawatan
                                    </CardTitle>
                                    <CardDescription className="text-xs">
                                        Insight pola peminjaman bersamaan dan
                                        estimasi keausan alat
                                    </CardDescription>
                                </div>
                                <Button asChild variant="ghost" size="sm">
                                    <Link href="/apriori-rules">
                                        Lihat Detail Rules
                                    </Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {insights.rule_insights
                                .slice(0, 3)
                                .map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="space-y-1.5 rounded-lg border bg-muted/20 p-3 text-xs"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold text-foreground">
                                                Asosiasi Pola #{idx + 1}
                                            </span>
                                            <Badge
                                                variant="outline"
                                                className="text-[10px] text-primary"
                                            >
                                                Confidence: {item.confidence}% ·
                                                Lift: {item.lift}
                                            </Badge>
                                        </div>
                                        <p className="text-muted-foreground">
                                            {item.description}
                                        </p>
                                        <div className="flex items-center gap-1.5 pt-1 text-[11px] text-amber-700 dark:text-amber-400">
                                            <Wrench className="size-3 shrink-0" />
                                            <span>
                                                Rekomendasi Lab:{' '}
                                                {item.maintenance_action}
                                            </span>
                                        </div>
                                    </div>
                                ))}

                            {/* Alat dengan frekuensi pemakaian tertinggi */}
                            <div className="rounded-lg border p-3">
                                <p className="mb-2 text-xs font-semibold">
                                    Top Frekuensi Pemakaian (Prioritas
                                    Perawatan):
                                </p>
                                <div className="space-y-1.5">
                                    {insights.high_wear_items
                                        .slice(0, 3)
                                        .map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex items-center justify-between text-xs text-muted-foreground"
                                            >
                                                <span className="truncate font-medium text-foreground">
                                                    {item.item_name}
                                                </span>
                                                <Badge
                                                    variant="secondary"
                                                    className="text-[10px]"
                                                >
                                                    {item.total_borrowed_count}{' '}
                                                    Kali Dipinjam
                                                </Badge>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: 'Admin Dashboard', href: '/dashboard' }],
};
