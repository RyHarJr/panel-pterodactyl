import type { ComponentType } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    ArrowLeftRight,
    ArchiveRestore,
    Ban,
    Cog,
    RefreshCw,
    Wrench,
    type LucideIcon,
} from 'lucide-react';
import { Button, PageContentBlock, cn } from '@pterodactyl/sdk';
import type { ServerConflict as ConflictKind, ViewProps } from '@pterodactyl/sdk/theme';

type StatusTone = 'danger' | 'warning' | 'info';

const toneClasses: Record<StatusTone, { badge: string; icon: string; dot: string }> = {
    danger: {
        badge: 'border-destructive/25 bg-destructive/10 text-destructive',
        icon: 'border-destructive/25 bg-destructive/10 text-destructive',
        dot: 'bg-destructive',
    },
    warning: {
        badge: 'border-warning/25 bg-warning/10 text-warning',
        icon: 'border-warning/25 bg-warning/10 text-warning',
        dot: 'bg-warning',
    },
    info: {
        badge: 'border-primary/25 bg-primary/10 text-primary',
        icon: 'border-primary/25 bg-primary/10 text-primary',
        dot: 'bg-primary',
    },
};

interface StatusCardProps {
    icon: LucideIcon;
    badge: string;
    title: string;
    message: string;
    tone?: StatusTone;
    className?: string;
    action?: {
        label: string;
        icon: LucideIcon;
        onClick: () => void;
    };
}

/**
 * RyHar Panel-styled status & error card: crisp flat bordered surface, tinted icon badge,
 * Space Grotesk heading, muted description, and full-width mobile / compact desktop CTA.
 */
function StatusCard({ icon: Glyph, badge, title, message, tone = 'danger', className, action }: StatusCardProps) {
    const styles = toneClasses[tone];
    const ActionIcon = action?.icon;

    return (
        <PageContentBlock className={className}>
            <div className='w-full rounded-xl border border-border bg-card p-6 text-center sm:p-10 md:p-12'>
                <div
                    className={cn(
                        'mx-auto flex h-14 w-14 items-center justify-center rounded-xl border',
                        styles.icon
                    )}
                >
                    <Glyph className='size-7' aria-hidden />
                </div>

                <div className='mt-4 flex justify-center'>
                    <span
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold leading-none',
                            styles.badge
                        )}
                    >
                        <span className={cn('size-1.5 rounded-full', styles.dot)} aria-hidden />
                        {badge}
                    </span>
                </div>

                <h2 className='mt-4 font-header text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
                    {title}
                </h2>
                <p className='mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm'>
                    {message}
                </p>

                {action && ActionIcon && (
                    <div className='mt-6 flex justify-center'>
                        <Button
                            type='button'
                            color='primary'
                            size='large'
                            onClick={action.onClick}
                            className='w-full sm:w-auto sm:min-w-40'
                        >
                            <ActionIcon className='size-4' aria-hidden />
                            {action.label}
                        </Button>
                    </div>
                )}
            </div>
        </PageContentBlock>
    );
}

interface RetryableErrorModel {
    readonly error: string | null;
    readonly retry: () => void;
}

/**
 * Wraps any PageStatusModel page view: renders the RyHar StatusCard when `model.error` is set,
 * and delegates directly to `<Default />` otherwise so all classic content and slots stay intact.
 */
export function RetryableStatusPage({
    model,
    Default,
    className,
}: {
    model: RetryableErrorModel;
    Default: ComponentType;
    className?: string;
}) {
    if (model.error !== null) {
        return (
            <StatusCard
                icon={AlertTriangle}
                badge='Connection Error'
                title='Something went wrong'
                message={model.error}
                tone='danger'
                className={className}
                action={{ label: 'Try Again', icon: RefreshCw, onClick: model.retry }}
            />
        );
    }

    return <Default />;
}

/** Error wrapper for `page.server.files.editor` (uses `model.back` action). */
export function FileEditorStatusPage({ model, Default, className }: ViewProps<'page.server.files.editor'>) {
    if (model.error !== null) {
        return (
            <StatusCard
                icon={AlertTriangle}
                badge='File Error'
                title='Something went wrong'
                message={model.error}
                tone='danger'
                className={className}
                action={{ label: 'Go Back', icon: ArrowLeft, onClick: model.back }}
            />
        );
    }

    return <Default />;
}

const conflictCopy: Record<ConflictKind, { icon: LucideIcon; badge: string; title: string; message: string; tone: StatusTone }> = {
    installing: {
        icon: Cog,
        badge: 'Installing',
        title: 'Running Installer',
        message: 'Your server is currently running its installation process. Please check back in a few minutes.',
        tone: 'info',
    },
    suspended: {
        icon: Ban,
        badge: 'Suspended',
        title: 'Server Suspended',
        message: 'This server has been suspended and cannot be accessed right now.',
        tone: 'danger',
    },
    maintenance: {
        icon: Wrench,
        badge: 'Maintenance',
        title: 'Node Under Maintenance',
        message: 'The node hosting this server is currently under maintenance and temporarily unavailable.',
        tone: 'warning',
    },
    transferring: {
        icon: ArrowLeftRight,
        badge: 'Transferring',
        title: 'Transferring Server',
        message: 'This server is currently being transferred to another node. Please check back shortly.',
        tone: 'info',
    },
    'restoring-backup': {
        icon: ArchiveRestore,
        badge: 'Restoring',
        title: 'Restoring from Backup',
        message: 'Your server is currently restoring from a backup. Access will resume once complete.',
        tone: 'warning',
    },
};

/** RyHar-styled `server.conflict` notice card. */
export function ServerConflictView({ model, className }: ViewProps<'server.conflict'>) {
    if (!model.kind) {
        return null;
    }

    const item = conflictCopy[model.kind];

    return (
        <StatusCard
            icon={item.icon}
            badge={item.badge}
            title={item.title}
            message={item.message}
            tone={item.tone}
            className={className}
        />
    );
}
