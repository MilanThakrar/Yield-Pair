import assert from "node:assert/strict";
import test from "node:test";
import { bookIllustration, bridgeExample, formatBps, formatGBP, gbp, quoteBridge } from "../src/lib/money.ts";
import { can, canApprove } from "../src/lib/permissions.ts";
import { activeProducts, products } from "../src/lib/products.ts";
import { featureFlags, liveFeaturesEnabled } from "../src/lib/features.ts";
import { screens } from "../src/lib/screens.ts";
import { adapters } from "../src/lib/adapters.ts";

test("register contains 100 unique routes", () => {
  assert.equal(screens.length, 100);
  assert.equal(new Set(screens.map((screen) => screen.route)).size, 100);
  assert.equal(screens.filter((screen) => screen.area === "public").length, 17);
  assert.equal(screens.filter((screen) => screen.area === "admin").length, 36);
});

test("live financial switches stay off", () => {
  assert.equal(liveFeaturesEnabled(), false);
  assert.equal(featureFlags.liveIssuance, false);
  assert.equal(featureFlags.livePayments, false);
  assert.equal(featureFlags.liveTrading, false);
  assert.equal(featureFlags.automatedAllocation, false);
  assert.equal(featureFlags.realClientMoney, false);
});

test("bridging is the only active product", () => {
  assert.deepEqual(activeProducts().map((product) => product.id), ["bridging"]);
  assert.equal(products.length, 4);
});

test("worked loan example matches the specification", () => {
  const example = bridgeExample();
  assert.equal(example.units, 200n);
  assert.equal(example.retained, 20n);
  assert.equal(example.distributable, 180n);
  assert.equal(formatBps(example.ltvBps), "66.67%");
  assert.equal(formatGBP(example.loanPence), "£200,000.00");
});

test("book illustration reconciles to the specification", () => {
  const book = bookIllustration();
  assert.equal(book.borrowerInterestPence, gbp(600_000n));
  assert.equal(book.investorInterestPence, gbp(405_000n));
  assert.equal(book.retainedCapitalInterestPence, gbp(60_000n));
  assert.equal(book.grossRetainedPence, gbp(195_000n));
});

test("calculator deducts the fee from the advance", () => {
  const quote = quoteBridge({
    propertyPence: gbp(1_000_000n),
    grossPence: gbp(600_000n),
    termMonths: 12,
    annualBps: 1200n,
    feeBps: 200n,
  });
  assert.equal(quote.feePence, gbp(12_000n));
  assert.equal(quote.netAdvancePence, gbp(588_000n));
  assert.equal(quote.rolledInterestPence, gbp(72_000n));
});

test("borrower cannot publish and a maker cannot self-approve", () => {
  assert.equal(can("borrower", "application.publish"), false);
  assert.equal(can("publisher", "application.publish"), true);
  assert.equal(can("super_admin", "balance.alter"), false);
  assert.equal(can("sales", "credit.decide"), false);
  assert.equal(canApprove("person-1", "person-1", "credit_approver", "credit.decide"), false);
  assert.equal(canApprove("person-2", "person-1", "credit_approver", "credit.decide"), true);
});

test("providers do not invent check results", () => {
  assert.equal(adapters.identity().status, "not_connected");
  assert.equal(adapters.credit().status, "not_connected");
  assert.equal(adapters.payments().status, "not_connected");
});
