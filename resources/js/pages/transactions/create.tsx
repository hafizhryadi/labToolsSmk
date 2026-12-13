import { Head, Link } from '@inertiajs/react';
import {
    CrudPage,
    FormField,
    ResourceForm,
    SelectField,
} from '@/components/crud-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type User = { id: number; name: string };
export default function TransactionCreate({ users }: { users: User[] }) {
    return (
        <>
            <Head title="Tambah Transaksi Peminjaman" />
            <div className="mx-auto w-full max-w-7xl min-w-0 space-y-6 p-4 md:p-6">
                <CrudPage
                    title="Tambah Transaksi Peminjaman"
                    description="Catat peminjaman manual dan jadwal pengembalian alat."
                    action={
                        <Button asChild variant="outline">
                            <Link href="/transactions">Kembali</Link>
                        </Button>
                    }
                >
                    <Card className="w-full max-w-2xl">
                        <CardContent className="p-4 sm:p-6">
                            <ResourceForm action="/transactions">
                                <div className="grid min-w-0 gap-5 lg:grid-cols-2">
                                    <SelectField
                                        name="user_id"
                                        label="Peminjam"
                                        options={users.map((user) => ({
                                            value: String(user.id),
                                            label: user.name,
                                        }))}
                                    />
                                    <FormField
                                        name="transaction_date"
                                        label="Tanggal Transaksi"
                                        type="date"
                                    />
                                    <FormField
                                        name="return_date"
                                        label="Rencana Pengembalian"
                                        type="date"
                                        required={false}
                                    />
                                    <FormField
                                        name="actual_return_date"
                                        label="Tanggal Pengembalian Aktual"
                                        type="date"
                                        required={false}
                                    />
                                    <SelectField
                                        name="status"
                                        label="Status"
                                        defaultValue="dipinjam"
                                        options={[
                                            {
                                                value: 'dipinjam',
                                                label: 'Dipinjam',
                                            },
                                            {
                                                value: 'dikembalikan',
                                                label: 'Dikembalikan',
                                            },
                                            {
                                                value: 'terlambat',
                                                label: 'Terlambat',
                                            },
                                        ]}
                                    />
                                </div>
                            </ResourceForm>
                        </CardContent>
                    </Card>
                </CrudPage>
            </div>
        </>
    );
}
