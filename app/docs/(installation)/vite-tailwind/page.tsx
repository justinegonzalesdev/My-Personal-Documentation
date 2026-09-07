import type { Metadata } from "next";

import { DocPageHeader, DocStructuredData, RelatedDocs } from "@/components/custom-ui/doc-page";
import { getDocumentationEntry } from "@/constants/docs";
import { DocCard, DocCode, DocDescription, DocFile, DocTitle } from "@/features/doc/card";

const entry = getDocumentationEntry("/docs/vite-tailwind")!;

export const metadata: Metadata = {
	title: entry.title,
	description: entry.description,
	keywords: entry.keywords,
	alternates: { canonical: entry.path },
	openGraph: { type: "article", title: entry.title, description: entry.description, url: entry.path },
	twitter: { card: "summary_large_image", title: entry.title, description: entry.description },
};

export default function Test() {
	return (
		<article>
			<DocStructuredData entry={entry} />
			<DocPageHeader entry={entry} />
			<DocCard>
				<DocTitle>Install Tailwind</DocTitle>
				<DocDescription>Inside your Vite project:</DocDescription>
				<DocCode
					language={'bash'}
					code={`pnpm add tailwindcss @tailwindcss/vite`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>
					Update
					<DocFile>vite.config.ts</DocFile>
				</DocTitle>

				<DocDescription>Add the Tailwind Vite Plugin.</DocDescription>
				<DocCode
					language={'typescript'}
					code={`
						import { defineConfig} from "vite";
						import react from "@vitejs/plugin-react";
						import tailwindcss from "@tailwindcss/vite";
						
						export default defineConfig({
							plugins: [
								react(),
								tailwindcss(),
							]
						});
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Add Tailwind to your CSS</DocTitle>
				<DocDescription>In your main CSS file, usually:</DocDescription>
				<DocFile>src/index.css</DocFile>
				<DocDescription>Put:</DocDescription>
				<DocCode
					language={"css"}
					code={`@import "tailwindcss";`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Make sure your CSS is imported</DocTitle>
				<DocDescription>
					Your
					<DocFile>main.tsx</DocFile>
					should have something like:
				</DocDescription>
				<DocCode
					language={"tsx"}
					code={`
						import React from "react";
						import ReactDOM from "react-dom/client";
						
						import "./index.css";
						import App from "./App";
						
						ReactDOM.createRoot(DocgetElementById("root")!).render(
							<React.StrictMode>
								<App />
							</React.StrictMode>
						);
					`}
				/>
			</DocCard>
			<RelatedDocs entry={entry} />
		</article>
	)
}