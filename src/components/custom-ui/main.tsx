import { PropsWithChildren } from "react";
import { cn } from "cn";

export default function Main(props: PropsWithChildren) {
	return (
		<main
			className={cn("flex min-w-0 flex-col gap-4 pt-0.5 px-6 pb-6")}>
			{props.children}
		</main>
	)
}