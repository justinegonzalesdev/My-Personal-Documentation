import type { Metadata } from "next";

import { DocPageHeader, DocStructuredData, RelatedDocs } from "@/components/custom-ui/doc-page";
import { getDocumentationEntry } from "@/constants/docs";
import { DocCard, DocCode, DocDescription, DocFile, DocTitle } from "@/features/doc/card";

import { format } from "@/utils/format";

const entry = getDocumentationEntry("/docs/vite-auto-route")!;

export const metadata: Metadata = {
	title: entry.title,
	description: entry.description,
	keywords: entry.keywords,
	alternates: { canonical: entry.path },
	openGraph: { type: "article", title: entry.title, description: entry.description, url: entry.path },
	twitter: { card: "summary_large_image", title: entry.title, description: entry.description },
};

export default function ViteAutoRoute() {

	return (
		<article>
			<DocStructuredData entry={entry} />
			<DocPageHeader entry={entry} />
			<DocCard>
				<DocTitle>
					Install React Router
				</DocTitle>

				<DocDescription>
					Install React Router DOM in your Vite project:
				</DocDescription>

				<DocCode
					language="bash"
					code={`
						pnpm add react-router-dom
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>
					Create Your Routes
				</DocTitle>

				<DocDescription>
					Create a route configuration that defines your application&apos;s
					pages, layouts, nested routes, and redirects.
				</DocDescription>

				<DocFile>
					src/providers/route.tsx
				</DocFile>

				<DocCode
					language="tsx"
					code={`
						import {
							Navigate,
							Outlet,
							type RouteObject,
						} from "react-router-dom";
						
						export const routes = [
							{
								path: "/" as const,
								element: <h1>Landing Page</h1>,
							},
							{
								path: "/docs" as const,
								element: (
									<div>
										<Outlet />
									</div>
								),
								children: [
									{
										index: true,
										element: (
											<Navigate
												to="/docs/vite-auto-route"
												replace
											/>
										),
									},
									{
										path: "vite-auto-route" as const,
										element: (
											<h1>
												Vite Auto Route DocCardation
											</h1>
										),
									},
								],
							},
						] satisfies RouteObject[];
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>
					Automatically Generate Route Types
				</DocTitle>

				<DocDescription>
					Use TypeScript to recursively extract every route path from
					your route configuration, including nested routes.
				</DocDescription>

				<DocFile>
					src/types/route.ts
				</DocFile>

				

				<DocCode
					language="typescript"
					code={`
						import { routes } from "@/providers/route";

						type JoinPath<
							Parent extends string,
							Child extends string,
						> =
							Parent extends "/"
								? \`/${format('Child')}\`
								: \`${format('Parent')}/${format('Child')}\`

						type ExtractRoutes<
							Routes,
							Parent extends string = "",
						> =
							Routes extends readonly (infer Current)[]
								? Current extends {
									path?: infer Path;
									children?: infer Children;
								}
									? Path extends string
										? (
											Parent extends ""
												? Path
												: JoinPath<Parent, Path>
										) extends infer CurrentPath extends string
											? CurrentPath
												| ExtractRoutes<
													Children,
													CurrentPath
												>
											: never
										: never
									: never
								: never;

						export type Route = ExtractRoutes<typeof routes>;
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>
					Use the Generated Route Type
				</DocTitle>

				<DocDescription>
					The Route type is automatically generated from your route
					configuration. You do not need to manually update it when
					adding new routes.
				</DocDescription>

				<DocCode
					language="typescript"
					code={`
						type Route =
							| "/"
							| "/docs"
							| "/docs/vite-auto-route";
					`}
				/>

				<DocDescription>
					For example, you can use it to type navigation links:
				</DocDescription>

				<DocCode
					language="typescript"
					code={`
						import type { Route } from "@/types/route";
						
						interface NavigationItem {
							label: string;
							href: Route;
						}
						
						const navigationItems = [
							{
								label: "Home",
								href: "/",
							},
							{
								label: "DocCardation",
								href: "/docs",
							},
							{
								label: "Vite Auto Route",
								href: "/docs/vite-auto-route",
							},
						] satisfies NavigationItem[];
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>
					Add Routes Without Updating the Type
				</DocTitle>

				<DocDescription>
					When you add a new route to the routes array, the Route type
					automatically includes the new path.
				</DocDescription>

				<DocFile>
					src/providers/route.tsx
				</DocFile>

				<DocCode
					language="tsx"
					code={`
						export const routes = [
							{
								path: "/" as const,
								element: <h1>Landing Page</h1>,
							},
							{
								path: "/docs" as const,
								element: <Outlet />,
								children: [
									{
										path: "vite-auto-route" as const,
										element: <h1>Vite Auto Route</h1>,
									},
									{
										path: "prisma" as const,
										element: <h1>Prisma</h1>,
									},
								],
							},
						] satisfies RouteObject[];
					`}
				/>

				<DocDescription>
					The generated Route type now automatically becomes:
				</DocDescription>

				<DocCode
					language="typescript"
					code={`
						type Route =
							| "/"
							| "/docs"
							| "/docs/vite-auto-route"
							| "/docs/prisma";
					`}
				/>
			</DocCard>
			<RelatedDocs entry={entry} />
		</article>
	)
}