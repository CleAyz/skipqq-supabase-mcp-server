# Connecting your main project to Supabase (with MCP)

Use this guide so your **main app** (e.g. Next.js, React, Node) uses the same Supabase project and you can use the Supabase MCP from Cursor while working in that project.

## 1. Same Supabase project

Your main app and this MCP should use the **same** Supabase project:

- **Main app**: use `SUPABASE_URL` + **anon key** (client-side) or **service_role** (server-only).
- **MCP**: uses `SUPABASE_URL` + **service_role** (so it can list tables, describe schema, run read-only SQL).

Get these in the Supabase dashboard: **Settings → API** (Project URL, anon key, service_role key).

## 2. Bootstrap the database (one-time)

In the Supabase dashboard: **SQL Editor → New query**. Paste the contents of **`supabase-bootstrap.sql`** (in this repo) and run it. This creates:

- `exec_sql` – read-only SQL for list_tables, describe_table, execute_query
- `get_rls_policies` – for list_rls_policies

## 3. Enable MCP in your main project

So Cursor uses the Supabase MCP when you work in your main app:

1. In your **main project** (not this repo), create `.cursor/mcp.json` if it doesn’t exist.
2. Copy the structure from this repo’s **`.cursor/mcp.json.example`**.
3. Edit it:
   - **`args`**: replace `/ABSOLUTE/PATH/TO/supabase-mcp/index.js` with the **absolute path** to your `supabase-mcp/index.js` (e.g. `/Users/you/Development/skipqq-repo/supabase-mcp/index.js`).
   - **`env`**: set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to the same project as your main app (same values you use in Supabase dashboard).

Example for a main project at `~/my-app`:

```json
{
  "mcpServers": {
    "supabase-mcp": {
      "command": "node",
      "args": ["/Users/clementang/Development/skipqq-repo/supabase-mcp/index.js"],
      "env": {
        "SUPABASE_URL": "https://xxxx.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "eyJ..."
      }
    }
  }
}
```

4. Restart Cursor and open your **main project**. The Supabase MCP tools (list tables, describe table, RLS, execute query) will be available there.

## 4. Main app env (optional)

In your main app you typically have:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Use **service_role** only on the server (e.g. API routes, cron). Never expose it in client-side code. The MCP uses the service role in its own process, so it’s safe there.

## Summary

| Where        | What to do |
|-------------|------------|
| Supabase    | Run `supabase-bootstrap.sql` once. |
| Main app    | Use same `SUPABASE_URL` + anon (or service_role on server). |
| Main project| Add `.cursor/mcp.json` pointing at this MCP with same URL + service_role. |
| Cursor      | Restart, open main project; use Supabase MCP tools. |
