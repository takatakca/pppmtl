-- PPP operational catalog readiness report (READ ONLY, NO CUSTOMER DATA).
-- This deliberately reads only PostgreSQL catalog metadata and pg_policies.
-- It does NOT apply migrations, look up orders, inspect tokens or validate backups.
-- Run with psql -X -qAt -v ON_ERROR_STOP=1 -v app_role=ppp_app -f <this file>
-- The operator must connect to the already-authorized PPP PostgreSQL instance.
BEGIN TRANSACTION READ ONLY;

WITH expected_tables(name) AS (
  VALUES
    ('orders'),
    ('inbound_webhooks'),
    ('fulfillment_outbox'),
    ('integration_tokens')
),
table_metadata AS (
  SELECT
    e.name,
    (c.oid IS NOT NULL) AS present,
    coalesce(c.relrowsecurity, false) AS rls_enabled,
    coalesce(c.relforcerowsecurity, false) AS rls_forced,
    (
      SELECT count(*)::integer
      FROM pg_catalog.pg_policies AS p
      WHERE p.schemaname = 'ppp' AND p.tablename = e.name
    ) AS policy_count,
    coalesce((
      SELECT bool_and(
        p.qual ILIKE '%tenant_id%' AND
        p.qual ILIKE '%ppp.tenant_id%' AND
        p.qual ILIKE '%current_setting%' AND
        p.with_check ILIKE '%tenant_id%' AND
        p.with_check ILIKE '%ppp.tenant_id%' AND
        p.with_check ILIKE '%current_setting%'
      )
      FROM pg_catalog.pg_policies AS p
      WHERE p.schemaname = 'ppp' AND p.tablename = e.name
    ), false) AS policies_reference_verified_tenant
  FROM expected_tables AS e
  LEFT JOIN pg_catalog.pg_namespace AS n ON n.nspname = 'ppp'
  LEFT JOIN pg_catalog.pg_class AS c
    ON c.relnamespace = n.oid
    AND c.relname = e.name
    AND c.relkind IN ('r', 'p')
),
expected_functions(label, signature) AS (
  VALUES
    ('create_order_once', 'ppp.create_order_once(text,text,text,text,jsonb,text)'),
    ('record_verified_clover_payment', 'ppp.record_verified_clover_payment(text,text,text,text,text)'),
    ('claim_due_fulfillment', 'ppp.claim_due_fulfillment(integer,integer)'),
    ('finish_fulfillment', 'ppp.finish_fulfillment(bigint,uuid,boolean,boolean,text,boolean)'),
    ('quarantine_expired_prints', 'ppp.quarantine_expired_prints()')
)
SELECT jsonb_build_object(
  'probe', 'ppp_catalog_readiness_v1',
  'schema_present', EXISTS (
    SELECT 1 FROM pg_catalog.pg_namespace WHERE nspname = 'ppp'
  ),
  'role', jsonb_build_object(
    'name', :'app_role',
    'present', EXISTS (
      SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = :'app_role'
    ),
    'can_login', coalesce((
      SELECT rolcanlogin FROM pg_catalog.pg_roles WHERE rolname = :'app_role'
    ), false),
    'no_superuser', coalesce((
      SELECT NOT rolsuper FROM pg_catalog.pg_roles WHERE rolname = :'app_role'
    ), false),
    'no_bypassrls', coalesce((
      SELECT NOT rolbypassrls FROM pg_catalog.pg_roles WHERE rolname = :'app_role'
    ), false)
  ),
  'tables', (
    SELECT jsonb_object_agg(name, jsonb_build_object(
      'present', present,
      'rls_enabled', rls_enabled,
      'rls_forced', rls_forced,
      'policy_count', policy_count,
      'policies_reference_verified_tenant', policies_reference_verified_tenant
    ))
    FROM table_metadata
  ),
  'functions', (
    SELECT jsonb_object_agg(
      label, pg_catalog.to_regprocedure(signature) IS NOT NULL
    )
    FROM expected_functions
  ),
  'not_verified', jsonb_build_array(
    'migration_history',
    'backup_and_restore',
    'clover_checkout_and_payment',
    'signed_webhook_delivery_and_replay',
    'refund',
    'physical_single_print_and_recovery',
    'smtp_receipt_delivery'
  )
)::text AS readiness_report;

COMMIT;
