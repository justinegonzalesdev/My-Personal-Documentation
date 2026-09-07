import { ArrowLeft, FileQuestion } from "lucide-react"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Route } from "next"

export type NotFoundViewProps = {
	title?: string
	description?: string
	actionHref?: Route
	actionLabel?: string
}

export function NotFoundView({
	title = "Page not found",
	description = "The page you are looking for does not exist or may have moved.",
	actionHref = "/",
	actionLabel = "Back to home",
}: NotFoundViewProps) {
	return (
		<main className="flex min-h-[70vh] items-center justify-center px-6 py-16">
			<div className="w-full max-w-lg border border-foreground/10 bg-card p-8 text-center shadow-sm sm:p-12">
				<div className="mx-auto mb-6 flex size-14 items-center justify-center border border-primary/20 bg-primary/10 text-primary">
					<FileQuestion size={26} strokeWidth={1.8} />
				</div>
				<p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
					Error 404
				</p>
				<h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
				<p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground">
					{description}
				</p>
				<Button asChild className="mt-8">
					<Link href={actionHref}>
						<ArrowLeft />
						{actionLabel}
					</Link>
				</Button>
			</div>
		</main>
	)
}
