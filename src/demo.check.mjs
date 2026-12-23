// Behaviour tests. These must keep passing after the smells are removed — the fixes are
// cleanups, not behaviour changes. Run: node src/demo.check.mjs
import assert from "node:assert/strict";
import { slugify, titleCase, truncate } from "./strings.mjs";
import { clampPositive, sum, average } from "./numbers.mjs";

assert.equal(slugify("  Hello World! "), "hello-world");
assert.equal(titleCase("night shift"), "Night Shift");
assert.equal(truncate("abcdef", 3), "abc…");
assert.equal(clampPositive(-5), 0);
assert.equal(clampPositive(7), 7);
assert.equal(sum([1, 2, 3]), 6);
assert.equal(average([2, 4]), 3);

console.log("demo-target: all behaviour tests passed");
