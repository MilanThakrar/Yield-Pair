export const roles = [
  "borrower",
  "investor",
  "commercial_lender",
  "sales",
  "underwriter",
  "compliance",
  "credit_approver",
  "finance",
  "servicing",
  "publisher",
  "super_admin",
  "auditor",
] as const;

export type Role = (typeof roles)[number];

export const permissions = [
  "application.read.own",
  "application.write.own",
  "application.publish",
  "deal.read.approved",
  "holding.read.own",
  "order.simulate.own",
  "lead.read.anonymised",
  "lead.read.granted",
  "contact.read",
  "credit.recommend",
  "credit.decide",
  "disclosure.review",
  "ledger.read",
  "ledger.post",
  "balance.alter",
  "servicing.manage",
  "permission.grant",
  "audit.read",
  "config.write",
] as const;

export type Permission = (typeof permissions)[number];

const grants: Record<Role, readonly Permission[]> = {
  borrower: ["application.read.own", "application.write.own"],
  investor: ["deal.read.approved", "holding.read.own", "order.simulate.own"],
  commercial_lender: ["lead.read.anonymised", "lead.read.granted"],
  sales: ["contact.read"],
  underwriter: ["credit.recommend", "application.read.own"],
  compliance: ["disclosure.review", "audit.read"],
  credit_approver: ["credit.decide", "credit.recommend"],
  finance: ["ledger.read", "ledger.post"],
  servicing: ["servicing.manage", "ledger.read"],
  publisher: ["application.publish", "deal.read.approved"],
  super_admin: ["permission.grant", "config.write", "audit.read", "contact.read"],
  auditor: ["audit.read", "ledger.read"],
};

export function can(role: Role, permission: Permission): boolean {
  return grants[role].includes(permission);
}

/** Maker-checker: the person who prepared a critical action cannot approve it. */
export function canApprove(actorId: string, makerId: string, role: Role, permission: Permission): boolean {
  if (actorId === makerId) return false;
  return can(role, permission);
}

export function roleLabel(role: Role): string {
  return role.replaceAll("_", " ");
}
