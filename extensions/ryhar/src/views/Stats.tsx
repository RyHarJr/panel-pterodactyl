import { Clock, CloudDownload, CloudUpload, Cpu, HardDrive, MemoryStick, Wifi } from 'lucide-react';
import { CopyOnClick, Stat, bytesToString, cn } from '@pterodactyl/sdk';
import type { ServerRunState, ServerStatMetric, UiTone, ViewProps } from '@pterodactyl/sdk/theme';
import { resolveRunState } from '../utils/serverState';

function uptimeTone(state: ServerRunState | null, uptime: number): UiTone {
    const resolved = resolveRunState(state, uptime);

    if (resolved === 'running') {
        return 'neutral';
    }

    return resolved === 'offline' ? 'danger' : 'warning';
}

function UptimeDuration({ seconds }: { seconds: number }) {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((Math.floor(seconds) / 60 / 60) % 24);
    const remainder = Math.floor(seconds - hours * 60 * 60);
    const minutes = Math.floor((remainder / 60) % 60);

    if (days > 0) {
        return (
            <>
                {days}d {hours}h {minutes}m
            </>
        );
    }

    return (
        <>
            {hours}h {minutes}m {remainder % 60}s
        </>
    );
}

function Uptime({ state, uptime }: { state: ServerRunState | null; uptime: number }) {
    if (state === null) {
        return 'Offline';
    }

    if (uptime > 0) {
        return <UptimeDuration seconds={uptime / 1000} />;
    }

    return state.charAt(0).toUpperCase() + state.slice(1);
}

const limitText = (limit: string | null) => <>/ {limit || <>&infin;</>}</>;
const bytesLimit = (limit: number) => (limit ? bytesToString(limit) : null);
const tone = (metric: ServerStatMetric): UiTone => metric.alarm ?? 'neutral';

/**
 * Mobile-first RyHar server stats grid:
 * - Mobile (< md): Address spans full width (col-span-2) so host:port never truncates,
 *   followed by a balanced 2x3 metric grid with zero orphan tile and strict min-w-0 containment.
 * - Tablet/Laptop (md..lg): 3-column grid with Address spanning full width.
 * - Desktop (xl+): 1-column rail alongside the terminal.
 */
export default function Stats({ model, className }: ViewProps<'server.stats'>) {
    const offline = model.state === 'offline';
    const address = model.address ?? 'n/a';
    const { cpu, memory, disk } = model;

    return (
        <div
            className={cn(
                'grid w-full min-w-0 grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 xl:grid-cols-1',
                className
            )}
        >
            <CopyOnClick text={address}>
                <Stat
                    icon={Wifi}
                    label='Address'
                    value={address}
                    className='col-span-2 min-w-0 md:col-span-3 xl:col-span-1'
                />
            </CopyOnClick>
            <Stat
                icon={Clock}
                label='Uptime'
                value={<Uptime state={model.state} uptime={model.uptime} />}
                tone={uptimeTone(model.state, model.uptime)}
                className='min-w-0'
            />
            <Stat
                icon={Cpu}
                label='CPU Load'
                value={offline ? 'Offline' : `${cpu.value.toFixed(2)}%`}
                limit={offline ? undefined : limitText(cpu.limit ? `${cpu.limit}%` : null)}
                tone={tone(cpu)}
                unavailable={offline}
                className='min-w-0'
            />
            <Stat
                icon={MemoryStick}
                label='Memory'
                value={offline ? 'Offline' : bytesToString(memory.value)}
                limit={offline ? undefined : limitText(bytesLimit(memory.limit))}
                tone={tone(memory)}
                unavailable={offline}
                className='min-w-0'
            />
            <Stat
                icon={HardDrive}
                label='Disk'
                value={bytesToString(disk.value)}
                limit={limitText(bytesLimit(disk.limit))}
                tone={tone(disk)}
                className='min-w-0'
            />
            <Stat
                icon={CloudDownload}
                label='Network (Inbound)'
                value={offline ? 'Offline' : bytesToString(model.network.rx)}
                unavailable={offline}
                className='min-w-0'
            />
            <Stat
                icon={CloudUpload}
                label='Network (Outbound)'
                value={offline ? 'Offline' : bytesToString(model.network.tx)}
                unavailable={offline}
                className='min-w-0'
            />
        </div>
    );
}

