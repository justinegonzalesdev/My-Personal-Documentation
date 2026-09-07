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