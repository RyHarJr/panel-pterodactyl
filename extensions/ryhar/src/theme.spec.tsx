import { afterEach, beforeAll, expect, test } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Button, Card, DropdownMenu } from '@pterodactyl/sdk';
import {
    createExtensionTestHost,
    createTestFileManager,
    createTestServer,
    preloadTheme,
    renderView,
    renderWithTheme,
    type RenderedView,
} from '@pterodactyl/sdk/testing';
import { type ServerLayoutModel } from '@pterodactyl/sdk/theme';
import ServerLayout from './views/ServerLayout';
import theme from './theme';

const themes = [theme];
let rendered: RenderedView | undefined;

beforeAll(() => preloadTheme(themes));
afterEach(() => rendered?.unmount());

test('renders the RyHar collapsible sidebar shell with main links and area slots', () => {
    rendered = renderView('layout.app', {
        themes,
        fixture: 'serverArea',
        slots: {
            'nav.items.after': () => <span>Billing</span>,
            'server.navigation.after': ({ data }) => <span>Mods for {data.attributes.name}</span>,
        },
    });

    const mainNav = screen.getByRole('navigation', { name: 'Main' });
    const serverNav = screen.getByRole('navigation', { name: 'Server' });

    expect(mainNav.closest('aside')).not.toBeNull();
    expect(mainNav.textContent).toContain('Billing');
    expect(serverNav.textContent).toContain('Survival');
    expect(serverNav.textContent).toContain('Mods for Survival');
    expect(rendered.container.querySelector('main#main')).not.toBeNull();
});

test('toggles the mobile drawer from the header and renders mobile bottom navigation', () => {
    rendered = renderView('layout.app', { themes, fixture: 'serverArea' });

    const bottomNav = screen.getByRole('navigation', { name: 'Bottom navigation' });
    const toggle = screen.getByRole('button', { name: 'Open navigation' });

    expect(bottomNav.textContent).toContain('Startup');
    expect(bottomNav.textContent).not.toContain('Menu');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Close navigation', expanded: true })).not.toBeNull();

    const sidebar = screen.getByRole('complementary', { name: 'Sidebar navigation' });
    const collapseBtn = screen.getByRole('button', { name: 'Collapse sidebar' });

    expect(sidebar.className).toContain('lg:w-sidebar');
    expect(sidebar.className).not.toContain('lg:w-16');
    fireEvent.click(collapseBtn);
    expect(sidebar.className).toContain('lg:w-16');
    expect(sidebar.className).not.toContain('lg:w-sidebar');
});

test('renders account and admin navigation slots inside AppShell without mobile bottom bar', () => {
    const probe = () => <span>ext-slot</span>;

    rendered = renderView('layout.app', {
        themes,
        fixture: 'accountArea',
        slots: { 'account.navigation.before': probe },
    });
    expect(screen.getByRole('navigation', { name: 'Account' }).textContent).toContain('ext-slot');
    expect(screen.queryByRole('navigation', { name: 'Bottom navigation' })).toBeNull();

    rendered = renderView('layout.app', {
        themes,
        fixture: 'adminArea',
        slots: { 'panel.navigation.after': probe },
    });
    expect(screen.getByRole('navigation', { name: 'Administration' }).textContent).toContain('ext-slot');
    expect(screen.queryByRole('navigation', { name: 'Bottom navigation' })).toBeNull();
});

test('renders the split RyHar auth layout and full-width login form with slots', () => {
    rendered = renderView('layout.auth', { themes, fixture: 'default' });

    expect(rendered.container.querySelector('main#main')).not.toBeNull();
    expect(rendered.container.textContent).toContain('Welcome back');

    rendered = renderView('page.auth.login', {
        themes,
        fixture: 'default',
        slots: { 'auth.login.form.after': () => <span>SSO Login</span> },
    });

    expect(screen.getByRole('heading', { name: 'Sign in to Continue' })).not.toBeNull();
    expect(screen.getByLabelText('Username or Email').className).toContain('w-full');
    expect(screen.getByRole('button', { name: 'Show password' })).not.toBeNull();
    expect(rendered.container.textContent).toContain('SSO Login');

    rendered = renderView('page.auth.checkpoint', { themes, fixture: 'code' });
    expect(screen.getByRole('heading', { name: 'Device Checkpoint' })).not.toBeNull();

    rendered = renderView('page.auth.password', { themes, fixture: 'default' });
    expect(screen.getByRole('heading', { name: 'Reset Password' })).not.toBeNull();

    rendered = renderView('page.auth.passwordReset', { themes, fixture: 'default' });
    expect(screen.getByRole('heading', { name: 'Choose a New Password' })).not.toBeNull();
});

test('renders server header with power controls only on the Console route', async () => {
    const server = createTestServer({ identifier: 'abc12345', name: 'Survival' });
    const model: ServerLayoutModel = {
        name: 'Survival',
        identifier: 'abc12345',
        uuid: server.attributes.uuid,
        internalId: 1,
        state: 'offline',
        conflict: null,
        adminLink: null,
        nav: { items: [] },
        server,
    };

    const consoleHost = createExtensionTestHost({ path: '/server/abc12345', server });
    const consoleView = render(
        <consoleHost.Wrapper>
            <ServerLayout model={model} Default={() => null}>
                <div>Console Body</div>
            </ServerLayout>
        </consoleHost.Wrapper>
    );

    const header = (await screen.findByRole('heading', { name: 'Survival' })).closest('header');
    expect(header).not.toBeNull();
    expect(header?.textContent).toContain('Offline');
    expect(consoleView.container.querySelector('main#main')).not.toBeNull();
    consoleView.unmount();
    consoleHost.dispose();

    const dbHost = createExtensionTestHost({ path: '/server/abc12345/databases', server });
    const dbView = render(
        <dbHost.Wrapper>
            <ServerLayout model={model} Default={() => null}>
                <div>Databases Body</div>
            </ServerLayout>
        </dbHost.Wrapper>
    );

    expect(await screen.findByText('Databases Body')).not.toBeNull();
    expect(dbView.container.querySelector('header')).toBeNull();
    expect(dbView.container.querySelector('main#main')).not.toBeNull();
    dbView.unmount();
    dbHost.dispose();

    rendered = renderView('page.server.console', { themes, fixture: 'default', input: { active: true } });
    expect(rendered.container.querySelector('.grid')).not.toBeNull();
    expect(rendered.container.textContent).toContain('CPU Load');
    expect(rendered.container.textContent).toContain('In');
    expect(rendered.container.textContent).toContain('Out');
});

test('renders dashboard server grid and cards with slots', () => {
    rendered = renderView('dashboard.serverList', {
        themes,
        fixture: 'servers',
        slots: {
            'dashboard.before': () => <span>Notice Banner</span>,
            'dashboard.serverRow.name.after': () => <span>VIP</span>,
        },
    });

    expect(rendered.container.textContent).toContain('Notice Banner');
    expect(rendered.container.textContent).toContain('VIP');
});

test('applies RyHar skins to Button, Card, and viewport-constrained DropdownMenu', async () => {
    rendered = renderWithTheme(
        <Card title='Server'>
            <Button>Save</Button>
            <DropdownMenu triggerContent='Options'>
                <DropdownMenu.Item description='Change name'>Rename</DropdownMenu.Item>
            </DropdownMenu>
        </Card>,
        { themes }
    );

    expect(screen.getByRole('button', { name: 'Save' }).className).toContain('rounded-lg');
    expect(rendered.container.querySelector('[data-ui="card"]')?.className).toContain('rounded-xl');

    fireEvent.click(screen.getByRole('button', { name: 'Options' }));
    const menu = await screen.findByRole('menu');

    expect(menu.className).toContain('max-h-(--available-height)');
    expect(menu.className).toContain('overflow-y-auto');
});

test('renders RyHar-styled error and conflict cards instead of classic ScreenBlock', () => {
    rendered = renderView('page.server.files', { themes, fixture: 'error' });

    expect(screen.getByRole('heading', { name: 'Something went wrong' })).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Try Again' })).not.toBeNull();
    expect(rendered.container.querySelector('img')).toBeNull();

    rendered = renderView('server.conflict', { themes, fixture: 'suspended' });
    expect(screen.getByRole('heading', { name: 'Server Suspended' })).not.toBeNull();
});

test('hides Startup Command by default and expands when clicked', () => {
    rendered = renderView('server.startup.command', { themes });

    const toggle = screen.getByRole('button', { name: /^Startup Command/i });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(rendered.container.querySelector('pre')).toBeNull();

    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(rendered.container.querySelector('pre')).not.toBeNull();

    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(rendered.container.querySelector('pre')).toBeNull();
});

test('shows Running instead of stuck Starting once server websocket reports uptime > 0', async () => {
    const server = createTestServer({ identifier: 'renz1234', name: 'Renz' });
    const model: ServerLayoutModel = {
        name: 'Renz',
        identifier: 'renz1234',
        uuid: server.attributes.uuid,
        internalId: 2,
        state: 'starting',
        conflict: null,
        adminLink: null,
        nav: { items: [] },
        server,
    };

    const host = createExtensionTestHost({ path: '/server/renz1234', server });
    const view = render(
        <host.Wrapper>
            <ServerLayout model={model} Default={() => null}>
                <div>Console Body</div>
            </ServerLayout>
        </host.Wrapper>
    );

    const header = (await screen.findByRole('heading', { name: 'Renz' })).closest('header');
    expect(header?.textContent).toContain('Starting');

    act(() => {
        host.emitWebsocket('stats', JSON.stringify({ state: 'starting', uptime: 12000 }));
    });
    expect(header?.textContent).toContain('Running');

    act(() => {
        host.emitWebsocket('status', 'offline');
    });
    expect(header?.textContent).toContain('Offline');

    view.unmount();
    host.dispose();
});

test('positions file manager mass-action bar above MobileBottomNav and keeps extension slot', () => {
    rendered = renderView('server.files.manager.selection', {
        themes,
        model: createTestFileManager({ selection: ['server.properties', 'eula.txt'] }),
        slots: { 'server.files.selectionActions': () => <span>Copy All</span> },
    });

    const bar = screen.getByRole('region', { name: 'Selected file actions' });
    expect(bar.parentElement?.className).toContain('bottom-[calc(4.75rem+env(safe-area-inset-bottom))]');
    expect(bar.textContent).toContain('Move');
    expect(bar.textContent).toContain('Archive');
    expect(bar.textContent).toContain('Delete');
    expect(bar.textContent).toContain('Copy All');
});
