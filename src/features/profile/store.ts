import 'client-only'

import {
    Unsubscribe,
    doc,
    onSnapshot,
    setDoc,
} from 'firebase/firestore'

import { create } from 'zustand'
import { db } from '@/lib/firebase/client'

export type Profile = {
    uid: string
    verified: boolean
    username: string
}

type SetStateAction<T> = T | ((prev: T) => T)

export type ProfileStore = {
    uid: string | null
    profile: Profile | null

    load: (uid: string) => Unsubscribe

    set: <K extends keyof Omit<Profile, 'uid'>>(
        key: K,
        value: SetStateAction<Profile[K]>,
    ) => Promise<void>
}

export const profileStore = create<ProfileStore>((set, get) => ({
    uid: null,
    profile: null,

    load(uid) {
        const profileRef = doc(db, 'profiles', uid)

        set({ uid })

        return onSnapshot(profileRef, (snapshot) => {
            if (!snapshot.exists()) {
                set({
                    profile: null,
                })

                return
            }

            set({
                profile: {
                    uid: snapshot.id,
                    ...snapshot.data(),
                } as Profile,
            })
        })
    },

    async set(key, value) {
        const uid = get().uid
        const profile = get().profile

        if (!uid || !profile) {
            return
        }

        const nextValue =
            typeof value === 'function'
                ? value(profile[key])
                : value

        const profileRef = doc(db, 'profiles', uid)

        await setDoc(
            profileRef,
            {
                [key]: nextValue,
            },
            {
                merge: true,
            },
        )
    },
}))

export default function useProfile() {
    const profile = profileStore((s) => s.profile)

    return [
        profile,
        profileStore.getState().set,
    ] as const
}