import { Badge } from '@/components/ui/badge';

export default function ToolAvailabilityBadge({
    availableStock,
}: {
    availableStock: number;
}) {
    return (
        <Badge variant={availableStock > 0 ? 'secondary' : 'destructive'}>
            {availableStock > 0 ? `${availableStock} tersedia` : 'Habis'}
        </Badge>
    );
}
