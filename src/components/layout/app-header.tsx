'use client'

import { SidebarIcon } from "lucide-react";
import { SidebarTrigger } from "../ui/sidebar";
import ToggleTheme from "@/features/theme/toggle";
import { docsSidebarItems } from "@/constants/sidebar";
import { usePathname } from "next/navigation";

export default function DocsHeader() {

	const pathname = usePathname()

	const title = docsSidebarItems.find((value) => value.href === pathname);

	return (
		<div
			className="
			bg-background
			sticky top-0
			py-3 px-2 z-20
			flex flex-row justify-between items-center
			">

			<div className="flex items-center">
				<SidebarTrigger>
					<SidebarIcon className="size-8" />
				</SidebarTrigger>
				<p className="text-2xl font-bold">
					{title?.label}
				</p>
			</div>

			<ToggleTheme />

		</div>
	)
}