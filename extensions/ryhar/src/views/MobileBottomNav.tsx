import { Menu } from 'lucide-react';
import { NamedIcon, PanelLink, cn } from '@pterodactyl/sdk';
import { Navigation, NavigationLink, type AppLayoutModel, type NavItem } from '@pterodactyl/sdk/theme';

interface MobileBottomNavProps {
    model: AppLayoutModel;
    drawerOpen: boolean;
    onOpenDrawer: () => void;
}

const tabClass = [
    'group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 min-h-[48px] py-1 rounded-lg no-underline transition-colors',
    'text-muted-foreground hover:text-foreground',
    'data-[status=active]:text-primary',
].join(' ');

const pillClass = [
    'flex h-7 w-11 items-center justify-center rounded-full transition-colors',
    'group-data-[status=active]:bg-primary/15',
].join(' ');

function isStartupItem(item: NavItem): boolean {
    return item.icon === 'rocket' || item.label.toLowerCase() === 'startup';
}

function selectServerBottomItems(items: readonly NavItem[]): NavItem[] {
    const startup = items.find(isStartupItem);

    if (!startup) {
        return items.slice(0, 5);
    }

    const others = items.filter((item) => item !== startup).slice(0, 4);

    return [...others, startup];
}

/**
 * RyHar MobileBottomNav for viewports below `lg` (< 1024px).
 * - Server area: Console, Files, Databases, Schedules, and Startup (5 direct tabs).
 * - Account area: Account, API Credentials, SSH Keys, Activity.
 * - Dashboard / Admin: main links + Menu trigger for drawer access.
 */
export default function MobileBottomNav({ model, drawerOpen, onOpenDrawer }: MobileBottomNavProps) {
    const serverItems = model.area.kind === 'server' ? selectServerBottomItems(model.area.nav.items) : null;
    const accountItems = model.area.kind === 'account' ? model.area.nav.items.slice(0, 5) : null;
    const areaItems = serverItems ?? accountItems;

    return (
        <nav
            aria-label='Bottom navigation'
            className='fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-lg lg:hidden'
        >
            <div className='mx-auto flex w-full max-w-lg items-center px-2 sm:px-4'>
                {areaItems ? (
                    <Navigation items={areaItems}>
                        {(item) => (
                            <NavigationLink item={item} className={tabClass}>
                                <span className={pillClass}>
                                    {item.icon && <NamedIcon name={item.icon} size={19} className='shrink-0' aria-hidden />}
                                </span>
                                <span className='max-w-full truncate px-0.5 text-[11px] font-medium leading-none group-data-[status=active]:font-semibold'>
                                    {item.label}
                                </span>
                            </NavigationLink>
                        )}
                    </Navigation>
                ) : (
                    <>
                        {model.links.slice(0, 4).map((link) => (
                            <PanelLink
                                key={link.id}
                                destination={link.destination}
                                exact={link.exact}
                                className={tabClass}
                            >
                                <span className={pillClass}>
                                    <NamedIcon name={link.icon} size={19} className='shrink-0' aria-hidden />
                                </span>
                                <span className='max-w-full truncate px-0.5 text-[11px] font-medium leading-none group-data-[status=active]:font-semibold'>
                                    {link.label}
                                </span>
                            </PanelLink>
                        ))}
                        <button
                            type='button'
                            onClick={onOpenDrawer}
                            aria-expanded={drawerOpen}
                            aria-controls='ryhar-sidebar'
                            className={cn(tabClass, drawerOpen && 'text-primary')}
                        >
                            <span className={cn(pillClass, drawerOpen && 'bg-primary/15')}>
                                <Menu className='size-[19px] shrink-0' aria-hidden />
                            </span>
                            <span
                                className={cn(
                                    'max-w-full truncate px-0.5 text-[11px] font-medium leading-none',
                                    drawerOpen && 'font-semibold'
                                )}
                            >
                                Menu
                            </span>
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}
