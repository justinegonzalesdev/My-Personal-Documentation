"use client"

import { libTabItems, sortLibTabItem } from "@/constants/sidebar";

import { useEffect } from "react";
import { useStateSearchParam } from "./use-state-search-param";

export type LibTabItem = (typeof libTabItems)[number];

export default function useLibSearchParam() {
	const [value, setValue] = useStateSearchParam<LibTabItem>('cat', sortLibTabItem[0]);

	useEffect(() => {
		if (!libTabItems.includes(value)) {
			setValue(sortLibTabItem[0])
		}
	}, [setValue, value])

	return { category: value, setCategory: setValue } as const;
}