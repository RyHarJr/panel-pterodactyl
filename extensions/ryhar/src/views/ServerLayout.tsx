import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Server } from 'lucide-react';
import {
    Badge,
    SocketEvent,
    serverResourcesQueryOptions,
    usePanelLocation,
    useServerWebsocketEvent,
} from '@pterodactyl/sdk';
import {
    Main,
    View,
    useActiveNavItem,
    type ServerRunState,
    type UiTone,
    type ViewProps,
} from '@pterodactyl/sdk/theme';
import { isServerRunState, resolveRunState } from '../utils/serverState';

const stateConfig: Record<ServerRunState, { tone: UiTone; emblem: string; dot: string; label: string }> = {
    running: {
        tone: 'success',
        emblem: 'border-success/25 bg-success/10 text-success',
        dot: 'bg-success',
        label: 'Running',
    },
    starting: {
        tone: 'warning',
        emblem: 'border-warning/25 bg-warning/10 text-warning',
        dot: 'bg-warning',
        label: 'Starting',
    },
    stopping: {
        tone: 'warning',
        emblem: 'border-warning/25 bg-warning/10 text-warning',
        dot: 'bg-warning',
        label: 'Stopping',
    },
    offline: {
        tone: 'danger',
        emblem: 'border-destructive/25 bg-destructive/10 text-destructive',
        dot: 'bg-destructive',
        label: 'Offline',
    },
};

/**
 * Mobile-first server layout: renders the compact identity header with status emblem, pill badge,
 * and power controls only on the Console route (`/server/:id`), keeping other server tabs clean.
 */
export default function ServerLayout({ model, children }: ViewProps<'layout.server'>) {
    const { pathname } = usePanelLocation();
    const activeItem = useActiveNavItem(model.nav.items);
    const isConsole = activeItem ? activeItem.id === 'index' : /^\/server\/[^/]+\/?$/.test(pathname);

    const [live, setLive] = useState<{ uuid: string; state: ServerRunState | null; uptime: number | null }>({
        uuid: model.uuid,
        state: null,
        uptime: null,
    });

    const { data: cachedUptime } = useQuery({
        ...serverResourcesQueryOptions(model.uuid),
        enabled: false,
        select: (resources) => resources.attributes.resources.uptime,
    });

    useServerWebsocketEvent(SocketEvent.STATUS, (raw) => {
        if (!isServerRunState(raw)) return;

        setLive((prev) => ({
            uuid: model.uuid,
            state: raw,
            uptime: raw === 'offline' ? 0 : prev.uuid === model.uuid ? prev.uptime : null,
        }));
    });

    useServerWebsocketEvent(SocketEvent.STATS, (raw) => {
        try {
            const parsed = JSON.parse(raw) as { state?: unknown; uptime?: unknown };
            const nextState = isServerRunState(parsed.state) ? parsed.state : null;
            const nextUptime = typeof parsed.uptime === 'number' ? parsed.uptime : null;

            if (nextState !== null || nextUptime !== null) {
                setLive((prev) => ({
                    uuid: model.uuid,
                    state: nextState ?? (prev.uuid === model.uuid ? prev.state : null),
                    uptime: nextUptime ?? (prev.uuid === model.uuid ? prev.uptime : null),
                }));
            }
        } catch {
            // Ignore malformed websocket frames.
        }
    });

    const liveState = live.uuid === model.uuid ? live.state : null;
    const liveUptime = live.uuid === model.uuid ? live.uptime : null;
    const resolvedState = resolveRunState(liveState ?? model.state, liveUptime ?? cachedUptime);
    const status = stateConfig[resolvedState];

    return (
        <Main>
            {isConsole && (
                <header className='page-width mt-3 mb-3 sm:mt-5 sm:mb-4'>
                    <div className='flex flex-col gap-3 rounded-xl border border-border bg-card p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-5'>
                        <div className='flex min-w-0 items-center gap-3'>
                            <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${status.emblem}`}
                            >
                                <Server className='size-5' aria-hidden />
                            </div>
                            <div className='min-w-0 flex-1'>
                                <h1 className='truncate font-header text-base font-bold tracking-tight text-foreground sm:text-lg'>
                                    {model.name}
                                </h1>
                                <div className='mt-1 flex items-center gap-2'>
                                    <Badge size='sm' variant='soft' tone={status.tone}>
                                        <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden />
                                        {status.label}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        {model.conflict === null && (
                            <div className='w-full sm:w-auto sm:shrink-0 [&_button]:flex-1 sm:[&_button]:flex-none'>
                                <View name='server.power' className='w-full sm:w-auto' />
                            </div>
                        )}
                    </div>
                </header>
            )}
            {children}
        </Main>
    );
}
