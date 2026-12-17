-- Synthetic demonstration rows. Safe to load only into a non-production database.

insert into feature_flags (key, enabled) values
  ('live_issuance', false),
  ('live_payments', false),
  ('live_trading', false),
  ('automated_allocation', false),
  ('real_client_money', false);

insert into organisations (id, kind, legal_name, registration_number) values
  ('11111111-1111-4111-8111-111111111111', 'platform', 'Yield Pair', null),
  ('22222222-2222-4222-8222-222222222222', 'borrower', 'Carter Properties Ltd', '10485672'),
  ('33333333-3333-4333-8333-333333333333', 'investor', 'Rhodes Capital', null),
  ('44444444-4444-4444-8444-444444444444', 'commercial_lender', 'Cole Commercial Finance', null);

insert into persons (id, given_name, family_name, email, phone) values
  ('55555555-5555-4555-8555-555555555555', 'Alex', 'Davies', 'alex.davies@carterproperties.example', '+447700900123'),
  ('66666666-6666-4666-8666-666666666666', 'Emma', 'Rhodes', 'emma@rhodescapital.example', '+447700900456');

insert into properties (id, organisation_id, address_line, city, postcode, tenure, asset_type, occupancy) values
  ('77777777-7777-4777-8777-777777777777', '22222222-2222-4222-8222-222222222222', 'Riverside Apartments', 'Manchester', 'M1 1AE', 'freehold', 'residential', 'let');

insert into valuations (property_id, basis, valued_on, amount_pence) values
  ('77777777-7777-4777-8777-777777777777', 'market value', '2026-12-04', 30000000);

insert into applications (id, organisation_id, product_code, reference, status) values
  ('88888888-8888-4888-8888-888888888888', '22222222-2222-4222-8222-222222222222', 'bridging', 'YP-BR-200', 'illustration');

insert into loans (id, application_id, reference, principal_pence, balance_pence, status, originated_by_platform) values
  ('99999999-9999-4999-8999-999999999999', '88888888-8888-4888-8888-888888888888', 'YP-LN-200', 20000000, 20000000, 'illustration', true);

insert into instruments (loan_id, reference, denomination_pence, coupon_bps, units, retained_units, status) values
  ('99999999-9999-4999-8999-999999999999', 'YP-INS-200', 100000, 900, 200, 20, 'illustration');
