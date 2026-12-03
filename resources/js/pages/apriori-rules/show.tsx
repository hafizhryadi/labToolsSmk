import { Head, Link } from '@inertiajs/react';
import { CrudPage } from '@/components/crud-page';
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
export default function RuleShow({ rule }: { rule: Rule }) {
    return (
        <>
            <Head title="Apriori rule" />
            <CrudPage
                title="Apriori rule"
                action={
                    <Button asChild variant="outline">
                        <Link href="/apriori-rules">Back</Link>
                    </Button>
                }
            >
                <div className="grid max-w-2xl gap-3 rounded-lg border p-6 text-sm sm:grid-cols-2">
                    <strong>Antecedent</strong>
                    <span>{values(rule.antecedent)}</span>
                    <strong>Consequent</strong>
                    <span>{values(rule.consequent)}</span>
                    <strong>Support</strong>
                    <span>{rule.support}%</span>
                    <strong>Confidence</strong>
                    <span>{rule.confidence}%</span>
                    <strong>Lift</strong>
                    <span>{rule.lift ?? '-'}</span>
                </div>
            </CrudPage>
        </>
    );
}
