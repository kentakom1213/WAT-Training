import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { compileWat } from "./wat.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const stages = (await readdir(root, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && /^stage\d{2}$/.test(entry.name))
  .map((entry) => entry.name)
  .sort();

let total = 0;
let failed = 0;

for (const stage of stages) {
  const directory = join(root, stage, "exercises");
  let entries;
  try {
    entries = (await readdir(directory)).filter((name) => name.endsWith(".wat")).sort();
  } catch (error) {
    if (error.code === "ENOENT") continue; // 未作成の Stage はスキップ
    throw error;
  }

  for (const entry of entries) {
    const relative = `${stage}/exercises/${entry}`;
    total++;
    try {
      await compileWat(join(directory, entry));
      console.log("OK  ", relative);
    } catch (error) {
      failed++;
      console.error("FAIL", relative, "\n", error);
    }
  }
}

console.log(`\nWAT validation: ${total - failed}/${total} passed`);
if (total === 0 || failed > 0) process.exitCode = 1;
