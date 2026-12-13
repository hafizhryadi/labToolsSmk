import { Link, usePage } from '@inertiajs/react';
import {
    Boxes,
    ClipboardCheck,
    History,
    LayoutGrid,
    Sparkles,
    Users,
    Wrench,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const {
        auth,
        pendingVerificationsCount = 0,
        pendingUsersCount = 0,
    } = usePage<{
        auth: { user: { role: string; name: string } | null };
        pendingVerificationsCount?: number;
        pendingUsersCount?: number;
    }>().props;

    const isAdmin = auth.user?.role === 'admin';

    const adminNavItems: NavItem[] = [
        {
            title: 'Dashboard Admin',
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: 'Verifikasi & Transaksi',
            href: '/transactions',
            icon: ClipboardCheck,
            badge: pendingVerificationsCount,
        },
        {
            title: 'Daftar Pengguna',
            href: '/users',
            icon: Users,
            badge: pendingUsersCount,
        },
        {
            title: 'Master Inventaris',
            href: '/items',
            icon: Boxes,
        },
        {
            title: 'Katalog Alat',
            href: '/tools',
            icon: Wrench,
        },
        {
            title: 'Algoritma Apriori',
            href: '/apriori-rules',
            icon: Sparkles,
        },
    ];

    const userNavItems: NavItem[] = [
        {
            title: 'Katalog Peminjaman Alat',
            href: '/tools',
            icon: Wrench,
        },
        {
            title: 'Riwayat Peminjaman Saya',
            href: '/my-loans',
            icon: History,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link
                                href={isAdmin ? dashboard() : '/tools'}
                                prefetch
                            >
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <div className="px-3 py-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {isAdmin ? 'Ruangan Admin Lab' : 'Portal Siswa / Peminjam'}
                </div>
                <NavMain items={isAdmin ? adminNavItems : userNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
