import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00/04: abs", async () => {
  const { abs } = await exportsOf("04-conditions");
  for (const x of [-123, -1, 0, 1, 456, -2147483648]) {
    assert.equal(abs(x), x === -2147483648 ? x : Math.abs(x), `abs(${x})`);
  }
});

test("00/04: sign", async () => {
  const { sign } = await exportsOf("04-conditions");
  for (const x of [-2147483648, -8, -1, 0, 1, 8, 2147483647]) {
    assert.equal(sign(x), Math.sign(x), `sign(${x})`);
  }
});

test("00/04: max3", async () => {
  const { max3 } = await exportsOf("04-conditions");
  for (const values of [
    [3, 5, 4], [10, 2, 1], [-5, -2, -3], [7, 7, 7],
    [0, -1, -2147483648], [-2147483648, -2147483647, -2],
    [2147483647, -1, 0], [-100, 100, 100],
  ]) {
    assert.equal(max3(...values), Math.max(...values), `max3(${values.join(", ")})`);
  }
});
