import { cn, type AppLayoutModel } from '@pterodactyl/sdk/theme';

interface BrandMarkProps {
    brand: AppLayoutModel['brand'];
    collapsed?: boolean;
    compact?: boolean;
    className?: string;
}

/**
 * RyHar Panel geometric R emblem paired with the panel name, or the administrator's
 * uploaded brand logo when configured.
 */
export default function BrandMark({ brand, collapsed = false, compact = false, className }: BrandMarkProps) {
    if (brand.logoUrl) {
        return (
            <span className={cn('inline-flex items-center gap-2 min-w-0', className)}>
                <img
                    src={brand.logoUrl}
                    alt={brand.name}
                    className={cn('w-auto shrink-0 object-contain', compact ? 'h-6' : 'h-7')}
                />
            </span>
        );
    }

    const parts = brand.name.trim().split(/\s+/);
    const hasSplit = parts.length >= 2;

    return (
        <span className={cn('inline-flex items-center min-w-0', compact ? 'gap-1.5' : 'gap-2', className)}>
            <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='7 6 18 20'
                fill='none'
                className={cn('w-auto shrink-0', compact ? 'h-[18px]' : 'h-6')}
                aria-hidden='true'
            >
                <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M7 6H18.7C22.4 6 25 8.6 25 12.25C25 15.9 22.4 18.5 18.7 18.5H11.5V26H7V6ZM11.5 10V14.5H18.2C19.8 14.5 20.7 13.6 20.7 12.25C20.7 10.9 19.8 10 18.2 10H11.5Z'
                    className='fill-foreground'
                />
                <path d='M13.9 19.8H19.4L25 26H19.5L13.9 19.8Z' className='fill-primary' />
            </svg>
            {!collapsed && (
                <span
                    className={cn(
                        'font-header font-bold tracking-tight text-foreground truncate leading-none',
                        compact ? 'text-base' : 'text-lg'
                    )}
                >
                    {hasSplit ? (
                        <>
                            {parts[0]}
                            <span className='font-semibold text-primary'> {parts.slice(1).join(' ')}</span>
                        </>
                    ) : (
                        brand.name
                    )}
                </span>
            )}
        </span>
    );
}
