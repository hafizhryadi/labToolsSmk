import { Head, Link } from '@inertiajs/react';
import {
    CrudPage,
    FormField,
    ResourceForm,
    SelectField,
} from '@/components/crud-page';
import { Button } from '@/components/ui/button';

type Option = { id: number; item_name?: string; transaction_date?: string };
export default function DetailCreate({
    transactions,
    items,
}: {
    transactions: Option[];
    items: Option[];
}) {
    return (
        <>
            <Head title="Add transaction item" />
            <CrudPage
                title="Add transaction item"
                action={
                    <Button asChild variant="outline">
                        <Link href="/transaction-details">Back</Link>
                    </Button>
                }
            >
                <ResourceForm action="/transaction-details">
                    <SelectField
                        name="transaction_id"
                        label="Transaction"
                        options={transactions.map((transaction) => ({
                            value: String(transaction.id),
                            label: `#${transaction.id} - ${transaction.transaction_date}`,
                        }))}
                    />
                    <SelectField
                        name="item_id"
                        label="Item"
                        options={items.map((item) => ({
                            value: String(item.id),
                            label: item.item_name ?? `#${item.id}`,
                        }))}
                    />
                    <FormField
                        name="quantity"
                        label="Quantity"
                        type="number"
                        defaultValue={1}
                    />
                    <FormField name="note" label="Note" required={false} />
                </ResourceForm>
            </CrudPage>
        </>
    );
}
