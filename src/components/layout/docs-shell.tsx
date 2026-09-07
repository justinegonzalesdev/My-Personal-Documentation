"use client"

import { PropsWithChildren } from "react"

import { DocSidebar } from "@/components/layout/doc-sidebar"
import DocsHeader from "@/components/layout/app-header"
import Main from "@/components/custom-ui/main"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export default function DocsShell({ children }: PropsWithChildren) {
	return (
		<SidebarProvider>
			<DocSidebar />
			<SidebarInset className="min-w-0">
				<DocsHeader />
				<Main>{children}</Main>
			</SidebarInset>
		</SidebarProvider>
	)
}
