-- Yield Pair relational model. Milestone 1 schema only.
-- Live issuance, payments, trading and client money stay disabled.

create extension if not exists pgcrypto;

create table organisations (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('borrower', 'investor', 'commercial_lender', 'platform')),
  legal_name text not null,
  registration_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table persons (
  id uuid primary key default gen_random_uuid(),
  given_name text not null,
  family_name text not null,
  email text not null,
  phone text,
  sensitive boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table memberships (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references persons (id),
  organisation_id uuid not null references organisations (id),
  role text not null check (role in (
    'borrower', 'investor', 'commercial_lender', 'sales', 'underwriter', 'compliance',
    'credit_approver', 'finance', 'servicing', 'publisher', 'super_admin', 'auditor'
  )),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (person_id, organisation_id, role)
);

create table organisation_persons (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references organisations (id),
  person_id uuid not null references persons (id),
  capacity text not null check (capacity in ('director', 'shareholder', 'ubo')),
  ownership_bps integer check (ownership_bps is null or (ownership_bps >= 0 and ownership_bps <= 10000)),
  started_on date,
  ended_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table contacts (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid references organisations (id),
  person_id uuid references persons (id),
  owner_membership_id uuid references memberships (id),
  contact_type text not null,
  status text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table tasks (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid references organisations (id),
  title text not null,
  status text not null,
  due_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table notes (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid references organisations (id),
  author_person_id uuid references persons (id),
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table communications (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid references organisations (id),
  subject text not null,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table properties (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references organisations (id),
  address_line text not null,
  city text not null,
  postcode text,
  tenure text,
  asset_type text,
  occupancy text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table property_ownership (
  property_id uuid not null references properties (id),
  organisation_id uuid not null references organisations (id),
  primary key (property_id, organisation_id)
);

create table valuations (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties (id),
  valuer text,
  basis text,
  valued_on date,
  amount_pence bigint check (amount_pence is null or amount_pence >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table property_photos (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties (id),
  caption text,
  category text,
  review_status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table charges (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties (id),
  ranking integer not null check (ranking > 0),
  lender_name text,
  balance_pence bigint not null default 0 check (balance_pence >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table applications (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references organisations (id),
  product_code text not null check (product_code in ('bridging', 'business-lending', 'development', 'invoice')),
  reference text not null unique,
  status text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table application_versions (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id),
  version_number integer not null check (version_number > 0),
  frozen_at timestamptz,
  snapshot jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (application_id, version_number)
);

create table application_properties (
  application_id uuid not null references applications (id),
  property_id uuid not null references properties (id),
  primary key (application_id, property_id)
);

create table loan_requests (
  id uuid primary key default gen_random_uuid(),
  application_version_id uuid not null references application_versions (id),
  gross_pence bigint not null check (gross_pence > 0),
  term_months integer not null check (term_months > 0),
  rate_basis text,
  charge_ranking integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table exit_strategies (
  id uuid primary key default gen_random_uuid(),
  application_version_id uuid not null references application_versions (id),
  exit_type text not null,
  evidence text,
  timing text,
  contingency text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table declarations (
  id uuid primary key default gen_random_uuid(),
  application_version_id uuid not null references application_versions (id),
  kind text not null,
  declared boolean not null,
  detail text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table documents (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references organisations (id),
  category text not null,
  sensitive boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table document_versions (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references documents (id),
  version_number integer not null,
  storage_key text not null,
  review_status text not null default 'pending',
  rejection_reason text,
  expires_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (document_id, version_number)
);

create table document_links (
  document_id uuid not null references documents (id),
  application_id uuid references applications (id),
  property_id uuid references properties (id)
);

create table document_reviews (
  id uuid primary key default gen_random_uuid(),
  document_version_id uuid not null references document_versions (id),
  reviewer_person_id uuid references persons (id),
  decision text not null,
  reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table access_grants (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references documents (id),
  grantee_organisation_id uuid not null references organisations (id),
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table compliance_checks (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid references organisations (id),
  person_id uuid references persons (id),
  provider text not null,
  status text not null default 'not_connected',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table risk_assessments (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id),
  summary text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table credit_decisions (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id),
  maker_person_id uuid not null references persons (id),
  approver_person_id uuid references persons (id),
  decision text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (approver_person_id is null or approver_person_id <> maker_person_id)
);

create table approval_conditions (
  id uuid primary key default gen_random_uuid(),
  credit_decision_id uuid not null references credit_decisions (id),
  description text not null,
  satisfied boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table offers (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id),
  organisation_id uuid references organisations (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table offer_versions (
  id uuid primary key default gen_random_uuid(),
  offer_id uuid not null references offers (id),
  version_number integer not null,
  rate_bps integer,
  fee_pence bigint check (fee_pence is null or fee_pence >= 0),
  net_advance_pence bigint check (net_advance_pence is null or net_advance_pence >= 0),
  expires_on date,
  conditions text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (offer_id, version_number)
);

create table legal_checklists (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id),
  item text not null,
  done boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table loans (
  id uuid primary key default gen_random_uuid(),
  application_id uuid references applications (id),
  reference text not null unique,
  principal_pence bigint not null check (principal_pence > 0),
  balance_pence bigint not null check (balance_pence >= 0),
  status text not null,
  originated_by_platform boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table loan_security (
  loan_id uuid not null references loans (id),
  property_id uuid not null references properties (id),
  charge_id uuid references charges (id),
  primary key (loan_id, property_id)
);

create table payment_schedules (
  id uuid primary key default gen_random_uuid(),
  loan_id uuid not null references loans (id),
  due_on date not null,
  amount_pence bigint not null,
  kind text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  loan_id uuid not null references loans (id),
  amount_pence bigint not null,
  paid_on date,
  status text not null default 'simulated',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table servicing_events (
  id uuid primary key default gen_random_uuid(),
  loan_id uuid not null references loans (id),
  event_type text not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table recovery_cases (
  id uuid primary key default gen_random_uuid(),
  loan_id uuid not null references loans (id),
  status text not null,
  arrears_pence bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table lender_criteria (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references organisations (id),
  min_pence bigint,
  max_pence bigint,
  max_ltv_bps integer,
  geography text,
  charge_ranking integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table matches (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id),
  lender_organisation_id uuid not null references organisations (id),
  excluded boolean not null default false,
  reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id),
  exclusive boolean not null default false,
  cap integer,
  price_pence bigint check (price_pence is null or price_pence >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table lead_purchases (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references leads (id),
  organisation_id uuid not null references organisations (id),
  exclusive boolean not null default false,
  status text not null default 'simulated',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index lead_purchases_one_exclusive
  on lead_purchases (lead_id)
  where exclusive and status <> 'cancelled';

create table lender_offers (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads (id),
  organisation_id uuid not null references organisations (id),
  amount_pence bigint,
  rate_bps integer,
  expires_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table investor_profiles (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references organisations (id),
  classification text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table eligibility_assessments (
  id uuid primary key default gen_random_uuid(),
  investor_profile_id uuid not null references investor_profiles (id),
  status text not null default 'not_started',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table disclosures (
  id uuid primary key default gen_random_uuid(),
  version_label text not null unique,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table disclosure_acceptances (
  id uuid primary key default gen_random_uuid(),
  disclosure_id uuid not null references disclosures (id),
  person_id uuid not null references persons (id),
  accepted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table instruments (
  id uuid primary key default gen_random_uuid(),
  loan_id uuid not null references loans (id),
  reference text not null unique,
  denomination_pence bigint not null check (denomination_pence = 100000),
  coupon_bps integer not null,
  units integer not null check (units > 0),
  retained_units integer not null check (retained_units >= 0 and retained_units <= units),
  status text not null default 'illustration',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table holdings (
  id uuid primary key default gen_random_uuid(),
  instrument_id uuid not null references instruments (id),
  organisation_id uuid not null references organisations (id),
  units integer not null check (units >= 0),
  reserved_units integer not null default 0 check (reserved_units >= 0 and reserved_units <= units),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (instrument_id, organisation_id)
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  instrument_id uuid not null references instruments (id),
  organisation_id uuid not null references organisations (id),
  side text not null check (side in ('buy', 'sell')),
  units integer not null check (units > 0),
  limit_pence bigint,
  status text not null default 'simulated',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table trades (
  id uuid primary key default gen_random_uuid(),
  instrument_id uuid not null references instruments (id),
  units integer not null check (units > 0),
  price_pence bigint not null,
  status text not null default 'simulated',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table settlement_events (
  id uuid primary key default gen_random_uuid(),
  trade_id uuid not null references trades (id),
  idempotency_key text not null unique,
  status text not null default 'not_run',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table ledger_accounts (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  kind text not null check (kind in ('platform', 'warehouse', 'investor')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table journal_entries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  posted_at timestamptz,
  reverses_entry_id uuid references journal_entries (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table journal_lines (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid not null references journal_entries (id),
  account_id uuid not null references ledger_accounts (id),
  debit_pence bigint not null default 0 check (debit_pence >= 0),
  credit_pence bigint not null default 0 check (credit_pence >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((debit_pence = 0) <> (credit_pence = 0))
);

create table reconciliations (
  id uuid primary key default gen_random_uuid(),
  status text not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table notifications (
  id uuid primary key default gen_random_uuid(),
  person_id uuid references persons (id),
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_person_id uuid references persons (id),
  action text not null,
  object_type text not null,
  object_id uuid,
  reason text,
  correlation_id uuid not null,
  before_redacted jsonb,
  after_redacted jsonb,
  created_at timestamptz not null default now()
);

create table feature_flags (
  key text primary key,
  enabled boolean not null default false,
  approval_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (enabled = false or approval_reference is not null)
);

create table cms_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  status text not null check (status in ('draft', 'review', 'approved')),
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table job_queue (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  idempotency_key text not null unique,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'queued' check (status in ('queued', 'running', 'succeeded', 'failed', 'dead')),
  attempts integer not null default 0 check (attempts >= 0),
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index applications_organisation_idx on applications (organisation_id);
create index documents_organisation_idx on documents (organisation_id);
create index loans_status_idx on loans (status);
create index audit_events_object_idx on audit_events (object_type, object_id);
