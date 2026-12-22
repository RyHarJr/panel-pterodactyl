import { useQuery } from '@tanstack/react-query';
import { Cpu, HardDrive, MemoryStick, Server } from 'lucide-react';
import { Badge, ProgressBar, Spinner, bytesToString, serverResourcesQueryOptions } from '@pterodactyl/sdk';
import {
    Slot,
    useThemeSettings,
    type ServerRunState,
    type ServerStatMetric,
    type UiTone,
    type ViewProps,
} from '@pterodactyl/sdk/theme';
import type { ThemeSettings } from '../theme-types';
import { resolveRunState } from '../utils/serverState';

const stateVisual: Record<ServerRunState, { tone: UiTone; emblem: string; dot: string; label: string }> = {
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

const percent = ({ value, limit }: ServerStatMetric) => (limit > 0 ? Math.min((value / limit) * 100, 100) : null);

function MetricTile({
    icon: Glyph,
    label,
    value,
    metric,
}: {
    icon: typeof Cpu;
    label: string;
    value: string;
    metric: ServerStatMetric;
}) {
    return (
        <div className='min-w-0 space-y-1.5 rounded-lg border border-border/70 bg-background/60 p-2 sm:p-2.5'>
            <div className='flex items-center gap-1 text-[10px] sm:text-[11px] font-medium text-muted-foreground'>
                <Glyph className='size-3 shrink-0' aria-hidden />
                <span className='truncate'>{label}</span>
            </div>
            <p className='truncate font-mono text-xs font-semibold text-foreground tabular-nums'>{value}</p>
            <ProgressBar value={percent(metric)} label={label} tone={metric.alarm ?? 'info'} />
        </div>
    );
}

/**
 * Mobile-first RyHar ServerCard: compact identity header + 3-column scannable metric strip
 * that keeps every card concise on narrow 320px+ phones without vertical bloat.
 */
export default function ServerCard({ model, server }: ViewProps<'dashboard.serverCard'>) {
    const { liveStats } = useThemeSettings<ThemeSettings>();
    const { state } = model;
    const { data: cachedUptime } = useQuery({
        ...serverResourcesQueryOptions(model.uuid),
        enabled: false,
        select: (resources) => resources.attributes.resources.uptime,
    });
    const visual = state.kind === 'ready' ? stateVisual[resolveRunState(state.power, cachedUptime)] : stateVisual.offline;

    return (
        <div className='min-w-0 space-y-3'>
            <div className='flex items-start gap-2.5 sm:gap-3'>
                <div
                    className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border ${
                        state.kind === 'unavailable' ? 'border-warning/25 bg-warning/10 text-warning' : visual.emblem
                    }`}
                >
                    <Server className='size-4.5 sm:size-5' aria-hidden />
                </div>

                <div className='min-w-0 flex-1'>
                    <div className='flex items-center gap-1.5 sm:gap-2'>
                        <h3 className='truncate font-header text-sm font-bold text-foreground sm:text-base'>
                            {model.name}
                        </h3>
                        <Slot name='dashboard.serverRow.name.after' data={server} />
                    </div>
                    <div className='mt-1 flex flex-wrap items-center gap-1.5'>
                        {state.kind === 'ready' && (
                            <Badge size='sm' variant='soft' tone={visual.tone}>
                                <span className={`size-1.5 rounded-full ${visual.dot}`} aria-hidden />
                                {visual.label}
                            </Badge>
                        )}
                        {state.kind === 'unavailable' && (
                            <Badge size='sm' variant='soft' tone='warning'>
                                {state.reason.replace('-', ' ')}
                            </Badge>
                        )}
                        <span className='min-w-0 truncate font-mono text-[11px] sm:text-xs text-muted-foreground'>
                            {model.address ?? 'No address'}
                        </span>
                    </div>
                </div>
            </div>

            {state.kind === 'loading' && (
                <div className='py-1'>
                    <Spinner size='small' />
                </div>
            )}

            {liveStats && state.kind === 'ready' && (
                <div className='grid grid-cols-3 gap-1.5 sm:gap-2.5'>
                    <MetricTile icon={Cpu} label='CPU' value={`${state.cpu.value.toFixed(0)}%`} metric={state.cpu} />
                    <MetricTile
                        icon={MemoryStick}
                        label='RAM'
                        value={bytesToString(state.memory.value)}
                        metric={state.memory}
                    />
                    <MetricTile
                        icon={HardDrive}
                        label='Disk'
                        value={bytesToString(state.disk.value)}
                        metric={state.disk}
                    />
                </div>
            )}
        </div>
    );
}
