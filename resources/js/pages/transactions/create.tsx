import { Head, Link } from '@inertiajs/react';
import {
    CrudPage,
    FormField,
    ResourceForm,
    SelectField,
} from '@/components/crud-page';
import { Button } from '@/components/ui/button';

type User = { id: number; name: string };
export default function TransactionCreate({ users }: { users: User[] }) {
    return (
        <>
            <Head title="Add transaction" />
            <CrudPage
                title="Add transaction"
                action={
                    <Button asChild variant="outline">
                        <Link href="/transactions">Back</Link>
                    </Button>
                }
            >
                <ResourceForm action="/transactions">
                    <SelectField
                        name="user_id"
                        label="Borrower"
                        options={users.map((user) => ({
                            value: String(user.id),
                            label: user.name,
                        }))}
                    />
                    <FormField
                        name="transaction_date"
                        label="Transaction date"
                        type="date"
                    />
                    <FormField
                        name="return_date"
                        label="Expected return date"
                        type="date"
                        required={false}
                    />
                    <FormField
                        name="actual_return_date"
                        label="Actual return date"
                        type="date"
                        required={false}
                    />
                    <SelectField
                        name="status"
                        label="Status"
                        defaultValue="dipinjam"
                        options={[
                            { value: 'dipinjam', label: 'Dipinjam' },
                            { value: 'dikembalikan', label: 'Dikembalikan' },
                            { value: 'terlambat', label: 'Terlambat' },
                        ]}
                    />
                </ResourceForm>
            </CrudPage>
        </>
    );
}
