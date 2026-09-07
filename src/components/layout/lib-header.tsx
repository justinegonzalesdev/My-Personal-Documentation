"use client"

import { BoxesIcon, UserIcon } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"

import { Button } from "../ui/button"
import Link from "next/link"
import ProfilePopOver from "@/features/profile/popover"
import { SidebarTrigger } from "../ui/sidebar"
import SignInDialog from "@/features/auth/dialog/sign-in"
import { kebabToTitleCase } from "@/utils/text-case"
import { sortLibTabItem } from "@/constants/sidebar"
import { toast } from "sonner"
import useCurrentUser from "@/features/auth/store"
import { useIsMobile } from "@/hooks/use-mobile"
import useLibSearchParam from "@/hooks/use-lib-search-param"

export default function LibHeader() {
	const { isLoading, currentUser } = useCurrentUser()

	const { category, setCategory } =
		useLibSearchParam()

	const isMobile = useIsMobile()

	return (
		<header className="sticky top-0 z-10 bg-background">
			<div className="flex h-16 items-center gap-2">
				{/* DevCache home */}

				{/* Mobile navigation */}
				{isMobile && (
					<SidebarTrigger />
				)}
				
				<Button
					asChild
					variant="ghost"
					className="shrink-0 px-2 text-base font-semibold"
				>
					<Link href="/">
						DevCache
					</Link>
				</Button>

				{isMobile && (
					<span className="truncate text-sm font-medium">
						{kebabToTitleCase(category)}
					</span>
				)}

				{/* Desktop navigation */}
				{!isMobile && (
					<Tabs
						value={category}
						className="h-11"
					>
						<TabsList
							className="min-h-11"
							variant="line"
						>
							{sortLibTabItem.map((item) => (
								<TabsTrigger
									className="h-11 rounded-none"
									key={item}
									value={item}
									onClick={() =>
										setCategory(item)
									}
								>
									{kebabToTitleCase(item)}
								</TabsTrigger>
							))}
						</TabsList>
					</Tabs>
				)}

				{/* Right-side actions */}
				<div className="ml-auto flex items-center gap-2">
					{/* Loading state */}
					{isLoading && (
						<Button
							className="rounded-[999px]"
							size="icon"
							onClick={(event) => {
								if (isLoading) {
									event.preventDefault()

									return toast.message(
										"Loading...",
									)
								}
							}}
						>
							<UserIcon />

							<span className="sr-only">
								Loading profile
							</span>
						</Button>
					)}

					{/* Signed-out state */}
					{!isLoading && !currentUser && (
						<SignInDialog>
							<Button
								className="rounded-[999px]"
								size="icon"
							>
								<UserIcon />

								<span className="sr-only">
									Sign in
								</span>
							</Button>
						</SignInDialog>
					)}

					{/* Signed-in state */}
					{!isLoading && currentUser && (
						<ProfilePopOver>
							<Button
								className="rounded-[999px]"
								size="icon"
							>
								<UserIcon />

								<span className="sr-only">
									Open profile
								</span>
							</Button>
						</ProfilePopOver>
					)}
				</div>
			</div>
		</header>
	)
}