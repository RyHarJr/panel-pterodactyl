import type { ServerRunState } from '@pterodactyl/sdk/theme';

/**
 * Wings keeps a server in `starting` indefinitely whenever its egg's `config.startup.done`
 * string never appears in stdout (common for Node.js, Python, and shell eggs).
 * Once Wings reports `uptime > 0`, the container process is already up and running.
 */
export function resolveRunState(
    state: ServerRunState | null | undefined,
    uptimeMs: number | null | undefined
): ServerRunState {
    if (!state) {
        return 'offline';
    }

    if (state === 'starting' && typeof uptimeMs === 'number' && uptimeMs > 0) {
        return 'running';
    }

    return state;
}

export function isServerRunState(value: unknown): value is ServerRunState {
    return value === 'running' || value === 'starting' || value === 'stopping' || value === 'offline';
}

