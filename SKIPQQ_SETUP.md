# SkipQQ / skipqq-vibe setup

Use this MCP with the **skipqq-vibe** app and the **skipqq_***-prefixed tables** in your Supabase project.

## 1. Bootstrap Supabase (one-time)

1. **MCP helpers**  
   In Supabase Dashboard → SQL Editor, run **`supabase-bootstrap.sql`** from this repo. This creates `exec_sql` and `get_rls_policies` so the MCP tools work.

2. **SkipQQ tables and RLS**  
   In the same SQL Editor, run (in order):
   - **`skipqq-vibe/docs/supabase_schema_new_project.sql`** – creates `skipqq_*` tables.
   - **`skipqq-vibe/docs/supabase_rls_policies.sql`** – enables RLS and policies.

## 2. Cursor MCP config (skipqq-vibe)

In **skipqq-vibe** use project-level MCP so only that project uses this server:

- **Path:** `skipqq-vibe/.cursor/mcp.json`
- **Content:** Point `args` to the **absolute path** of this repo’s `index.js`, and set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` for the same Supabase project where you ran the SQL above.

Example (replace with your real path and keys):

```json
{
  "mcpServers": {
    "supabase-mcp": {
      "command": "node",
      "args": ["/Users/you/Development/skipqq-repo/supabase-mcp/index.js"],
      "env": {
        "SUPABASE_URL": "https://your-project.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "your-service-role-key"
      }
    }
  }
}
```

Use the **service role** key (Settings → API → Service role key), not the anon key. Restart Cursor after changing MCP config.

## 3. Tools for skipqq-vibe

| Tool | Use when |
|------|----------|
| **list_skipqq_tables** | List only `skipqq_*` tables (Phase A). Prefer this over `list_tables` when working on skipqq-vibe. |
| **describe_table** | Inspect schema of e.g. `skipqq_profiles`, `skipqq_articles`. |
| **list_rls_policies** | See RLS policies for e.g. `skipqq_articles`. |
| **execute_query** | Run read-only SQL (e.g. `SELECT * FROM skipqq_articles LIMIT 5`). |

Table names in this project use the **skipqq_** prefix so they don’t clash with existing tables in the same database.
