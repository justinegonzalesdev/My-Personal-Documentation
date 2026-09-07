'use client'

import { DocCard, DocCode, DocDescription, DocPreview, DocTitle } from "@/features/doc/card";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { usePromptDialog } from "@/components/custom-ui/dialog";

export default function KitsPromptDialog() {
	const dialogs = usePromptDialog();
	return (
		<>
			<DocCard>
				<DocTitle>Installation</DocTitle>

				<DocDescription>
					Paste the following component into your project. It provides
					reusable prompt, alert, and confirmation dialogs that can be
					called asynchronously with Promise-based APIs.
				</DocDescription>

				<DocCode
					language={'typescript'}
					code={`
						'use client'

						import {
							Button,
							buttonVariants,
						} from '@/components/ui/button';
						import {
							Dialog,
							DialogContent,
							DialogDescription,
							DialogFooter,
							DialogHeader,
							DialogTitle,
						} from '@/components/ui/dialog';
						import {
							PropsWithChildren,
							createContext,
							useCallback,
							useContext,
							useState,
						} from 'react'

						import { Input } from '@/components/ui/input';
						import type { VariantProps } from 'class-variance-authority';

						export type PromptDialogPromptOption = {
							title?: string
							description?: string
							defaultValue?: string
							placeholder?: string
							confirmText?: string
							cancelText?: string
						}

						export type PromptDialogAlertOption = {
							title?: string
							description?: string
							confirmText?: string
						}

						export type PromptDialogConfirmOption = {
							title?: string
							description?: string
							confirmText?: string
							cancelText?: string
							confirmButtonVariant?: VariantProps<
								typeof buttonVariants
							>['variant']
						}

						type PromptDialogState =
							| {
								type: 'prompt'
								options: PromptDialogPromptOption
								resolve: (value: string | null) => void
							}
							| {
								type: 'alert'
								options: PromptDialogAlertOption
								resolve: () => void
							}
							| {
								type: 'confirm'
								options: PromptDialogConfirmOption
								resolve: (value: boolean) => void
							}
							| null

						type PromptDialogContextType = {
							prompt: (
								options?: PromptDialogPromptOption,
							) => Promise<string | null>

							alert: (
								options?: PromptDialogAlertOption,
							) => Promise<void>

							confirm: (
								options?: PromptDialogConfirmOption,
							) => Promise<boolean>
						}

						const PromptDialogContext = createContext<
							PromptDialogContextType | undefined
						>(undefined)

						export function PromptDialogProvider({
							children,
						}: PropsWithChildren) {
							const [dialog, setDialog] =
								useState<PromptDialogState>(null)

							const [inputValue, setInputValue] = useState('')

							const close = useCallback(() => {
								setDialog(null)
								setInputValue('')
							}, [])

							const prompt = useCallback(
								(options: PromptDialogPromptOption = {}) => {
									return new Promise<string | null>((resolve) => {
										setInputValue(options.defaultValue ?? '')

										setDialog({
											type: 'prompt',
											options,
											resolve,
										})
									})
								},
								[],
							)

							const alert = useCallback(
								(options: PromptDialogAlertOption = {}) => {
									return new Promise<void>((resolve) => {
										setDialog({
											type: 'alert',
											options,
											resolve,
										})
									})
								},
								[],
							)

							const confirm = useCallback(
								(options: PromptDialogConfirmOption = {}) => {
									return new Promise<boolean>((resolve) => {
										setDialog({
											type: 'confirm',
											options,
											resolve,
										})
									})
								},
								[],
							)

							const handleCancel = useCallback(() => {
								if (!dialog) {
									return
								}

								if (dialog.type === 'prompt') {
									dialog.resolve(null)
								} else if (dialog.type === 'confirm') {
									dialog.resolve(false)
								} else {
									dialog.resolve()
								}

								close()
							}, [dialog, close])

							const handleConfirm = useCallback(() => {
								if (!dialog) {
									return
								}

								if (dialog.type === 'prompt') {
									dialog.resolve(inputValue)
								} else if (dialog.type === 'confirm') {
									dialog.resolve(true)
								} else {
									dialog.resolve()
								}

								close()
							}, [dialog, inputValue, close])

							return (
								<PromptDialogContext
									value={{
										prompt,
										alert,
										confirm,
									}}
								>
									{children}

									<Dialog
										open={dialog !== null}
										onOpenChange={(open) => {
											if (!open) {
												handleCancel()
											}
										}}
									>
										<DialogContent>
											{dialog?.type === 'prompt' && (
												<>
													<DialogHeader>
														<DialogTitle>
															{dialog.options.title ??
																'Prompt'}
														</DialogTitle>

														{dialog.options.description && (
															<DialogDescription>
																{
																	dialog.options
																		.description
																}
															</DialogDescription>
														)}
													</DialogHeader>

													<Input
														autoFocus
														value={inputValue}
														placeholder={
															dialog.options.placeholder
														}
														onChange={(event) => {
															setInputValue(
																event.target.value,
															)
														}}
														onKeyDown={(event) => {
															if (event.key === 'Enter') {
																handleConfirm()
															}
														}}
													/>

													<DialogFooter>
														<Button
															variant="outline"
															onClick={handleCancel}
														>
															{dialog.options.cancelText ??
																'Cancel'}
														</Button>

														<Button
															onClick={handleConfirm}
														>
															{dialog.options.confirmText ??
																'OK'}
														</Button>
													</DialogFooter>
												</>
											)}

											{dialog?.type === 'alert' && (
												<>
													<DialogHeader>
														<DialogTitle>
															{dialog.options.title ??
																'Alert'}
														</DialogTitle>

														{dialog.options.description && (
															<DialogDescription>
																{
																	dialog.options
																		.description
																}
															</DialogDescription>
														)}
													</DialogHeader>

													<DialogFooter>
														<Button
															onClick={handleConfirm}
														>
															{dialog.options.confirmText ??
																'OK'}
														</Button>
													</DialogFooter>
												</>
											)}

											{dialog?.type === 'confirm' && (
												<>
													<DialogHeader>
														<DialogTitle>
															{dialog.options.title ??
																'Confirm'}
														</DialogTitle>

														{dialog.options.description && (
															<DialogDescription>
																{
																	dialog.options
																		.description
																}
															</DialogDescription>
														)}
													</DialogHeader>

													<DialogFooter>
														<Button
															variant="outline"
															onClick={handleCancel}
														>
															{dialog.options.cancelText ??
																'Cancel'}
														</Button>

														<Button
															variant={
																dialog.options
																	.confirmButtonVariant ??
																'default'
															}
															onClick={handleConfirm}
														>
															{dialog.options.confirmText ??
																'Confirm'}
														</Button>
													</DialogFooter>
												</>
											)}
										</DialogContent>
									</Dialog>
								</PromptDialogContext>
							)
						}

						export function usePromptDialog() {
							const context = useContext(PromptDialogContext)

							if (!context) {
								throw new Error(
									'usePromptDialog must be used inside PromptDialogProvider',
								)
							}

							return context
						}
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Provider Setup</DocTitle>

				<DocDescription>
					Wrap your application with{" "}
					<code>PromptDialogProvider</code> so the dialog API is
					available to components throughout your application.
				</DocDescription>

				<DocCode
					language="tsx"
					code={`
						import { PromptDialogProvider } from '@/components/prompt-dialog';

						export default function Layout({
							children,
						}: {
							children: React.ReactNode
						}) {
							return (
								<PromptDialogProvider>
									{children}
								</PromptDialogProvider>
							);
						}
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Using the Dialog</DocTitle>

				<DocDescription>
					Call <code>usePromptDialog()</code> from any client component
					inside the provider. The API exposes three methods:
					<code>prompt</code>, <code>alert</code>, and{" "}
					<code>confirm</code>.
				</DocDescription>

				<DocCode
					language="tsx"
					code={`
						'use client'
						import { usePromptDialog } from '@/components/prompt-dialog';

						export default function Example() {
							const { prompt, alert, confirm } = usePromptDialog();

							const handlePrompt = async () => {
								const value = await prompt({
									title: 'Enter your name',
									description: 'Enter your name below.',
									placeholder: 'Your name',
								});

								if (value !== null) {
									console.log(value);
								}
							};

							const handleAlert = async () => {
								await alert({
									title: 'Success',
									description: 'Your changes have been saved.',
								});
							};

							const handleConfirm = async () => {
								const confirmed = await confirm({
									title: 'Delete item?',
									description: 'This action cannot be undone.',
									confirmText: 'Delete',
									confirmButtonVariant: 'destructive',
								});

								if (confirmed) {
									console.log('Item deleted.');
								}
							};

							return (
								<>
									<button onClick={handlePrompt}>Prompt</button>
									<button onClick={handleAlert}>Alert</button>
									<button onClick={handleConfirm}>Confirm</button>
								</>
							);
						}
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Prompt Dialog</DocTitle>

				<DocDescription>
					Use <code>prompt()</code> when you need the user to enter a
					value. It returns the entered value as a string, or{" "}
					<code>null</code> when cancelled.
				</DocDescription>

				<DocCode
					language="typescript"
					code={`
						const value = await prompt({
							title: 'Enter a value',
							description: 'Enter a value below.',
							defaultValue: 'Hello',
							placeholder: 'Enter something...',
							confirmText: 'Continue',
							cancelText: 'Cancel',
						});
					`}
				/>

				<DocPreview>
					<Button
						onClick={async () => {
							const value = await dialogs.prompt({
								title: 'Enter a value',
								description: 'Enter a value below.',
								defaultValue: 'Hello',
								placeholder: 'Enter something...',
								confirmText: 'Continue',
								cancelText: 'Cancel',
							});
							if (!value) return;
							toast.success(value)
						}}
					>Open Prompt</Button>
				</DocPreview>
			</DocCard>

			<DocCard>
				<DocTitle>Alert Dialog</DocTitle>

				<DocDescription>
					Use <code>alert()</code> to display a message that requires
					the user to acknowledge it.
				</DocDescription>

				<DocCode
					language="typescript"
					code={`
						await alert({
							title: 'Success',
							description: 'Your changes have been saved.',
							confirmText: 'OK',
						});
					`}
				/>

				<DocPreview>
					<Button
						onClick={async () => {
							await dialogs.alert({
								title: 'Success',
								description: 'Your changes have been saved.',
								confirmText: 'OK',
							});
						}}
					>Open Alert</Button>
				</DocPreview>
			</DocCard>

			<DocCard>
				<DocTitle>Confirm Dialog</DocTitle>

				<DocDescription>
					Use <code>confirm()</code> when the user needs to approve or
					cancel an action. It returns <code>true</code> when confirmed
					and <code>false</code> when cancelled.
				</DocDescription>

				<DocCode
					language="typescript"
					code={`
						const confirmed = await confirm({
							title: 'Continue?',
							description: 'Do you want to continue with this action?',
							confirmText: 'Continue',
							cancelText: 'Cancel',
						});
					`}
				/>

				<DocPreview>
					<Button
						onClick={async () => {
							const confirmed = await dialogs.confirm({
								title: 'Continue?',
								description: 'Do you want to continue with this action?',
								confirmText: 'Continue',
								cancelText: 'Cancel',
							});

							if (confirmed) {
								toast.success('Action confirmed');
							} else {
								toast.error('Action cancelled');
							}
						}}
					>Open Confirm</Button>
				</DocPreview>
			</DocCard>
		</>
	)
}