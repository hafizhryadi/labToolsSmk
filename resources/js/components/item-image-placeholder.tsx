import { ImageIcon, Package, Wrench } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type ItemImagePlaceholderProps = {
    src?: string | null;
    alt: string;
    itemType?: string;
    itemCode?: string;
    variant?: 'thumbnail' | 'card' | 'detail';
    className?: string;
};

export default function ItemImagePlaceholder({
    src,
    alt,
    itemType = 'alat',
    itemCode,
    variant = 'thumbnail',
    className,
}: ItemImagePlaceholderProps) {
    const [hasError, setHasError] = useState(false);

    if (src && !hasError) {
        return (
            <div
                className={cn(
                    'overflow-hidden bg-muted/30',
                    variant === 'thumbnail' &&
                        'size-12 shrink-0 rounded-lg border',
                    variant === 'card' && 'h-36 w-full border-b',
                    variant === 'detail' &&
                        'h-44 w-full shrink-0 rounded-xl border sm:w-56',
                    className,
                )}
            >
                <img
                    src={src}
                    alt={alt}
                    onError={() => setHasError(true)}
                    className="size-full object-cover"
                />
            </div>
        );
    }

    const TypeIcon = itemType === 'bahan' ? Package : Wrench;

    if (variant === 'thumbnail') {
        return (
            <div
                role="img"
                aria-label={`Placeholder gambar ${alt}`}
                title="Placeholder gambar item"
                className={cn(
                    'flex size-12 shrink-0 flex-col items-center justify-center rounded-lg border border-dashed border-border/80 bg-muted/40 text-muted-foreground',
                    className,
                )}
            >
                <ImageIcon className="size-4 stroke-[1.6] opacity-70" />
                <span className="mt-0.5 text-[9px] font-medium tracking-tight opacity-70">
                    Foto
                </span>
            </div>
        );
    }

    if (variant === 'card') {
        return (
            <div
                role="img"
                aria-label={`Placeholder gambar ${alt}`}
                className={cn(
                    'relative flex h-36 w-full flex-col items-center justify-center gap-1.5 border-b border-dashed border-border/80 bg-linear-to-br from-muted/60 via-muted/30 to-background px-4 text-muted-foreground',
                    className,
                )}
            >
                <div className="flex size-11 items-center justify-center rounded-xl border border-border/70 bg-background/80 shadow-2xs">
                    <ImageIcon className="size-5 stroke-[1.6] text-muted-foreground/80" />
                </div>
                <span className="text-[11px] font-medium text-muted-foreground/80">
                    Gambar belum tersedia
                </span>
                <div className="absolute top-2.5 left-3 flex items-center gap-1 rounded-md bg-background/80 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground backdrop-blur-xs">
                    <TypeIcon className="size-3" />
                    <span className="capitalize">{itemType}</span>
                </div>
                {itemCode && (
                    <span className="absolute right-3 bottom-2 font-mono text-[10px] text-muted-foreground/70">
                        {itemCode}
                    </span>
                )}
            </div>
        );
    }

    return (
        <div
            role="img"
            aria-label={`Placeholder gambar ${alt}`}
            className={cn(
                'flex h-44 w-full shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border/80 bg-linear-to-br from-muted/50 via-muted/30 to-background p-4 text-center text-muted-foreground sm:w-56',
                className,
            )}
        >
            <div className="flex size-12 items-center justify-center rounded-xl border bg-background/80 shadow-2xs">
                <ImageIcon className="size-6 stroke-[1.5] text-muted-foreground/80" />
            </div>
            <div className="space-y-0.5">
                <p className="text-xs font-medium text-foreground/80">
                    Placeholder Gambar
                </p>
                <p className="text-[11px] text-muted-foreground">
                    Foto peralatan belum diunggah
                </p>
            </div>
        </div>
    );
}
