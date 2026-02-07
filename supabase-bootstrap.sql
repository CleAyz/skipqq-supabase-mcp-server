-- Run this in your Supabase project: Dashboard → SQL Editor → New query → Paste → Run
-- Required for supabase-mcp tools: list_tables, describe_table, list_rls_policies, execute_query

-- 1) exec_sql: run read-only SQL (SELECT only). Returns rows as JSON. Use only from trusted MCP with service_role.
CREATE OR REPLACE FUNCTION exec_sql(sql_string text)
RETURNS SETOF json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  r record;
BEGIN
  IF trim(lower(left(sql_string, 6))) != 'select' THEN
    RAISE EXCEPTION 'Only SELECT queries are allowed. Got: %', left(sql_string, 50);
  END IF;
  FOR r IN EXECUTE sql_string LOOP
    RETURN NEXT row_to_json(r);
  END LOOP;
END;
$$;

-- 2) get_rls_policies: list RLS policies for a table (safe via quote_ident).
CREATE OR REPLACE FUNCTION get_rls_policies(table_name text)
RETURNS TABLE(
  policyname text,
  permissive text,
  roles text[],
  cmd text,
  qual text,
  with_check text
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.policyname::text,
    p.permissive::text,
    ARRAY(SELECT unnest(p.roles)::text),
    p.cmd::text,
    pg_get_expr(p.qual, p.polrelid)::text AS qual,
    pg_get_expr(p.with_check, p.polrelid)::text AS with_check
  FROM pg_policies p
  WHERE p.schemaname = 'public'
    AND p.tablename = get_rls_policies.table_name;
END;
$$;

-- Grant execute to service role (used by MCP)
GRANT EXECUTE ON FUNCTION exec_sql(text) TO service_role;
GRANT EXECUTE ON FUNCTION get_rls_policies(text) TO service_role;
