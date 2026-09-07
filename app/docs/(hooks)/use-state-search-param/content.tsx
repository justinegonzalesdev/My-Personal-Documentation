'use client'

import { DocCard, DocCode, DocDescription, DocTitle } from "@/features/doc/card";

export default function HookUseStateSearchParamPage({ code }: { code: string }) {
	return (
		<>
			<DocCard>
				<DocTitle>Source Code</DocTitle>

				<DocDescription>
					The source code for the useStateSearchParam hook.
				</DocDescription>
				
				<DocCode
					language={'typescript'}
					code={code}
				/>
			</DocCard>
		</>
	)
}