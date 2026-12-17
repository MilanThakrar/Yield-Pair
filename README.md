# Yield Pair

Yield Pair is a UK-first private credit marketplace. Borrowers apply for bridging finance. Yield Pair reviews and underwrites. Commercial lenders may fund a whole loan, acquire an eligible loan, or buy a consented lead. Eligible economic interests can later be shown in £1,000 nominal units.

This repository is the product. It is one application with a public site and four portals, one relational model, and one permission model. Bridging finance is the active product. Business lending, development finance and invoice finance are registered for later.

## Milestone 1

This milestone delivers the design system, the public site, portal navigation and all 100 screen shells with synthetic data. It does not authenticate users, take payments, issue loans or match orders.

Live issuance, payments, trading, automated allocation and client-money custody are switched off in `src/lib/features.ts` and default off in `migrations/001_platform.sql`.

## Run

```bash
npm install
npm test
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). The screen index is at `/screens`. Administration is not in the public menu. From Log in, choose Staff demonstration, or open `/admin/executive-dashboard`.

```bash
npm run build
npm start
```

## Data

The interface reads synthetic fixtures in `src/lib/demo.ts`. `migrations/001_platform.sql` is the PostgreSQL model. `migrations/002_synthetic_seed.sql` loads a small synthetic book, including the £200,000 / £300,000 unit example. Apply those files yourself to a non-production database. The app does not connect to Postgres yet.

## Roles

Borrower, investor, commercial lender, sales, underwriter, compliance, credit approver, finance, servicing, publisher, super admin and auditor. A borrower cannot publish. A super admin cannot alter a balance directly. The person who makes a critical decision cannot approve it.

## Providers

Companies House, identity, credit, Open Banking, title, signatures, email and payments are adapter boundaries. Each returns “not connected”. The preview does not invent a check result.
