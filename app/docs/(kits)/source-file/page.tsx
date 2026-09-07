import type { Metadata } from "next"

import { DocPageHeader, DocStructuredData, RelatedDocs } from "@/components/custom-ui/doc-page"
import { getDocumentationEntry } from "@/constants/docs"
import SourceFileContent from "./content"

const entry = getDocumentationEntry("/docs/source-file")!

export const metadata: Metadata = {
	title: entry.title,
	description: entry.description,
	keywords: entry.keywords,
	alternates: { canonical: entry.path },
	openGraph: { type: "article", title: entry.title, description: entry.description, url: entry.path },
	twitter: { card: "summary_large_image", title: entry.title, description: entry.description },
}

export default function SourceFilePage() {
	return (
		<article>
			<DocStructuredData entry={entry} />
			<DocPageHeader entry={entry} />
			<SourceFileContent />
			<RelatedDocs entry={entry} />
		</article>
	)
}