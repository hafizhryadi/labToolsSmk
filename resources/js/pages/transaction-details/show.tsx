import { Head, Link } from '@inertiajs/react';
import { CrudPage } from '@/components/crud-page';
import { Button } from '@/components/ui/button';

type Detail = {
    id: number;
    quantity: number;
    note: string | null;
    transaction?: { id: number };
    item?: { item_name: string };
};
export default function DetailShow({ detail }: { detail: Detail }) {
    return (
        <>
            <Head title="Transaction item" />
            <CrudPage
                title="Transaction item"
                action={
                    <Button asChild variant="outline">
                        <Link href="/transaction-details">Back</Link>
                    </Button>
                }
            >
                <div className="grid max-w-2xl gap-3 rounded-lg border p-6 text-sm sm:grid-cols-2">
                    <strong>Transaction</strong>
                    <span>#{detail.transaction?.id}</span>
                    <strong>Item</strong>
                    <span>{detail.item?.item_name}</span>
                    <strong>Quantity</strong>
                    <span>{detail.quantity}</span>
                    <strong>Note</strong>
                    <span>{detail.note ?? '-'}</span>
                </div>
            </CrudPage>
        </>
    );
}
