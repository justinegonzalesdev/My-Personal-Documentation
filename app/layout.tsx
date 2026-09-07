import "./globals.css";

import { Geist, Geist_Mono, Inter } from "next/font/google";

import type { Metadata } from "next";
import RootClientLayout from "./layout.client";
import { ThemeProvider } from "@/features/theme/provider";
import { siteConfig } from "@/constants/site";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL(siteConfig.url),
	title: {
		default: siteConfig.name,
		template: `%s | ${siteConfig.name}`,
	},
	description: siteConfig.description,
	applicationName: siteConfig.name,
	alternates: {
		canonical: "/",
	},
	openGraph: {
		type: "website",
		locale: siteConfig.locale,
		url: siteConfig.url,
		siteName: siteConfig.name,
		title: siteConfig.name,
		description: siteConfig.description,
		images: [{ url: siteConfig.ogImage, alt: `${siteConfig.name} documentation` }],
	},
	twitter: {
		card: "summary_large_image",
		title: siteConfig.name,
		description: siteConfig.description,
		images: [siteConfig.ogImage],
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {

	return (
		<>
			<html
				lang="en"
				className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
				suppressHydrationWarning
			>
				<body
					className="min-h-full flex flex-col"
					suppressHydrationWarning
				>
					<RootClientLayout>
						<ThemeProvider>
							{children}
						</ThemeProvider>
					</RootClientLayout>
				</body>
			</html>
		</>
	);
}
