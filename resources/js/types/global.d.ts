import type { Auth, BorrowingSuspension } from '@/types/auth';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            borrowingSuspension: BorrowingSuspension;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
