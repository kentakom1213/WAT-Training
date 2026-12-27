import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-07: recursive Fibonacci", async () => {
  const { fib } = await exportsOf("00-07-recursion");
  for (const [n, expected] of [[-2, 0], [-1, 0], [0, 0], [1, 1], [2, 1], [3, 2], [6, 8], [8, 21], [10, 55], [12, 144]]) {
    assert.equal(fib(n), expected, `fib(${n})`);
  }
});
