import { Head, Link } from '@inertiajs/react';
import { CrudPage, FormField, ResourceForm } from '@/components/crud-page';
import { Button } from '@/components/ui/button';

export default function RuleCreate() {
    return (
        <>
            <Head title="Add Apriori rule" />
            <CrudPage
                title="Add Apriori rule"
                action={
                    <Button asChild variant="outline">
                        <Link href="/apriori-rules">Back</Link>
                    </Button>
                }
            >
                <ResourceForm action="/apriori-rules">
                    <FormField
                        name="antecedent"
                        label="Antecedent"
                        placeholder="Keyboard, Mouse"
                    />
                    <FormField
                        name="consequent"
                        label="Consequent"
                        placeholder="LAN Cable"
                    />
                    <FormField
                        name="support"
                        label="Support (%)"
                        type="number"
                        defaultValue={0}
                    />
                    <FormField
                        name="confidence"
                        label="Confidence (%)"
                        type="number"
                        defaultValue={0}
                    />
                    <FormField
                        name="lift"
                        label="Lift"
                        type="number"
                        defaultValue={0}
                        required={false}
                    />
                </ResourceForm>
            </CrudPage>
        </>
    );
}
