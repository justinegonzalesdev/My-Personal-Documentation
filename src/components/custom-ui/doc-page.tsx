import Link from "next/link"

import { documentationEntries, type DocumentationEntry } from "@/constants/docs"
import { absoluteUrl, siteConfig } from "@/constants/site"

export function DocPageHeader({ entry }: { entry: DocumentationEntry }) {
	return (
		<header className="mb-6 border-b border-foreground/10 pb-6">
			<p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
				{entry.section}
			</p>
			<h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
				{entry.title}
			</h1>
			<p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
				{entry.description}
			</p>
		</header>
	)
}

export function RelatedDocs({ entry }: { entry: DocumentationEntry }) {
	const related = entry.related
		.map((path) => documentationEntries.find((item) => item.path === path))
		.filter((item): item is DocumentationEntry => Boolean(item))

	if (!related.length) return null

	return (
		<nav aria-label="Related documentation" className="mt-8 border-t border-foreground/10 pt-6">
			<h2 className="text-lg font-semibold">Related documentation</h2>
			<div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
				{related.map((item) => (
					<Link key={item.path} href={item.path} className="text-primary underline-offset-4 hover:underline">
						{item.label}
					</Link>
				))}
			</div>
		</nav>
	)
}

export function DocStructuredData({ entry }: { entry: DocumentationEntry }) {
	const data = {
		"@context": "https://schema.org",
		"@type": "TechArticle",
		headline: entry.title,
		description: entry.description,
		url: absoluteUrl(entry.path),
		inLanguage: "en",
		isPartOf: {
			"@type": "WebSite",
			name: siteConfig.name,
			url: absoluteUrl("/"),
		},
		about: entry.keywords,
	}

	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
		/>
	)
}
