import { router, usePage } from '@inertiajs/react';
import {
    Calendar,
    Minus,
    Package,
    Plus,
    ShoppingBag,
    Sparkles,
    Trash2,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { type Tool } from '@/components/tool-card';
import BorrowingSuspensionNotice from '@/components/borrowing-suspension-notice';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { useCart } from '@/context/cart-context';
import { cn } from '@/lib/utils';
import type { BorrowingSuspension } from '@/types/auth';

const QUICK_PURPOSES = [
    'Praktik Pengkabelan LAN & Crimping',
    'Konfigurasi Routing MikroTik',
    'Penyambungan Fiber Optik (Splicing)',
    'Uji Jaringan & Troubleshooting',
    'Ujian Praktik Kejuruan (UKK)',
];

export default function BorrowCartSheet() {
    const {
        items,
        isOpen,
        setIsOpen,
        removeItem,
        updateQuantity,
        clearCart,
        addItem,
    } = useCart();
    const { borrowingSuspension } = usePage<{
        borrowingSuspension: BorrowingSuspension;
    }>().props;
    const [recommendations, setRecommendations] = useState<Tool[]>([]);

    const todayStr = new Date().toISOString().split('T')[0];
    const defaultReturnStr = new Date(Date.now() + 86400000 * 2)
        .toISOString()
        .split('T')[0];

    const [transactionDate, setTransactionDate] = useState(todayStr);
    const [returnDate, setReturnDate] = useState(defaultReturnStr);
    const [purpose, setPurpose] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [purposeError, setPurposeError] = useState('');

    // Fetch Apriori recommendations dynamically whenever items in cart change
    useEffect(() => {
        if (items.length === 0) {
            setRecommendations([]);
            return;
        }

        const itemIds = items.map((i) => i.tool.id);

        fetch('/api/tools/recommendations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRF-TOKEN':
                    document
                        .querySelector('meta[name="csrf-token"]')
                        ?.getAttribute('content') || '',
            },
            body: JSON.stringify({ item_ids: itemIds }),
        })
            .then((res) => (res.ok ? res.json() : []))
            .then((data: Tool[]) => {
                const existingIds = new Set(itemIds);
                setRecommendations(
                    data.filter((tool) => !existingIds.has(tool.id)),
                );
            })
            .catch(() => setRecommendations([]));
    }, [items]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setPurposeError('');

        if (borrowingSuspension.active) {
            setErrorMessage(
                'Peminjaman sedang dibekukan karena pengembalian terlambat.',
            );
            return;
        }

        if (items.length === 0) {
            setErrorMessage('Keranjang peminjaman masih kosong.');
            return;
        }

        if (!purpose.trim()) {
            setPurposeError(
                'Silakan ketik atau pilih keperluan praktikum di bawah.',
            );
            return;
        }

        setIsSubmitting(true);

        router.post(
            '/loans',
            {
                transaction_date: transactionDate,
                return_date: returnDate,
                purpose: purpose.trim(),
                items: items.map((i) => ({
                    item_id: i.tool.id,
                    quantity: i.quantity,
                })),
            },
            {
                onSuccess: () => {
                    clearCart();
                    setIsOpen(false);
                    setPurpose('');
                    setPurposeError('');
                },
                onError: (errors) => {
                    setErrorMessage(
                        Object.values(errors)[0] ||
                            'Terjadi kesalahan pengajuan.',
                    );
                },
                onFinish: () => {
                    setIsSubmitting(false);
                },
            },
        );
    };

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetContent className="flex w-full flex-col gap-0 overflow-x-hidden p-0 sm:max-w-md md:max-w-lg">
                {/* Header dengan padding proporsional */}
                <SheetHeader className="border-b px-6 py-5">
                    <div className="flex items-center gap-2">
                        <ShoppingBag className="size-5 text-primary" />
                        <SheetTitle className="text-lg">
                            Keranjang Peminjaman Alat
                        </SheetTitle>
                    </div>
                    <SheetDescription className="text-xs">
                        Periksa peralatan praktikum yang ingin diajukan untuk
                        dipinjam.
                    </SheetDescription>
                </SheetHeader>

                {items.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center space-y-3 px-6 py-16 text-center text-muted-foreground">
                        <BorrowingSuspensionNotice />
                        <div className="rounded-full bg-muted p-4">
                            <Package className="size-10 stroke-[1.5]" />
                        </div>
                        <p className="font-semibold text-foreground">
                            Keranjang masih kosong
                        </p>
                        <p className="max-w-xs text-xs leading-relaxed">
                            Pilih peralatan dari katalog dan klik tombol &quot;+
                            Pinjam Alat&quot;.
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-1 flex-col overflow-hidden">
                        {/* Scrollable Body dengan padding px-6 yang nyaman */}
                        <div className="flex-1 space-y-5 overflow-x-hidden overflow-y-auto px-5 py-5 sm:px-6">
                            <BorrowingSuspensionNotice />
                            {errorMessage && (
                                <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive">
                                    {errorMessage}
                                </div>
                            )}

                            {/* Daftar Item di Keranjang */}
                            <div className="space-y-2.5">
                                <Label className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                    Daftar Peralatan Dipilih ({items.length})
                                </Label>
                                {items.map(({ tool, quantity }) => (
                                    <div
                                        key={tool.id}
                                        className="flex items-center justify-between gap-3 rounded-lg border bg-card p-3 shadow-2xs"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-semibold">
                                                {tool.item_name}
                                            </p>
                                            <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                                                <span>{tool.item_code}</span>
                                                <span>•</span>
                                                <span className="capitalize">
                                                    {tool.item_type}
                                                </span>
                                                <span>•</span>
                                                <span className="font-medium text-primary">
                                                    Tersedia:{' '}
                                                    {tool.available_stock}{' '}
                                                    {tool.item_unit}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center rounded-md border bg-muted/40">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="size-7 rounded-r-none"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            tool.id,
                                                            quantity - 1,
                                                        )
                                                    }
                                                >
                                                    <Minus className="size-3" />
                                                </Button>
                                                <span className="w-8 text-center text-xs font-bold">
                                                    {quantity}
                                                </span>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="size-7 rounded-l-none"
                                                    disabled={
                                                        quantity >=
                                                        tool.available_stock
                                                    }
                                                    onClick={() =>
                                                        updateQuantity(
                                                            tool.id,
                                                            quantity + 1,
                                                        )
                                                    }
                                                >
                                                    <Plus className="size-3" />
                                                </Button>
                                            </div>

                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="size-8 text-destructive hover:bg-destructive/10"
                                                onClick={() =>
                                                    removeItem(tool.id)
                                                }
                                                title="Hapus dari keranjang"
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Rekomendasi Apriori di dalam Keranjang */}
                            {recommendations.length > 0 && (
                                <div className="space-y-2.5 rounded-xl border border-dashed border-primary/30 bg-primary/5 p-3.5">
                                    <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                                        <Sparkles className="size-3.5" />
                                        <span>
                                            Rekomendasi Cerdas (Sering Dipinjam
                                            Bersama):
                                        </span>
                                    </div>
                                    <div className="grid gap-2">
                                        {recommendations
                                            .slice(0, 3)
                                            .map((rec) => (
                                                <div
                                                    key={rec.id}
                                                    className="flex items-center justify-between gap-2 rounded-lg border bg-background p-2.5 text-xs shadow-2xs"
                                                >
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate font-medium text-foreground">
                                                            {rec.item_name}
                                                        </p>
                                                        <span className="text-[11px] text-muted-foreground">
                                                            Tersedia:{' '}
                                                            {
                                                                rec.available_stock
                                                            }{' '}
                                                            {rec.item_unit}
                                                        </span>
                                                    </div>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        className="h-7 border-primary/40 text-xs font-semibold text-primary hover:bg-primary/10"
                                                        disabled={
                                                            rec.available_stock <=
                                                                0 ||
                                                            borrowingSuspension.active
                                                        }
                                                        onClick={() =>
                                                            addItem(rec, 1)
                                                        }
                                                    >
                                                        + Tambah
                                                    </Button>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            )}

                            <Separator />

                            {/* Form Peminjaman tanpa validasi bawaan browser yang memotong teks */}
                            <form
                                id="borrow-form"
                                onSubmit={handleSubmit}
                                noValidate
                                className="space-y-4 pt-1"
                            >
                                <div className="space-y-1">
                                    <Label className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                        Detail Pengajuan Peminjaman
                                    </Label>
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div className="min-w-0 space-y-1.5">
                                        <Label
                                            htmlFor="tx-date"
                                            className="text-xs font-medium text-foreground"
                                        >
                                            Tanggal Pinjam
                                        </Label>
                                        <Input
                                            id="tx-date"
                                            type="date"
                                            value={transactionDate}
                                            onChange={(e) =>
                                                setTransactionDate(
                                                    e.target.value,
                                                )
                                            }
                                            className="h-9 w-full text-xs"
                                        />
                                    </div>
                                    <div className="min-w-0 space-y-1.5">
                                        <Label
                                            htmlFor="ret-date"
                                            className="text-xs font-medium text-foreground"
                                        >
                                            Rencana Kembali
                                        </Label>
                                        <Input
                                            id="ret-date"
                                            type="date"
                                            value={returnDate}
                                            min={transactionDate}
                                            onChange={(e) =>
                                                setReturnDate(e.target.value)
                                            }
                                            className="h-9 w-full text-xs"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label
                                            htmlFor="purpose"
                                            className="text-xs font-medium text-foreground"
                                        >
                                            Keperluan Praktikum / Mata Pelajaran{' '}
                                            <span className="text-destructive">
                                                *
                                            </span>
                                        </Label>
                                        {purposeError && (
                                            <span className="text-[11px] font-medium text-destructive">
                                                Wajib diisi
                                            </span>
                                        )}
                                    </div>
                                    <Input
                                        id="purpose"
                                        placeholder="Contoh: Praktik Pengkabelan & Routing TKJ..."
                                        value={purpose}
                                        onChange={(e) => {
                                            setPurpose(e.target.value);
                                            if (purposeError)
                                                setPurposeError('');
                                        }}
                                        className={cn(
                                            'h-9 text-xs',
                                            purposeError &&
                                                'border-destructive focus-visible:ring-destructive',
                                        )}
                                    />
                                    {purposeError && (
                                        <p className="text-[11px] font-medium text-destructive">
                                            {purposeError}
                                        </p>
                                    )}

                                    {/* Pilihan Cepat Keperluan Praktikum TKJ */}
                                    <div className="pt-1">
                                        <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                                            Pilihan cepat keperluan praktikum:
                                        </p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {QUICK_PURPOSES.map((item) => (
                                                <button
                                                    key={item}
                                                    type="button"
                                                    onClick={() => {
                                                        setPurpose(item);
                                                        setPurposeError('');
                                                    }}
                                                    className={cn(
                                                        'rounded-md border px-2 py-1 text-left text-[11px] transition-colors',
                                                        purpose === item
                                                            ? 'border-primary bg-primary/10 font-semibold text-primary'
                                                            : 'border-border bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground',
                                                    )}
                                                >
                                                    + {item}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>

                        {/* Footer Checkout dengan padding px-6 py-4 */}
                        <div className="space-y-3 border-t bg-muted/20 px-6 py-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-xs font-medium text-muted-foreground">
                                    Total Alat Diajukan:
                                </span>
                                <Badge
                                    variant="secondary"
                                    className="px-2.5 py-0.5 text-xs font-bold"
                                >
                                    {items.reduce(
                                        (sum, i) => sum + i.quantity,
                                        0,
                                    )}{' '}
                                    Item
                                </Badge>
                            </div>
                            <Button
                                form="borrow-form"
                                type="submit"
                                disabled={
                                    isSubmitting ||
                                    items.length === 0 ||
                                    borrowingSuspension.active
                                }
                                className="w-full gap-2 font-semibold shadow-xs"
                            >
                                <Calendar className="size-4" />
                                {isSubmitting
                                    ? 'Mengirim Pengajuan...'
                                    : 'Ajukan Peminjaman ke Admin'}
                            </Button>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}
