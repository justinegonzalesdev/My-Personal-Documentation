'use client'

import { useEffect, useState } from "react";

import { SourceFile } from "@/types/source-files";
import { getFileContent } from "@actions/get-file-content";

export default function useFileContent(path?: SourceFile) {

    const [code, setCode] = useState('');

    const [loading, setLoading] = useState(Boolean(path));

    useEffect(() => {

        if (!path) {
            return;
        }

        const sourcePath = path;

        async function loadCode() {

            try {

                const content = await getFileContent(sourcePath);

                const cleanedContent = content.replace(
                    /^.*eslint-disable.*(?:\r?\n|$)/gm,
                    ''
                );

                setCode(cleanedContent);

            } finally {

                setLoading(false);

            }

        }

        loadCode();

    }, [path]);

    return {

        code, loading

    } as const;

}