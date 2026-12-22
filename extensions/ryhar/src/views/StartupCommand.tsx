import { useState } from 'react';
import { ChevronDown, Copy, Terminal } from 'lucide-react';
import { Button, CopyOnClick, cn } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';

/**
 * Collapsible RyHar Startup Command card:
 * Hidden by default to keep the Startup page clean (especially for long shell scripts on mobile),
 * with one-tap expand/collapse and always-accessible copy action.
 */
export default function StartupCommand({ model, className }: ViewProps<'server.startup.command'>) {
    const [open, setOpen] = useState(false);

    return (
        <section className={cn('min-w-0 overflow-hidden rounded-xl border border-border bg-card', className)}>
            <div
                className={cn(
                    'flex items-center justify-between gap-2 px-3.5 py-3 sm:px-5 sm:py-3.5',
                    open && 'border-b border-border bg-muted/40'
                )}
            >
                <button
                    type='button'
                    onClick={() => setOpen((prev) => !prev)}
                    aria-expanded={open}
                    className='group flex min-w-0 flex-1 items-center gap-3 text-left outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded-lg'
                >
                    <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary'>
                        <Terminal className='size-4' aria-hidden />
                    </span>
                    <span className='min-w-0 flex-1'>
                        <span className='block font-header text-sm font-bold tracking-tight text-foreground sm:text-base'>
                            Startup Command
                        </span>
                        <span className='block truncate text-xs text-muted-foreground'>
                            {open ? 'Tap to hide startup command' : 'Hidden by default · tap to view'}
                        </span>
                    </span>
                    <ChevronDown
                        className={cn(
                            'size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground',
                            open && 'rotate-180 text-primary'
                        )}
                        aria-hidden
                    />
                </button>

                {model.command && (
                    <CopyOnClick text={model.command}>
                        <Button.Text
                            type='button'
                            size='xsmall'
                            isSecondary
                            aria-label='Copy startup command'
                            className='shrink-0'
                        >
                            <Copy className='size-3.5' aria-hidden />
                        </Button.Text>
                    </CopyOnClick>
                )}
            </div>

            {open && (
                <div className='p-3.5 sm:p-5'>
                    <pre className='m-0 max-h-72 overflow-auto rounded-lg border border-border/60 bg-terminal px-3.5 py-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap sm:px-4 sm:text-[13px]'>
                        {model.command || 'No startup command configured.'}
                    </pre>
                </div>
            )}
        </section>
    );
}

