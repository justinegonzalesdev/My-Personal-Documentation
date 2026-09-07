import { __APP_NAME__ } from "@/constants/app"

export const siteConfig = {
	name: __APP_NAME__,
	description: "Practical developer documentation, setup guides, and reusable React patterns.",
	url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
	locale: "en_US",
	ogImage: "/og-image.svg",
} as const

export function absoluteUrl(path = "") {
	return new URL(path, siteConfig.url).toString()
}
