import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-06: skip multiples of 3; stop before adding 7", async () => {
  const { sum_filtered } = await exportsOf("00-06-branching");
  for (const [n, expected] of [[-1, 0], [0, 0], [1, 1], [2, 3], [3, 3], [4, 7], [6, 12], [7, 12], [100, 12]]) {
    assert.equal(sum_filtered(n), expected, `sum_filtered(${n})`);
  }
});
