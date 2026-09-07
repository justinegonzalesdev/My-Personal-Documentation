'use client';

import { DocCard, DocCode, DocDescription, DocFile, DocTitle, DocTree, DocTreeItem } from "@/features/doc/card"

export default function SourceFile() {

	return (
		<>
			<DocCard>
				<DocTitle>Installation</DocTitle>
				<DocDescription>
					Install the required dependency and prepare the generator script.
				</DocDescription>
				<DocFile>scripts/generate-source-types.ts</DocFile>
				<DocCode
					language={'typescript'}
					code={`
						import { mkdir, readdir, writeFile } from "node:fs/promises";
						
						import path from "node:path";
						
						const ROOT = process.cwd();
						const SRC_DIR = path.join(ROOT, "src");
						const OUTPUT = path.join(ROOT, "src/types/source-files.ts");
						
						const EXTENSIONS = new Set([
							".ts",
							".tsx",
							".js",
							".jsx",
						]);
						
						async function scanDirectory(directory: string): Promise<string[]> {
							const entries = await readdir(directory, {
								withFileTypes: true,
							});
						
							const files: string[] = [];
						
							for (const entry of entries) {
								const fullPath = path.join(directory, entry.name);
						
								if (entry.isDirectory()) {
									files.push(...await scanDirectory(fullPath));
									continue;
								}
						
								if (EXTENSIONS.has(path.extname(entry.name))) {
									files.push(fullPath);
								}
							}
						
							return files;
						}
						
						async function generate() {
							const files = await scanDirectory(SRC_DIR);
						
							const relativeFiles = files
								.map((file) =>
									path.relative(ROOT, file).replaceAll(path.sep, "/")
								)
								.sort();
						
							const outputArray = [
								'// This file is auto-generated. Do not edit manually. haha',
								'export type SourceFile = ',
								relativeFiles.map((file) => '\\t| "' + file + '"').join("\\n"),
							]
							const output = outputArray.join("\\n");
						
							await mkdir(path.dirname(OUTPUT), {
								recursive: true,
							});
						
							await writeFile(OUTPUT, output, "utf8");
						
							console.log(
								"Generated " + relativeFiles.length + " source files → " + path.relative(ROOT, OUTPUT)
							);
						}
						
						generate().catch((error) => {
							console.error(error);
							process.exit(1);
						});
					`}
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Generate Source File Type</DocTitle>
				<DocDescription>
					Scan your project&apos;s src directory and automatically generate a TypeScript SourceFile type containing all supported source file paths.
				</DocDescription>
				<DocCode
					language={'bash'}
					code='pnpm tsx "scripts/generate-source-types.ts"'
				/>
			</DocCard>

			<DocCard>
				<DocTitle>Generated Output</DocTitle>
				<DocDescription>
					The generator creates src/types/source-files.ts, providing type-safe source file paths and autocomplete throughout your project.
				</DocDescription>

				<DocDescription>
					For example, given the following project structure:
				</DocDescription>
				<DocTree>
					<DocTreeItem>src</DocTreeItem>

					<DocTree>
						<DocTreeItem>components</DocTreeItem>
						<DocTree>
							<DocTreeItem>button.tsx</DocTreeItem>
							<DocTreeItem>dialog.tsx</DocTreeItem>
						</DocTree>
					</DocTree>

					<DocTree>
						<DocTreeItem>features</DocTreeItem>
						<DocTree>
							<DocTreeItem>auth</DocTreeItem>
							<DocTree>
								<DocTreeItem>form</DocTreeItem>
								<DocTree>
									<DocTreeItem>login-form.tsx</DocTreeItem>
								</DocTree>
								<DocTreeItem>store.ts</DocTreeItem>
							</DocTree>
						</DocTree>
					</DocTree>
				</DocTree>

				<DocDescription>
					The generated <DocFile>src/types/source-files.ts</DocFile> will contain
					the corresponding file paths:
				</DocDescription>

				<DocCode
					language={'typescript'}
					code={`
						// This file is auto-generated. Do not edit manually.
						export type SourceFile = 
							| "src/components/button.tsx"
							| "src/components/dialog.tsx"
							| "src/features/auth/form/login-form.tsx"
							| "src/features/auth/store.ts"
					`}
				/>
			</DocCard>
		</>
	)
}