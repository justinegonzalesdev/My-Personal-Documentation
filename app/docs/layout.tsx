import { PropsWithChildren } from "react";

import DocsShell from "@/components/layout/docs-shell";

export default function DocsLayout(props: PropsWithChildren) {
	return <DocsShell>{props.children}</DocsShell>
}