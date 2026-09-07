"use client";

import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";

import Link from "next/link";
import { Route } from "next";
import { SidebarClose } from "lucide-react";
import { cn } from "cn";
import { docsSidebarGroupItems } from "@/constants/sidebar";
import { usePathname } from "next/navigation";

export function DocSidebar() {
	const pathname = usePathname();
	const sidebar = useSidebar()

	return (
		<Sidebar variant="sidebar">
			<SidebarHeader>
				<div className="px-2 py-2">
					<Link href="/">
						<h2 className="font-semibold">Documentation</h2>
					</Link>

					<p className="text-xs text-muted-foreground">
						Personal Knowledge Base
					</p>
				</div>
			</SidebarHeader>

			<SidebarContent>
				{docsSidebarGroupItems.map((group) => (
					<SidebarGroup key={group.label}>
						<SidebarGroupLabel>
							{group.label}
						</SidebarGroupLabel>

						<SidebarGroupContent>
							<SidebarMenu>
								{group.items.map((item) => {
									const Icon = item.icon;
									const active =
										item.href === (pathname as Route);

									return (
										<SidebarMenuItem
											key={item.label}
											className={cn(
												"h-11 flex items-center rounded-md",
												active &&
												"bg-sidebar-primary text-sidebar-primary-foreground shadow-sm",
											)}
											onClick={() => sidebar.setOpenMobile(false)}
										>
											<SidebarMenuButton
												asChild
												className={cn(
													"h-11",
													active &&
													"hover:bg-sidebar-primary hover:text-sidebar-primary-foreground",
												)}
											>
												<Link href={item.href}>
													<Icon />
													<span>{item.label}</span>
												</Link>
											</SidebarMenuButton>
										</SidebarMenuItem>
									);
								})}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				))}
			</SidebarContent>
		</Sidebar>
	);
}