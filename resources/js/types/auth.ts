export type User = {
    id: number;
    name: string;
    nomor_induk: string;
    role: 'admin' | 'siswa' | 'guru';
    account_status: 'pending' | 'verified' | 'rejected';
    verified_at: string | null;
    rejection_reason?: string | null;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};

export type BorrowingSuspension = {
    active: boolean;
    until: string | null;
};

export type Passkey = {
    id: number;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
