import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("01: four i32 operations", async () => {
  const { add, sub, mul, div_s } = await exportsOf("01-arithmetic");
  for (const [a, b] of [[4, 3], [-7, 2], [0, 8], [123, -5]]) {
    assert.equal(add(a, b), (a + b) | 0);
    assert.equal(sub(a, b), (a - b) | 0);
    assert.equal(mul(a, b), Math.imul(a, b));
  }
  assert.equal(add(2147483647, 1), -2147483648);
  assert.equal(div_s(7, 2), 3);
  assert.equal(div_s(-7, 2), -3);
  assert.equal(div_s(7, -2), -3);
  assert.equal(div_s(-7, -2), 3);
  assert.throws(() => div_s(1, 0), WebAssembly.RuntimeError);
  assert.throws(() => div_s(-2147483648, -1), WebAssembly.RuntimeError);
});
