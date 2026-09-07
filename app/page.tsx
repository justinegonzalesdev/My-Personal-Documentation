/* eslint-disable @next/next/no-img-element */
import {
    ArrowRight,
    BookOpen,
    Braces,
    Command,
    Layers3,
    Search,
} from "lucide-react"
import { absoluteUrl, siteConfig } from "@/constants/site"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import ToggleTheme from "@/features/theme/toggle"
import { __APP_NAME__ } from "@/constants/app"
import { documentationEntries } from "@/constants/docs"

export default function LandingPage() {
    return (
        <main className="min-h-screen overflow-hidden bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebSite",
                        name: siteConfig.name,
                        description: siteConfig.description,
                        url: absoluteUrl("/"),
                    }),
                }}
            />
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <header className="flex h-20 items-center justify-between border-b border-foreground/10">
                    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
						<img
							src="/icon.svg"
							alt='Icon'
							className="h-10 w-10"
						/>
                        {__APP_NAME__}
                    </Link>
                    <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
                        <Link href="/docs" className="transition-colors hover:text-foreground">Docs</Link>
                        <span className="h-4 w-px bg-border" />
                        <ToggleTheme />
                    </nav>
                    <div className="md:hidden"><ToggleTheme /></div>
                </header>

                <section className="grid gap-14 py-20 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-20 md:py-28">
                    <div className="max-w-2xl">
                        <p className="mb-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary"><span className="size-1.5 bg-primary" />Personal developer notes</p>
                        <h1 className="max-w-xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] md:text-7xl">The things you learn should stay useful.</h1>
                        <p className="mt-8 max-w-lg text-lg leading-8 text-muted-foreground">{__APP_NAME__} is a living shelf for the fixes, patterns, and setup notes that make the next project faster.</p>
                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <Button asChild size="lg"><Link href="/docs">Open the docs<ArrowRight /></Link></Button>
                        </div>
                        <div className="mt-14 flex gap-8 border-t border-foreground/10 pt-5 text-sm">
                            <div><strong className="block text-lg font-semibold">{documentationEntries.length.toString().padStart(2, '0')}</strong><span className="text-muted-foreground">field notes</span></div>
                            <div><strong className="block text-lg font-semibold">{documentationEntries.filter((entry) => entry.section === "Kits").length.toString().padStart(2, '0')}</strong><span className="text-muted-foreground">toolkits</span></div>
							
                            <div><strong className="block text-lg font-semibold">∞</strong><span className="text-muted-foreground">next ideas</span></div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -right-20 -top-20 size-64 rounded-full bg-primary/10 blur-3xl" />
                        <div className="relative border border-foreground/15 bg-card shadow-[12px_12px_0_var(--foreground)]/10">
                            <div className="flex items-center justify-between border-b border-foreground/10 px-5 py-4 text-xs text-muted-foreground"><span className="flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-500" />notes://recent</span><Search size={15} /></div>
                            <div className="space-y-1 p-3">
                                <div className="border border-transparent p-4"><div className="mb-3 flex items-center justify-between text-xs text-muted-foreground"><span className="flex items-center gap-2"><Braces size={14} />React patterns</span></div><h2 className="font-medium">Sync state with the URL</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">A small hook for shareable filters and tabs.</p></div>
                                <div className="border border-transparent p-4"><div className="mb-3 flex items-center justify-between text-xs text-muted-foreground"><span className="flex items-center gap-2"><Layers3 size={14} />Installation</span></div><h2 className="font-medium">A clean Vite + Tailwind setup</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">The defaults worth keeping for a new project.</p></div>
                            </div>
                            <div className="border-t border-foreground/10 px-5 py-4 font-mono text-[11px] text-muted-foreground"><span className="text-primary">$</span> search --all &quot;the useful stuff&quot;</div>
                        </div>
                    </div>
                </section>

                <section className="grid border-t border-foreground/10 py-10 text-sm md:grid-cols-3 md:divide-x md:divide-foreground/10">
                    <div className="flex gap-4 py-4 md:px-8 md:first:pl-0"><BookOpen className="mt-0.5 shrink-0" size={18} /><p><strong className="font-medium">Practical by default.</strong><span className="mt-1 block text-muted-foreground">Notes written close to the code.</span></p></div>
                    <div className="flex gap-4 py-4 md:px-8"><Braces className="mt-0.5 shrink-0" size={18} /><p><strong className="font-medium">Easy to revisit.</strong><span className="mt-1 block text-muted-foreground">Short paths back to working answers.</span></p></div>
                    <div className="flex gap-4 py-4 md:px-8 md:last:pr-0"><Layers3 className="mt-0.5 shrink-0" size={18} /><p><strong className="font-medium">Built over time.</strong><span className="mt-1 block text-muted-foreground">A collection that gets better with every project.</span></p></div>
                </section>

                <footer className="border-t border-foreground/10 py-8 text-xs text-muted-foreground"><span>Made for the next time you think, “I’ve solved this before.”</span></footer>
            </div>
        </main>
    )
}