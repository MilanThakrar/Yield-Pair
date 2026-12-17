/** Integer pence. Callers must not use binary floating point for money. */

export function gbp(pounds: bigint): bigint {
  return pounds * 100n;
}

export function formatGBP(pence: bigint): string {
  const negative = pence < 0n;
  const abs = negative ? -pence : pence;
  const pounds = (abs / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const rem = (abs % 100n).toString().padStart(2, "0");
  return `${negative ? "-" : ""}£${pounds}.${rem}`;
}

export function formatCompactGBP(pence: bigint): string {
  const abs = pence < 0n ? -pence : pence;
  const sign = pence < 0n ? "-" : "";
  if (abs >= 100_000_000n) {
    const tenths = (abs * 10n) / 100_000_000n;
    return `${sign}£${tenths / 10n}.${tenths % 10n}m`;
  }
  return `${sign}${formatGBP(pence)}`;
}

/** Half-up integer division. */
export function mulDiv(amount: bigint, numerator: bigint, denominator: bigint): bigint {
  if (denominator <= 0n) {
    throw new Error("Money divisor must be positive.");
  }
  return (amount * numerator + denominator / 2n) / denominator;
}

export function ltvBps(loanPence: bigint, valuePence: bigint): bigint {
  if (valuePence <= 0n) {
    throw new Error("Valuation must be positive.");
  }
  return mulDiv(loanPence, 10_000n, valuePence);
}

export function formatBps(bps: bigint): string {
  const whole = bps / 100n;
  const frac = (bps < 0n ? -bps : bps) % 100n;
  return `${whole.toString()}.${frac.toString().padStart(2, "0")}%`;
}

export const UNIT_PENCE = 100_000n;

export function unitsForPrincipal(principalPence: bigint, denominationPence = UNIT_PENCE): bigint {
  if (denominationPence <= 0n || principalPence % denominationPence !== 0n) {
    throw new Error("Principal must divide exactly by the unit denomination.");
  }
  return principalPence / denominationPence;
}

/** Worked £200k / £300k example from the product specification. */
export function bridgeExample() {
  const propertyPence = gbp(300_000n);
  const loanPence = gbp(200_000n);
  const units = unitsForPrincipal(loanPence);
  const retained = 20n;
  return {
    propertyPence,
    loanPence,
    units,
    retained,
    distributable: units - retained,
    ltvBps: ltvBps(loanPence, propertyPence),
    couponBps: 900n,
  };
}

/**
 * Specification illustration, not a forecast:
 * £5m book, 90% sold, 12% borrower rate, 9% investor coupon.
 */
export function bookIllustration(bookPence = gbp(5_000_000n)) {
  const soldPence = mulDiv(bookPence, 90n, 100n);
  const retainedPence = bookPence - soldPence;
  const borrowerInterestPence = mulDiv(bookPence, 12n, 100n);
  const investorInterestPence = mulDiv(soldPence, 9n, 100n);
  const retainedCapitalInterestPence = mulDiv(retainedPence, 12n, 100n);
  const grossRetainedPence = borrowerInterestPence - investorInterestPence;
  return {
    bookPence,
    soldPence,
    retainedPence,
    borrowerInterestPence,
    investorInterestPence,
    retainedCapitalInterestPence,
    grossRetainedPence,
  };
}

export type BridgeQuote = {
  propertyPence: bigint;
  grossPence: bigint;
  termMonths: number;
  annualBps: bigint;
  feeBps: bigint;
  feePence: bigint;
  netAdvancePence: bigint;
  rolledInterestPence: bigint;
  illustrativeRepaymentPence: bigint;
  ltvBps: bigint;
};

export function quoteBridge(input: {
  propertyPence: bigint;
  grossPence: bigint;
  termMonths: number;
  annualBps: bigint;
  feeBps: bigint;
}): BridgeQuote {
  if (input.propertyPence <= 0n || input.grossPence <= 0n) {
    throw new Error("Property value and loan amount must be positive.");
  }
  if (input.grossPence > input.propertyPence) {
    throw new Error("Loan amount cannot exceed the stated property value.");
  }
  if (input.termMonths < 1 || input.termMonths > 36) {
    throw new Error("Term must be between 1 and 36 months.");
  }
  if (input.annualBps < 0n || input.annualBps > 3_600n || input.feeBps < 0n || input.feeBps > 1_000n) {
    throw new Error("Rate or fee is outside the illustration range.");
  }
  const feePence = mulDiv(input.grossPence, input.feeBps, 10_000n);
  const rolledInterestPence = mulDiv(
    input.grossPence * input.annualBps,
    BigInt(input.termMonths),
    10_000n * 12n,
  );
  return {
    ...input,
    feePence,
    netAdvancePence: input.grossPence - feePence,
    rolledInterestPence,
    illustrativeRepaymentPence: input.grossPence + rolledInterestPence,
    ltvBps: ltvBps(input.grossPence, input.propertyPence),
  };
}
