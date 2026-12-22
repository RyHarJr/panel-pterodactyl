import { AreaChart, bytesToString, ChartCard, cn, Tooltip, type ChartSeries } from '@pterodactyl/sdk';
import type { ServerGraphPoint, ServerNetworkPoint, ViewProps } from '@pterodactyl/sdk/theme';

const CPU_SERIES: ChartSeries[] = [{ dataKey: 'value', color: 'var(--chart-1)' }];
const MEMORY_SERIES: ChartSeries[] = [{ dataKey: 'value', color: 'var(--chart-2)' }];
const NETWORK_SERIES: ChartSeries[] = [
    { dataKey: 'tx', color: 'var(--chart-1)' },
    { dataKey: 'rx', color: 'var(--chart-2)' },
];

function formatCpuTick(value: number): string {
    if (value <= 0) return '0%';
    if (value < 10) return `${value.toFixed(1)}%`;

    return `${Math.round(value)}%`;
}

function formatMemoryTick(mib: number): string {
    if (mib <= 0) return '0M';
    if (mib >= 1024) {
        const gib = mib / 1024;

        return `${gib >= 10 ? Math.round(gib) : gib.toFixed(1)}G`;
    }

    return `${Math.round(mib)}M`;
}

function formatNetworkTick(bytes: number): string {
    if (bytes <= 0) return '0 B';
    if (bytes < 1024) return `${Math.round(bytes)} B`;

    const kb = bytes / 1024;
    if (kb < 1024) return `${kb >= 100 ? Math.round(kb) : kb.toFixed(1)}K`;

    const mb = kb / 1024;
    if (mb < 1024) return `${mb >= 100 ? Math.round(mb) : mb.toFixed(1)}M`;

    const gb = mb / 1024;

    return `${gb >= 100 ? Math.round(gb) : gb.toFixed(1)}G`;
}

function formatMemoryBadge(mib: number): string {
    if (mib >= 1024) {
        return `${(mib / 1024).toFixed(2)} GiB`;
    }

    return `${Math.round(mib)} MiB`;
}

function latestPointValue(points: readonly ServerGraphPoint[]): number | null {
    for (let i = points.length - 1; i >= 0; i -= 1) {
        const value = points[i]?.value;
        if (value !== null && value !== undefined) {
            return value;
        }
    }

    return null;
}

function latestNetworkPoint(points: readonly ServerNetworkPoint[]): { rx: number | null; tx: number | null } {
    for (let i = points.length - 1; i >= 0; i -= 1) {
        const point = points[i];
        if (point && (point.rx !== null || point.tx !== null)) {
            return { rx: point.rx, tx: point.tx };
        }
    }

    return { rx: null, tx: null };
}

/**
 * RyHar Console Graphs:
 * - Compact single-line Y-axis ticks so labels like "400 B" never wrap or clip at the top.
 * - Live latest-reading pills in CPU/Memory headers and labeled In/Out indicators for Network.
 * - Responsive 1 -> 2 (Network spans full row on tablet) -> 3 columns on desktop.
 */
export default function Graphs({ model, className }: ViewProps<'server.graphs'>) {
    const { live, windowMs } = model;
    const latestCpu = latestPointValue(model.cpu.points);
    const latestMem = latestPointValue(model.memory.points);
    const latestNet = latestNetworkPoint(model.network.points);

    return (
        <div className={cn('grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3', className)}>
            <ChartCard
                title='CPU Load'
                legend={
                    <span className='inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-primary'>
                        <span className='size-1.5 rounded-full bg-chart-1' aria-hidden />
                        {latestCpu !== null ? `${latestCpu.toFixed(1)}%` : '--'}
                    </span>
                }
            >
                <AreaChart
                    data={model.cpu.points}
                    series={CPU_SERIES}
                    live={live}
                    windowMs={windowMs}
                    suggestedMax={model.cpu.limit > 0 ? model.cpu.limit : undefined}
                    tickFormatter={formatCpuTick}
                    height={172}
                />
            </ChartCard>

            <ChartCard
                title='Memory'
                legend={
                    <span className='inline-flex items-center gap-1.5 rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-accent'>
                        <span className='size-1.5 rounded-full bg-chart-2' aria-hidden />
                        {latestMem !== null ? formatMemoryBadge(latestMem) : '--'}
                    </span>
                }
            >
                <AreaChart
                    data={model.memory.points}
                    series={MEMORY_SERIES}
                    live={live}
                    windowMs={windowMs}
                    suggestedMax={model.memory.limit > 0 ? model.memory.limit : undefined}
                    tickFormatter={formatMemoryTick}
                    height={172}
                />
            </ChartCard>

            <ChartCard
                title='Network'
                className='md:col-span-2 xl:col-span-1'
                legend={
                    <div className='flex items-center gap-1.5'>
                        <Tooltip
                            arrow
                            content={latestNet.rx !== null ? `Inbound: ${bytesToString(latestNet.rx)}/s` : 'Inbound'}
                        >
                            <span className='inline-flex items-center gap-1 rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-accent'>
                                <span className='size-1.5 rounded-full bg-chart-2' aria-hidden />
                                In
                            </span>
                        </Tooltip>
                        <Tooltip
                            arrow
                            content={latestNet.tx !== null ? `Outbound: ${bytesToString(latestNet.tx)}/s` : 'Outbound'}
                        >
                            <span className='inline-flex items-center gap-1 rounded-md border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-primary'>
                                <span className='size-1.5 rounded-full bg-chart-1' aria-hidden />
                                Out
                            </span>
                        </Tooltip>
                    </div>
                }
            >
                <AreaChart
                    data={model.network.points}
                    series={NETWORK_SERIES}
                    live={live}
                    windowMs={windowMs}
                    tickFormatter={formatNetworkTick}
                    height={172}
                />
            </ChartCard>
        </div>
    );
}

