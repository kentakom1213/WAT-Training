import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const filter = process.argv[2];
const match = filter?.match(/^([0-9]{2})(?:\/([0-9]{2}))?$/);

// 00/01 は問題単位，00 は Stage 単位．引数なしは全 Stage．
if (process.argv.length > 3 || (filter !== undefined && !match)) {
  console.error("Usage: pnpm test [SS | SS/NN] (e.g. 00 or 00/01)");
  process.exit(2);
}

const selectedStage = match?.[1];
const selectedProblem = match?.[2];
const stageNames = (await readdir(root, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && /^stage[0-9]{2}$/.test(entry.name))
  .map((entry) => entry.name)
  .sort();

const tests = [];
for (const stage of stageNames) {
  if (selectedStage && stage.slice(5) !== selectedStage) continue;
  const directory = join(root, stage, "tests");
  let entries;
  try {
    entries = await readdir(directory);
  } catch (error) {
    if (error.code === "ENOENT") continue;
    throw error;
  }

  for (const name of entries.sort()) {
    const testFile = name.match(/^([0-9]{2})-.+\.test\.mjs$/);
    if (!testFile) continue;
    if (selectedProblem && testFile[1] !== selectedProblem) continue;
    tests.push(join(directory, name));
  }
}

if (tests.length === 0) {
  console.error(`No tests found for: ${filter ?? "(all)"}`);
  process.exitCode = 1;
} else {
  const result = spawnSync(process.execPath, ["--test", ...tests], { stdio: "inherit" });
  process.exitCode = result.status ?? 1;
}
