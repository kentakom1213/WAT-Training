import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-03: signed maximum of three values", async () => {
  const { max3 } = await exportsOf("00-03-locals");
  for (const values of [
    [3, 5, 4], [10, 2, 1], [-5, -2, -3], [7, 7, 7],
    [0, -1, -2147483648], [-2147483648, -2147483647, -2],
  ]) {
    assert.equal(max3(...values), Math.max(...values), `max3(${values.join(", ")})`);
  }
});
