import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-10: Euclidean algorithm", async () => {
  const { gcd } = await exportsOf("00-10-gcd");
  for (const [a, b, expected] of [
    [0, 0, 0], [0, 9, 9], [8, 0, 8], [18, 12, 6],
    [48, 18, 6], [13, 17, 1], [21, 21, 21], [270, 192, 6],
  ]) {
    assert.equal(gcd(a, b), expected, `gcd(${a}, ${b})`);
  }
});
