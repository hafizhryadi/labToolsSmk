import { Head, Link } from '@inertiajs/react';
import {
    CrudPage,
    FormField,
    ResourceForm,
    SelectField,
} from '@/components/crud-page';
import { Button } from '@/components/ui/button';

export default function ItemCreate() {
    return (
        <>
            <Head title="Tambah Peralatan" />
            <CrudPage
                title="Tambah Peralatan Laboratorium"
                description="Tambahkan alat atau bahan baru ke dalam inventaris praktikum."
                action={
                    <Button asChild variant="outline">
                        <Link href="/items">Kembali</Link>
                    </Button>
                }
            >
                <ResourceForm action="/items">
                    <FormField
                        name="item_code"
                        label="Kode Barang (cth: ALT-TKJ-010)"
                    />
                    <FormField
                        name="item_name"
                        label="Nama Peralatan / Bahan"
                    />
                    <SelectField
                        name="item_type"
                        label="Jenis Barang"
                        options={[
                            { value: 'alat', label: 'Alat Praktik' },
                            { value: 'bahan', label: 'Bahan Habis Pakai' },
                        ]}
                    />
                    <FormField
                        name="item_stock"
                        label="Stok Fisik"
                        type="number"
                        defaultValue={1}
                    />
                    <FormField
                        name="item_unit"
                        label="Satuan (unit, pcs, roll, meter)"
                        defaultValue="unit"
                    />
                    <SelectField
                        name="condition"
                        label="Kondisi Alat"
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
                    />
                </ResourceForm>
            </CrudPage>
        </>
    );
}
