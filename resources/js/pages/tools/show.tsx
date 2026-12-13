import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Check,
    Package,
    Plus,
    Sparkles,
    TrendingUp,
} from 'lucide-react';
import ItemImagePlaceholder from '@/components/item-image-placeholder';
import BorrowingSuspensionNotice from '@/components/borrowing-suspension-notice';
import ToolAvailabilityBadge from '@/components/tool-availability-badge';
import ToolCard, { type Tool } from '@/components/tool-card';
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
import { useCart } from '@/context/cart-context';
import type { BorrowingSuspension } from '@/types/auth';

export default function ToolsShow({
    item,
    recommendations,
}: {
    item: Tool;
    recommendations: Tool[];
}) {
    const { addItem, items } = useCart();
    const { borrowingSuspension } = usePage<{
        borrowingSuspension: BorrowingSuspension;
    }>().props;
    const inCart = items.some((i) => i.tool.id === item.id);

    return (
        <>
            <Head title={item.item_name} />
            <div className="mx-auto max-w-6xl space-y-8 p-4 md:p-6">
                <Button asChild variant="ghost" className="px-0">
                    <Link href="/tools">
                        <ArrowLeft className="mr-2 size-4" />
                        Kembali ke katalog tools
                    </Link>
                </Button>

                <BorrowingSuspensionNotice />

                <Card>
                    <CardHeader>
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <CardTitle className="text-2xl">
                                    {item.item_name}
                                </CardTitle>
                                <CardDescription className="mt-2 text-sm">
                                    Kode:{' '}
                                    <span className="font-semibold text-foreground">
                                        {item.item_code}
                                    </span>{' '}
                                    · Jenis:{' '}
                                    <span className="font-semibold text-foreground capitalize">
                                        {item.item_type}
                                    </span>
                                    {item.condition && (
                                        <>
                                            {' '}
                                            · Kondisi:{' '}
                                            <Badge
                                                variant="outline"
                                                className="text-xs capitalize"
                                            >
                                                {item.condition.replace(
                                                    '_',
                                                    ' ',
                                                )}
                                            </Badge>
                                        </>
                                    )}
                                </CardDescription>
                            </div>
                            <ToolAvailabilityBadge
                                availableStock={item.available_stock}
                            />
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
                                    Deskripsi &amp; Informasi Alat
                                </p>
                                {item.description ? (
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        {item.description}
                                    </p>
                                ) : (
                                    <p className="text-sm text-muted-foreground italic">
                                        Peralatan praktikum laboratorium Teknik
                                        Komputer &amp; Jaringan.
                                    </p>
                                )}
                            </div>
                        </div>
                        <Separator />
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="flex items-center gap-3">
                                <Package className="size-8 stroke-1 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Total Stok Inventaris
                                    </p>
                                    <p className="font-semibold">
                                        {item.item_stock} {item.item_unit}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <TrendingUp className="size-8 stroke-1 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Sedang Dipinjam
                                    </p>
                                    <p className="font-semibold">
                                        {item.borrowed_stock} {item.item_unit}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Tersedia untuk Dipinjam
                                </p>
                                <p className="text-xl font-bold text-primary">
                                    {item.available_stock} {item.item_unit}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <Button
                                disabled={
                                    item.available_stock === 0 ||
                                    borrowingSuspension.active
                                }
                                className="gap-2"
                                size="lg"
                                variant={inCart ? 'secondary' : 'default'}
                                onClick={() => addItem(item, 1)}
                            >
                                {inCart ? (
                                    <>
                                        <Check className="size-4" />
                                        Sudah di Keranjang (Buka Keranjang)
                                    </>
                                ) : (
                                    <>
                                        <Plus className="size-4" />+ Tambahkan
                                        ke Keranjang Pinjam
                                    </>
                                )}
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {recommendations.length > 0 && (
                    <section className="space-y-4">
                        <div>
                            <h2 className="flex items-center gap-2 text-xl font-semibold">
                                <Sparkles className="size-5 text-primary" />
                                Rekomendasi Pintar Apriori
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Alat &amp; bahan praktikum yang sering dipinjam
                                bersamaan dengan alat ini.
                            </p>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {recommendations.map((tool) => (
                                <ToolCard key={tool.id} tool={tool} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}

ToolsShow.layout = {
    breadcrumbs: [
        { title: 'Katalog Alat', href: '/tools' },
        { title: 'Detail Alat', href: '#' },
    ],
};
