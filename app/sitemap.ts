import type { MetadataRoute } from "next"

import { documentationEntries } from "@/constants/docs"
import { absoluteUrl } from "@/constants/site"

export default function sitemap(): MetadataRoute.Sitemap {
	return documentationEntries.map((entry) => ({
		url: absoluteUrl(entry.path),
		lastModified: new Date(),
		changeFrequency: "monthly",
		priority: 0.8,
	}))
}