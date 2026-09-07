"use client"

import { PropsWithChildren } from "react";

import { PromptDialogProvider } from "@/components/custom-ui/dialog";

export default function RootClientLayout(props: PropsWithChildren) {
	return (
		<PromptDialogProvider>
			{props.children}
		</PromptDialogProvider>
	)
}