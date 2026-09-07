"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { Route } from "next";
import { useCallback } from "react";

export type Option = {
    replace?: boolean;
};

export function useStateSearchParam<T extends string | number>(
    key: string,
    defaultValue: T,
    options?: Option,
) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const rawValue = searchParams.get(key);

    const value = (
        rawValue === null
            ? defaultValue
            : typeof defaultValue === "number"
                ? Number(rawValue)
                : rawValue
    ) as T;

    const navigate = useCallback(
        (url: string) => {
            if (options?.replace) {
                router.replace(url as Route, { scroll: false });
            } else {
                router.push(url as Route, { scroll: false });
            }
        },
        [options?.replace, router],
    );

    const setValue = useCallback(
        (value: T) => {
            const params = new URLSearchParams(searchParams.toString());

            params.set(key, String(value));

            const url = `${pathname}?${params.toString()}`;

            navigate(url);
        },
        [key, navigate, pathname, searchParams],
    );

    const remove = useCallback(() => {
        const params = new URLSearchParams(searchParams.toString());

        params.delete(key);

        const query = params.toString();
        const url = query ? `${pathname}?${query}` : pathname;

        navigate(url);
    }, [key, navigate, pathname, searchParams]);

    return [value, setValue, { remove }] as const;
}