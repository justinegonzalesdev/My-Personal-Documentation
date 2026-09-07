import { Card, CardContent } from "@/components/ui/card"
import { DialogClose, DialogTrigger } from "@/components/ui/dialog"
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldSeparator,
} from "@/components/ui/field"

import AuthOptions from "../options"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { __APP_NAME__ } from "@/constants/app"
import { cn } from "cn"

export function SignInForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<form className="p-6 md:p-8">
			<FieldGroup>
				<div className="flex flex-col items-center gap-2 text-center">
					<h1 className="text-2xl font-bold">Welcome back</h1>
					<p className="text-balance text-muted-foreground">
						Login to your {__APP_NAME__} Inc account
					</p>
				</div>
				<Field>
					<FieldLabel htmlFor="email">Email</FieldLabel>
					<Input
						id="email"
						type="email"
						placeholder="m@example.com"
						required
					/>
				</Field>
				<Field>
					<div className="flex items-center">
						<FieldLabel htmlFor="password">Password</FieldLabel>
						<a
							href="#"
							className="ml-auto text-sm underline-offset-2 hover:underline"
						>
							Forgot your password?
						</a>
					</div>
					<Input id="password" type="password" required />
				</Field>
				<Field>
					<Button type="submit">Login</Button>
				</Field>
				<FieldSeparator className="*:data-[slot=field-separator-content]:bg-background">
					Or continue with
				</FieldSeparator>
				<AuthOptions />
				<FieldDescription className="text-center">
					Don&apos;t have an account?
					<a href="/sign-up">Sign up</a>
				</FieldDescription>
			</FieldGroup>
		</form>
	)
}
