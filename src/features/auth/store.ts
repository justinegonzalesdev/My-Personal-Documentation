import 'client-only'

import { Unsubscribe, User, onIdTokenChanged } from 'firebase/auth'

import { auth } from '@/lib/firebase/client'
import { create } from 'zustand'
import { profileStore } from '../profile/store'

type CurrentUserStore = {
    isLoading: boolean
    currentUser: User | null
    load: () => Unsubscribe
}

export const currentUserStore = create<CurrentUserStore>((set) => ({
    isLoading: true,
    currentUser: null,

    load() {
        let unsubscribeProfile: Unsubscribe | null = null

		const unsubscribeAuth = onIdTokenChanged(auth, (user) => {
            set({
                currentUser: user,
                isLoading: false,
            })

            // Remove the previous profile listener.
            unsubscribeProfile?.()
            unsubscribeProfile = null

            if (!user) {
                profileStore.setState({
                    profile: null,
                })

                return
            }

            // Start listening to the current user's profile.
            unsubscribeProfile = profileStore
                .getState()
                .load(user.uid)
        })

        // Stop both listeners when auth loading is no longer needed.
        return () => {
            unsubscribeAuth()
            unsubscribeProfile?.()
        }
    },
}))

export default function useCurrentUser() {
	const currentUser = currentUserStore(s => s.currentUser);
	const isLoading = currentUserStore(s => s.isLoading);

	return {
		currentUser,
		isLoading,
	} as const ;
}