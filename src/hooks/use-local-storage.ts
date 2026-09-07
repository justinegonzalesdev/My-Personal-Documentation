"use client"

import { Dispatch, SetStateAction, useEffect, useState } from "react"

type UseLocalStorageReturn<T> = [
    value: T,
    setValue: Dispatch<SetStateAction<T>>,
    actions: {
        remove: () => void
    },
]

export default function useLocalStorage<T>(
    key: string,
    initialValue: T,
): UseLocalStorageReturn<T> {

    const [value, setValue] = useState<T>(() => {

        if (typeof window === "undefined") {
            return initialValue
        }

        const stored = localStorage.getItem(key)

        if (stored === null) {
            return initialValue
        }

        try {
            return JSON.parse(stored)
        } catch {
            localStorage.removeItem(key)
            return initialValue
        }
    })

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value))
    }, [key, value])

    const remove = () => {
        localStorage.removeItem(key)
        setValue(initialValue)
    }

    return [
        value,
        setValue,
        {
            remove,
        },
    ]
}