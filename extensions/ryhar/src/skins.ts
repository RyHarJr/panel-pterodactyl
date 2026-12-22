import { skin, type ThemeSkins, type UiTone } from '@pterodactyl/sdk/theme';

const button = skin('Button', {
    root: {
        base: [
            'relative inline-flex items-center justify-center whitespace-nowrap rounded-lg border font-sans font-semibold',
            'normal-case tracking-normal transition-all duration-150 select-none active:not-disabled:scale-[0.98]',
            'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
            'disabled:pointer-events-none disabled:opacity-55',
        ].join(' '),
        variants: {
            color: {
                primary:
                    'border-primary bg-primary text-primary-foreground hover:not-disabled:bg-primary/90 hover:not-disabled:border-primary/90',
                grey: 'border-border bg-secondary text-secondary-foreground hover:not-disabled:bg-muted hover:not-disabled:border-border',
                green: 'border-success bg-success text-success-foreground hover:not-disabled:bg-success/90',
                red: 'border-destructive bg-destructive text-destructive-foreground hover:not-disabled:bg-destructive/90',
                orange: 'border-caution bg-caution text-caution-foreground hover:not-disabled:bg-caution/90',
            },
            size: {
                xsmall: 'min-h-9 sm:min-h-8 px-2.5 py-1.5 sm:py-1 text-xs rounded-md',
                small: 'min-h-10 sm:min-h-9 px-3.5 py-2 sm:py-1.5 text-xs sm:text-sm rounded-lg',
                large: 'min-h-11 sm:min-h-10 px-4 py-2 text-sm rounded-lg',
                xlarge: 'min-h-11 px-5 py-2.5 text-sm font-bold w-full rounded-lg',
            },
            secondary: {
                true: 'border-border bg-card text-foreground hover:not-disabled:bg-muted hover:not-disabled:border-border',
            },
        },
        compoundVariants: [
            {
                secondary: true,
                color: 'primary',
                class: 'border-primary/30 bg-primary/10 text-primary hover:not-disabled:bg-primary hover:not-disabled:text-primary-foreground',
            },
            {
                secondary: true,
                color: 'red',
                class: 'border-destructive/30 bg-destructive/10 text-destructive hover:not-disabled:bg-destructive hover:not-disabled:text-destructive-foreground',
            },
            {
                secondary: true,
                color: 'green',
                class: 'border-success/30 bg-success/10 text-success hover:not-disabled:bg-success hover:not-disabled:text-success-foreground',
            },
            {
                secondary: true,
                color: 'orange',
                class: 'border-caution/30 bg-caution/10 text-caution hover:not-disabled:bg-caution hover:not-disabled:text-caution-foreground',
            },
        ],
    },
    label: { base: 'inline-flex items-center gap-2', variants: { loading: { true: 'text-transparent' } } },
});

const newButton = skin('NewButton', {
    root: 'inline-flex min-h-10 w-full sm:w-auto shrink-0 items-center justify-center gap-2 px-4 normal-case font-semibold tracking-normal rounded-lg',
});

const card = skin('Card', {
    root: {
        base: 'min-w-0 rounded-xl border border-border bg-card transition-colors duration-200 in-data-[ui=dialog]:bg-background',
        variants: {
            titled: { true: 'overflow-hidden', false: 'relative p-3.5 sm:p-5' },
            loading: { true: 'relative' },
        },
    },
    header: {
        base: 'border-b border-border bg-muted/40 px-3.5 py-3 sm:px-5 sm:py-3.5',
        variants: { actions: { true: 'flex flex-wrap items-center justify-between gap-2.5 sm:gap-3' } },
    },
    title: 'font-header text-sm sm:text-base font-bold normal-case tracking-tight text-foreground',
    icon: 'mr-2 text-primary',
    body: 'p-3.5 sm:p-5',
});

const statusDots = {
    neutral: 'bg-muted-foreground',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-destructive',
    info: 'bg-primary',
    accent: 'bg-accent',
} satisfies Record<UiTone, string>;

const listRow = skin('ListRow', {
    root: {
        base: 'group relative flex min-w-0 items-center overflow-hidden rounded-xl border border-border bg-card p-3.5 sm:p-4 text-foreground no-underline',
        variants: {
            interactive: {
                true: 'transition-colors duration-200 hover:border-primary/40 hover:bg-muted/35 active:bg-muted/50',
            },
        },
    },
    icon: 'flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-primary',
    title: 'font-header text-sm sm:text-base font-semibold tracking-tight text-foreground wrap-break-word',
    description: 'mt-0.5 text-xs sm:text-sm text-muted-foreground wrap-break-word line-clamp-2',
    status: ({ status }) =>
        `absolute right-0 top-2 bottom-2 z-20 w-1 rounded-l-full opacity-80 transition-opacity duration-150 group-hover:opacity-100 ${statusDots[status ?? 'neutral']}`,
});

const pageHeading = skin('PageHeading', {
    root: 'mb-4 sm:mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
    title: 'font-header text-xl sm:text-2xl font-bold tracking-tight text-foreground',
    description: 'mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground',
    actions: 'flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0',
});

const alert = skin('Alert', {
    root: {
        base: 'flex items-start gap-3 rounded-lg border px-3.5 py-3 sm:px-4 sm:py-3.5 text-xs sm:text-sm',
        variants: {
            type: {
                success: 'border-success/30 bg-success/10 text-foreground',
                info: 'border-primary/30 bg-primary/10 text-foreground',
                warning: 'border-warning/30 bg-warning/10 text-foreground',
                danger: 'border-destructive/30 bg-destructive/10 text-foreground',
            },
        },
    },
    icon: {
        base: 'mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0',
        variants: {
            type: {
                success: 'text-success',
                info: 'text-primary',
                warning: 'text-warning',
                danger: 'text-destructive',
            },
        },
    },
    title: 'mb-0.5 font-header text-sm font-bold text-foreground',
});

const badge = skin('Badge', {
    root: {
        base: 'inline-flex items-center gap-1.5 rounded-full font-semibold leading-none',
        variants: {
            size: { sm: 'px-2 py-1 text-[11px]', md: 'px-2.5 py-1 text-xs' },
            variant: { soft: 'border' },
        },
        compoundVariants: [
            { variant: 'solid', tone: 'neutral', class: 'bg-secondary text-secondary-foreground' },
            { variant: 'solid', tone: 'success', class: 'bg-success text-success-foreground' },
            { variant: 'solid', tone: 'warning', class: 'bg-warning text-warning-foreground' },
            { variant: 'solid', tone: 'danger', class: 'bg-destructive text-destructive-foreground' },
            { variant: 'solid', tone: 'info', class: 'bg-primary text-primary-foreground' },
            { variant: 'solid', tone: 'accent', class: 'bg-accent text-accent-foreground' },
            { variant: 'soft', tone: 'neutral', class: 'border-border bg-muted/60 text-muted-foreground' },
            { variant: 'soft', tone: 'success', class: 'border-success/25 bg-success/10 text-success' },
            { variant: 'soft', tone: 'warning', class: 'border-warning/25 bg-warning/10 text-warning' },
            { variant: 'soft', tone: 'danger', class: 'border-destructive/25 bg-destructive/10 text-destructive' },
            { variant: 'soft', tone: 'info', class: 'border-primary/25 bg-primary/10 text-primary' },
            { variant: 'soft', tone: 'accent', class: 'border-accent/25 bg-accent/10 text-accent' },
        ],
    },
});

const empty = skin('Empty', {
    root: {
        base: 'flex min-w-0 flex-1 flex-col items-center justify-center gap-4 sm:gap-5 rounded-xl border border-dashed border-border bg-card p-6 text-center text-balance md:p-12',
        variants: { size: { compact: 'gap-3.5 md:p-8' } },
    },
    media: {
        base: 'mb-1 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
        variants: {
            variant: {
                default: 'bg-transparent',
                icon: "flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary [&_svg:not([class*='size-'])]:size-6",
            },
        },
    },
    title: 'font-header text-base sm:text-lg font-bold tracking-tight text-foreground',
});

const progressBar = skin('ProgressBar', {
    root: {
        variants: {
            variant: {
                meter: 'h-1.5 w-full overflow-hidden rounded-full bg-sunken',
                page: 'fixed h-0.5 w-full',
            },
        },
    },
    indicator: {
        variants: {
            variant: {
                meter: 'h-full rounded-full transition-[width,background-color] duration-200',
                page: 'h-full bg-primary shadow-progress transition-[width] duration-300 ease-in-out',
            },
            tone: {
                neutral: 'bg-muted-foreground',
                success: 'bg-success',
                warning: 'bg-warning',
                danger: 'bg-destructive',
                info: 'bg-primary',
                accent: 'bg-accent',
            },
        },
    },
});

/* text-base (16px) on mobile prevents iOS Safari auto-zoom on focus; steps to text-sm on sm+. */
const controlBase = [
    'resize-none appearance-none outline-hidden w-full min-w-0 min-h-[44px] sm:min-h-[40px]',
    'px-3.5 py-2.5 border rounded-lg text-base sm:text-sm transition-[background-color,border-color,color,box-shadow] duration-150',
    'bg-input border-input-border hover:border-muted-foreground/50 text-foreground shadow-none',
    'placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-ring',
    'disabled:opacity-60 read-only:cursor-text read-only:bg-muted/40',
    'required:shadow-none invalid:shadow-none',
].join(' ');

const inputRecipe = {
    base: controlBase,
    variants: {
        light: {
            true: 'bg-background border-border text-foreground focus:border-primary disabled:bg-muted',
        },
        error: {
            true: 'text-destructive border-destructive hover:border-destructive focus:border-destructive focus:ring-destructive/30',
        },
    },
};

const input = skin('Input', { root: inputRecipe });
const textArea = skin('TextArea', { root: inputRecipe });
const numberInput = skin('NumberInput', { input: inputRecipe });

const select = skin('Select', {
    root: {
        base: [
            'relative flex items-center w-full min-h-[44px] sm:min-h-[40px] rounded-lg border text-base sm:text-sm transition-colors duration-150',
            'bg-input border-input-border text-foreground hover:border-muted-foreground/50',
            'focus-within:border-primary focus-within:ring-2 focus-within:ring-ring',
            'data-disabled:opacity-60 data-disabled:cursor-default',
        ].join(' '),
        variants: {
            error: {
                true: 'border-destructive text-destructive focus-within:border-destructive focus-within:ring-destructive/30',
            },
        },
    },
    popup: [
        'bg-popover border border-border rounded-lg shadow-lg p-1 text-sm text-popover-foreground',
        'w-(--anchor-width) max-w-(--available-width) max-h-[min(18rem,var(--available-height))]',
    ].join(' '),
    item: 'flex items-center justify-between rounded-md px-3 py-2.5 sm:py-2 cursor-pointer select-none outline-hidden data-highlighted:bg-muted data-highlighted:text-foreground data-selected:bg-primary/10 data-selected:text-primary data-selected:font-semibold data-disabled:opacity-50',
});

const checkbox = skin('Checkbox', {
    root: [
        'flex items-center justify-center shrink-0 w-4 h-4 rounded-sm cursor-pointer',
        'bg-input border border-input-border text-primary-foreground transition-colors duration-100 hover:border-primary/70',
        'data-checked:bg-primary data-checked:border-transparent',
        'data-indeterminate:bg-primary data-indeterminate:border-transparent',
        'data-disabled:opacity-60 data-disabled:cursor-default',
        '[&_svg]:size-3.5',
    ].join(' '),
});

const dialog = skin('Dialog', {
    backdrop: [
        'fixed inset-0 bg-black/60 z-40 transition-opacity duration-200 ease-out',
        'data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:ease-in',
    ].join(' '),
    container:
        'flex min-h-full items-end sm:items-center justify-center p-0 pb-(--ryhar-keyboard-inset,0px) sm:p-4 text-center',
    root: [
        'relative flex flex-col overflow-hidden bg-card border border-border rounded-t-xl sm:rounded-xl max-w-xl w-full mx-auto shadow-xl text-left',
        'max-h-[calc(90dvh-var(--ryhar-keyboard-inset,0px))] sm:max-h-[calc(100dvh-3rem)] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-0 transition duration-200 ease-out',
        'data-starting-style:opacity-0 data-starting-style:translate-y-4 sm:data-starting-style:scale-95',
        'data-ending-style:opacity-0 data-ending-style:translate-y-4 sm:data-ending-style:scale-95',
    ].join(' '),
    body: 'flex min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 pb-2 sm:p-6 sm:pb-0',
    title: {
        base: 'font-header text-lg sm:text-xl font-bold tracking-tight text-foreground pr-10',
        variants: { described: { true: 'mb-1.5', false: 'mb-4' } },
    },
    footer: 'px-4 py-3 sm:px-6 sm:py-3.5 bg-muted/40 border-t border-border flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5 sm:rounded-b-xl',
    close: 'absolute top-3 right-3 z-10',
    closeButton: 'group h-8 w-8 p-0 inline-flex items-center justify-center rounded-lg',
    closeIcon: 'size-4 group-hover:rotate-90 transition-transform duration-150',
});

const dropdownMenu = skin('DropdownMenu', {
    root: [
        'min-w-48 sm:min-w-56 max-w-(--available-width) max-h-(--available-height) overflow-y-auto overscroll-contain',
        'bg-popover border border-border rounded-lg shadow-lg p-1.5 text-sm text-popover-foreground',
        'outline-hidden origin-(--transform-origin) transition duration-150',
        'data-starting-style:opacity-0 data-starting-style:scale-95',
        'data-ending-style:opacity-0 data-ending-style:scale-95',
    ].join(' '),
});

const dropdownMenuItem = skin('DropdownMenuItem', {
    root: {
        base: [
            'group flex w-full min-h-[44px] sm:min-h-0 gap-2.5 sm:gap-3 px-2.5 py-2 sm:py-2.5 rounded-md cursor-pointer select-none outline-hidden',
            'text-foreground transition-colors data-highlighted:bg-muted data-highlighted:text-foreground',
        ].join(' '),
        variants: {
            described: { true: 'items-center sm:items-start', false: 'items-center' },
            danger: { true: 'text-destructive data-highlighted:bg-destructive/10 data-highlighted:text-destructive' },
            checked: { true: 'bg-primary/10 text-primary' },
        },
    },
    icon: {
        base: [
            'flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted/60 text-muted-foreground transition-colors',
            'group-data-highlighted:border-primary/30 group-data-highlighted:bg-primary/10 group-data-highlighted:text-primary',
        ].join(' '),
        variants: {
            described: { true: 'sm:mt-0.5' },
            danger: {
                true: 'border-destructive/30 bg-destructive/10 text-destructive group-data-highlighted:border-destructive/40 group-data-highlighted:bg-destructive/15 group-data-highlighted:text-destructive',
            },
        },
    },
    description: {
        base: 'hidden sm:block mt-0.5 text-xs leading-4 text-muted-foreground',
        variants: { danger: { true: 'group-data-highlighted:text-destructive/80' } },
    },
});

const tooltip = skin('Tooltip', {
    root: 'bg-popover border border-border text-xs font-medium text-popover-foreground px-3 py-1.5 rounded-md shadow-lg pointer-events-none max-w-80 z-9999',
});

const table = skin('Table', {
    root: '@container relative overflow-hidden rounded-xl border border-border bg-card',
    scroller: 'overflow-x-auto overscroll-x-contain',
    head: 'border-b border-border bg-muted/50',
    headerCell:
        'h-10 sm:h-11 whitespace-nowrap px-3 sm:px-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground',
    row: 'transition-colors hover:bg-muted/35',
    cell: 'px-3 py-2.5 sm:px-4 sm:py-3 align-middle text-xs sm:text-sm text-foreground',
});

const pagination = skin('Pagination', {
    root: 'mt-4 flex flex-wrap items-center justify-center gap-1.5',
    page: 'p-0 h-10 w-10',
});

const tileToneStyles = {
    neutral: 'border-border bg-muted/60 text-muted-foreground',
    success: 'border-success/25 bg-success/10 text-success',
    warning: 'border-warning/25 bg-warning/10 text-warning',
    danger: 'border-destructive/25 bg-destructive/10 text-destructive',
    info: 'border-primary/25 bg-primary/10 text-primary',
    accent: 'border-accent/25 bg-accent/10 text-accent',
} satisfies Record<UiTone, string>;

const inlineToneInk = {
    neutral: 'text-muted-foreground',
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-destructive',
    info: 'text-primary',
    accent: 'text-accent',
} satisfies Record<UiTone, string>;

const stat = skin('Stat', {
    root: {
        variants: {
            variant: {
                tile: 'relative flex min-w-0 items-center rounded-xl border border-border bg-card px-3.5 py-3 sm:px-4 sm:py-3.5 transition-colors duration-200 hover:border-primary/35',
                inline: 'flex flex-wrap justify-center',
            },
        },
    },
    indicator: ({ variant, tone }) =>
        variant === 'tile'
            ? `absolute top-2 bottom-2 left-0 w-1 rounded-r-full sm:hidden ${statusDots[tone]}`
            : 'hidden',
    icon: ({ variant, tone }) =>
        variant === 'tile'
            ? `hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 sm:mr-3.5 sm:flex ${tileToneStyles[tone]}`
            : 'flex',
    glyph: ({ variant, tone }) =>
        variant === 'tile' ? 'm-auto size-5' : `size-[1em] shrink-0 ${inlineToneInk[tone]}`,
    label: {
        variants: {
            variant: {
                tile: 'basis-full font-sans text-xs font-medium text-muted-foreground',
                inline: 'sr-only',
            },
        },
    },
    value: ({ variant, tone, unavailable }) =>
        variant === 'tile'
            ? `h-7 min-w-0 truncate font-header text-base sm:text-lg font-bold leading-7 tabular-nums md:text-xl ${unavailable ? 'text-muted-foreground' : 'text-foreground'}`
            : `ml-2 text-sm tabular-nums ${unavailable ? 'text-muted-foreground' : inlineToneInk[tone]}`,
});

const chartCard = skin('ChartCard', {
    root: 'group relative min-w-0 overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-primary/35',
    header: 'flex items-center justify-between gap-2 border-b border-border/60 px-3.5 py-2.5 sm:px-4 sm:py-3',
    title: 'font-header text-xs sm:text-sm font-bold tracking-tight text-foreground',
    legend: 'flex shrink-0 items-center gap-2',
    body: 'px-1.5 pt-2 pb-3 sm:px-2',
});

const code = skin('Code', {
    root: {
        base: 'font-mono text-xs px-1.5 py-0.5 inline-block rounded-md border border-border/70',
        variants: { dark: { true: 'bg-muted text-foreground', false: 'bg-sunken text-foreground' } },
    },
});

const copyOnClick = skin('CopyOnClick', {
    status: 'rounded-lg border border-border py-2.5 px-4 text-sm font-medium text-popover-foreground bg-popover shadow-lg',
});

const spinnerOverlay = skin('SpinnerOverlay', {
    root: {
        base: 'inset-0 flex flex-col items-center justify-center rounded-xl bg-background/(--spinner-overlay-opacity)',
        variants: {
            fixed: { true: 'fixed z-50', false: 'absolute z-20' },
        },
    },
});

export const ryharSkins = {
    Button: button,
    NewButton: newButton,
    Card: card,
    ListRow: listRow,
    PageHeading: pageHeading,
    Alert: alert,
    Badge: badge,
    Empty: empty,
    ProgressBar: progressBar,
    Input: input,
    TextArea: textArea,
    NumberInput: numberInput,
    Select: select,
    Checkbox: checkbox,
    Dialog: dialog,
    DropdownMenu: dropdownMenu,
    DropdownMenuItem: dropdownMenuItem,
    Tooltip: tooltip,
    Table: table,
    Pagination: pagination,
    Stat: stat,
    ChartCard: chartCard,
    Code: code,
    CopyOnClick: copyOnClick,
    SpinnerOverlay: spinnerOverlay,
} satisfies ThemeSkins;
