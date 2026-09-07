"use client"

import { AnimatePresence, motion } from "framer-motion"
import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import useTheme from "./provider"

export type ToggleThemeProps = {
	className?: string;
}

export default function ToggleTheme({className}: ToggleThemeProps) {
	const { mode, toggle } = useTheme();

	return (
		<Button
			variant="ghost"
			size="icon"
			onClick={toggle}
			className={className}
		>
			<AnimatePresence mode="wait" initial={false}>
				<motion.div
					key={mode}
					initial={{
						rotate: -90,
						scale: 0,
						opacity: 0,
					}}
					animate={{
						rotate: 0,
						scale: 1,
						opacity: 1,
					}}
					exit={{
						rotate: 90,
						scale: 0,
						opacity: 0,
					}}
					transition={{
						duration: 0.2,
					}}
					className="flex"
				>
					{mode==='light' ? <MoonIcon className="icon size-6" /> : <SunIcon className="icon size-6" />}
				</motion.div>
			</AnimatePresence>
		</Button>
	)
}