import assert from "node:assert/strict";
import { rates } from "../src/config/site.ts";
import { estimate } from "../src/lib/estimate.ts";

for (const [property, tiers] of Object.entries(rates)) {
  for (const [tier, [low, high]] of Object.entries(tiers)) {
    for (const sqft of [1, 1000, 100000]) {
      assert.deepEqual(estimate(rates, property, tier, String(sqft)), [
        low * sqft,
        high * sqft,
      ]);
    }
  }
}
assert.deepEqual(
  estimate(rates, "Residential", "Premium", "1000"),
  [1300000, 1800000],
);
assert.deepEqual(
  estimate(rates, "Residential", "Essential", "1.01"),
  [909, 1212],
);
assert.deepEqual(
  estimate({ test: { sample: [101, 299] } }, "test", "sample", "1.01"),
  [102, 302],
);
for (const bad of [
  "",
  "0",
  "-5",
  "100000.01",
  "1.999",
  "1e3",
  "Infinity",
  "NaN",
  "0x10",
]) {
  assert.equal(estimate(rates, "Residential", "Essential", bad), null);
}
for (const pair of [
  [-1, 2],
  [1, 0],
  [200, 100],
  [1.2, 3],
  [1, Number.MAX_SAFE_INTEGER],
]) {
  assert.equal(
    estimate({ test: { sample: pair } }, "test", "sample", "3"),
    null,
  );
}
assert.equal(estimate(rates, "unknown", "Premium", "1000"), null);
assert.equal(estimate(rates, "Residential", "unknown", "1000"), null);
console.log(
  "All six packages, limits, rounding, invalid input and unsafe rates passed.",
);
