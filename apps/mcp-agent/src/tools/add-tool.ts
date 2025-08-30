import { createMcpTool } from '@type/mcp';
import { z } from 'zod/v3';

export const addTool = createMcpTool({
  name: 'add',
  title: 'Add Tool',
  description: 'Add two numbers',
  inputSchema: {
    a: z.number(),
    b: z.number()
  },
  outputSchema: {
    result: z.number()
  },
  callback: async ({ a, b }, extra) => {
    return { result: a + b, content: [{ type: 'text', text: `${a} + ${b} = ${a + b}` }] };
  }
});
