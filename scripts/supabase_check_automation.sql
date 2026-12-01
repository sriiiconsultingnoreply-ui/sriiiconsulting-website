-- Supabase Automation Check Script
-- Paste into Supabase SQL editor or run against your Postgres DB to inspect automation tables.

-- 1) Verify tables exist
SELECT table_name, table_type
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN (
    'crm_campaign_automations',
    'crm_campaign_automation_state',
    'crm_campaign_automation_runs',
    'crm_campaign_automation_deletions',
    'crm_campaign_delivery_audit'
  )
ORDER BY table_name;

-- 2) Show column definitions for automations table
SELECT column_name, data_type, is_nullable, character_maximum_length
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'crm_campaign_automations'
ORDER BY ordinal_position;

-- 3) Row counts for each relevant table
SELECT 'crm_campaign_automations' AS table_name, count(*) FROM public.crm_campaign_automations;
SELECT 'crm_campaign_automation_state' AS table_name, count(*) FROM public.crm_campaign_automation_state;
SELECT 'crm_campaign_automation_runs' AS table_name, count(*) FROM public.crm_campaign_automation_runs;
SELECT 'crm_campaign_automation_deletions' AS table_name, count(*) FROM public.crm_campaign_automation_deletions;
SELECT 'crm_campaign_delivery_audit' AS table_name, count(*) FROM public.crm_campaign_delivery_audit;

-- 4) Sample recent automation configs (most recently updated)
SELECT *
FROM public.crm_campaign_automations
ORDER BY COALESCE(updated_at, now()) DESC
LIMIT 100;

-- 5) Check tombstones (deleted automations)
SELECT * FROM public.crm_campaign_automation_deletions ORDER BY deleted_at DESC LIMIT 100;

-- 6) Find any automations that have a tombstone (should be none)
SELECT a.*
FROM public.crm_campaign_automations a
JOIN public.crm_campaign_automation_deletions d ON a.id = d.id
LIMIT 50;

-- 7) State table overview: counts and some recent rows
SELECT campaign_id, count(*) AS tracked, count(*) FILTER (WHERE stopped IS TRUE) AS stopped
FROM public.crm_campaign_automation_state
GROUP BY campaign_id
ORDER BY tracked DESC
LIMIT 50;

SELECT * FROM public.crm_campaign_automation_state ORDER BY COALESCE(updated_at, now()) DESC LIMIT 200;

-- 8) Recent run logs per campaign
SELECT campaign_id, max(run_at) AS last_run_at, sum(sent) AS total_sent, sum(failed) AS total_failed, sum(skipped) AS total_skipped
FROM public.crm_campaign_automation_runs
GROUP BY campaign_id
ORDER BY last_run_at DESC
LIMIT 50;

SELECT * FROM public.crm_campaign_automation_runs ORDER BY run_at DESC LIMIT 200;

-- 9) Delivery audit (recent)
SELECT * FROM public.crm_campaign_delivery_audit ORDER BY sent_at DESC LIMIT 200;

-- 10) Quick integrity checks
-- Duplicate IDs (should be none if id is PK)
SELECT id, count(*) FROM public.crm_campaign_automations GROUP BY id HAVING count(*) > 1;

-- Any state rows referencing absent campaigns
SELECT s.*
FROM public.crm_campaign_automation_state s
LEFT JOIN public.crm_campaign_automations a ON s.campaign_id = a.id
WHERE a.id IS NULL
LIMIT 200;

-- 11) If you want to inspect a single campaign in detail, replace 'YOUR_CAMPAIGN_ID' below
-- and run the three queries to get config, state, and runs.
-- SELECT * FROM public.crm_campaign_automations WHERE id = 'YOUR_CAMPAIGN_ID';
-- SELECT * FROM public.crm_campaign_automation_state WHERE campaign_id = 'YOUR_CAMPAIGN_ID' ORDER BY updated_at DESC LIMIT 500;
-- SELECT * FROM public.crm_campaign_automation_runs WHERE campaign_id = 'YOUR_CAMPAIGN_ID' ORDER BY run_at DESC LIMIT 200;

-- End of script
