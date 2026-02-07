import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const mcpServer = new McpServer({
  name: "supabase-mcp",
  version: "1.0.0",
});

/* ============== HELPERS ============== */

async function execSql(query) {
  const { data, error } = await supabase.rpc("exec_sql", {
    sql_string: query,
  });
  if (error) throw new Error(`SQL failed: ${error.message}`);
  return data;
}

/* ============== TOOLS ============== */

mcpServer.tool(
  "list_tables",
  "List all public tables in the Supabase database",
  {},
  async () => {
    try {
      const data = await execSql(
        `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY table_name`
      );
      const names = Array.isArray(data) ? data.map((r) => r.table_name) : data;
      return { content: [{ type: "text", text: JSON.stringify(names, null, 2) }] };
    } catch (e) {
      return {
        content: [
          {
            type: "text",
            text: `Could not list tables. Ensure you have run supabase-bootstrap.sql in the Supabase SQL Editor to create the exec_sql RPC. Error: ${e.message}`,
          },
        ],
      };
    }
  }
);

mcpServer.tool(
  "list_skipqq_tables",
  "List only skipqq_* tables (SkipQQ Phase A / skipqq-vibe). Use this when working on the skipqq-vibe project.",
  {},
  async () => {
    try {
      const data = await execSql(
        `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' AND table_name LIKE 'skipqq_%' ORDER BY table_name`
      );
      const names = Array.isArray(data) ? data.map((r) => r.table_name) : data;
      return { content: [{ type: "text", text: JSON.stringify(names, null, 2) }] };
    } catch (e) {
      return {
        content: [
          {
            type: "text",
            text: `Could not list skipqq_ tables. Run supabase-bootstrap.sql and skipqq-vibe docs/supabase_schema_new_project.sql. Error: ${e.message}`,
          },
        ],
      };
    }
  }
);

mcpServer.registerTool(
  "describe_table",
  {
    description: "Describe the schema of a table (e.g. skipqq_profiles, skipqq_articles)",
    inputSchema: {
      table: z.string().describe("Name of the table to describe"),
    },
  },
  async ({ table }) => {
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(table)) {
      return {
        content: [
          {
            type: "text",
            text: "Invalid table name (use only letters, numbers, underscore; e.g. skipqq_profiles, skipqq_articles).",
          },
        ],
      };
    }
    const escaped = table.replace(/'/g, "''");
    try {
      const data = await execSql(
        `SELECT column_name, data_type, is_nullable, column_default FROM information_schema.columns WHERE table_schema = 'public' AND table_name = '${escaped}' ORDER BY ordinal_position`
      );
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    } catch (e) {
      return {
        content: [
          {
            type: "text",
            text: `Could not describe table. Run supabase-bootstrap.sql if you haven't. Error: ${e.message}`,
          },
        ],
      };
    }
  }
);

mcpServer.registerTool(
  "list_rls_policies",
  {
    description: "List Row-Level Security (RLS) policies for a table",
    inputSchema: {
      table: z.string().describe("Name of the table"),
    },
  },
  async ({ table }) => {
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(table)) {
      return {
        content: [
          {
            type: "text",
            text: "Invalid table name (use only letters, numbers, underscore; e.g. skipqq_articles).",
          },
        ],
      };
    }
    const { data, error } = await supabase.rpc("get_rls_policies", {
      table_name: table,
    });
    if (error) {
      return {
        content: [
          {
            type: "text",
            text: `RLS policies not available. Run supabase-bootstrap.sql in the Supabase SQL Editor to create the get_rls_policies RPC. Error: ${error.message}`,
          },
        ],
      };
    }
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

mcpServer.registerTool(
  "execute_query",
  {
    description: "Execute a read-only SQL query (SELECT only) against the database",
    inputSchema: {
      query: z.string().describe("SQL query to execute (SELECT only)"),
    },
  },
  async ({ query }) => {
    try {
      const data = await execSql(query);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    } catch (e) {
      return { content: [{ type: "text", text: `Query failed: ${e.message}` }] };
    }
  }
);

/* ================================== */

async function main() {
  const transport = new StdioServerTransport();
  await mcpServer.connect(transport);
  console.error("Supabase MCP server running on stdio");
}

main().catch(console.error);
