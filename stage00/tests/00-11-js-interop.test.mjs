import test from "node:test";
import assert from "node:assert/strict";
import { calculate } from "../js/00-11-call-wasm.mjs";

test("00-11: compile, instantiate, and call exported functions in JavaScript", async () => {
  for (const [a, b] of [[2, 3], [-4, 9], [12, -2]]) {
    assert.deepEqual(await calculate(a, b), { sum: (a + b) | 0, product: Math.imul(a, b) }, `calculate(${a}, ${b})`);
  }
});
