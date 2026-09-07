"use server";

import { SourceFile } from "@/types/source-files";
import path from "path";
import { readFile } from "fs/promises";

export async function getFileContent(src: SourceFile) {
    const filePath = path.join(
        process.cwd(),
        src
    );

    return readFile(filePath, "utf-8");
}