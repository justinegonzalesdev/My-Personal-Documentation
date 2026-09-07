import type { Metadata } from "next";

import { DocPageHeader, DocStructuredData, RelatedDocs } from "@/components/custom-ui/doc-page";
import { getDocumentationEntry } from "@/constants/docs";
import {DocCard, DocCode, DocDescription, DocFile, DocTitle, DocTree, DocTreeItem} from "@/features/doc/card";

import { Separator } from "@/components/ui/separator";

const entry = getDocumentationEntry("/docs/prisma")!;

export const metadata: Metadata = {
	title: entry.title,
	description: entry.description,
	keywords: entry.keywords,
	alternates: { canonical: entry.path },
	openGraph: { type: "article", title: entry.title, description: entry.description, url: entry.path },
	twitter: { card: "summary_large_image", title: entry.title, description: entry.description },
};

export default function DocPrisma() {
	return (
		<article>
			<DocStructuredData entry={entry} />
			<DocPageHeader entry={entry} />
			<DocCard>
				<DocTitle>Install Packages</DocTitle>
				<DocDescription>
					Inside your existing Next.js project:
				</DocDescription>
				<DocCode language={'bash'} code={`
					pnpm add @prisma/client@7.9.1 @prisma/adapter-better-sqlite3@7.9.1 dotenv@17.4.2
					pnpm add -D prisma@7.9.1 @types/better-sqlite3@9.6.0
				`} />
			</DocCard>

			<DocCard>
				<DocTitle>Initialize Prisma</DocTitle>
				<DocDescription>Run:</DocDescription>
				<DocCode language={'bash'} code={`
					pnpm prisma init --datasource-provider sqlite --output ../generated/prisma
				`}/>
				<DocDescription>
					This should create:
				</DocDescription>
				<DocTree>
					<DocTreeItem>prisma</DocTreeItem>
					<DocTree>
						<DocTreeItem>schema.prisma</DocTreeItem>
					</DocTree>

					<DocTreeItem>generated</DocTreeItem>
					<DocTree>

						<DocTreeItem>prisma</DocTreeItem>
						<DocTree>
							<DocTreeItem>...</DocTreeItem>
						</DocTree>
					</DocTree>

					<DocTreeItem>.env</DocTreeItem>
					<DocTreeItem>prisma.config.ts</DocTreeItem>
				</DocTree>
			</DocCard>

			<DocCard>
				<DocTitle>
					Configure <DocFile>.env</DocFile>
				</DocTitle>
				<DocDescription>
					Your .env should contain:
				</DocDescription>
				<DocCode language={'dotenv'} code={`
					DATABASE_URL="file:./dev.db"
				`}/>
			</DocCard>

			<DocCard>
				<DocTitle>
					Configure <DocFile>prisma.config.ts</DocFile>
				</DocTitle>
				<DocDescription>
					At your project root:
				</DocDescription>
				<DocCode language={'typescript'} code={`
					import "dotenv/config";
					
					import { defineConfig, env } from "prisma/config";
					
					export default defineConfig({
						schema: "prisma/schema.prisma",
						
						migrations: {
							path: "prisma/migrations",
						},
						
						datasource: {
							url: env("DATABASE_URL"),
						},
					});
				`} />
			</DocCard>

			<DocCard>
				<DocTitle>
					Configure <DocFile>prisma/schema.prisma</DocFile>
				</DocTitle>
				<DocDescription>
					Start with this:
				</DocDescription>
				<DocCode
					language={'prisma'}
					code={`
						generator client {
							provider = "prisma-client"
							output   = "../generated/prisma"
						}
						
						datasource db {
							provider = "sqlite"
						}
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>
					Add your first Model
				</DocTitle>
				<DocDescription>
					Let&apos;s make a simple User model:
				</DocDescription>
				<DocDescription>
					Update <DocFile>prisma/schema.prisma</DocFile>
				</DocDescription>
				<DocCode
					language={'prisma'}
					code={`
						generator client {
							provider = "prisma-client"
							output   = "../generated/prisma"
						}
						
						datasource db {
							provider = "sqlite"
						}
						
						model User {
							id			Int @id @default(autoincrement())
							email		String @unique
							name		String?
							createdAt	DateTime @default(now())
							updatedAt	DateTime @updatedAt
						}
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Create the database</DocTitle>
				<DocDescription>
					Run:
				</DocDescription>
				<DocCode
					language={'bash'}
					code={`pnpm prisma migrate dev --name init`}
				/>
				<DocDescription>This should create:</DocDescription>

				<DocTree>
					<DocTreeItem>prisma</DocTreeItem>
					<DocTree>
						<DocTreeItem>migrations</DocTreeItem>
						<DocTree>
							<DocTreeItem>...</DocTreeItem>
							<DocTree>
								<DocTreeItem>migration.sql</DocTreeItem>
							</DocTree>
						</DocTree>
					</DocTree>
				</DocTree>
			</DocCard>

			<DocCard>
				<DocTitle>Generate Prisma Client</DocTitle>
				<DocDescription>Run:</DocDescription>
				<DocCode
					language={'bash'}
					code={'pnpm prisma generate'}
				/>
				<DocDescription>Prisma will generate the client here:</DocDescription>
				<DocFile>
					generated/prisma/client.ts
				</DocFile>
			</DocCard>

			<DocCard>

				<DocTitle>Create your Prisma Client</DocTitle>
				<DocDescription>For a Next.js, I recommend:</DocDescription>
				<DocFile>src/lib/prisma.ts</DocFile>
				<DocDescription>Create:</DocDescription>
				<DocCode
					language={'typescript'}
					code={`
						import { PrismaBetterSqlite3} from "@prisma/adapter-better-sqlite3";
						
						import {PrismaClient} from "@generated/prisma/client";
						
						const globalForPrisma = globalThis as unknown as {
							prisma: PrismaClient | undefined;
						};
						
						const adapter = new PrismaBetterSqlite3({
							url: process.env.DATABASE_URL ?? "file:./dev.db",
						});
						
						export const prisma =
							globalForPrisma.prisma ??
								new PrismaClient({
								adapter,
						});
						
						if (process.env.NODE_ENV !== "production") {
							globalForPrisma.prisma = prisma;
						}
					`}
				/>

				<DocDescription>
					Important: &apos;@generated&apos; assumes you have configured that alias in your <DocFile>tsconfig.json</DocFile>.
				</DocDescription>

				<DocDescription>
					For Example:
				</DocDescription>

				<DocCode
					language={'json'}
					code={`
						{
							"compilerOptions": {
								"baseUrl": ".",
								"paths": {
									"@/*": ["./src/*"],
									"@generated/*": ["./generated/*"]
								}
							}
						}
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Create User</DocTitle>
				<DocCode
					language={"typescript"}
					code={`
						await prisma.user.create({
							data: {
								email: "test@example.com",
								name: "Justine",
							},
						});
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Commands you&apos;ll use most:</DocTitle>

				<DocDescription>Create/apply a migration after changing schema</DocDescription>
				<DocCode
					language={"bash"}
					code={'pnpm prisma migrate dev --name your_change'}
				/>

				<Separator className="mt-4" />
				
				<DocDescription>Generate Prisma Client</DocDescription>
				<DocCode
					language={"bash"}
					code={'pnpm prisma generate'}
				/>

				<Separator className="mt-4"/>

				<DocDescription>Open Database GUI</DocDescription>
				<DocCode
					language={"bash"}
					code={'pnpm prisma studio'}
				/>
			</DocCard>
			
			<RelatedDocs entry={entry} />
		</article>
	)
}