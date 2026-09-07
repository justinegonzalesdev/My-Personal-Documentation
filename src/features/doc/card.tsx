"use client"

import {
	CardContent,
	CardDescription,
	Card as UICard,
} from "@/components/ui/card"
import { CopyCheckIcon, CopyIcon } from "lucide-react"
import { PropsWithChildren, useEffect, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SourceFile } from "@/types/source-files"
import { codeToHtml } from "shiki"
import { dedent } from "@/utils/format"
import { toast } from "sonner"
import useFileContent from "@/hooks/use-file-content"

export function DocCard(props: PropsWithChildren) {
	return (
		<UICard className="min-w-0 max-w-full">
			<CardContent className="flex min-w-0 max-w-full flex-col gap-3">
				{props.children}
			</CardContent>
		</UICard>
	)
}

export function DocTitle(props: PropsWithChildren) {
	return (
		<h2 className="font-heading text-2xl font-medium m-0 p-0">
			{props.children}
		</h2>
	)
}

export function DocDescription(props: PropsWithChildren) {
	return (
		<CardDescription>
			{props.children}
		</CardDescription>
	)
}

export type CodeBlockLanguages =
	Parameters<typeof codeToHtml>[1]["lang"]

export type ItemCodeProps = 
	| {
		language: CodeBlockLanguages
		code: string
		source?: never
	}
	| {
		language: CodeBlockLanguages
		source: SourceFile
		code?: never
	}
export function DocCode(props: ItemCodeProps) {
	const sourceCode = useFileContent(props.source)
	const code = props.source ? sourceCode.code : props.code
	const displayCode = code ?? ""
	const [html, setHtml] = useState("")
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		codeToHtml(dedent(displayCode), {
			lang: props.language,
			theme: "github-dark",
		}).then((html) => {
			setHtml(html)
		})
	}, [displayCode, props.language])

	async function handleCopy(code: string) {
		if (copied) return;
		try {
			await navigator.clipboard.writeText(code);
			setCopied(true);
			toast.success("Copied!");

			setTimeout(() => {
				setCopied(false);
			}, 2000);
		} catch {}
	}

	return (
		<div className="relative">
			<Button
				variant={'secondary'}
				onClick={() => handleCopy(dedent(displayCode))}
				className="absolute top-0 right-0 bg-transparent text-white hover:bg-transparent"
			>
				{copied ? <CopyCheckIcon/> : <CopyIcon/>}
			</Button>
			{html ? (
				<div
					aria-label={`${props.language} code example`}
					dangerouslySetInnerHTML={{ __html: html }}
					className="
					min-w-0
					max-w-full
					overflow-hidden
					[&>pre]:m-0
					[&>pre]:min-w-0
					[&>pre]:max-w-full
					[&>pre]:overflow-x-auto
					[&>pre]:scrollbar-none
					[&>pre]:p-6
					[&>pre]:pr-11
					[&>pre]:whitespace-pre
					[&>pre]:tab-4
					[&>pre]:min-h-[53px]
					bg-transparent!
					"
				/>
			) : (
				<pre className="m-0 min-w-0 max-w-full overflow-x-auto p-6 pr-11 whitespace-pre bg-transparent!">
					{displayCode}
				</pre>
			)}
		</div>
	)
}

export function DocPreview(props: PropsWithChildren) {
	return (
		<div className="px-6 py-10 flex flex-col justify-center items-center bg-background gap-4">
			{props.children}
		</div>
	)
}

export function DocFile(props: PropsWithChildren) {
	return (
		<Badge variant="secondary" className="w-fit gap-2">
			{props.children}
		</Badge>
		// <div className="px-2">
		// 	<span className="bg-chart-2 text-background px-1 py-0.5">{props.children}</span>
		// </div>
	)
}

type TreeProps = PropsWithChildren

export function DocTree({ children }: TreeProps) {
	return (
		<div className="ml-7 border-l">
			<div className="flex flex-col">
				{children}
			</div>
		</div>
	)
}

type TreeItemProps = PropsWithChildren

export function DocTreeItem({ children }: TreeItemProps) {
	return (
		<div className="relative pl-7">
			{/* Horizontal connector */}
			<div className="absolute left-0 top-1/2 w-4 border-t" />

			<div className="py-1">
				{children}
			</div>
		</div>
	)
}
