import { Head, Link } from '@inertiajs/react';
import { CrudPage, FormField, ResourceForm } from '@/components/crud-page';
import { Button } from '@/components/ui/button';

type Rule = {
    id: number;
    antecedent: string[];
    consequent: string[];
    support: string | number;
    confidence: string | number;
    lift?: string | number | null;
};
const values = (value: string[] | string) =>
    Array.isArray(value) ? value.join(', ') : value;
export default function RuleEdit({ rule }: { rule: Rule }) {
    return (
        <>
            <Head title="Edit Apriori rule" />
            <CrudPage
                title="Edit Apriori rule"
                action={
                    <Button asChild variant="outline">
                        <Link href="/apriori-rules">Back</Link>
                    </Button>
                }
            >
                <ResourceForm action={`/apriori-rules/${rule.id}`} method="put">
                    <FormField
                        name="antecedent"
                        label="Antecedent"
                        defaultValue={values(rule.antecedent)}
                    />
                    <FormField
                        name="consequent"
                        label="Consequent"
                        defaultValue={values(rule.consequent)}
                    />
                    <FormField
                        name="support"
                        label="Support (%)"
                        type="number"
                        defaultValue={rule.support}
                    />
                    <FormField
                        name="confidence"
                        label="Confidence (%)"
                        type="number"
                        defaultValue={rule.confidence}
                    />
                    <FormField
                        name="lift"
                        label="Lift"
                        type="number"
                        defaultValue={rule.lift}
                        required={false}
                    />
                </ResourceForm>
            </CrudPage>
        </>
    );
}
