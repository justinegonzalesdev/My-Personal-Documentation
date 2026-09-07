"use client"

import { Check, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import useLocalStorage from "@/hooks/use-local-storage"

export default function ExampleLocalStorage() {
	const [value, setValue, { remove }] = useLocalStorage<string>("my-key", "")

	return (
		<div className="w-full max-w-xl rounded-2xl border border-foreground/10 bg-card p-4 text-card-foreground shadow-sm sm:p-5">
			<div className="mb-4 flex items-start justify-between gap-4">
				<div>
					<label htmlFor="local-storage-value" className="text-sm font-medium">
						Stored value
					</label>
					<p className="mt-1 text-xs text-muted-foreground">
						Updates are saved as you type.
					</p>
				</div>
				<span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
					<Check size={14} strokeWidth={2.5} />
					Saved
				</span>
			</div>

			<div className="flex items-center gap-2">
				<Input
					id="local-storage-value"
					type="text"
					className="h-11 rounded-xl bg-background"
					placeholder="Type something memorable"
					value={value}
					onChange={(event) => setValue(event.currentTarget.value)}
				/>
				<Button
					type="button"
					variant="outline"
					size="icon"
					onClick={remove}
					aria-label="Clear stored value"
					title="Clear stored value"
				>
					<RotateCcw />
				</Button>
			</div>
		</div>
	)
}