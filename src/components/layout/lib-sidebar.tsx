import {
	BlocksIcon,
	LucideIcon,
	PackageIcon,
	WebhookIcon,
	WrenchIcon,
} from "lucide-react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import useLibSearchParam, { LibTabItem } from "@/hooks/use-lib-search-param";

import { cn } from "cn";
import { kebabToTitleCase } from "@/utils/text-case";
import { sortLibTabItem } from "@/constants/sidebar";

const Icon: Record<LibTabItem, LucideIcon> = {
	hooks: WebhookIcon,
	components: BlocksIcon,
	utils: WrenchIcon,
	packages: PackageIcon,
};

export default function LibSidebar() {
	const { category, setCategory } = useLibSearchParam()
	const sidebar = useSidebar()
	return (
		<Sidebar>
			<SidebarContent>
				<SidebarGroup>
					{/* <SidebarGroupLabel>Documentation</SidebarGroupLabel> */}
					<SidebarGroupContent>
						<SidebarMenu>
							{sortLibTabItem.map((item) => {
								const active = item === category;
								const ItemIcon = Icon[item];
								return (
									<SidebarMenuItem
										key={item}
										className={cn(
											"h-11 flex items-center rounded-md",
											active &&
											"bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
										)}
									>
										<SidebarMenuButton
											asChild
											className={cn(
												"h-11",
												active && "hover:bg-sidebar-primary hover:text-sidebar-primary-foreground"
											)}
											onClick={() => {
												setCategory(item)
												sidebar.setOpenMobile(false)
											}}
										>
											<div>
												<ItemIcon/>
												<span>{kebabToTitleCase(item)}</span>
											</div>
										</SidebarMenuButton>
									</SidebarMenuItem>
								)
							})}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>
		</Sidebar>
	)
}