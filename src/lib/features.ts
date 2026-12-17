/**
 * Live financial features stay off until a later signed-off milestone.
 * These constants are the application gate. The database defaults match them.
 */
export const featureFlags = {
  liveIssuance: false,
  livePayments: false,
  liveTrading: false,
  automatedAllocation: false,
  realClientMoney: false,
} as const;

export type FeatureFlag = keyof typeof featureFlags;

export function liveFeaturesEnabled(): boolean {
  return Object.values(featureFlags).some(Boolean);
}

export function assertDemonstrationOnly(): void {
  if (liveFeaturesEnabled()) {
    throw new Error("Live issuance, payments, trading, allocation and client money must stay off.");
  }
}
