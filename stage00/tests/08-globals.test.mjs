import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("08: mutable global keeps instance-local state", async () => {
  const first = await exportsOf("08-globals");
  const second = await exportsOf("08-globals");
  assert.equal(first.read(), 0);
  assert.equal(first.tick(), 1);
  assert.equal(first.tick(), 2);
  assert.equal(first.read(), 2);
  assert.equal(second.read(), 0);
  assert.equal(second.tick(), 1);
  first.reset();
  assert.equal(first.read(), 0);
  assert.equal(second.read(), 1);
});
