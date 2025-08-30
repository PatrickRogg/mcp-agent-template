import { StreamableHTTPTransport } from '@hono/mcp';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { tools } from '@tools';
import { Hono } from 'hono';

const app = new Hono();

export const mcpServer = new McpServer({
  name: 'mcp-agent',
  version: '0.0.1'
});

app.all('/mcp', async c => {
  const transport = new StreamableHTTPTransport();
  tools.forEach(tool => {
    mcpServer.registerTool(
      tool.name,
      {
        title: tool.title,
        description: tool.description,
        inputSchema: tool.inputSchema,
        outputSchema: tool.outputSchema
      },
      tool.callback
    );
  });
  await mcpServer.connect(transport);
  return transport.handleRequest(c);
});

app.get('/health', c => {
  return c.json({ status: 'ok' });
});

export default {
  port: 7000,
  fetch: app.fetch
};
