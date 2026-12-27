import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { compileWat } from "./wat.mjs";

const directory = fileURLToPath(new URL("../stage00/exercises/", import.meta.url));
const entries = (await readdir(directory)).filter((name) => name.endsWith(".wat")).sort();
let failed = 0;

for (const entry of entries) {
  try {
    await compileWat(join(directory, entry));
    console.log("OK  ", entry);
  } catch (error) {
    failed++;
    console.error("FAIL", entry, "\n", error);
  }
}

console.log(`\nWAT validation: ${entries.length - failed}/${entries.length} passed`);
if (failed > 0) process.exitCode = 1;
