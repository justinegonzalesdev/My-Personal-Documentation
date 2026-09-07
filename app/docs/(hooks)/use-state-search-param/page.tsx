import type { Metadata } from "next"

import { getFileContent } from "@actions/get-file-content"
import { DocPageHeader, DocStructuredData, RelatedDocs } from "@/components/custom-ui/doc-page"
import { getDocumentationEntry } from "@/constants/docs"
import UseStateSearchParamContent from "./content"

const entry = getDocumentationEntry("/docs/use-state-search-param")!

export const metadata: Metadata = {
	title: entry.title,
	description: entry.description,
	keywords: entry.keywords,
	alternates: { canonical: entry.path },
	openGraph: { type: "article", title: entry.title, description: entry.description, url: entry.path },
	twitter: { card: "summary_large_image", title: entry.title, description: entry.description },
}

export default async function UseStateSearchParamPage() {
	const code = await getFileContent("src/hooks/use-state-search-param.ts")

	return (
		<article>
			<DocStructuredData entry={entry} />
			<DocPageHeader entry={entry} />
			<UseStateSearchParamContent code={code} />
			<RelatedDocs entry={entry} />
		</article>
	)
}