import { DocCard, DocCode, DocDescription, DocTitle } from "@/features/doc/card";

export default function TestPage() {


	return (
		<div className="p-6 flex flex-col">
			<DocCard>
				<DocTitle>Test</DocTitle>
				<DocDescription></DocDescription>
				<DocCode
					language={'typescript'}
					source="src/components/ui/card.tsx"
				/>
			</DocCard>
		</div>
	)
}