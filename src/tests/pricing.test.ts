import assert from "node:assert";
import {
  calculateLevelPrice,
  calculatePrestigePrice,
  calculateOrderPrice,
} from "../lib/pricing";

console.log("=== MENJALANKAN UNIT TEST PRICING YGERJOKI ===");

let passed = 0;
let total = 0;

function it(desc: string, fn: () => void) {
  total++;
  try {
    fn();
    console.log(`  ✓ ${desc}`);
    passed++;
  } catch (err: unknown) {
    console.error(`  ✗ ${desc}`);
    console.error("    ", (err as Error).message);
    throw err;
  }
}

// -------------------------------------------------------------
// Test Suite: Joki Level
// -------------------------------------------------------------
console.log("\n[A] Unit Test: Joki Level");

it("1 level = Rp2.000 (tanpa diskon)", () => {
  const res = calculateLevelPrice(1);
  assert.strictEqual(res.originalPrice, 2000);
  assert.strictEqual(res.discount, 0);
  assert.strictEqual(res.totalPrice, 2000);
});

it("4 level = Rp8.000 (tanpa diskon)", () => {
  const res = calculateLevelPrice(4);
  assert.strictEqual(res.originalPrice, 8000);
  assert.strictEqual(res.discount, 0);
  assert.strictEqual(res.totalPrice, 8000);
});

it("5 level = Rp10.000 menjadi Rp8.000 (diskon Rp2.000)", () => {
  const res = calculateLevelPrice(5);
  assert.strictEqual(res.originalPrice, 10000);
  assert.strictEqual(res.discount, 2000);
  assert.strictEqual(res.totalPrice, 8000);
});

it("7 level = Rp14.000 (tanpa diskon, bukan kelipatan Rp10.000)", () => {
  const res = calculateLevelPrice(7);
  assert.strictEqual(res.originalPrice, 14000);
  assert.strictEqual(res.discount, 0);
  assert.strictEqual(res.totalPrice, 14000);
});

it("10 level = Rp20.000 menjadi Rp18.000 (diskon flat Rp2.000)", () => {
  const res = calculateLevelPrice(10);
  assert.strictEqual(res.originalPrice, 20000);
  assert.strictEqual(res.discount, 2000);
  assert.strictEqual(res.totalPrice, 18000);
});

it("15 level = Rp30.000 menjadi Rp28.000 (diskon flat Rp2.000)", () => {
  const res = calculateLevelPrice(15);
  assert.strictEqual(res.originalPrice, 30000);
  assert.strictEqual(res.discount, 2000);
  assert.strictEqual(res.totalPrice, 28000);
});

it("20 level = Rp40.000 menjadi Rp38.000 (diskon flat Rp2.000)", () => {
  const res = calculateLevelPrice(20);
  assert.strictEqual(res.originalPrice, 40000);
  assert.strictEqual(res.discount, 2000);
  assert.strictEqual(res.totalPrice, 38000);
});

it("Level 0 atau negatif melempar error validasi", () => {
  assert.throws(() => calculateLevelPrice(0), /minimal 1/);
  assert.throws(() => calculateLevelPrice(-3), /minimal 1/);
  assert.throws(() => calculateLevelPrice(1.5), /bilangan bulat/);
});

// -------------------------------------------------------------
// Test Suite: Joki Prestige
// -------------------------------------------------------------
console.log("\n[B] Unit Test: Joki Prestige");

it("Prestige 0 → 1 = Rp35.000", () => {
  const res = calculatePrestigePrice(0, 1);
  assert.strictEqual(res.originalPrice, 35000);
  assert.strictEqual(res.discount, 0);
  assert.strictEqual(res.totalPrice, 35000);
});

it("Prestige 0 → 2 = Rp100.000 (35k + 65k)", () => {
  const res = calculatePrestigePrice(0, 2);
  assert.strictEqual(res.originalPrice, 100000);
  assert.strictEqual(res.discount, 0);
  assert.strictEqual(res.totalPrice, 100000);
});

it("Prestige 1 → 4 = Rp222.000 (65k + 75k + 82k)", () => {
  const res = calculatePrestigePrice(1, 4);
  assert.strictEqual(res.originalPrice, 222000);
  assert.strictEqual(res.discount, 0);
  assert.strictEqual(res.totalPrice, 222000);
});

it("Prestige 0 → 5 = Rp352.000 (35k + 65k + 75k + 82k + 95k)", () => {
  const res = calculatePrestigePrice(0, 5);
  assert.strictEqual(res.originalPrice, 352000);
  assert.strictEqual(res.discount, 0);
  assert.strictEqual(res.totalPrice, 352000);
});

it("Prestige dengan target <= current melempar error", () => {
  assert.throws(() => calculatePrestigePrice(2, 2), /lebih besar/);
  assert.throws(() => calculatePrestigePrice(3, 1), /lebih besar/);
  assert.throws(() => calculatePrestigePrice(-1, 2), /lebih besar/);
  assert.throws(() => calculatePrestigePrice(0, 6), /maksimal 5/);
});

// -------------------------------------------------------------
// Test Suite: calculateOrderPrice Unified Dispatcher
// -------------------------------------------------------------
console.log("\n[C] Unit Test: Dispatcher calculateOrderPrice");

it("Dispatcher menghitung joki level 10 dengan benar", () => {
  const res = calculateOrderPrice({ serviceType: "LEVEL", levels: 10 });
  assert.strictEqual(res.totalPrice, 18000);
});

it("Dispatcher menghitung joki prestige 1 → 4 dengan benar", () => {
  const res = calculateOrderPrice({
    serviceType: "PRESTIGE",
    currentPrestige: 1,
    targetPrestige: 4,
  });
  assert.strictEqual(res.totalPrice, 222000);
});

console.log(`\n========================================`);
console.log(`SEMUA UNIT TEST LOLOS: ${passed}/${total} test sukses!`);
console.log(`========================================\n`);
