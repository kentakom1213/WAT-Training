import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("09: fixed stack validation errors", async () => {
  const { keep_first, choose, trap_if_zero } = await exportsOf("09-validation");
  assert.equal(keep_first(3, 9), 3);
  assert.equal(keep_first(-5, 42), -5);
  assert.equal(choose(0), 0);
  assert.equal(choose(1), 42);
  assert.equal(choose(-3), 42);
  assert.equal(trap_if_zero(7), 7);
  assert.equal(trap_if_zero(-2), -2);
  assert.throws(() => trap_if_zero(0), WebAssembly.RuntimeError);
});
