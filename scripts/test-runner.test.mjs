import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const runner = fileURLToPath(new URL("./test.mjs", import.meta.url));

function run(...args) {
  // node --test の環境を子プロセスに引き継ぐと，再帰実行とみなされてテストがスキップされる．
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync(process.execPath, [runner, ...args], {
    encoding: "utf8",
    timeout: 20000,
    env,
  });
  if (result.error) throw result.error;
  return { status: result.status, output: result.stdout + result.stderr };
}

test("exercise selector 00/01 runs only arithmetic tests", () => {
  const result = run("00/01");
  assert.match(result.output, /00\/01: add/);
  assert.match(result.output, /00\/01: div_s/);
  assert.doesNotMatch(result.output, /00\/02: stack-based evaluation/);
});

test("stage selector 00 runs all Stage 00 exercises", () => {
  const result = run("00");
  assert.match(result.output, /00\/01: add/);
  assert.match(result.output, /00\/10: Euclidean algorithm/);
  assert.match(result.output, /00\/11: compile, instantiate/);
});

test("unrecognized exercise is rejected", () => {
  const result = run("00/99");
  assert.notEqual(result.status, 0);
  assert.match(result.output, /No tests found for: 00\/99/);
});

test("old ID notation is rejected with usage text", () => {
  const result = run("00-01");
  assert.notEqual(result.status, 0);
  assert.match(result.output, /Usage: pnpm test/);
});
