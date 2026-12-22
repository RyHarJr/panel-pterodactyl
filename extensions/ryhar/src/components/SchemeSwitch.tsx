import { Moon, Sun } from 'lucide-react';
import { cn, useTheme } from '@pterodactyl/sdk/theme';

interface SchemeSwitchProps {
    className?: string;
}

/** Switches between RyHar dark and light schemes without reloading the page. */
export default function SchemeSwitch({ className }: SchemeSwitchProps) {
    const { scheme, setScheme } = useTheme();

    if (!setScheme) {
        return null;
    }

    const isDark = scheme === 'dark';

    return (
        <button
            type='button'
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            onClick={() => setScheme(isDark ? 'light' : 'dark')}
            className={cn(
                'inline-flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground',
                'transition-colors hover:border-primary/40 hover:bg-muted hover:text-foreground',
                className
            )}
        >
            {isDark ? <Sun className='size-4' aria-hidden /> : <Moon className='size-4' aria-hidden />}
        </button>
    );
}
