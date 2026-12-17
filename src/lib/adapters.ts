/**
 * Provider boundaries. Milestone 1 returns "not connected".
 * Adapters must not invent identity, credit, title or sanction results.
 */

export type ProviderStatus = "not_connected";

export type ProviderResult = {
  status: ProviderStatus;
  provider: string;
  detail: string;
};

const notConnected = (provider: string): ProviderResult => ({
  status: "not_connected",
  provider,
  detail: "No provider is configured. This demonstration does not fabricate a check result.",
});

export const adapters = {
  companiesHouse: () => notConnected("Companies House"),
  identity: () => notConnected("Identity and AML"),
  credit: () => notConnected("Credit reference"),
  openBanking: () => notConnected("Open Banking"),
  title: () => notConnected("Title data"),
  signatures: () => notConnected("Electronic signatures"),
  email: () => notConnected("Email"),
  payments: () => notConnected("Payments"),
};
