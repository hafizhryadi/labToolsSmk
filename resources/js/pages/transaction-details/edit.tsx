import { Head, Link } from '@inertiajs/react';
import {
    CrudPage,
    FormField,
    ResourceForm,
    SelectField,
} from '@/components/crud-page';
import { Button } from '@/components/ui/button';

type Option = { id: number; item_name?: string; transaction_date?: string };
type Detail = {
    id: number;
    transaction_id: number;
    item_id: number;
    quantity: number;
    note: string | null;
};
export default function DetailEdit({
    transactionDetail,
    transactions,
    items,
}: {
    transactionDetail: Detail;
    transactions: Option[];
    items: Option[];
}) {
    return (
        <>
            <Head title="Edit transaction item" />
            <CrudPage
                title="Edit transaction item"
                action={
                    <Button asChild variant="outline">
                        <Link href="/transaction-details">Back</Link>
                    </Button>
                }
            >
                <ResourceForm
                    action={`/transaction-details/${transactionDetail.id}`}
                    method="put"
                >
                    <SelectField
                        name="transaction_id"
                        label="Transaction"
                        defaultValue={transactionDetail.transaction_id}
                        options={transactions.map((transaction) => ({
                            value: String(transaction.id),
                            label: `#${transaction.id} - ${transaction.transaction_date}`,
                        }))}
                    />
                    <SelectField
                        name="item_id"
                        label="Item"
                        defaultValue={transactionDetail.item_id}
                        options={items.map((item) => ({
                            value: String(item.id),
                            label: item.item_name ?? `#${item.id}`,
                        }))}
                    />
                    <FormField
                        name="quantity"
                        label="Quantity"
                        type="number"
                        defaultValue={transactionDetail.quantity}
                    />
                    <FormField
                        name="note"
                        label="Note"
                        defaultValue={transactionDetail.note}
                        required={false}
                    />
                </ResourceForm>
            </CrudPage>
        </>
    );
}
