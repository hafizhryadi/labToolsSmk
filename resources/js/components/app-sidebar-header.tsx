import { usePage } from '@inertiajs/react';
import { ShoppingBag } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useCart } from '@/context/cart-context';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const { totalCount, setIsOpen } = useCart();
    const { auth } = usePage<{ auth: { user: { role: string } | null } }>()
        .props;
    const isUserOrGuru = auth.user?.role !== 'admin';

    return (
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>

            {isUserOrGuru && (
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="relative gap-2 font-medium"
                    onClick={() => setIsOpen(true)}
                >
                    <ShoppingBag className="size-4 text-primary" />
                    <span>Keranjang Pinjam</span>
                    {totalCount > 0 && (
                        <Badge
                            variant="default"
                            className="ml-1 flex size-5 items-center justify-center rounded-full p-0 text-center text-xs"
                        >
                            {totalCount}
                        </Badge>
                    )}
                </Button>
            )}
        </header>
    );
}
