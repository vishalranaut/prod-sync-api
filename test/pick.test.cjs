// Compile the project with tsc before running node --test.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const pick = require("../dist/utils/pick").default;

test("pick keeps selected own keys and ignores inherited values", () => {
  const source = Object.create({ inherited: true });
  Object.defineProperty(source, "__proto__", { value: "label" });
  source.active = false;
  source.unrelated = 1;
  const result = pick(source, ["__proto__", "active", "inherited", "missing"]);
  assert.deepEqual(result, { ["__proto__"]: "label", active: false });
  assert.deepEqual(pick(null, ["active"]), {});
});
