import type { Route } from "next"

export type DocumentationEntry = {
	slug: string
	path: Route
	label: string
	section: "Installation" | "Kits" | "Hooks"
	title: string
	description: string
	keywords: string[]
	related: Route[]
}

export const documentationEntries: readonly DocumentationEntry[] = [
	{
		slug: "prisma",
		path: "/docs/prisma",
		label: "Prisma Database Setup",
		section: "Installation",
		title: "Prisma Installation Guide for Next.js",
		description:
			"Set up Prisma 7 with SQLite in a Next.js project, including configuration, migrations, client generation, and the first database query.",
		keywords: ["Prisma installation", "Next.js Prisma", "Prisma SQLite", "Prisma 7"],
		related: ["/docs/vite-tailwind", "/docs/use-local-storage"],
	},
	{
		slug: "vite-tailwind",
		path: "/docs/vite-tailwind",
		label: "Vite + Tailwind",
		section: "Installation",
		title: "Vite Tailwind CSS Installation Guide",
		description:
			"Install Tailwind CSS in a Vite project, configure the Vite plugin, and import Tailwind styles into your application.",
		keywords: ["Vite Tailwind CSS", "Tailwind Vite setup", "install Tailwind"],
		related: ["/docs/vite-auto-route", "/docs/prisma"],
	},
	{
		slug: "vite-auto-route",
		path: "/docs/vite-auto-route",
		label: "Vite Auto Routing",
		section: "Installation",
		title: "Vite Automatic Route Types Guide",
		description:
			"Build type-safe route definitions for a Vite and React Router application by deriving route types from nested route configuration.",
		keywords: ["Vite routing", "React Router TypeScript", "automatic route types"],
		related: ["/docs/vite-tailwind", "/docs/source-file"],
	},
	{
		slug: "prompt-dialog",
		path: "/docs/prompt-dialog",
		label: "Prompt Dialog",
		section: "Kits",
		title: "Reusable Prompt, Alert, and Confirm Dialogs",
		description:
			"Add promise-based prompt, alert, and confirmation dialogs to a React application with a reusable provider and hook.",
		keywords: ["React prompt dialog", "React confirm dialog", "promise dialog"],
		related: ["/docs/source-file", "/docs/use-state-search-param"],
	},
	{
		slug: "source-file",
		path: "/docs/source-file",
		label: "Source File Types",
		section: "Kits",
		title: "Generate Type-Safe Source File Types",
		description:
			"Generate a TypeScript union of project source paths so documentation and tooling can reference source files with autocomplete.",
		keywords: ["TypeScript source file types", "generate source paths", "type-safe file paths"],
		related: ["/docs/prompt-dialog", "/docs/vite-auto-route"],
	},
	{
		slug: "use-state-search-param",
		path: "/docs/use-state-search-param",
		label: "URL State Search Params",
		section: "Hooks",
		title: "React Hook for URL Search Parameter State",
		description:
			"Keep React state synchronized with URL search parameters so filters, tabs, and other UI state can be shared and revisited.",
		keywords: ["React URL state", "useSearchParams hook", "URL filter state"],
		related: ["/docs/use-local-storage", "/docs/prompt-dialog"],
	},
	{
		slug: "use-local-storage",
		path: "/docs/use-local-storage",
		label: "Local Storage",
		section: "Hooks",
		title: "React Local Storage Hook Guide",
		description:
			"Persist React state in browser local storage with a typed hook, including initialization, updates, and resetting stored values.",
		keywords: ["React localStorage hook", "persist React state", "browser storage"],
		related: ["/docs/use-state-search-param", "/docs/prisma"],
	},
]

export function getDocumentationEntry(path: string) {
	return documentationEntries.find((entry) => entry.path === path)
}
