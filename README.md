# Supabase MCP Server

A Model Context Protocol (MCP) server for Supabase that enables Cursor and other MCP clients to interact with your Supabase database.

## Features

- **List Tables**: View all public tables in your database
- **List SkipQQ Tables**: List only `skipqq_*` tables (for [skipqq-vibe](https://github.com/your-org/skipqq-repo/tree/main/skipqq-vibe) / Phase A)
- **Describe Table**: Get detailed schema information for any table (e.g. `skipqq_profiles`, `skipqq_articles`)
- **List RLS Policies**: View Row-Level Security policies for a table
- **Execute Query**: Run read-only (SELECT) SQL queries

## Setup

### 1. Bootstrap your Supabase database (one-time)

Run the SQL in **`supabase-bootstrap.sql`** in your Supabase project: **Dashboard → SQL Editor → New query** → paste → Run. This creates the `exec_sql` and `get_rls_policies` functions required by the MCP tools.

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create a `.env` file with your Supabase credentials:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

You can get these from your Supabase project settings:
- **URL**: Settings → API → Project URL
- **Service Role Key**: Settings → API → Service role key

### 4. Test Locally

```bash
npm start
```

## Adding to Cursor

**From this repo:** See **CURSOR_SETUP.md** for step-by-step Cursor Settings (global MCP) setup.

**From your main project:** To use this MCP while working in your main app (same Supabase project), use project-level config and the same credentials. See **MAIN_PROJECT_SETUP.md** and copy **`.cursor/mcp.json.example`** into your main project as `.cursor/mcp.json`, then set the absolute path to this repo’s `index.js` and your `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`. Restart Cursor.

**SkipQQ / skipqq-vibe:** See **SKIPQQ_SETUP.md** for schema order (bootstrap → skipqq_* tables → RLS) and using the `list_skipqq_tables` tool.

## Available Tools

### list_tables
Lists all public tables in the Supabase database.

**Usage**: "List all tables in my Supabase database"

### list_skipqq_tables
Lists only tables whose name starts with `skipqq_` (SkipQQ Phase A / skipqq-vibe). Use when working on the skipqq-vibe app.

**Usage**: "List skipqq tables" or "List SkipQQ database tables"

### describe_table
Returns the schema of a specific table including column names, data types, nullable status, and defaults.

**Parameters**:
- `table` (string, required): Name of the table

**Usage**: "Describe the 'users' table schema"

### list_rls_policies
Shows Row-Level Security policies defined for a table.

**Parameters**:
- `table` (string, required): Name of the table

**Usage**: "Show RLS policies for the 'posts' table"

### execute_query
Execute **read-only** SQL (SELECT only) via the `exec_sql` RPC (created by `supabase-bootstrap.sql`).

**Parameters**:
- `query` (string, required): SQL query to execute (SELECT only)

**Usage**: "Execute SELECT * FROM users LIMIT 10"

## Security Notes

- Always use the **Service Role Key** for server-side operations
- Never commit your `.env` file to version control
- Ensure your database queries are properly validated
- Consider limiting RLS policies to restrict data access

## Troubleshooting

If tools aren't working:

1. **Bootstrap first**: Run **`supabase-bootstrap.sql`** in the Supabase SQL Editor so `exec_sql` and `get_rls_policies` exist.
2. **Check credentials**: Verify `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env` (or in Cursor MCP env).
3. **Check connection**: Ensure your Supabase project is accessible.
4. **RLS policies**: MCP uses the service role; RLS still applies to data but the RPCs run with elevated privileges.
5. **Path**: In `.cursor/mcp.json` use the **absolute path** to `supabase-mcp/index.js`.

## Development

To modify tools or add new functionality, edit `index.js` and restart the server.

```bash
npm start
```
# skipqq-supabase-mcp
# skipqq-supabase-mcp
