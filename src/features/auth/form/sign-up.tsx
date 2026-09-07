'use client'

import { Card, CardContent } from "@/components/ui/card"
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldSeparator,
} from "@/components/ui/field"
import { Profile, profileStore } from "@/features/profile/store"
import {SubmitHandler, useForm} from "react-hook-form"
import { auth, db } from "@/lib/firebase/client"
import { doc, setDoc, updateDoc } from "firebase/firestore"

import AuthOptions from "../options"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "cn"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export type SignUpFormData = {
	email: string;
	password: string;
	confirmPassword: string;
}

export function SignupForm({
	className,
	...props
}: React.ComponentProps<"div">) {

	const profile = profileStore(s => s.profile);
	const { handleSubmit, register, formState: { errors }, setError } = useForm<SignUpFormData>();

	const router = useRouter()

	const onSubmit: SubmitHandler<SignUpFormData> = (data) => {
		if (data.password !== data.confirmPassword) {
			return setError('confirmPassword', {
				type: 'validate',
				message: 'Passwords do not match.',
			})
		}

		toast.promise(
			createUserWithEmailAndPassword(auth, data.email, data.password),
			{
				loading: 'Creating your account...',
				success: async ({user}) => {
					try {
						await profileStore.getState().set("username", data.email.split('@')[0]);
					} catch (error) {
						console.error('Save Profile', error);
					}
					return 'Account created successfully!';
				},
				error: (error: Error) => error.message,
			}
		)
	}

	return (
		<form className="w-full p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
			<FieldGroup>
				<div className="flex flex-col items-center gap-2 text-center">
					<h1 className="text-2xl font-bold">Create your account</h1>
					<p className="text-sm text-balance text-muted-foreground">
						Enter your email below to create your account
					</p>
				</div>

				<Field>
					<FieldLabel htmlFor="email">Email</FieldLabel>
					<Input
						{...register('email')}
						id="email"
						type="email"
						placeholder="m@example.com"
						required
					/>
					<FieldDescription>
						We&apos;ll use this to contact you. We will not share your
						email with anyone else.
					</FieldDescription>
				</Field>

				<Field>
					<FieldLabel htmlFor="password">Password</FieldLabel>
					<Input
						{...register('password')}
						id="password"
						type="password"
						required
					/>
					<FieldDescription>
						Must be at least 8 characters long.
					</FieldDescription>
				</Field>
				<Field>
					<FieldLabel htmlFor="confirm-password">
						Confirm Password
					</FieldLabel>
					<Input
						{...register('confirmPassword')}
						id="confirm-password"
						type="password"
						required
					/>
					<FieldDescription>
						Must match the password above.
					</FieldDescription>
				</Field>

				<Field>
					<Button type="submit">Create Account</Button>
				</Field>
				<FieldSeparator className="*:data-[slot=field-separator-content]:bg-background">
					Or continue with
				</FieldSeparator>
				<AuthOptions />
				<FieldDescription className="text-center">
					Already have an account?
					<a href="/sign-in">Sign In</a>
				</FieldDescription>
			</FieldGroup>
		</form>
	)
}
