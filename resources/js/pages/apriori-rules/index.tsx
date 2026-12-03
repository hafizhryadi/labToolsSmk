import { Head, router } from '@inertiajs/react';
import {
    ArrowRight,
    Play,
    RefreshCw,
    Sparkles,
    TrendingUp,
    Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { DeleteButton, Pagination } from '@/components/crud-page';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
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

type Rule = {
    id: number;
    antecedent: number[];
    consequent: number[];
    antecedent_items?: string[];
    consequent_items?: string[];
    support: number | string;
    confidence: number | string;
    lift?: number | string | null;
};

type Props = {
    rules: {
        data: Rule[];
        links: { url: string | null; label: string; active: boolean }[];
    };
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

export default function RulesIndex({ rules, insights }: Props) {
    const [minSupport, setMinSupport] = useState('15');
    const [minConfidence, setMinConfidence] = useState('40');
    const [isMining, setIsMining] = useState(false);

    const handleRunMining = (e: React.FormEvent) => {
        e.preventDefault();
        setIsMining(true);
        router.post(
            '/apriori-rules/calculate',
            {
                min_support: parseFloat(minSupport) || 15,
                min_confidence: parseFloat(minConfidence) || 40,
            },
            {
                preserveScroll: true,
                onFinish: () => setIsMining(false),
            },
        );
    };

    return (
        <>
            <Head title="Algoritma Apriori & Prediktif Perawatan" />
            <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Algoritma Apriori &amp; Prediktif Perawatan
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Data mining pola peminjaman peralatan laboratorium
                            untuk rekomendasi ketersediaan dan mitigasi keausan
                            alat.
                        </p>
                    </div>
                </div>

                {/* Form Re-Calculate Apriori */}
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Sparkles className="size-4 text-primary" />
                            Jalankan Data Mining Apriori
                        </CardTitle>
                        <CardDescription className="text-xs">
                            Kalkulasi ulang asosiasi peminjaman alat dari
                            seluruh riwayat transaksi praktikum.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleRunMining}
                            className="flex flex-wrap items-end gap-4"
                        >
                            <div className="w-36 space-y-1.5">
                                <Label
                                    htmlFor="min-support"
                                    className="text-xs"
                                >
                                    Min Support (%)
                                </Label>
                                <Input
                                    id="min-support"
                                    type="number"
                                    min="1"
                                    max="100"
                                    step="1"
                                    value={minSupport}
                                    onChange={(e) =>
                                        setMinSupport(e.target.value)
                                    }
                                    className="h-9 text-xs"
                                    required
                                />
                            </div>

                            <div className="w-36 space-y-1.5">
                                <Label
                                    htmlFor="min-confidence"
                                    className="text-xs"
                                >
                                    Min Confidence (%)
                                </Label>
                                <Input
                                    id="min-confidence"
                                    type="number"
                                    min="1"
                                    max="100"
                                    step="1"
                                    value={minConfidence}
                                    onChange={(e) =>
                                        setMinConfidence(e.target.value)
                                    }
                                    className="h-9 text-xs"
                                    required
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={isMining}
                                className="h-9 gap-1.5 bg-primary font-semibold text-primary-foreground"
                            >
                                {isMining ? (
                                    <>
                                        <RefreshCw className="size-4 animate-spin" />
                                        Sedang Menghitung...
                                    </>
                                ) : (
                                    <>
                                        <Play className="size-4" />
                                        Jalankan Mining Apriori
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Insight Prediktif Ketersediaan & Perawatan */}
                {insights.rule_insights.length > 0 && (
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card className="border-primary/20 bg-primary/5">
                            <CardHeader className="pb-2">
                                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-primary">
                                    <Sparkles className="size-4" />
                                    Prediktif Pola Kebutuhan Bersamaan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-xs">
                                {insights.rule_insights
                                    .slice(0, 3)
                                    .map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="space-y-1 rounded border bg-background p-2.5"
                                        >
                                            <p className="font-medium text-foreground">
                                                {item.description}
                                            </p>
                                            <p className="flex items-center gap-1 text-muted-foreground">
                                                <Wrench className="size-3 text-amber-600" />
                                                <span>
                                                    Saran Tindakan:{' '}
                                                    {item.maintenance_action}
                                                </span>
                                            </p>
                                        </div>
                                    ))}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                                    <TrendingUp className="size-4 text-amber-600" />
                                    Prioritas Jadwal Perawatan (High Usage)
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-xs">
                                {insights.high_wear_items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between rounded border p-2"
                                    >
                                        <div>
                                            <p className="font-semibold text-foreground">
                                                {item.item_name}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground">
                                                {item.item_code} · Stok:{' '}
                                                {item.item_stock}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <Badge
                                                variant="outline"
                                                className="font-semibold"
                                            >
                                                {item.total_borrowed_count}x
                                                Dipinjam
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Tabel Hasil Aturan Asosiasi Apriori */}
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base">
                            Daftar Aturan Asosiasi (Apriori Rules)
                        </CardTitle>
                        <CardDescription className="text-xs">
                            Format kaidah: [Jika Meminjam Antecedent] ➔ [Maka
                            Kemungkinan Meminjam Consequent]
                        </CardDescription>
                    </CardHeader>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-12">#</TableHead>
                                <TableHead>
                                    Antecedent (Jika Meminjam)
                                </TableHead>
                                <TableHead className="w-8 text-center"></TableHead>
                                <TableHead>
                                    Consequent (Maka Meminjam)
                                </TableHead>
                                <TableHead className="text-center">
                                    Support (%)
                                </TableHead>
                                <TableHead className="text-center">
                                    Confidence (%)
                                </TableHead>
                                <TableHead className="text-center">
                                    Lift Ratio
                                </TableHead>
                                <TableHead className="text-right">
                                    Aksi
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rules.data.length > 0 ? (
                                rules.data.map((rule, idx) => (
                                    <TableRow key={rule.id}>
                                        <TableCell className="text-xs text-muted-foreground">
                                            {idx + 1}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {(
                                                    rule.antecedent_items ||
                                                    rule.antecedent
                                                ).map((item, i) => (
                                                    <Badge
                                                        key={i}
                                                        variant="secondary"
                                                        className="text-xs font-normal"
                                                    >
                                                        {item}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center text-muted-foreground">
                                            <ArrowRight className="mx-auto size-4 text-primary" />
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {(
                                                    rule.consequent_items ||
                                                    rule.consequent
                                                ).map((item, i) => (
                                                    <Badge
                                                        key={i}
                                                        variant="outline"
                                                        className="border-primary/40 text-xs font-semibold text-primary"
                                                    >
                                                        {item}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center text-xs font-medium">
                                            {rule.support}%
                                        </TableCell>
                                        <TableCell className="text-center text-xs font-bold text-primary">
                                            {rule.confidence}%
                                        </TableCell>
                                        <TableCell className="text-center text-xs">
                                            <Badge
                                                variant={
                                                    Number(rule.lift) > 1
                                                        ? 'default'
                                                        : 'secondary'
                                                }
                                                className="text-xs"
                                            >
                                                {rule.lift ?? '1.0'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <DeleteButton
                                                action={`/apriori-rules/${rule.id}`}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={8}
                                        className="py-8 text-center text-muted-foreground"
                                    >
                                        Belum ada aturan asosiasi. Silakan klik
                                        tombol &quot;Jalankan Mining
                                        Apriori&quot; di atas.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </Card>

                <Pagination links={rules.links} />
            </div>
        </>
    );
}

RulesIndex.layout = {
    breadcrumbs: [{ title: 'Algoritma Apriori', href: '/apriori-rules' }],
};
