import { Badge, NamedIcon, cn } from '@pterodactyl/sdk';
import {
    Navigation,
    NavigationLink,
    Slot,
    type AccountArea,
    type AdminArea,
    type AppArea,
    type ServerArea,
    type ServerRunState,
    type UiTone,
} from '@pterodactyl/sdk/theme';

type ActiveArea = AccountArea | ServerArea | AdminArea;

const stateTone: Record<ServerRunState, UiTone> = {
    running: 'success',
    starting: 'warning',
    stopping: 'warning',
    offline: 'danger',
};

const navItemClass = [
    'flex items-center gap-3 rounded-lg px-3 py-2.5 min-h-[42px] text-sm font-medium no-underline transition-colors',
    'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
    'data-[status=active]:bg-primary/10 data-[status=active]:text-primary data-[status=active]:ring-1 data-[status=active]:ring-inset data-[status=active]:ring-primary/25 data-[status=active]:font-semibold',
].join(' ');

function AreaSlot({ area, at, compact }: { area: ActiveArea; at: 'before' | 'after'; compact?: boolean }) {
    if (area.kind === 'server') {
        return <Slot name={`server.navigation.${at}`} data={area.server} compact={compact} />;
    }

    if (area.kind === 'account') {
        return <Slot name={`account.navigation.${at}`} compact={compact} />;
    }

    return <Slot name={`panel.navigation.${at}`} compact={compact} />;
}

interface AreaNavProps {
    area: AppArea;
    collapsed?: boolean;
}

/** Draws the navigation of the active area (Server, Account, or Administration) inside the RyHar sidebar. */
export default function AreaNav({ area, collapsed = false }: AreaNavProps) {
    if (area.kind === 'dashboard') {
        return null;
    }

    const items = area.kind === 'server' && area.adminLink ? [...area.nav.items, area.adminLink] : area.nav.items;
    const heading = { server: 'Server', account: 'Account', admin: 'Administration' }[area.kind];

    return (
        <div className='space-y-2'>
            {!collapsed && (
                <div className='flex items-center justify-between gap-2 px-3'>
                    <p className='text-[11px] font-bold uppercase tracking-wider text-muted-foreground'>{heading}</p>
                    {area.kind === 'server' && area.state && (
                        <Badge size='sm' variant='soft' tone={stateTone[area.state]}>
                            {area.state}
                        </Badge>
                    )}
                </div>
            )}
            {area.kind === 'server' && !collapsed && (
                <p className='truncate px-3 font-header text-sm font-bold text-foreground' title={area.name}>
                    {area.name}
                </p>
            )}
            <nav aria-label={heading} className='flex flex-col gap-1'>
                <div className='min-w-0 overflow-hidden'>
                    <AreaSlot area={area} at='before' compact={collapsed} />
                </div>
                <Navigation items={items}>
                    {(item, { badge }) => (
                        <NavigationLink
                            item={item}
                            title={collapsed ? item.label : undefined}
                            className={cn(navItemClass, collapsed && 'justify-center px-0')}
                        >
                            {item.icon && <NamedIcon name={item.icon} size={18} className='shrink-0' aria-hidden />}
                            {!collapsed && <span className='min-w-0 flex-1 truncate'>{item.label}</span>}
                            {!collapsed && badge}
                        </NavigationLink>
                    )}
                </Navigation>
                <div className='min-w-0 overflow-hidden'>
                    <AreaSlot area={area} at='after' compact={collapsed} />
                </div>
            </nav>
        </div>
    );
}

