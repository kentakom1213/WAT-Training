import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const directory = fileURLToPath(new URL("../stage00/tests/", import.meta.url));
const filter = process.argv[2];
const tests = (await readdir(directory))
  .filter((name) => name.endsWith(".test.mjs") && (!filter || name.startsWith(filter)))
  .sort();

if (tests.length === 0) {
  console.error(`No tests found for: ${filter ?? "(all)"}`);
  process.exitCode = 1;
} else {
  const result = spawnSync(process.execPath, ["--test", ...tests.map((name) => join(directory, name))], {
    stdio: "inherit",
  });
  process.exitCode = result.status ?? 1;
}
