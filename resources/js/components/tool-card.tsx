import { Link } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { ArrowRight, Check, Clock, Plus } from 'lucide-react';
import ItemImagePlaceholder from '@/components/item-image-placeholder';
import ToolAvailabilityBadge from '@/components/tool-availability-badge';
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
import { useCart } from '@/context/cart-context';
import type { BorrowingSuspension } from '@/types/auth';

export type Tool = {
    id: number;
    item_code: string;
    item_name: string;
    item_type: string;
    item_stock: number;
    borrowed_stock: number;
    available_stock: number;
    item_unit: string;
    description?: string;
    condition?: string;
    availability: string;
    image_url?: string | null;
};

export default function ToolCard({ tool }: { tool: Tool }) {
    const { addItem, items } = useCart();
    const { borrowingSuspension } = usePage<{
        borrowingSuspension: BorrowingSuspension;
    }>().props;
    const inCart = items.some((i) => i.tool.id === tool.id);

    return (
        <Card className="flex h-full flex-col overflow-hidden pt-0 transition-all hover:shadow-sm">
            <ItemImagePlaceholder
                src={tool.image_url}
                alt={tool.item_name}
                itemType={tool.item_type}
                itemCode={tool.item_code}
                variant="card"
            />
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <CardTitle className="truncate text-base">
                            {tool.item_name}
                        </CardTitle>
                        <CardDescription className="mt-1 text-xs">
                            {tool.item_code}
                        </CardDescription>
                    </div>
                    <Badge variant="outline" className="text-xs capitalize">
                        {tool.item_type}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-3 pb-3">
                <ToolAvailabilityBadge availableStock={tool.available_stock} />
                <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                        <p className="text-muted-foreground">Total stok</p>
                        <p className="font-medium">
                            {tool.item_stock} {tool.item_unit}
                        </p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Dipinjam</p>
                        <p className="font-medium">
                            {tool.borrowed_stock} {tool.item_unit}
                        </p>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex gap-2 pt-0">
                <Button
                    type="button"
                    size="sm"
                    className="flex-1 gap-1"
                    disabled={
                        tool.available_stock <= 0 || borrowingSuspension.active
                    }
                    variant={inCart ? 'secondary' : 'default'}
                    onClick={() => {
                        if (!borrowingSuspension.active) {
                            addItem(tool, 1);
                        }
                    }}
                >
                    {borrowingSuspension.active ? (
                        <>
                            <Clock className="size-3.5" />
                            Dibekukan
                        </>
                    ) : inCart ? (
                        <>
                            <Check className="size-3.5" />
                            Di Keranjang
                        </>
                    ) : (
                        <>
                            <Plus className="size-3.5" />
                            Pinjam
                        </>
                    )}
                </Button>
                <Button asChild size="sm" variant="outline" className="px-2.5">
                    <Link href={`/tools/${tool.id}`} title="Lihat detail">
                        <ArrowRight className="size-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
