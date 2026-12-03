import { Head, Link } from '@inertiajs/react';
import {
    CrudPage,
    FormField,
    ResourceForm,
    SelectField,
} from '@/components/crud-page';
import { Button } from '@/components/ui/button';

type User = { id: number; name: string };
type Transaction = {
    id: number;
    user_id: number;
    transaction_date: string;
    return_date: string | null;
    actual_return_date: string | null;
    status: string;
};
export default function TransactionEdit({
    transaction,
    users,
}: {
    transaction: Transaction;
    users: User[];
}) {
    return (
        <>
            <Head title="Edit transaction" />
            <CrudPage
                title="Edit transaction"
                action={
                    <Button asChild variant="outline">
                        <Link href="/transactions">Back</Link>
                    </Button>
                }
            >
                <ResourceForm
                    action={`/transactions/${transaction.id}`}
                    method="put"
                >
                    <SelectField
                        name="user_id"
                        label="Borrower"
                        defaultValue={transaction.user_id}
                        options={users.map((user) => ({
                            value: String(user.id),
                            label: user.name,
                        }))}
                    />
                    <FormField
                        name="transaction_date"
                        label="Transaction date"
                        type="date"
                        defaultValue={transaction.transaction_date.slice(0, 10)}
                    />
                    <FormField
                        name="return_date"
                        label="Expected return date"
                        type="date"
                        defaultValue={transaction.return_date?.slice(0, 10)}
                        required={false}
                    />
                    <FormField
                        name="actual_return_date"
                        label="Actual return date"
                        type="date"
                        defaultValue={transaction.actual_return_date?.slice(
                            0,
                            10,
                        )}
                        required={false}
                    />
                    <SelectField
                        name="status"
                        label="Status"
                        defaultValue={transaction.status}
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
