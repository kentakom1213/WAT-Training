import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-09: keep_first", async () => {
  const { keep_first } = await exportsOf("00-09-validation");
  for (const [a, b] of [[3, 9], [-5, 42]]) {
    assert.equal(keep_first(a, b), a, `keep_first(${a}, ${b})`);
  }
});

test("00-09: choose", async () => {
  const { choose } = await exportsOf("00-09-validation");
  for (const [flag, expected] of [[0, 0], [1, 42], [-3, 42]]) {
    assert.equal(choose(flag), expected, `choose(${flag})`);
  }
});

test("00-09: trap_if_zero", async () => {
  const { trap_if_zero } = await exportsOf("00-09-validation");
  for (const x of [7, -2]) {
    assert.equal(trap_if_zero(x), x, `trap_if_zero(${x})`);
  }
  assert.throws(
    () => trap_if_zero(0),
    WebAssembly.RuntimeError,
    "trap_if_zero(0) must trap",
  );
});
