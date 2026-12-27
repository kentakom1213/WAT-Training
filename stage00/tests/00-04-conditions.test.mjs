import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-04: absolute value with i32 overflow", async () => {
  const { abs } = await exportsOf("00-04-conditions");
  for (const x of [-123, -1, 0, 1, 456, -2147483648]) {
    assert.equal(abs(x), x === -2147483648 ? x : Math.abs(x), `abs(${x})`);
  }
});

test("00-04: sign of signed i32", async () => {
  const { sign } = await exportsOf("00-04-conditions");
  for (const x of [-2147483648, -8, -1, 0, 1, 8, 2147483647]) {
    assert.equal(sign(x), Math.sign(x), `sign(${x})`);
  }
});
