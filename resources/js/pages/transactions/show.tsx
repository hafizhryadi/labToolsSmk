import { Head, Link } from '@inertiajs/react';
import { CrudPage } from '@/components/crud-page';
import { Button } from '@/components/ui/button';

type Detail = { id: number; quantity: number; item?: { item_name: string } };
type Transaction = {
    id: number;
    transaction_date: string;
    return_date: string | null;
    actual_return_date: string | null;
    status: string;
    user?: { name: string };
    details?: Detail[];
};
export default function TransactionShow({
    transaction,
}: {
    transaction: Transaction;
}) {
    return (
        <>
            <Head title="Transaction details" />
            <CrudPage
                title="Transaction details"
                action={
                    <Button asChild variant="outline">
                        <Link href="/transactions">Back</Link>
                    </Button>
                }
            >
                <div className="grid max-w-2xl gap-3 rounded-lg border p-6 text-sm sm:grid-cols-2">
                    <strong>Borrower</strong>
                    <span>{transaction.user?.name}</span>
                    <strong>Transaction date</strong>
                    <span>{transaction.transaction_date}</span>
                    <strong>Return date</strong>
                    <span>
                        {transaction.actual_return_date ??
                            transaction.return_date ??
                            '-'}
                    </span>
                    <strong>Status</strong>
                    <span>{transaction.status}</span>
                </div>
                <div className="rounded-lg border">
                    <h2 className="border-b p-4 font-medium">Borrowed items</h2>
                    {transaction.details?.length ? (
                        <ul className="divide-y">
                            {transaction.details.map((detail) => (
                                <li
                                    className="flex justify-between p-4"
                                    key={detail.id}
                                >
                                    <span>{detail.item?.item_name}</span>
                                    <span>{detail.quantity}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="p-4 text-sm text-muted-foreground">
                            No items recorded.
                        </p>
                    )}
                </div>
            </CrudPage>
        </>
    );
}
