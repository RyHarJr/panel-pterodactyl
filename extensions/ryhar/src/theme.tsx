import type { ReactNode } from 'react';
import { Main, defineTheme, lazyView } from '@pterodactyl/sdk/theme';
import { ryharSkins } from './skins';
import AuthLayout from './views/AuthLayout';

/** Area navigation is drawn by AppShell's sidebar, so Account & Admin layouts stay thin. */
function ThinAreaLayout({ children }: { children?: ReactNode }) {
    return <Main>{children}</Main>;
}

const retryableStatusPage = lazyView(() => import('./views/StatusPages'), 'RetryableStatusPage');

export default defineTheme({
    ui: ryharSkins,
    views: {
        // Keep sign-in layout eager so it paints without waiting for a secondary chunk.
        'layout.auth': AuthLayout,
        'page.auth.login': lazyView(() => import('./views/AuthPages'), 'LoginPage'),
        'page.auth.checkpoint': lazyView(() => import('./views/AuthPages'), 'CheckpointPage'),
        'page.auth.password': lazyView(() => import('./views/AuthPages'), 'ForgotPasswordPage'),
        'page.auth.passwordReset': lazyView(() => import('./views/AuthPages'), 'ResetPasswordPage'),
        'layout.app': lazyView(() => import('./views/AppShell')),
        'layout.account': ThinAreaLayout,
        'layout.admin': ThinAreaLayout,
        'layout.server': lazyView(() => import('./views/ServerLayout')),
        'page.server.console': lazyView(() => import('./views/ConsolePage')),
        'server.stats': lazyView(() => import('./views/Stats')),
        'server.graphs': lazyView(() => import('./views/Graphs')),
        'server.files.manager.selection': lazyView(() => import('./views/FileManagerSelection')),
        'server.startup.command': lazyView(() => import('./views/StartupCommand')),
        'server.conflict': lazyView(() => import('./views/StatusPages'), 'ServerConflictView'),
        'page.dashboard': retryableStatusPage,
        'page.account.api': retryableStatusPage,
        'page.account.ssh': retryableStatusPage,
        'page.server.files': retryableStatusPage,
        'page.server.files.editor': lazyView(() => import('./views/StatusPages'), 'FileEditorStatusPage'),
        'page.server.databases': retryableStatusPage,
        'page.server.schedules': retryableStatusPage,
        'page.server.schedules.detail': retryableStatusPage,
        'page.server.backups': retryableStatusPage,
        'page.server.network': retryableStatusPage,
        'page.server.users': retryableStatusPage,
        'page.server.startup': retryableStatusPage,
        'dashboard.serverList': lazyView(() => import('./views/ServerGrid')),
        'dashboard.serverCard': lazyView(() => import('./views/ServerCard')),
    },
});
