import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

const cases = [[4, 3], [-7, 2], [0, 8], [123, -5]];

test("00-01: add", async () => {
  const { add } = await exportsOf("00-01-arithmetic");
  for (const [a, b] of cases) {
    assert.equal(add(a, b), (a + b) | 0, `add(${a}, ${b})`);
  }
  assert.equal(add(2147483647, 1), -2147483648, "add(2147483647, 1): i32 overflow");
});

test("00-01: sub", async () => {
  const { sub } = await exportsOf("00-01-arithmetic");
  for (const [a, b] of cases) {
    assert.equal(sub(a, b), (a - b) | 0, `sub(${a}, ${b})`);
  }
});

test("00-01: mul", async () => {
  const { mul } = await exportsOf("00-01-arithmetic");
  for (const [a, b] of cases) {
    assert.equal(mul(a, b), Math.imul(a, b), `mul(${a}, ${b})`);
  }
});

test("00-01: div_s", async () => {
  const { div_s } = await exportsOf("00-01-arithmetic");
  for (const [a, b, expected] of [
    [7, 2, 3], [-7, 2, -3], [7, -2, -3], [-7, -2, 3],
  ]) {
    assert.equal(div_s(a, b), expected, `div_s(${a}, ${b})`);
  }
  assert.throws(() => div_s(1, 0), WebAssembly.RuntimeError, "div_s(1, 0) must trap");
  assert.throws(
    () => div_s(-2147483648, -1),
    WebAssembly.RuntimeError,
    "div_s(-2147483648, -1) must trap on signed overflow",
  );
});
