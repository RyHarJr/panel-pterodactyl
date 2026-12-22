import { useId, useState, type FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button, Input, Label, PanelLink, cn, type FieldModel } from '@pterodactyl/sdk';
import { Slot, type ViewProps } from '@pterodactyl/sdk/theme';

interface AuthFieldProps {
    field: FieldModel;
    label: string;
    description?: string;
    autoFocus?: boolean;
    passwordToggle?: boolean;
}

/**
 * Renders a full-width RyHar-styled auth field while spreading the engine's `fieldProps`
 * (name, type, autocomplete, value, onChange, onBlur, disabled) intact.
 */
function AuthField({ field, label, description, autoFocus, passwordToggle }: AuthFieldProps) {
    const id = useId();
    const [visible, setVisible] = useState(false);
    const { type, ...restProps } = field.fieldProps;
    const resolvedType = passwordToggle && visible ? 'text' : type;
    const errorId = `${id}-error`;
    const descId = `${id}-desc`;

    return (
        <div className='space-y-1.5'>
            <Label htmlFor={id} className='block text-xs font-semibold normal-case tracking-normal text-foreground'>
                {label}
            </Label>
            <div className='relative'>
                <Input
                    {...restProps}
                    type={resolvedType}
                    id={id}
                    autoFocus={autoFocus}
                    $hasError={field.error !== null}
                    aria-invalid={field.error !== null || undefined}
                    aria-describedby={field.error ? errorId : description ? descId : undefined}
                    className={cn('h-11 w-full', passwordToggle && 'pr-11')}
                />
                {passwordToggle && (
                    <button
                        type='button'
                        tabIndex={-1}
                        aria-label={visible ? 'Hide password' : 'Show password'}
                        onClick={() => setVisible((prev) => !prev)}
                        className='absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
                    >
                        {visible ? <EyeOff className='size-4' aria-hidden /> : <Eye className='size-4' aria-hidden />}
                    </button>
                )}
            </div>
            {field.error ? (
                <p id={errorId} className='input-help error'>
                    {field.error}
                </p>
            ) : (
                description && (
                    <p id={descId} className='text-xs leading-relaxed text-muted-foreground'>
                        {description}
                    </p>
                )
            )}
        </div>
    );
}

const linkClass =
    'inline-block text-xs sm:text-sm font-medium text-muted-foreground no-underline transition-colors hover:text-primary';

export function LoginPage({ model, className }: ViewProps<'page.auth.login'>) {
    const { fields, Captcha } = model;
    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        model.submit();
    };

    return (
        <form onSubmit={onSubmit} className={cn('w-full space-y-5', className)}>
            <div className='space-y-1'>
                <h2 className='font-header text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
                    Sign in to Continue
                </h2>
                <p className='text-xs text-muted-foreground sm:text-sm'>
                    Enter your username or email and password to access the panel.
                </p>
            </div>

            <div className='space-y-4'>
                <AuthField field={fields.username} label='Username or Email' autoFocus />
                <AuthField field={fields.password} label='Password' passwordToggle />
            </div>

            {Captcha && <Captcha />}

            <Button type='submit' size='xlarge' disabled={!model.canSubmit} isLoading={model.submitting}>
                Sign In
            </Button>

            <Slot name='auth.login.form.after' data={model.route} />
        </form>
    );
}

export function CheckpointPage({ model, className }: ViewProps<'page.auth.checkpoint'>) {
    const { recovery } = model;
    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        model.submit();
    };

    return (
        <form onSubmit={onSubmit} className={cn('w-full space-y-5', className)}>
            <div className='space-y-1'>
                <h2 className='font-header text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
                    Device Checkpoint
                </h2>
                <p className='text-xs text-muted-foreground sm:text-sm'>
                    {recovery
                        ? 'Enter one of the recovery codes generated when you set up 2FA on this account.'
                        : 'Enter the two-factor authentication code generated by your authenticator app.'}
                </p>
            </div>

            <AuthField
                field={model.fields.code}
                label={recovery ? 'Recovery Code' : 'Authentication Code'}
                autoFocus
            />

            <Button type='submit' size='xlarge' disabled={!model.canSubmit} isLoading={model.submitting}>
                Continue
            </Button>

            <div className='flex flex-col items-center gap-2 border-t border-border pt-4 text-center'>
                <button
                    type='button'
                    onClick={model.toggleRecovery}
                    className='appearance-none border-0 bg-transparent p-0 text-xs font-medium text-primary hover:underline'
                >
                    {recovery ? 'I have my device' : "I've lost my device"}
                </button>
                <PanelLink destination={model.login} className={linkClass}>
                    Return to Sign In
                </PanelLink>
            </div>
        </form>
    );
}

export function ForgotPasswordPage({ model, className }: ViewProps<'page.auth.password'>) {
    const { Captcha } = model;
    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        model.submit();
    };

    return (
        <form onSubmit={onSubmit} className={cn('w-full space-y-5', className)}>
            <div className='space-y-1'>
                <h2 className='font-header text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
                    Reset Password
                </h2>
                <p className='text-xs text-muted-foreground sm:text-sm'>
                    Enter your account email address to receive instructions on resetting your password.
                </p>
            </div>

            <AuthField field={model.fields.email} label='Email Address' autoFocus />

            {Captcha && <Captcha />}

            <Button type='submit' size='xlarge' disabled={!model.canSubmit} isLoading={model.submitting}>
                Send Reset Email
            </Button>

            <div className='border-t border-border pt-4 text-center'>
                <PanelLink destination={model.login} className={linkClass}>
                    Return to Sign In
                </PanelLink>
            </div>
        </form>
    );
}

export function ResetPasswordPage({ model, className }: ViewProps<'page.auth.passwordReset'>) {
    const { fields, Captcha } = model;
    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        model.submit();
    };

    return (
        <form onSubmit={onSubmit} className={cn('w-full space-y-5', className)}>
            <div className='space-y-1'>
                <h2 className='font-header text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
                    Choose a New Password
                </h2>
                <p className='text-xs text-muted-foreground sm:text-sm'>
                    Create a strong password with at least 8 characters.
                </p>
            </div>

            <div className='space-y-4'>
                <div className='space-y-1.5'>
                    <Label
                        htmlFor='ryhar-reset-email'
                        className='block text-xs font-semibold normal-case tracking-normal text-foreground'
                    >
                        Email
                    </Label>
                    <Input id='ryhar-reset-email' value={model.email} disabled className='h-11 w-full' />
                </div>
                <AuthField
                    field={fields.password}
                    label='New Password'
                    description='Passwords must be at least 8 characters in length.'
                    passwordToggle
                    autoFocus
                />
                <AuthField field={fields.passwordConfirmation} label='Confirm New Password' passwordToggle />
            </div>

            {Captcha && <Captcha />}

            <Button type='submit' size='xlarge' disabled={!model.canSubmit} isLoading={model.submitting}>
                Reset Password
            </Button>

            <div className='border-t border-border pt-4 text-center'>
                <PanelLink destination={model.login} className={linkClass}>
                    Return to Sign In
                </PanelLink>
            </div>
        </form>
    );
}

