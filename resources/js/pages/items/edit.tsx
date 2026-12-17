import { Head, Link } from '@inertiajs/react';
import {
    CrudPage,
    FormField,
    ResourceForm,
    SelectField,
} from '@/components/crud-page';
import { Button } from '@/components/ui/button';

type Item = {
    id: string;
    item_code: string;
    item_name: string;
    item_type: string;
    item_stock: number;
    item_unit: string;
    condition?: string;
    description?: string;
};

export default function ItemEdit({ item }: { item: Item }) {
    return (
        <>
            <Head title={`Edit ${item.item_name}`} />
            <CrudPage
                title={`Edit Peralatan: ${item.item_name}`}
                description="Perbarui informasi data alat laboratorium."
                action={
                    <Button asChild variant="outline">
                        <Link href="/items">Kembali</Link>
                    </Button>
                }
            >
                <ResourceForm action={`/items/${item.id}`} method="put">
                    <div className="space-y-2">
                        <p className="text-sm font-medium">Kode Barang</p>
                        <p className="rounded-md border bg-muted px-3 py-2 text-sm text-muted-foreground">
                            {item.item_code}
                        </p>
                    </div>
                    <FormField
                        name="item_name"
                        label="Nama Peralatan"
                        defaultValue={item.item_name}
                    />
                    <SelectField
                        name="item_type"
                        label="Jenis Barang"
                        defaultValue={item.item_type}
                        options={[
                            { value: 'alat', label: 'Alat Praktik' },
                            { value: 'bahan', label: 'Bahan Habis Pakai' },
                        ]}
                    />
                    <FormField
                        name="item_stock"
                        label="Stok Fisik"
                        type="number"
                        defaultValue={item.item_stock}
                    />
                    <FormField
                        name="item_unit"
                        label="Satuan"
                        defaultValue={item.item_unit}
                    />
                    <SelectField
                        name="condition"
                        label="Kondisi Alat"
                        defaultValue={item.condition || 'baik'}
                        options={[
                            { value: 'baik', label: 'Baik / Siap Pakai' },
                            { value: 'rusak_ringan', label: 'Rusak Ringan' },
                            {
                                value: 'butuh_perawatan',
                                label: 'Butuh Perawatan',
                            },
                        ]}
                    />
                    <FormField
                        name="description"
                        label="Deskripsi / Spesifikasi Singkat"
                        defaultValue={item.description || ''}
                    />
                </ResourceForm>
            </CrudPage>
        </>
    );
}
