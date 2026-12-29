import assert from "node:assert/strict";
import { test } from "node:test";

// Node 22.18+ strips erasable TypeScript types, so the pure helper in
// lib/utils.ts can be smoke-tested without a test framework.
import { cn } from "../lib/utils.ts";

test("cn merges conflicting Tailwind classes, last one wins", () => {
  assert.equal(cn("px-2", "px-4"), "px-4");
  assert.equal(cn("text-sm", false && "hidden", "font-medium"), "text-sm font-medium");
});
