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
		'// This file is auto-generated. Do not edit manually.',
		'export type SourceFile = ',
		relativeFiles.map((file) => '\t| "' + file + '"').join("\n"),
	]
	const output = outputArray.join("\n");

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