import test from "node:test";
import assert from "node:assert/strict";
import { exportsOf } from "./helpers.mjs";

test("00-08: read (initial counter)", async () => {
  const { read } = await exportsOf("00-08-globals");
  assert.equal(read(), 0, "read() of a newly created instance");
});

test("00-08: tick", async () => {
  const { tick } = await exportsOf("00-08-globals");
  for (const expected of [1, 2, 3]) {
    assert.equal(tick(), expected, `tick() should return ${expected} on call ${expected}`);
  }
});

test("00-08: reset", async () => {
  const { tick, read, reset } = await exportsOf("00-08-globals");
  tick();
  tick();
  reset();
  assert.equal(read(), 0, "read() after reset()");
  assert.equal(tick(), 1, "tick() after reset()");
});

test("00-08: instance isolation", async () => {
  const first = await exportsOf("00-08-globals");
  const second = await exportsOf("00-08-globals");
  first.tick();
  first.tick();
  assert.equal(first.read(), 2, "first instance after two tick() calls");
  assert.equal(second.read(), 0, "second instance must start at zero");
  assert.equal(second.tick(), 1, "second instance first tick()");
  assert.equal(first.read(), 2, "first instance must remain unchanged");
});
