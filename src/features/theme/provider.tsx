'use client'

import { Dispatch, PropsWithChildren, SetStateAction, createContext, useContext, useEffect } from "react";

import { Toaster } from "@/components/ui/sonner";
import useLocalStorage from "@/hooks/use-local-storage";

type ThemeMode = "dark" | "light";

type ThemeContextType = {
	mode: ThemeMode;
	toggle: () => void;
	setMode: Dispatch<SetStateAction<ThemeMode>>
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider(props: PropsWithChildren) {
	const [mode, setMode] = useLocalStorage<ThemeMode>('my-documentation-theme', 'dark');

	useEffect(() => {
		document.body.classList.remove('dark', 'light');
		document.body.classList.add(mode);
	}, [mode]);
	
	function toggle() {
		setMode((prev) => prev === 'dark' ? "light" : "dark");
	}

	return (
		<ThemeContext.Provider value={{ mode, setMode, toggle }}>
			<Toaster/>
			{props.children}
		</ThemeContext.Provider>
	)
}

export default function useTheme() {
	const ctx = useContext(ThemeContext);
	if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
	return ctx;
}