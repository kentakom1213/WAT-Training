import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-05: sum 1..n (inclusive)", async () => {
  const { sum_to_n } = await exportsOf("00-05-loops");
  for (const [n, expected] of [[-5, 0], [0, 0], [1, 1], [2, 3], [10, 55], [1000, 500500]]) {
    assert.equal(sum_to_n(n), expected, `sum_to_n(${n})`);
  }
});
