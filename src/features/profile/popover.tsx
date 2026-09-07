import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { LogOutIcon } from "lucide-react";
import { PopoverClose } from "radix-ui/popover";
import { PropsWithChildren } from "react";
import useProfile from "./store";
import { usePromptDialog } from "@/components/custom-ui/dialog";

export default function ProfilePopOver(props: PropsWithChildren) {

	const dialogs = usePromptDialog()
	const [profile] = useProfile();

	async function handleLogoutClick() {
		const confirm = await dialogs.prompt()
	}

	return (
		<Popover>
			<PopoverTrigger asChild>
				{props.children}
			</PopoverTrigger>

			<PopoverContent className="mr-6">
				{profile?.username}
				<PopoverClose asChild>
					<Button variant={'destructive'}>
						<LogOutIcon />
						Logout
					</Button>
				</PopoverClose>
			</PopoverContent>
		</Popover>
	)
}