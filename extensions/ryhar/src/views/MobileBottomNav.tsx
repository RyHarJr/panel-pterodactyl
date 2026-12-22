import { NamedIcon } from '@pterodactyl/sdk';
import { Navigation, NavigationLink, type NavItem } from '@pterodactyl/sdk/theme';

interface MobileBottomNavProps {
    items: readonly NavItem[];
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
 * RyHar MobileBottomNav for viewports below `lg` (< 1024px), shown only in the Server area:
 * Console, Files, Databases, Schedules, and Startup (5 direct tabs).
 */
export default function MobileBottomNav({ items }: MobileBottomNavProps) {
    const serverItems = selectServerBottomItems(items);

    return (
        <nav
            aria-label='Bottom navigation'
            className='fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-lg lg:hidden'
        >
            <div className='mx-auto flex w-full max-w-lg items-center px-2 sm:px-4'>
                <Navigation items={serverItems}>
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
            </div>
        </nav>
    );
}
