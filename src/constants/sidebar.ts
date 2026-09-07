import {
	DatabaseZapIcon,
	FileCode2Icon,
	HardDriveIcon,
	ListFilterIcon,
	LucideIcon,
	MessageSquareQuoteIcon,
	PaintbrushIcon,
	WaypointsIcon,
} from "lucide-react";

import { Route } from "next";

export type SidebarItem = {
	icon: LucideIcon;
	label: string;
	href: Route;
}
export type SidebarGroupItem = {
	label: string;
	items: SidebarItem[];
}

const installationItems: SidebarItem[] = [
    {
		icon: DatabaseZapIcon,
		label: "Prisma Database Setup",
        href: "/docs/prisma"
    },
    {
		icon: PaintbrushIcon,
		label: "Vite + Tailwind",
        href: "/docs/vite-tailwind"
    },
    {
		icon: WaypointsIcon,
		label: "Vite Auto Routing",
        href: "/docs/vite-auto-route"
    },
]
export const kitsSidebarItems: SidebarItem[] = [
    {
		icon: MessageSquareQuoteIcon,
        label: "Prompt Dialog",
        href: "/docs/prompt-dialog",
	},
    {
		icon: FileCode2Icon,
		label: "Source File Types",
		href: "/docs/source-file",
	},
]
const hooksSidebarItems: SidebarItem[] = [
	{
		icon: ListFilterIcon,
		label: "URL State Search Params",
		href: '/docs/use-state-search-param'
	},
	{
		icon: HardDriveIcon,
		label: "Local Storage",
		href: '/docs/use-local-storage'
	},
]
export const docsSidebarGroupItems: SidebarGroupItem[] = [
	{
		label: "Installation",
		items: installationItems.sort((a, b) => a.label.localeCompare(b.label))
	},
	{
		label: "Kits",
		items: kitsSidebarItems.sort((a, b) => a.label.localeCompare(b.label))
	},
	{
		label: "Hooks",
		items: hooksSidebarItems.sort((a, b) => a.label.localeCompare(b.label))
	}
]
export const docsSidebarItems = docsSidebarGroupItems.flatMap((value) => value.items);

export const libTabItems = ["hooks", 'components', 'utils', 'packages'] as const;
export const sortLibTabItem = libTabItems.toSorted((a, b) => a.localeCompare(b));

