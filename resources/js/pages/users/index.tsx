import { Head, router, usePage } from '@inertiajs/react';
import {
    CheckCircle,
    CheckCircle2,
    Clock,
    Search,
    ShieldCheck,
    Trash2,
    Users,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Pagination } from '@/components/crud-page';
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

type ManagedUser = {
    id: number;
    name: string;
    nomor_induk: string;
    email: string;
    role: 'admin' | 'siswa' | 'guru';
    account_status: 'pending' | 'verified' | 'rejected';
    verified_at: string | null;
    rejection_reason: string | null;
    transactions_count: number;
    created_at: string;
    verifier?: {
        id: number;
        name: string;
    } | null;
};

type Props = {
    users: {
        data: ManagedUser[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    filters: {
        status: string;
        role: string;
        search: string;
    };
    counts: {
        all: number;
        pending: number;
        verified: number;
        rejected: number;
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

export default function UsersIndex({ users, filters, counts }: Props) {
    const { auth, flash } = usePage<{
        auth: { user: { id: number } };
        flash?: { success?: string; error?: string };
    }>().props;

    const [search, setSearch] = useState(filters.search || '');
    const [rejectModalUser, setRejectModalUser] = useState<ManagedUser | null>(
        null,
    );
    const [rejectionReason, setRejectionReason] = useState('');
    const [deleteModalUser, setDeleteModalUser] = useState<ManagedUser | null>(
        null,
    );
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFilterStatus = (status: string) => {
        router.get(
            '/users',
            { ...filters, search, status },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleFilterRole = (role: string) => {
        router.get(
            '/users',
            { ...filters, search, role },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/users',
            { ...filters, search },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleVerify = (user: ManagedUser) => {
        router.post(`/users/${user.id}/verify`, {}, { preserveScroll: true });
    };

    const handleRoleChange = (
        user: ManagedUser,
        newRole: 'siswa' | 'guru' | 'admin',
    ) => {
        if (newRole === user.role) return;
        router.patch(
            `/users/${user.id}/role`,
            { role: newRole },
            { preserveScroll: true },
        );
    };

    const handleRejectSubmit = () => {
        if (!rejectModalUser) return;
        setIsProcessing(true);
        router.post(
            `/users/${rejectModalUser.id}/reject`,
            { rejection_reason: rejectionReason },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setRejectModalUser(null);
                    setRejectionReason('');
                },
                onFinish: () => setIsProcessing(false),
            },
        );
    };

    const handleDeleteConfirm = () => {
        if (!deleteModalUser) return;
        setIsProcessing(true);
        router.delete(`/users/${deleteModalUser.id}`, {
            preserveScroll: true,
            onSuccess: () => setDeleteModalUser(null),
            onFinish: () => setIsProcessing(false),
        });
    };

    const getStatusBadge = (status: ManagedUser['account_status']) => {
        switch (status) {
            case 'pending':
                return (
                    <Badge
                        variant="outline"
                        className="gap-1 border-amber-500 bg-amber-50/50 text-amber-600 dark:bg-amber-950/20"
                    >
                        <Clock className="size-3.5" />
                        Menunggu Verifikasi
                    </Badge>
                );
            case 'verified':
                return (
                    <Badge
                        variant="outline"
                        className="gap-1 border-emerald-500 bg-emerald-50/50 text-emerald-600 dark:bg-emerald-950/20"
                    >
                        <CheckCircle2 className="size-3.5" />
                        Terverifikasi
                    </Badge>
                );
            case 'rejected':
                return (
                    <Badge
                        variant="outline"
                        className="gap-1 border-destructive bg-destructive/10 text-destructive"
                    >
                        <XCircle className="size-3.5" />
                        Ditolak
                    </Badge>
                );
        }
    };

    const statusTabs = [
        { key: 'all', label: 'Semua', count: counts.all },
        {
            key: 'pending',
            label: 'Menunggu Verifikasi',
            count: counts.pending,
        },
        { key: 'verified', label: 'Terverifikasi', count: counts.verified },
        { key: 'rejected', label: 'Ditolak', count: counts.rejected },
    ];

    return (
        <>
            <Head title="Daftar & Verifikasi Pengguna - Lab TKJ" />

            <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Daftar &amp; Verifikasi Pengguna
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Kelola akun siswa, guru, dan laboran serta
                            verifikasi pendaftaran akun baru.
                        </p>
                    </div>
                </div>

                {/* Flash Feedback */}
                {flash?.success && (
                    <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
                        <CheckCircle2 className="size-4 shrink-0" />
                        <span>{flash.success}</span>
                    </div>
                )}

                {flash?.error && (
                    <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive">
                        <XCircle className="size-4 shrink-0" />
                        <span>{flash.error}</span>
                    </div>
                )}

                {/* Status Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                    {statusTabs.map((tab) => {
                        const isActive = filters.status === tab.key;
                        return (
                            <Button
                                key={tab.key}
                                variant={isActive ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => handleFilterStatus(tab.key)}
                                className="gap-2 rounded-lg text-xs"
                            >
                                <span>{tab.label}</span>
                                <Badge
                                    variant={isActive ? 'secondary' : 'outline'}
                                    className={`px-1.5 py-0 text-[10px] ${
                                        tab.key === 'pending' &&
                                        tab.count > 0 &&
                                        !isActive
                                            ? 'border-amber-500 text-amber-600'
                                            : ''
                                    }`}
                                >
                                    {tab.count}
                                </Badge>
                            </Button>
                        );
                    })}
                </div>

                {/* Search & Role Filter */}
                <Card>
                    <CardContent className="pt-6">
                        <form
                            onSubmit={handleSearch}
                            className="flex flex-col gap-3 sm:flex-row sm:items-center"
                        >
                            <div className="relative flex-1">
                                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Cari nama pengguna, NIS/NIP, atau email..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-9 text-sm"
                                />
                            </div>
                            <Select
                                value={filters.role || 'all'}
                                onValueChange={handleFilterRole}
                            >
                                <SelectTrigger className="w-full sm:w-44">
                                    <SelectValue placeholder="Filter Peran" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">
                                        Semua Peran
                                    </SelectItem>
                                    <SelectItem value="siswa">Siswa</SelectItem>
                                    <SelectItem value="guru">Guru</SelectItem>
                                    <SelectItem value="admin">Admin</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button type="submit" size="sm">
                                Cari
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Users Table */}
                <Card className="overflow-hidden">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="min-w-[210px]">
                                        Pengguna
                                    </TableHead>
                                    <TableHead className="w-[130px]">
                                        NIS / NIP
                                    </TableHead>
                                    <TableHead className="w-[140px]">
                                        Peran
                                    </TableHead>
                                    <TableHead className="min-w-[180px]">
                                        Status Verifikasi
                                    </TableHead>
                                    <TableHead className="w-[110px]">
                                        Peminjaman
                                    </TableHead>
                                    <TableHead className="w-[120px]">
                                        Terdaftar
                                    </TableHead>
                                    <TableHead className="min-w-[200px] text-right">
                                        Aksi
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.data.length > 0 ? (
                                    users.data.map((u) => {
                                        const isSelf = u.id === auth.user.id;
                                        return (
                                            <TableRow key={u.id}>
                                                <TableCell className="align-top whitespace-normal">
                                                    <div className="space-y-0.5">
                                                        <div className="flex items-center gap-1.5 font-semibold text-foreground">
                                                            <span>
                                                                {u.name}
                                                            </span>
                                                            {isSelf && (
                                                                <Badge
                                                                    variant="secondary"
                                                                    className="text-[10px]"
                                                                >
                                                                    Anda
                                                                </Badge>
                                                            )}
                                                        </div>
                                                        <p className="text-xs text-muted-foreground">
                                                            {u.email}
                                                        </p>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="align-top font-mono text-xs font-medium">
                                                    {u.nomor_induk}
                                                </TableCell>
                                                <TableCell className="align-top">
                                                    {isSelf ? (
                                                        <Badge
                                                            variant="outline"
                                                            className="gap-1 capitalize"
                                                        >
                                                            <ShieldCheck className="size-3 text-primary" />
                                                            {u.role}
                                                        </Badge>
                                                    ) : (
                                                        <Select
                                                            value={u.role}
                                                            onValueChange={(
                                                                val,
                                                            ) =>
                                                                handleRoleChange(
                                                                    u,
                                                                    val as
                                                                        | 'siswa'
                                                                        | 'guru'
                                                                        | 'admin',
                                                                )
                                                            }
                                                        >
                                                            <SelectTrigger className="h-8 w-28 text-xs capitalize">
                                                                <SelectValue />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectItem value="siswa">
                                                                    Siswa
                                                                </SelectItem>
                                                                <SelectItem value="guru">
                                                                    Guru
                                                                </SelectItem>
                                                                <SelectItem value="admin">
                                                                    Admin
                                                                </SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    )}
                                                </TableCell>
                                                <TableCell className="align-top whitespace-normal">
                                                    <div className="space-y-1">
                                                        {getStatusBadge(
                                                            u.account_status,
                                                        )}
                                                        {u.account_status ===
                                                            'verified' &&
                                                            u.verified_at && (
                                                                <p className="text-[11px] text-muted-foreground">
                                                                    Diverifikasi{' '}
                                                                    {formatDate(
                                                                        u.verified_at,
                                                                    )}
                                                                    {u.verifier
                                                                        ? ` oleh ${u.verifier.name}`
                                                                        : ''}
                                                                </p>
                                                            )}
                                                        {u.account_status ===
                                                            'rejected' &&
                                                            u.rejection_reason && (
                                                                <p className="text-[11px] text-destructive">
                                                                    Alasan:{' '}
                                                                    {
                                                                        u.rejection_reason
                                                                    }
                                                                </p>
                                                            )}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="align-top text-xs">
                                                    <Badge variant="secondary">
                                                        {u.transactions_count}{' '}
                                                        trx
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="align-top text-xs text-muted-foreground">
                                                    {formatDate(u.created_at)}
                                                </TableCell>
                                                <TableCell className="text-right align-top">
                                                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                                                        {u.account_status !==
                                                            'verified' && (
                                                            <Button
                                                                size="sm"
                                                                className="h-7 gap-1 bg-emerald-600 text-xs text-white hover:bg-emerald-700"
                                                                onClick={() =>
                                                                    handleVerify(
                                                                        u,
                                                                    )
                                                                }
                                                            >
                                                                <CheckCircle className="size-3.5" />
                                                                Verifikasi
                                                            </Button>
                                                        )}
                                                        {u.account_status !==
                                                            'rejected' &&
                                                            !isSelf && (
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    className="h-7 gap-1 border-destructive/40 text-xs text-destructive hover:bg-destructive/10"
                                                                    onClick={() =>
                                                                        setRejectModalUser(
                                                                            u,
                                                                        )
                                                                    }
                                                                >
                                                                    <XCircle className="size-3.5" />
                                                                    Tolak
                                                                </Button>
                                                            )}
                                                        {!isSelf && (
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                                                                title="Hapus pengguna"
                                                                onClick={() =>
                                                                    setDeleteModalUser(
                                                                        u,
                                                                    )
                                                                }
                                                            >
                                                                <Trash2 className="size-3.5" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={7}
                                            className="py-12 text-center text-muted-foreground"
                                        >
                                            <Users className="mx-auto mb-2 size-8 stroke-1 opacity-50" />
                                            <p className="text-sm font-medium">
                                                Tidak ada data pengguna
                                            </p>
                                            <p className="text-xs">
                                                Ubah filter atau kata kunci
                                                pencarian.
                                            </p>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </Card>

                <Pagination links={users.links} />
            </div>

            {/* Dialog Tolak Akun */}
            <Dialog
                open={!!rejectModalUser}
                onOpenChange={(open) => !open && setRejectModalUser(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tolak Pendaftaran Akun</DialogTitle>
                        <DialogDescription className="text-xs">
                            Tolak akun atas nama{' '}
                            <strong>{rejectModalUser?.name}</strong> (
                            {rejectModalUser?.nomor_induk})? Pengguna tidak akan
                            dapat login menggunakan akun ini.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2 py-2">
                        <Label htmlFor="rejection-reason" className="text-xs">
                            Alasan Penolakan (Opsional)
                        </Label>
                        <Input
                            id="rejection-reason"
                            placeholder="Contoh: NIS tidak terdaftar di jurusan TKJ..."
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            className="text-xs"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setRejectModalUser(null)}
                        >
                            Batal
                        </Button>
                        <Button
                            variant="destructive"
                            disabled={isProcessing}
                            onClick={handleRejectSubmit}
                        >
                            {isProcessing ? 'Memproses...' : 'Tolak Akun'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Dialog Hapus Akun */}
            <Dialog
                open={!!deleteModalUser}
                onOpenChange={(open) => !open && setDeleteModalUser(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hapus Pengguna</DialogTitle>
                        <DialogDescription className="text-xs">
                            Apakah Anda yakin ingin menghapus akun{' '}
                            <strong>{deleteModalUser?.name}</strong>? Data
                            riwayat transaksi terkait tetap tersimpan.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setDeleteModalUser(null)}
                        >
                            Batal
                        </Button>
                        <Button
                            variant="destructive"
                            disabled={isProcessing}
                            onClick={handleDeleteConfirm}
                        >
                            {isProcessing ? 'Menghapus...' : 'Ya, Hapus'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

UsersIndex.layout = {
    breadcrumbs: [
        { title: 'Admin Dashboard', href: '/dashboard' },
        { title: 'Daftar Pengguna', href: '/users' },
    ],
};
