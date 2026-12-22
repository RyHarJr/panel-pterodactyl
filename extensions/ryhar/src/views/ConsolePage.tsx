import { useEffect } from 'react';
import { Alert, ServerContentBlock } from '@pterodactyl/sdk';
import { Slot, View, notifyThemeChange, type ServerConsoleModel, type ViewProps } from '@pterodactyl/sdk/theme';

const notices: Record<NonNullable<ServerConsoleModel['notice']>, string> = {
    maintenance: 'This node is currently under maintenance, so server controls are temporarily unavailable.',
    installing: 'This server is currently running its installation process; most actions are unavailable until finished.',
    transferring: 'This server is currently transferring to another node.',
};

/**
 * Mobile-first Console page composed without duplicate power buttons (power controls live in the
 * RyHar ServerLayout header rendered on the Console route).
 */
export default function ConsolePage({ model, active }: ViewProps<'page.server.console'>) {
    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

        const media = window.matchMedia('(min-width: 40rem)');
        const onChange = () => notifyThemeChange();

        media.addEventListener('change', onChange);

        return () => media.removeEventListener('change', onChange);
    }, []);

    return (
        <ServerContentBlock title={active ? 'Console' : undefined}>
            {model.notice && (
                <Alert type='warning' className='mb-3 sm:mb-4'>
                    {notices[model.notice]}
                </Alert>
            )}
            <Slot name='server.console.before' data={model.server} />
            <div className='grid w-full min-w-0 grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]'>
                <div className='flex min-w-0 max-w-full flex-col overflow-hidden rounded-xl border border-border bg-terminal'>
                    <View
                        name='server.terminal'
                        className='h-[25rem] min-w-0 max-w-full sm:h-[28rem] lg:h-[32rem] xl:h-full xl:min-h-[32rem] xl:flex-1 [&_input]:text-xs sm:[&_input]:text-sm'
                    />
                </div>
                <View name='server.stats' className='min-w-0 max-w-full' />
            </div>
            <View name='server.graphs' className='mt-3 sm:mt-4 gap-3 sm:gap-4' />
            <Slot name='server.console.after' data={model.server} />
            {model.features.map((name) => (
                <View key={name} name={name} />
            ))}
        </ServerContentBlock>
    );
}
