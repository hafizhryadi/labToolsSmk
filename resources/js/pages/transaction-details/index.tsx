import { Head, Link } from '@inertiajs/react';
import { CrudPage, DeleteButton, Pagination } from '@/components/crud-page';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

type Detail = {
    id: number;
    quantity: number;
    note: string | null;
    transaction?: { id: number };
    item?: { item_name: string };
};
type Props = {
    details: {
        data: Detail[];
        links: { url: string | null; label: string; active: boolean }[];
    };
};
export default function DetailsIndex({ details }: Props) {
    return (
        <>
            <Head title="Transaction items" />
            <CrudPage
                title="Transaction items"
                description="Manage the items attached to borrowing transactions."
                action={
                    <Button asChild>
                        <Link href="/transaction-details/create">
                            Add transaction item
                        </Link>
                    </Button>
                }
            >
                <Table>
                    <TableHeader>
                        <TableRow>
                            {[
                                'Transaction',
                                'Item',
                                'Quantity',
                                'Note',
                                'Actions',
                            ].map((h) => (
                                <TableHead key={h}>{h}</TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {details.data.map((detail) => (
                            <TableRow key={detail.id}>
                                <TableCell>#{detail.transaction?.id}</TableCell>
                                <TableCell>{detail.item?.item_name}</TableCell>
                                <TableCell>{detail.quantity}</TableCell>
                                <TableCell>{detail.note ?? '-'}</TableCell>
                                <TableCell>
                                    <div className="flex gap-2">
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link
                                                href={`/transaction-details/${detail.id}`}
                                            >
                                                View
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link
                                                href={`/transaction-details/${detail.id}/edit`}
                                            >
                                                Edit
                                            </Link>
                                        </Button>
                                        <DeleteButton
                                            action={`/transaction-details/${detail.id}`}
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <Pagination links={details.links} />
            </CrudPage>
        </>
    );
}
