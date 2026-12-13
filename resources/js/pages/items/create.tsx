import { Head, Link } from '@inertiajs/react';
import {
    CrudPage,
    FormField,
    ResourceForm,
    SelectField,
} from '@/components/crud-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ItemCreate() {
    return (
        <>
            <Head title="Tambah Peralatan" />
            <div className="mx-auto w-full max-w-7xl min-w-0 space-y-6 p-4 md:p-6">
                <CrudPage
                    title="Tambah Peralatan Laboratorium"
                    description="Tambahkan alat atau bahan baru ke dalam inventaris praktikum."
                    action={
                        <Button asChild variant="outline">
                            <Link href="/items">Kembali</Link>
                        </Button>
                    }
                >
                    <Card className="w-full max-w-2xl">
                        <CardContent className="p-4 sm:p-6">
                            <ResourceForm action="/items">
                                <div className="grid min-w-0 gap-5 lg:grid-cols-2">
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
                                            {
                                                value: 'alat',
                                                label: 'Alat Praktik',
                                            },
                                            {
                                                value: 'bahan',
                                                label: 'Bahan Habis Pakai',
                                            },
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
                                            {
                                                value: 'baik',
                                                label: 'Baik / Siap Pakai',
                                            },
                                            {
                                                value: 'rusak_ringan',
                                                label: 'Rusak Ringan',
                                            },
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
                                    <div className="lg:col-span-2">
                                        <FormField
                                            name="image"
                                            label="Gambar Peralatan / Bahan"
                                            type="file"
                                            accept="image/*"
                                            required={false}
                                        />
                                    </div>
                                </div>
                            </ResourceForm>
                        </CardContent>
                    </Card>
                </CrudPage>
            </div>
        </>
    );
}
