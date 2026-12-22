import { Server, ShieldCheck, Zap } from 'lucide-react';
import { Main, useThemeSettings, type ViewProps } from '@pterodactyl/sdk/theme';
import BrandMark from '../components/BrandMark';
import SchemeSwitch from '../components/SchemeSwitch';
import type { ThemeSettings } from '../theme-types';

const highlights = [
    {
        icon: Zap,
        title: 'Instant Control',
        description: 'Live WebSocket console, real-time telemetry, and fast power actions.',
        tint: 'border-primary/25 bg-primary/10 text-primary',
    },
    {
        icon: ShieldCheck,
        title: 'Isolated Containers',
        description: 'Every server runs inside dedicated Docker containers with granular permissions.',
        tint: 'border-success/25 bg-success/10 text-success',
    },
    {
        icon: Server,
        title: 'Full File & Backup Suite',
        description: 'Integrated code editor, SFTP access, scheduled tasks, and one-click backups.',
        tint: 'border-accent/25 bg-accent/10 text-accent',
    },
] as const;

/**
 * RyHar AuthPageShell-inspired layout: top brand bar + ambient glow + desktop 2-column split
 * (showcase left, sign-in card right) that stacks cleanly on mobile. Imports nothing from
 * `@pterodactyl/sdk` so the sign-in screen paints without waiting for the full SDK chunk.
 */
export default function AuthLayout({ model, children }: ViewProps<'layout.auth'>) {
    const { tagline } = useThemeSettings<ThemeSettings>();

    return (
        <div className='relative flex min-h-dvh flex-col overflow-x-clip bg-background text-foreground'>
            {/* Subtle RyHar ambient top glow */}
            <div
                aria-hidden='true'
                className='pointer-events-none absolute -top-28 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-linear-to-tr from-primary/15 via-primary/10 to-accent/15 blur-3xl'
            />

            <header className='relative z-10 mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-5 lg:px-8'>
                <BrandMark brand={model.brand} />
                <SchemeSwitch />
            </header>

            <Main className='relative z-10 flex flex-1 items-center justify-center px-4 pt-2 pb-8 sm:px-6 sm:py-6 lg:px-8 lg:py-8'>
                <div className='mx-auto grid w-full max-w-[440px] grid-cols-1 items-center gap-8 md:max-w-[460px] lg:max-w-5xl lg:grid-cols-12 lg:gap-12'>
                    {/* Desktop showcase column */}
                    <section className='hidden flex-col justify-center space-y-5 pr-2 lg:col-span-6 lg:flex'>
                        <div className='inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground'>
                            <span className='size-2 shrink-0 animate-pulse rounded-full bg-accent' aria-hidden />
                            <span>{model.brand.name} Control Panel</span>
                        </div>

                        <div className='space-y-2.5'>
                            <h1 className='font-header text-3xl leading-tight font-bold tracking-tight text-foreground xl:text-4xl'>
                                Welcome back to {model.brand.name}
                            </h1>
                            <p className='max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base'>
                                {tagline}
                            </p>
                        </div>

                        <div className='space-y-3 pt-1'>
                            {highlights.map((item) => {
                                const Glyph = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className='flex items-start gap-3.5 rounded-xl border border-border bg-card p-3.5'
                                    >
                                        <div
                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${item.tint}`}
                                        >
                                            <Glyph className='size-5' aria-hidden />
                                        </div>
                                        <div className='min-w-0'>
                                            <p className='font-header text-sm font-bold text-foreground'>
                                                {item.title}
                                            </p>
                                            <p className='mt-0.5 text-xs leading-relaxed text-muted-foreground'>
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Auth card column */}
                    <div className='flex w-full flex-col items-center lg:col-span-6 lg:items-end'>
                        <div className='w-full max-w-[440px] rounded-xl border border-border bg-card p-5 sm:p-7'>
                            {children}
                        </div>
                    </div>
                </div>
            </Main>
        </div>
    );
}
