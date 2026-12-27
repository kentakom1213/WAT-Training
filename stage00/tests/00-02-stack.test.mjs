import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-02: stack-based evaluation", async () => {
  const { evaluate } = await exportsOf("00-02-stack");
  for (const [a, b, c] of [[1, 2, 3], [4, 2, 1], [-1, 4, 5], [7, 0, 7], [30000, 40000, 80000]]) {
    assert.equal(evaluate(a, b, c), Math.imul((a + b) | 0, (c - a) | 0), `evaluate(${a}, ${b}, ${c})`);
  }
});
