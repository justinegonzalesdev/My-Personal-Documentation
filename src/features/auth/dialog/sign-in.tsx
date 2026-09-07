"use client";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { PropsWithChildren, useEffect, useState } from "react"

import { SignInForm } from "@/features/auth/form/sign-in"
import { useStateSearchParam } from "@/hooks/use-state-search-param"

const OPEN_EXPIRATION = 10_000; // 10 seconds

export default function SignInDialog(props: PropsWithChildren) {
	const [value, , { remove }] = useStateSearchParam<number>(
		"open",
		0,
		{ replace: true },
	);

	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (value === 0) return;

		const age = Date.now() - value;

		// Open only when the timestamp is between now and 10 seconds ago.
		if (age >= 0 && age <= OPEN_EXPIRATION) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setOpen(true);
		}
		
		// Consume the parameter so refreshing doesn't open the dialog again.
		remove();
	}, [value, remove]);

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				{props.children}
			</DialogTrigger>

			<DialogContent className="p-0 pb-6">
				<SignInForm />
			</DialogContent>
		</Dialog>
	);
}