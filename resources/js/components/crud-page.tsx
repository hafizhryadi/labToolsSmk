import { Form, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export function CrudPage({
    title,
    description,
    action,
    children,
}: {
    title: string;
    description?: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    return (
        <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
                <Heading title={title} description={description} />
                {action}
            </div>
            {children}
        </div>
    );
}

export function FormField({
    name,
    label,
    type = 'text',
    defaultValue,
    required = true,
    placeholder,
    accept,
}: {
    name: string;
    label: string;
    type?: string;
    defaultValue?: string | number | null;
    required?: boolean;
    placeholder?: string;
    accept?: string;
}) {
    const { errors } = usePage<{ errors: Record<string, string> }>().props;

    return (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Input
                id={name}
                name={name}
                type={type}
                defaultValue={
                    type === 'file' ? undefined : (defaultValue ?? '')
                }
                required={required}
                placeholder={placeholder}
                accept={accept}
            />
            <InputError message={errors[name]} />
        </div>
    );
}

export function SelectField({
    name,
    label,
    options,
    defaultValue,
}: {
    name: string;
    label: string;
    options: { value: string; label: string }[];
    defaultValue?: string | number | null;
}) {
    const { errors } = usePage<{ errors: Record<string, string> }>().props;

    return (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Select
                name={name}
                defaultValue={defaultValue ? String(defaultValue) : undefined}
            >
                <SelectTrigger id={name} aria-label={label}>
                    <SelectValue
                        placeholder={`Select ${label.toLowerCase()}`}
                    />
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <InputError message={errors[name]} />
        </div>
    );
}

export function ResourceForm({
    action,
    method = 'post',
    children,
}: {
    action: string;
    method?: 'post' | 'put' | 'patch';
    children: ReactNode;
}) {
    return (
        <Form
            action={action}
            method={method}
            options={{ preserveScroll: true }}
            className="max-w-2xl space-y-6"
        >
            {({ processing }) => (
                <>
                    {children}
                    <div className="flex gap-3">
                        <Button disabled={processing}>
                            {processing ? 'Saving...' : 'Save'}
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={action.replace(/\/[^/]+$/, '')}>
                                Cancel
                            </Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}

export function DeleteButton({ action }: { action: string }) {
    return (
        <Form
            action={action}
            method="delete"
            options={{ preserveScroll: true }}
        >
            {({ processing }) => (
                <Button
                    type="submit"
                    variant="destructive"
                    size="sm"
                    disabled={processing}
                >
                    Delete
                </Button>
            )}
        </Form>
    );
}

export function Pagination({
    links,
}: {
    links?: { url: string | null; label: string; active: boolean }[];
}) {
    if (!links || links.length < 2) {
        return null;
    }

    return (
        <div className="flex flex-wrap gap-2">
            {links.map((link, index) =>
                link.url ? (
                    <Button
                        key={`${link.label}-${index}`}
                        asChild
                        size="sm"
                        variant={link.active ? 'default' : 'outline'}
                    >
                        <Link href={link.url} preserveScroll>
                            <span
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        </Link>
                    </Button>
                ) : (
                    <Button
                        key={`${link.label}-${index}`}
                        size="sm"
                        variant="outline"
                        disabled
                    >
                        <span
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    </Button>
                ),
            )}
        </div>
    );
}
