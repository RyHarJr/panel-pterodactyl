import { useEffect, useState } from 'react';
import { ChevronRight, LogOut, Menu, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { Avatar, NamedIcon, PanelLink, SpinnerOverlay, cn, usePanelLocation } from '@pterodactyl/sdk';
import { Main, Slot, View, usePageTitle, type ViewProps } from '@pterodactyl/sdk/theme';
import BrandMark from '../components/BrandMark';
import SchemeSwitch from '../components/SchemeSwitch';
import AreaNav from './AreaNav';
import MobileBottomNav from './MobileBottomNav';

const STORAGE_KEY = 'ryhar-sidebar-collapsed';

const navItemClass = [
    'flex items-center gap-3 rounded-lg px-3 py-2.5 min-h-[44px] lg:min-h-[42px] text-sm font-medium no-underline transition-colors',
    'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
    'data-[status=active]:bg-primary/10 data-[status=active]:text-primary data-[status=active]:ring-1 data-[status=active]:ring-inset data-[status=active]:ring-primary/25 data-[status=active]:font-semibold',
].join(' ');

function readCollapsed(): boolean {
    try {
        return typeof window !== 'undefined' && window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
        return false;
    }
}

/**
 * Mobile-first RyHar Panel application shell:
 * - Mobile (< lg): compact 56px top bar + fixed bottom navigation bar + slide-over drawer.
 * - Desktop (lg+): collapsible sticky sidebar (`w-64` / `w-16`) + sticky top navbar with breadcrumb.
 * Renders a single sidebar landmark so every extension slot mounts once.
 */
export default function AppShell({ model, children }: ViewProps<'layout.app'>) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(readCollapsed);
    const { pathname } = usePanelLocation();
    const pageTitle = usePageTitle();

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (typeof window === 'undefined' || !window.visualViewport) return;

        const vv = window.visualViewport;
        const syncKeyboardInset = () => {
            const inset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
            document.documentElement.style.setProperty('--ryhar-keyboard-inset', `${inset}px`);
        };

        syncKeyboardInset();
        vv.addEventListener('resize', syncKeyboardInset);
        vv.addEventListener('scroll', syncKeyboardInset);

        return () => {
            vv.removeEventListener('resize', syncKeyboardInset);
            vv.removeEventListener('scroll', syncKeyboardInset);
            document.documentElement.style.removeProperty('--ryhar-keyboard-inset');
        };
    }, []);

    const toggleCollapsed = () => {
        setCollapsed((prev) => {
            const next = !prev;

            try {
                window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
            } catch {
                // Ignore storage quota or private-mode restrictions.
            }

            return next;
        });
    };

    const areaLabel = {
        dashboard: 'Dashboard',
        server: model.area.kind === 'server' ? model.area.name : 'Server',
        account: 'Account',
        admin: 'Administration',
    }[model.area.kind];

    return (
        <div className='flex min-h-dvh bg-background text-foreground'>
            <SpinnerOverlay visible={model.signingOut} fixed />

            {/* Mobile drawer backdrop */}
            {mobileOpen && (
                <div
                    aria-hidden='true'
                    onClick={() => setMobileOpen(false)}
                    className='fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden'
                />
            )}

            {/* Single responsive sidebar: slide-over drawer below lg, collapsible sticky sidebar on lg+ */}
            <aside
                id='ryhar-sidebar'
                aria-label='Sidebar navigation'
                className={cn(
                    'fixed top-0 left-0 z-50 flex h-dvh w-[84vw] max-w-[320px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar shadow-xl transition-[transform,width] duration-200 ease-out',
                    'max-lg:rounded-r-xl max-lg:pb-[env(safe-area-inset-bottom)] lg:sticky lg:z-20 lg:max-w-none lg:translate-x-0 lg:shadow-none',
                    collapsed ? 'lg:w-16' : 'lg:w-sidebar',
                    mobileOpen ? 'translate-x-0' : '-translate-x-full max-lg:pointer-events-none'
                )}
            >
                <div
                    className={cn(
                        'flex h-14 sm:h-16 shrink-0 items-center justify-between gap-2 border-b border-sidebar-border',
                        collapsed ? 'px-4 lg:justify-center lg:px-2' : 'px-4 sm:px-5'
                    )}
                >
                    <PanelLink
                        destination={{ to: '/' }}
                        title={collapsed ? model.brand.name : undefined}
                        className='inline-flex min-w-0 items-center no-underline'
                    >
                        <BrandMark brand={model.brand} collapsed={collapsed} />
                    </PanelLink>
                    <button
                        type='button'
                        aria-label='Close navigation'
                        onClick={() => setMobileOpen(false)}
                        className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden'
                    >
                        <X className='size-5' aria-hidden />
                    </button>
                </div>

                <div className='flex-1 space-y-5 overflow-y-auto overscroll-contain px-2.5 py-4'>
                    <div className='space-y-1.5'>
                        <p
                            className={cn(
                                'px-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground',
                                collapsed && 'lg:hidden'
                            )}
                        >
                            Main
                        </p>
                        <nav aria-label='Main' className='flex flex-col gap-1'>
                            <div className='min-w-0 overflow-hidden'>
                                <Slot name='nav.items.before' compact={collapsed} />
                            </div>
                            {model.links.map((link) => (
                                <PanelLink
                                    key={link.id}
                                    destination={link.destination}
                                    exact={link.exact}
                                    title={collapsed ? link.label : undefined}
                                    className={cn(navItemClass, collapsed && 'lg:justify-center lg:px-0')}
                                >
                                    <NamedIcon name={link.icon} size={18} className='shrink-0' aria-hidden />
                                    <span className={cn('min-w-0 flex-1 truncate', collapsed && 'lg:hidden')}>
                                        {link.label}
                                    </span>
                                </PanelLink>
                            ))}
                            <div className='min-w-0 overflow-hidden'>
                                <Slot name='nav.items.after' compact={collapsed} />
                            </div>
                        </nav>
                    </div>

                    <AreaNav area={model.area} collapsed={collapsed} />
                </div>

                <div className='shrink-0 border-t border-sidebar-border p-3'>
                    <div className={cn('flex items-center gap-2', collapsed && 'lg:flex-col lg:justify-center')}>
                        <PanelLink
                            destination={{ to: '/account' }}
                            title={model.user.username}
                            className={cn(
                                'flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 rounded-lg p-1.5 text-foreground no-underline transition-colors hover:bg-sidebar-accent',
                                collapsed && 'lg:min-h-0 lg:flex-none lg:justify-center'
                            )}
                        >
                            <Avatar name={model.user.uuid} size={32} />
                            <div className={cn('min-w-0 flex-1', collapsed && 'lg:hidden')}>
                                <p className='truncate text-sm font-semibold leading-tight text-foreground'>
                                    {model.user.username}
                                </p>
                                <p className='truncate text-xs text-muted-foreground'>Account</p>
                            </div>
                        </PanelLink>
                        <button
                            type='button'
                            aria-label='Sign out'
                            title='Sign out'
                            onClick={model.signOut}
                            className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-destructive/20 bg-destructive/10 text-destructive transition-colors hover:bg-destructive hover:text-destructive-foreground lg:h-9 lg:w-9'
                        >
                            <LogOut className='size-4' aria-hidden />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main content column with sticky top navbar + mobile bottom nav */}
            <div className='flex min-w-0 flex-1 flex-col'>
                <header className='sticky top-0 z-30 flex h-14 sm:h-16 shrink-0 items-center justify-between gap-2 sm:gap-3 border-b border-border bg-card/95 px-3 sm:px-6 lg:px-8 backdrop-blur-md'>
                    <div className='flex min-w-0 items-center gap-2 sm:gap-2.5'>
                        <button
                            type='button'
                            aria-expanded={mobileOpen}
                            aria-controls='ryhar-sidebar'
                            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
                            onClick={() => setMobileOpen((open) => !open)}
                            className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden'
                        >
                            {mobileOpen ? <X className='size-5' aria-hidden /> : <Menu className='size-5' aria-hidden />}
                        </button>

                        <button
                            type='button'
                            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                            onClick={toggleCollapsed}
                            className='hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:bg-muted hover:text-foreground lg:inline-flex'
                        >
                            {collapsed ? (
                                <PanelLeftOpen className='size-4' aria-hidden />
                            ) : (
                                <PanelLeftClose className='size-4' aria-hidden />
                            )}
                        </button>

                        <PanelLink destination={{ to: '/' }} className='inline-flex min-w-0 items-center no-underline lg:hidden'>
                            <BrandMark brand={model.brand} compact />
                        </PanelLink>

                        <div className='hidden min-w-0 items-center gap-1.5 text-sm lg:flex'>
                            <PanelLink
                                destination={{ to: '/' }}
                                className='shrink-0 font-medium text-muted-foreground no-underline transition-colors hover:text-foreground'
                            >
                                Panel
                            </PanelLink>
                            <ChevronRight className='size-3.5 shrink-0 text-muted-foreground/60' aria-hidden />
                            <span className='truncate font-semibold text-foreground'>{pageTitle || areaLabel}</span>
                        </div>
                    </div>

                    <div className='flex shrink-0 items-center gap-1.5 sm:gap-2'>
                        <View
                            name='app.search'
                            className='inline-flex h-10 sm:h-9 items-center justify-center gap-2 rounded-lg border border-border bg-background px-2.5 sm:px-3 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-muted hover:text-foreground'
                        />
                        <SchemeSwitch />
                    </div>
                </header>

                <Main className={cn('isolate min-w-0 flex-1', model.area.kind === 'server' && 'pb-24 lg:pb-0')}>
                    {children}
                </Main>

                {model.area.kind === 'server' && <MobileBottomNav items={model.area.nav.items} />}
            </div>
        </div>
    );
}
