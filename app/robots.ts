import type { MetadataRoute } from "next"

import { absoluteUrl } from "@/constants/site"

export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: ["/test", "/_next/"],
		},
		sitemap: absoluteUrl("/sitemap.xml"),
	}
}