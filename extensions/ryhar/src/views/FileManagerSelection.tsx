import { useState } from 'react';
import { Archive, FolderInput, Trash2 } from 'lucide-react';
import { Button, Dialog, Form, Portal, SpinnerOverlay, cn, useAppForm } from '@pterodactyl/sdk';
import { Slot, type FileManagerModel, type ViewProps } from '@pterodactyl/sdk/theme';

function MoveFilesDialog({
    model,
    files,
    open,
    onClose,
}: {
    model: FileManagerModel;
    files: string[];
    open: boolean;
    onClose: () => void;
}) {
    const form = useAppForm({
        defaultValues: { name: files.length > 1 ? '' : files[0] || '' },
        onSubmit: async ({ value: { name } }) => {
            await model.actions.move(files, name).catch(() => {});
            onClose();
        },
    });

    return (
        <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
                <Dialog
                    title={files.length > 1 ? `Move ${files.length} Files` : 'Move File'}
                    open={open}
                    onClose={onClose}
                    preventExternalClose={isSubmitting}
                    hideCloseIcon={isSubmitting}
                >
                    <SpinnerOverlay visible={isSubmitting} />
                    <Form form={form} className='m-0'>
                        <div className='flex flex-wrap items-center gap-3'>
                            <div className='w-full sm:flex-1'>
                                <form.AppField name='name'>
                                    {(field) => (
                                        <field.TextField
                                            type='string'
                                            id='file_name'
                                            label='Destination Path'
                                            description='Enter the new name and directory of this file or folder, relative to the current directory.'
                                            autoFocus
                                        />
                                    )}
                                </form.AppField>
                            </div>
                            <div className='w-full sm:w-auto sm:self-end'>
                                <form.AppForm>
                                    <form.SubmitButton className='w-full'>Move</form.SubmitButton>
                                </form.AppForm>
                            </div>
                        </div>
                        <form.Subscribe selector={(state) => state.values.name}>
                            {(name) => (
                                <p className='mt-2.5 text-xs text-muted-foreground break-all'>
                                    <strong className='text-foreground'>New location:</strong>&nbsp;/home/container/
                                    {model.resolve(name)}
                                </p>
                            )}
                        </form.Subscribe>
                    </Form>
                </Dialog>
            )}
        </form.Subscribe>
    );
}

function MassActions({ model, className }: { model: FileManagerModel; className?: string }) {
    const [pending, setPending] = useState(false);
    const { selection, actions } = model;

    const run = async (work: Promise<unknown>) => {
        setPending(true);
        try {
            await work;
        } catch {
            // Failures are reported by core panel notifications.
        } finally {
            setPending(false);
        }
    };

    return (
        <div className={cn('pointer-events-none', className)}>
            <SpinnerOverlay visible={pending} size='large' fixed />
            <Portal>
                <div className='pointer-events-none fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 flex justify-center px-3 lg:bottom-6'>
                    {selection.length > 0 && (
                        <div
                            role='region'
                            aria-label='Selected file actions'
                            className='pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 shadow-xl backdrop-blur-md sm:gap-2.5 sm:px-3.5 sm:py-2.5'
                        >
                            <span className='hidden rounded-md border border-primary/20 bg-primary/10 px-2 py-1 font-mono text-xs font-semibold tabular-nums text-primary sm:inline-flex'>
                                {selection.length} selected
                            </span>
                            <Slot name='server.files.selectionActions' data={model.slot} />
                            <Dialog.Trigger
                                trigger={({ onClick }) => (
                                    <Button size='small' onClick={onClick} className='gap-1.5'>
                                        <FolderInput className='size-3.5' aria-hidden />
                                        Move
                                    </Button>
                                )}
                            >
                                {({ open, onClose }) =>
                                    open && (
                                        <MoveFilesDialog
                                            model={model}
                                            files={[...selection]}
                                            open={open}
                                            onClose={onClose}
                                        />
                                    )
                                }
                            </Dialog.Trigger>
                            <Button
                                size='small'
                                onClick={() => void run(actions.archive(selection))}
                                className='gap-1.5'
                            >
                                <Archive className='size-3.5' aria-hidden />
                                Archive
                            </Button>
                            <Dialog.ConfirmTrigger
                                title='Delete Files'
                                confirm='Delete'
                                trigger={({ onClick }) => (
                                    <Button.Danger size='small' isSecondary onClick={onClick} className='gap-1.5'>
                                        <Trash2 className='size-3.5' aria-hidden />
                                        Delete
                                    </Button.Danger>
                                )}
                                onConfirmed={(_event, close) => {
                                    close();
                                    void run(actions.remove(selection));
                                }}
                            >
                                <p className='mb-2'>
                                    Are you sure you want to delete&nbsp;
                                    <span className='font-semibold text-foreground'>{selection.length} files</span>?
                                    This is a permanent action and the files cannot be recovered.
                                </p>
                                <ul className='mt-2 mb-0 list-outside list-disc pl-6'>
                                    {selection.slice(0, 15).map((file) => (
                                        <li key={file}>{file}</li>
                                    ))}
                                    {selection.length > 15 && <li>and {selection.length - 15} others</li>}
                                </ul>
                            </Dialog.ConfirmTrigger>
                        </div>
                    )}
                </div>
            </Portal>
        </div>
    );
}

/**
 * RyHar FileManagerSelection: floating mass-action bar positioned cleanly above MobileBottomNav
 * on phones/tablets (`bottom-[calc(4.75rem+env(safe-area-inset-bottom))]`) and `lg:bottom-6` on desktop.
 */
export default function FileManagerSelection({ model, className }: ViewProps<'server.files.manager.selection'>) {
    return model.entries.length > 0 ? <MassActions model={model} className={className} /> : null;
}

