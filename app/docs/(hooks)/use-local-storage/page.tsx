import type { Metadata } from "next"

import { getFileContent } from "@actions/get-file-content"
import { DocPageHeader, DocStructuredData, RelatedDocs } from "@/components/custom-ui/doc-page"
import { getDocumentationEntry } from "@/constants/docs"
import UseLocalStorageContent from "./content"

const entry = getDocumentationEntry("/docs/use-local-storage")!

export const metadata: Metadata = {
	title: entry.title,
	description: entry.description,
	keywords: entry.keywords,
	alternates: { canonical: entry.path },
	openGraph: { type: "article", title: entry.title, description: entry.description, url: entry.path },
	twitter: { card: "summary_large_image", title: entry.title, description: entry.description },
}

export default async function UseLocalStoragePage() {
	const [source, example] = await Promise.all([
		getFileContent("src/hooks/use-local-storage.ts"),
		getFileContent("src/examples/localstorage.tsx"),
	])

	return (
		<article>
			<DocStructuredData entry={entry} />
			<DocPageHeader entry={entry} />
			<UseLocalStorageContent source={source} example={example} />
			<RelatedDocs entry={entry} />
		</article>
	)
}