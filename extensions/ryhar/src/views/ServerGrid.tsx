import { Play, RotateCcw, Server as ServerIcon, Square } from 'lucide-react';
import {
    Button,
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
    PageHeading,
    PanelLink,
    Spinner,
    Switch,
} from '@pterodactyl/sdk';
import { Slot, View, type ServerListItem, type ServerListModel, type ViewProps } from '@pterodactyl/sdk/theme';

function PowerButtons({ item }: { item: ServerListItem }) {
    const { state, permissions, actions, sending } = item;

    if (state.kind !== 'ready') {
        return null;
    }

    return (
        <div className='flex w-full items-center gap-2 border-t border-border pt-3 [&>button]:flex-1 sm:[&>button]:flex-none'>
            {state.power === 'offline' ? (
                permissions.start && (
                    <Button size='xsmall' color='green' disabled={sending} onClick={actions.start}>
                        <Play className='size-3.5' aria-hidden /> Start
                    </Button>
                )
            ) : (
                <>
                    {permissions.restart && (
                        <Button size='xsmall' color='grey' disabled={sending} onClick={actions.restart}>
                            <RotateCcw className='size-3.5' aria-hidden /> Restart
                        </Button>
                    )}
                    {permissions.stop && (
                        <Button size='xsmall' color='red' disabled={sending} onClick={actions.stop}>
                            <Square className='size-3.5' aria-hidden /> Stop
                        </Button>
                    )}
                </>
            )}
        </div>
    );
}

function ServerTile({ item }: { item: ServerListItem }) {
    const { server } = item;

    return (
        <li className='flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-border bg-card p-3.5 transition-colors duration-200 hover:border-primary/40 sm:p-5'>
            <Slot name='dashboard.serverRow.before' data={server} />
            <PanelLink
                destination={{ to: '/server/$id', params: { id: item.identifier } }}
                aria-label={item.name}
                className='block min-w-0 text-foreground no-underline'
            >
                <View name='dashboard.serverCard' server={server} />
            </PanelLink>
            <Slot name='dashboard.serverRow.metrics.after' data={server} />
            <PowerButtons item={item} />
            <Slot name='dashboard.serverRow.after' data={server} />
        </li>
    );
}

function Pager({ model }: { model: ServerListModel }) {
    const { pagination, actions } = model;

    if (!pagination || pagination.totalPages < 2) {
        return null;
    }

    return (
        <nav aria-label='Pages' className='mt-5 sm:mt-6 flex items-center justify-center gap-3 text-sm'>
            <Button
                size='xsmall'
                color='grey'
                disabled={pagination.currentPage === 1}
                onClick={() => actions.setPage(pagination.currentPage - 1)}
            >
                Previous
            </Button>
            <span className='font-medium text-muted-foreground tabular-nums'>
                {pagination.currentPage} / {pagination.totalPages}
            </span>
            <Button
                size='xsmall'
                color='grey'
                disabled={pagination.currentPage === pagination.totalPages}
                onClick={() => actions.setPage(pagination.currentPage + 1)}
            >
                Next
            </Button>
        </nav>
    );
}

/** Mobile-first responsive server grid (`1 -> 2 -> 3` columns) with thumb-friendly quick actions. */
export default function ServerGrid({ model }: ViewProps<'dashboard.serverList'>) {
    const others = model.scope === 'others';

    return (
        <>
            <PageHeading
                title='Servers'
                description='Monitor status, live resource telemetry, and manage your instances.'
                actions={
                    model.canViewOthers && (
                        <Switch
                            checked={others}
                            onChange={() => model.actions.setScope(others ? 'mine' : 'others')}
                            label="Show other users' servers"
                            controlPosition='end'
                        />
                    )
                }
            />
            <Slot name='dashboard.before' />
            {model.loading && <Spinner size='large' centered />}
            {!model.loading && model.servers.length === 0 && (
                <Empty>
                    <EmptyHeader>
                        <EmptyMedia variant='icon'>
                            <ServerIcon />
                        </EmptyMedia>
                        <EmptyTitle>No servers yet</EmptyTitle>
                        <EmptyDescription>Servers you own or are invited to will appear here.</EmptyDescription>
                    </EmptyHeader>
                </Empty>
            )}
            {!model.loading && model.servers.length > 0 && (
                <ul className='grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3'>
                    {model.servers.map((item) => (
                        <ServerTile key={item.uuid} item={item} />
                    ))}
                </ul>
            )}
            <Pager model={model} />
            <Slot name='dashboard.after' />
        </>
    );
}
