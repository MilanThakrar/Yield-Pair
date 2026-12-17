export type Area = "public" | "borrower" | "investor" | "commercial" | "admin";

export type Screen = {
  id: number;
  area: Area;
  title: string;
  purpose: string;
  route: string;
  slug: string;
  fields: readonly string[];
};

export const screens = [
  { id: 1, area: "public", title: "Home", purpose: "Explain both sides", route: "/public/home", slug: "home", fields: ["Apply for finance", "Explore investments"] },
  { id: 2, area: "public", title: "Borrowing overview", purpose: "Product cards", route: "/public/borrowing-overview", slug: "borrowing-overview", fields: ["eligibility", "terms", "security"] },
  { id: 3, area: "public", title: "Bridging finance", purpose: "Product detail", route: "/public/bridging-finance", slug: "bridging-finance", fields: ["loan range", "term", "LTV", "fees", "enquiry"] },
  { id: 4, area: "public", title: "Finance calculator", purpose: "Estimate costs", route: "/public/finance-calculator", slug: "finance-calculator", fields: ["value", "amount", "term", "rate", "fees", "net advance"] },
  { id: 5, area: "public", title: "Investing overview", purpose: "Explain £1,000 units", route: "/public/investing-overview", slug: "investing-overview", fields: ["risks", "retained exposure", "eligibility"] },
  { id: 6, area: "public", title: "Marketplace preview", purpose: "Anonymised cards", route: "/public/marketplace-preview", slug: "marketplace-preview", fields: ["asset type", "LTV", "coupon", "term"] },
  { id: 7, area: "public", title: "Loan preview", purpose: "Approved summary", route: "/public/loan-preview", slug: "loan-preview", fields: ["security", "valuation", "risk", "exit"] },
  { id: 8, area: "public", title: "Resale explained", purpose: "Explain resale", route: "/public/resale-explained", slug: "resale-explained", fields: ["buyer demand", "discounts", "no guaranteed exit"] },
  { id: 9, area: "public", title: "Commercial lenders", purpose: "Explain leads and funding", route: "/public/commercial-lenders", slug: "commercial-lenders", fields: ["criteria", "registration"] },
  { id: 10, area: "public", title: "How it works", purpose: "Three journeys", route: "/public/how-it-works", slug: "how-it-works", fields: ["borrow", "invest", "commercial fund"] },
  { id: 11, area: "public", title: "Underwriting", purpose: "Explain checks", route: "/public/underwriting", slug: "underwriting", fields: ["valuation", "legal", "credit", "approval"] },
  { id: 12, area: "public", title: "Co-investment policy", purpose: "Explain retention", route: "/public/co-investment-policy", slug: "co-investment-policy", fields: ["actual amount", "ranking", "no guarantee"] },
  { id: 13, area: "public", title: "About", purpose: "Company information", route: "/public/about", slug: "about", fields: ["team", "contact", "verified credentials"] },
  { id: 14, area: "public", title: "FAQs", purpose: "Search questions", route: "/public/faqs", slug: "faqs", fields: ["borrower", "investor", "lender"] },
  { id: 15, area: "public", title: "Contact", purpose: "Contact form", route: "/public/contact", slug: "contact", fields: ["name", "email", "reason", "message"] },
  { id: 16, area: "public", title: "Login and registration", purpose: "Choose role", route: "/public/login-and-registration", slug: "login-and-registration", fields: ["sign in", "register", "reset password"] },
  { id: 17, area: "public", title: "Risk and regulatory information", purpose: "Disclosures", route: "/public/risk-and-regulatory-information", slug: "risk-and-regulatory-information", fields: ["capital risk", "liquidity", "fees", "privacy"] },
  { id: 18, area: "borrower", title: "Dashboard", purpose: "Track applications", route: "/borrower/dashboard", slug: "dashboard", fields: ["amount", "status", "next action"] },
  { id: 19, area: "borrower", title: "New application", purpose: "Start draft", route: "/borrower/new-application", slug: "new-application", fields: ["borrower type", "purpose", "target date"] },
  { id: 20, area: "borrower", title: "Company details", purpose: "Company record", route: "/borrower/company-details", slug: "company-details", fields: ["number", "name", "addresses", "trading history"] },
  { id: 21, area: "borrower", title: "Directors and owners", purpose: "Linked people", route: "/borrower/directors-and-owners", slug: "directors-and-owners", fields: ["directors", "UBOs", "ownership", "CCJs", "defaults"] },
  { id: 22, area: "borrower", title: "Property details", purpose: "Security assets", route: "/borrower/property-details", slug: "property-details", fields: ["address", "title", "tenure", "value", "rent", "condition", "debt"] },
  { id: 23, area: "borrower", title: "Property gallery", purpose: "Upload images", route: "/borrower/property-gallery", slug: "property-gallery", fields: ["caption", "category", "review status"] },
  { id: 24, area: "borrower", title: "Loan requirements", purpose: "Request terms", route: "/borrower/loan-requirements", slug: "loan-requirements", fields: ["gross amount", "term", "rate basis", "charge", "redemption"] },
  { id: 25, area: "borrower", title: "Exit strategy", purpose: "Repayment plan", route: "/borrower/exit-strategy", slug: "exit-strategy", fields: ["exit type", "evidence", "timing", "contingency"] },
  { id: 26, area: "borrower", title: "Document centre", purpose: "Upload files", route: "/borrower/document-centre", slug: "document-centre", fields: ["category", "version", "expiry", "status"] },
  { id: 27, area: "borrower", title: "Review and submit", purpose: "Validate and submit", route: "/borrower/review-and-submit", slug: "review-and-submit", fields: ["declarations", "consent", "missing items"] },
  { id: 28, area: "borrower", title: "Application tracker", purpose: "Timeline", route: "/borrower/application-tracker", slug: "application-tracker", fields: ["stage", "owner", "requests", "dates"] },
  { id: 29, area: "borrower", title: "Offers", purpose: "Compare offers", route: "/borrower/offers", slug: "offers", fields: ["rate", "fees", "net advance", "conditions", "expiry"] },
  { id: 30, area: "borrower", title: "Existing loans", purpose: "Service loans", route: "/borrower/existing-loans", slug: "existing-loans", fields: ["balance", "interest", "maturity", "payments"] },
  { id: 31, area: "borrower", title: "Redemption", purpose: "Request statement", route: "/borrower/redemption", slug: "redemption", fields: ["date", "balance", "fees", "instructions"] },
  { id: 32, area: "borrower", title: "Messages", purpose: "Secure threads", route: "/borrower/messages", slug: "messages", fields: ["subject", "messages", "attachments"] },
  { id: 33, area: "borrower", title: "Profile", purpose: "Manage profile", route: "/borrower/profile", slug: "profile", fields: ["contacts", "organisation", "MFA"] },
  { id: 34, area: "investor", title: "Dashboard", purpose: "Portfolio overview", route: "/investor/dashboard", slug: "dashboard", fields: ["cash", "invested", "income", "maturities"] },
  { id: 35, area: "investor", title: "Primary marketplace", purpose: "Filter loans", route: "/investor/primary-marketplace", slug: "primary-marketplace", fields: ["coupon", "LTV", "term", "security", "available units"] },
  { id: 36, area: "investor", title: "Loan details", purpose: "Approved deal", route: "/investor/loan-details", slug: "loan-details", fields: ["photos", "valuation", "exit", "risk", "retention"] },
  { id: 37, area: "investor", title: "Property and valuation", purpose: "Review collateral", route: "/investor/property-and-valuation", slug: "property-and-valuation", fields: ["photos", "valuation date", "charge ranking"] },
  { id: 38, area: "investor", title: "Purchase units", purpose: "Simulate purchase", route: "/investor/purchase-units", slug: "purchase-units", fields: ["units", "price", "accrued interest", "fees", "total"] },
  { id: 39, area: "investor", title: "Secondary marketplace", purpose: "Browse resale", route: "/investor/secondary-marketplace", slug: "secondary-marketplace", fields: ["asking price", "coupon", "remaining term", "status"] },
  { id: 40, area: "investor", title: "Instrument trading", purpose: "Instrument detail", route: "/investor/instrument-trading", slug: "instrument-trading", fields: ["bids", "offers", "history", "limit price (simulation)"] },
  { id: 41, area: "investor", title: "Sell units", purpose: "List holding", route: "/investor/sell-units", slug: "sell-units", fields: ["quantity", "asking price", "expiry", "fees"] },
  { id: 42, area: "investor", title: "Open orders", purpose: "Manage orders", route: "/investor/open-orders", slug: "open-orders", fields: ["remaining units", "status", "cancel"] },
  { id: 43, area: "investor", title: "Trade history", purpose: "Review executions", route: "/investor/trade-history", slug: "trade-history", fields: ["price", "units", "date", "settlement"] },
  { id: 44, area: "investor", title: "Holdings", purpose: "Positions", route: "/investor/holdings", slug: "holdings", fields: ["nominal", "cost", "coupon", "status", "maturity"] },
  { id: 45, area: "investor", title: "Diversification", purpose: "Exposure", route: "/investor/diversification", slug: "diversification", fields: ["asset type", "borrower group", "region", "risk"] },
  { id: 46, area: "investor", title: "Income", purpose: "Income ledger", route: "/investor/income", slug: "income", fields: ["interest due", "paid", "overdue"] },
  { id: 47, area: "investor", title: "Maturities", purpose: "Maturity calendar", route: "/investor/maturities", slug: "maturities", fields: ["principal", "date", "extension status"] },
  { id: 48, area: "investor", title: "Cash and transactions", purpose: "Cash ledger", route: "/investor/cash-and-transactions", slug: "cash-and-transactions", fields: ["available", "reserved", "settled", "references"] },
  { id: 49, area: "investor", title: "Statements", purpose: "Export statements", route: "/investor/statements", slug: "statements", fields: ["period", "transactions", "balances"] },
  { id: 50, area: "investor", title: "Verification", purpose: "Eligibility", route: "/investor/verification", slug: "verification", fields: ["identity", "source of funds", "classification", "risk test"] },
  { id: 51, area: "investor", title: "Profile", purpose: "Settings", route: "/investor/profile", slug: "profile", fields: ["contact", "preferences", "MFA"] },
  { id: 52, area: "investor", title: "Watchlist", purpose: "Saved instruments", route: "/investor/watchlist", slug: "watchlist", fields: ["alerts", "target yield", "status"] },
  { id: 53, area: "commercial", title: "Dashboard", purpose: "Pipeline overview", route: "/commercial-lender/dashboard", slug: "dashboard", fields: ["matches", "leads", "offers", "completions"] },
  { id: 54, area: "commercial", title: "Matched opportunities", purpose: "Filter matches", route: "/commercial-lender/matched-opportunities", slug: "matched-opportunities", fields: ["amount", "LTV", "location", "asset", "term"] },
  { id: 55, area: "commercial", title: "Lead preview", purpose: "Anonymised summary", route: "/commercial-lender/lead-preview", slug: "lead-preview", fields: ["security", "purpose", "timing", "price"] },
  { id: 56, area: "commercial", title: "Purchase lead", purpose: "Confirm lead purchase", route: "/commercial-lender/purchase-lead", slug: "purchase-lead", fields: ["fee", "terms", "data access"] },
  { id: 57, area: "commercial", title: "Purchased leads", purpose: "Manage leads", route: "/commercial-lender/purchased-leads", slug: "purchased-leads", fields: ["status", "contact permission", "follow-up"] },
  { id: 58, area: "commercial", title: "Data room", purpose: "Restricted documents", route: "/commercial-lender/data-room", slug: "data-room", fields: ["approved files", "expiry", "access log"] },
  { id: 59, area: "commercial", title: "Submit offer", purpose: "Offer terms", route: "/commercial-lender/submit-offer", slug: "submit-offer", fields: ["amount", "rate", "fees", "conditions", "validity"] },
  { id: 60, area: "commercial", title: "Whole loan funding", purpose: "Fund approved deals", route: "/commercial-lender/whole-loan-funding", slug: "whole-loan-funding", fields: ["terms", "security", "commitment"] },
  { id: 61, area: "commercial", title: "Loan acquisition", purpose: "Acquire eligible loan", route: "/commercial-lender/loan-acquisition", slug: "loan-acquisition", fields: ["balance", "price", "servicing terms"] },
  { id: 62, area: "commercial", title: "Lending criteria", purpose: "Configure criteria", route: "/commercial-lender/lending-criteria", slug: "lending-criteria", fields: ["loan bounds", "LTV", "geography", "charge", "adverse credit"] },
  { id: 63, area: "commercial", title: "Pipeline", purpose: "Track opportunities", route: "/commercial-lender/pipeline", slug: "pipeline", fields: ["stage", "owner", "next action"] },
  { id: 64, area: "commercial", title: "Billing", purpose: "Invoices", route: "/commercial-lender/billing", slug: "billing", fields: ["fees", "status", "receipts"] },
  { id: 65, area: "admin", title: "Executive dashboard", purpose: "Business KPIs", route: "/admin/executive-dashboard", slug: "executive-dashboard", fields: ["pipeline", "loan book", "capital", "spread", "tasks"] },
  { id: 66, area: "admin", title: "Sales CRM", purpose: "Manage contacts", route: "/admin/sales-crm", slug: "sales-crm", fields: ["name", "organisation", "type", "owner", "activity"] },
  { id: 67, area: "admin", title: "Pipeline board", purpose: "Kanban", route: "/admin/pipeline-board", slug: "pipeline-board", fields: ["stage", "value", "probability", "next action"] },
  { id: 68, area: "admin", title: "Borrowers", purpose: "Directory", route: "/admin/borrowers", slug: "borrowers", fields: ["borrower", "company", "status", "owner"] },
  { id: 69, area: "admin", title: "Borrower profile", purpose: "Linked records", route: "/admin/borrower-profile", slug: "borrower-profile", fields: ["people", "properties", "loans", "documents", "notes"] },
  { id: 70, area: "admin", title: "Ownership structure", purpose: "Ownership graph", route: "/admin/ownership-structure", slug: "ownership-structure", fields: ["directors", "shareholders", "UBOs", "percentages"] },
  { id: 71, area: "admin", title: "Properties", purpose: "Asset directory", route: "/admin/properties", slug: "properties", fields: ["address", "type", "value", "owner"] },
  { id: 72, area: "admin", title: "Property record", purpose: "Asset details", route: "/admin/property-record", slug: "property-record", fields: ["title", "charges", "valuation", "rent", "photos"] },
  { id: 73, area: "admin", title: "Application review", purpose: "Review submitted snapshot", route: "/admin/application-review", slug: "application-review", fields: ["fields", "missing items", "amendments"] },
  { id: 74, area: "admin", title: "Underwriting", purpose: "Assess credit", route: "/admin/underwriting", slug: "underwriting", fields: ["LTV", "exit", "adverse history", "risk", "exceptions"] },
  { id: 75, area: "admin", title: "Credit committee", purpose: "Decision", route: "/admin/credit-committee", slug: "credit-committee", fields: ["votes", "conditions", "limits", "independent approval"] },
  { id: 76, area: "admin", title: "Compliance dashboard", purpose: "Queues", route: "/admin/compliance-dashboard", slug: "compliance-dashboard", fields: ["KYC", "AML", "sanctions", "expiries", "escalations"] },
  { id: 77, area: "admin", title: "Compliance review", purpose: "Review checks", route: "/admin/compliance-review", slug: "compliance-review", fields: ["provider", "result", "evidence", "disposition"] },
  { id: 78, area: "admin", title: "Document approvals", purpose: "Review files", route: "/admin/document-approvals", slug: "document-approvals", fields: ["preview", "approve", "reject", "redact", "version"] },
  { id: 79, area: "admin", title: "Valuations", purpose: "Valuation records", route: "/admin/valuations", slug: "valuations", fields: ["valuer", "basis", "date", "amount", "report"] },
  { id: 80, area: "admin", title: "Offer builder", purpose: "Version offer", route: "/admin/offer-builder", slug: "offer-builder", fields: ["rate", "fees", "net advance", "expiry", "conditions"] },
  { id: 81, area: "admin", title: "Legal completion", purpose: "Completion gates", route: "/admin/legal-completion", slug: "legal-completion", fields: ["legal report", "charge", "funds", "signatures"] },
  { id: 82, area: "admin", title: "Loan book", purpose: "Loan register", route: "/admin/loan-book", slug: "loan-book", fields: ["principal", "balance", "maturity", "status"] },
  { id: 83, area: "admin", title: "Loan servicing", purpose: "Service account", route: "/admin/loan-servicing", slug: "loan-servicing", fields: ["payments", "accrual", "extensions", "notices"] },
  { id: 84, area: "admin", title: "Investors", purpose: "Investor directory", route: "/admin/investors", slug: "investors", fields: ["classification", "status", "exposure"] },
  { id: 85, area: "admin", title: "Investor profile", purpose: "Investor detail", route: "/admin/investor-profile", slug: "investor-profile", fields: ["holdings", "checks", "statements", "restrictions"] },
  { id: 86, area: "admin", title: "Commercial lenders", purpose: "Lender directory", route: "/admin/commercial-lenders", slug: "commercial-lenders", fields: ["criteria", "leads", "offers", "verification"] },
  { id: 87, area: "admin", title: "Matching engine", purpose: "Rules and results", route: "/admin/matching-engine", slug: "matching-engine", fields: ["criteria", "score", "exclusions", "overrides"] },
  { id: 88, area: "admin", title: "Lead distribution", purpose: "Lead controls", route: "/admin/lead-distribution", slug: "lead-distribution", fields: ["price", "consent", "recipients", "exclusivity"] },
  { id: 89, area: "admin", title: "Investment publication", purpose: "Publish snapshot", route: "/admin/investment-publication", slug: "investment-publication", fields: ["approved disclosures", "security", "retention", "eligibility"] },
  { id: 90, area: "admin", title: "Unit register", purpose: "Ownership register", route: "/admin/unit-register", slug: "unit-register", fields: ["instrument", "holder", "units", "reserved", "history"] },
  { id: 91, area: "admin", title: "Market supervision", purpose: "Monitor listings", route: "/admin/market-supervision", slug: "market-supervision", fields: ["halts", "stale prices", "suspicious activity"] },
  { id: 92, area: "admin", title: "Settlement", purpose: "Settlement queue", route: "/admin/settlement", slug: "settlement", fields: ["trade", "cash", "units", "reconciliation"] },
  { id: 93, area: "admin", title: "Treasury", purpose: "Warehouse", route: "/admin/treasury", slug: "treasury", fields: ["cash", "commitments", "reserves", "concentration"] },
  { id: 94, area: "admin", title: "Interest accounting", purpose: "Accruals", route: "/admin/interest-accounting", slug: "interest-accounting", fields: ["borrower interest", "investor coupon", "spread", "fees"] },
  { id: 95, area: "admin", title: "Reconciliation", purpose: "Compare ledger and bank", route: "/admin/reconciliation", slug: "reconciliation", fields: ["exceptions", "evidence", "sign-off"] },
  { id: 96, area: "admin", title: "Recoveries", purpose: "Case management", route: "/admin/recoveries", slug: "recoveries", fields: ["arrears", "enforcement", "recovery waterfall"] },
  { id: 97, area: "admin", title: "Reporting", purpose: "Export metrics", route: "/admin/reporting", slug: "reporting", fields: ["defaults", "recoveries", "revenue", "exposures"] },
  { id: 98, area: "admin", title: "Website content", purpose: "CMS", route: "/admin/website-content", slug: "website-content", fields: ["draft", "review", "approved promotions", "publish"] },
  { id: 99, area: "admin", title: "Roles and permissions", purpose: "Permissions", route: "/admin/roles-and-permissions", slug: "roles-and-permissions", fields: ["roles", "scope", "MFA", "dual approvals"] },
  { id: 100, area: "admin", title: "Settings and audit", purpose: "Configuration", route: "/admin/settings-and-audit", slug: "settings-and-audit", fields: ["feature flags", "audit events", "integrations"] },
] as const satisfies readonly Screen[];

export type ScreenId = (typeof screens)[number]["id"];

export function screenById(id: number): Screen | undefined {
  return screens.find((screen) => screen.id === id);
}

export function screenByRoute(route: string): Screen | undefined {
  if (route === "/") return screens.find((screen) => screen.id === 1);
  return screens.find((screen) => screen.route === route);
}

export function screensIn(area: Area): Screen[] {
  return screens.filter((screen) => screen.area === area);
}

export function hrefFor(screen: Screen): string {
  return screen.id === 1 ? "/" : screen.route;
}

