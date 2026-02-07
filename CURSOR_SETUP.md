# Quick Setup Guide for Cursor Integration

## Step 1: Environment Setup ✓
Your `.env` file should contain:
```
SUPABASE_URL=your_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Step 2: Build Status ✓
- Dependencies installed
- Security vulnerabilities fixed
- Syntax validated

## Step 3: Test the Server
Run locally to verify it works:
```bash
npm start
```

You should see:
```
Supabase MCP server running on stdio
```

Press Ctrl+C to stop.

## Step 4: Add to Cursor

Open Cursor and go to **Settings** → **Features** → **MCP**

Add this configuration:
```json
{
  "mcpServers": {
    "supabase-mcp": {
      "command": "node",
      "args": ["/full/path/to/supabase-mcp/index.js"],
      "env": {
        "SUPABASE_URL": "your_project_url",
        "SUPABASE_SERVICE_ROLE_KEY": "your_service_role_key"
      }
    }
  }
}
```

Or in Cursor's UI:
1. Name: `supabase-mcp`
2. Type: `stdio`
3. Command: `node`
4. Arguments: `/full/path/to/supabase-mcp/index.js`
5. Environment:
   - `SUPABASE_URL` = your Supabase URL
   - `SUPABASE_SERVICE_ROLE_KEY` = your service role key

## Step 5: Restart Cursor

After adding the configuration, restart Cursor and you'll be able to:
- List your tables
- Describe table schemas
- View RLS policies
- Execute queries

## Troubleshooting

If it's not working:
1. Check your `.env` variables are correct
2. Verify the path is absolute (use `pwd` to get full path)
3. Test locally with `npm start` first
4. Check Cursor logs for error messages
