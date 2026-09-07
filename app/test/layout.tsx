import { NotFoundView } from "@/components/custom-ui/not-found";
import { PropsWithChildren } from "react";
import { __DEV__ } from "@/constants/app";
import type { Metadata } from "next";

export const metadata: Metadata = {
	robots: {
		index: false,
		follow: false,
	},
};

export default async function TestLayout(props: PropsWithChildren) {

	if (!__DEV__) {
		return <NotFoundView/>
	}

	return props.children;
}