'use client'

import { DocCard, DocCode, DocDescription, DocPreview, DocTitle } from "@/features/doc/card";

import { Button } from "@/components/ui/button";
import ExampleLocalStorage from "@/examples/localstorage";

export default function HookUseLocalStorage({ source, example }: { source: string; example: string }) {
	return (
		<>
			<DocCard>
				<DocTitle>Source Code</DocTitle>

				<DocDescription>
					The source code for the useStateSearchParam hook.
				</DocDescription>
				
				<DocCode
					language={'typescript'}
					code={source}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Using the useLocalStorage</DocTitle>
				<DocDescription>
					Learn how to use the useLocalStorage hook to store and retrieve data in local storage.
				</DocDescription>
				<DocCode
					language={'tsx'}
					code={example}
				/>
				<DocPreview>
					
					<ExampleLocalStorage />
					<Button onClick={() => window.location.reload()}>
						Refresh
					</Button>
				</DocPreview>
			</DocCard>
		</>
	)
}