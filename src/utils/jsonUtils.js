
import {
    readFile,
    writeFile,
    rename,
    mkdir,
    unlink,
} from "node:fs/promises";

import { dirname } from "node:path";
import { randomUUID } from "node:crypto";

export async function readJson(filePath, fallback) {
    let content;

    try {
        content = await readFile(filePath, "utf8");
    } catch (error) {
        if (error.code === "ENOENT") {
            return fallback;
        }

        throw new Error(`Unable to read JSON file: ${error.message}`);
    }

    try {
        return JSON.parse(content);
    } catch {
        throw new Error(
            `Invalid JSON in "${filePath}". The file may be corrupted.`
        );
    }
}

export async function writeJson(filePath, data) {
    const directory = dirname(filePath);
    const temporaryPath = `${filePath}.${randomUUID()}.tmp`;

    try {
        await mkdir(directory, { recursive: true });

        const jsonContent = JSON.stringify(data, null, 4);

        await writeFile(temporaryPath, jsonContent, "utf8");

        await rename(temporaryPath, filePath);
    } catch (error) {
        try {
            await unlink(temporaryPath);
        } catch {
            // Ignore cleanup errors.
        }

        throw new Error(`Unable to write JSON file: ${error.message}`);
    }
}
