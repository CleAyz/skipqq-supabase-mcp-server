# Is the Supabase MCP ready to use?

Use this checklist. When all steps pass, the MCP is ready to plug into your project (e.g. skipqq-vibe).

---

## 1. Bootstrap ran in Supabase

- [ ] Opened your Supabase project → **SQL Editor** → **New query**
- [ ] Pasted the full contents of **`supabase-bootstrap.sql`** and clicked **Run**
- [ ] No errors (you should see “Success. No rows returned” or similar)

If you skip this, tools like *list tables* and *describe table* will show errors asking you to run the bootstrap.

---

## 2. MCP repo runs locally

In the **supabase-mcp** folder:

```bash
cd /Users/clementang/Development/skipqq-repo/supabase-mcp
cp .env.example .env
# Edit .env and set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
npm install
npm start
```

- [ ] You see: `Supabase MCP server running on stdio` (then press Ctrl+C to stop)

If this fails, fix the path, `.env`, or Node version before adding to Cursor.

---

## 3. Plugged into your project (e.g. skipqq-vibe)

- [ ] In **skipqq-vibe**, the file **`.cursor/mcp.json`** exists
- [ ] It points to the **absolute path** of `supabase-mcp/index.js`
- [ ] It has **env** with `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (same project as skipqq-vibe)

Use the same Supabase project and keys that skipqq-vibe uses (get them from Supabase → Settings → API).

---

## 4. Cursor sees the MCP

- [ ] Restarted Cursor after adding or changing `.cursor/mcp.json`
- [ ] Opened the **skipqq-vibe** folder (or a workspace that includes it)
- [ ] In chat/Composer, the Supabase MCP tools are available (e.g. try: “List all tables in my Supabase database”)

---

## Quick test once plugged in

In Cursor, in your skipqq-vibe project, ask:

- *“List all tables in my Supabase database”*

If you get a list of table names (or an empty array), the MCP is ready. If you get an error about `exec_sql` or bootstrap, go back to step 1.
