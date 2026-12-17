import type { Role } from "@/lib/permissions";
import type { ProductModule } from "@/lib/products";

/** Relational concepts shared by the schema, the seed and the demonstration UI. */

export type OrganisationKind = "borrower" | "investor" | "commercial_lender" | "platform";

export type Organisation = {
  id: string;
  kind: OrganisationKind;
  legalName: string;
  registrationNumber: string | null;
};

export type Person = {
  id: string;
  givenName: string;
  familyName: string;
  email: string;
  phone: string;
};

export type Membership = {
  personId: string;
  organisationId: string;
  role: Role;
};

export type OwnershipLink = {
  organisationId: string;
  personId: string;
  capacity: "director" | "shareholder" | "ubo";
  percentBps: number;
};

export type Property = {
  id: string;
  organisationId: string;
  address: string;
  city: string;
  tenure: string;
  assetType: string;
  valuePence: bigint;
  occupancy: string;
};

export type ApplicationStatus =
  | "draft"
  | "submitted"
  | "information_requested"
  | "underwriting"
  | "indicative_offer"
  | "funding"
  | "live"
  | "completed"
  | "rejected";

export type Application = {
  id: string;
  reference: string;
  organisationId: string;
  productId: ProductModule["id"];
  status: ApplicationStatus;
  purpose: string;
  grossPence: bigint;
  termMonths: number;
  propertyId: string;
};

export type Instrument = {
  id: string;
  reference: string;
  loanReference: string;
  denominationPence: bigint;
  units: bigint;
  retainedUnits: bigint;
  couponBps: bigint;
  termMonths: number;
  status: "illustration" | "suspended";
  securityRanking: string;
};

export type Holding = {
  instrumentId: string;
  holder: string;
  units: bigint;
  reservedUnits: bigint;
};

export type JournalLine = {
  account: string;
  debitPence: bigint;
  creditPence: bigint;
};
