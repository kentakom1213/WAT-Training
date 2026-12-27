import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00/03: combine (reuse a local variable)", async () => {
  const { combine } = await exportsOf("03-locals");
  for (const [a, b, c] of [
    [1, 2, 3],
    [0, 0, 0],
    [-2, 5, 7],
    [-4, -1, -3],
    [100, -100, 25],
    [30000, 40000, -5],
    [2147483647, 1, 2],
  ]) {
    const intermediate = (a + b) | 0;
    const expected = (Math.imul(intermediate, intermediate) + c) | 0;
    assert.equal(combine(a, b, c), expected, `combine(${a}, ${b}, ${c})`);
  }
});
