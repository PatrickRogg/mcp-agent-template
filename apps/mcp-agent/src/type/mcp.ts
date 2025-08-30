import { RequestHandlerExtra } from '@modelcontextprotocol/sdk/shared/protocol.js';
import {
  CallToolResult,
  ServerNotification,
  ServerRequest
} from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

// A more direct callback type definition, removing the conditional aspect
export type McpToolCallback<TInputSchema extends z.ZodRawShape> = (
  args: z.objectOutputType<TInputSchema, z.ZodTypeAny>,
  extra: RequestHandlerExtra<ServerRequest, ServerNotification>
) => CallToolResult | Promise<CallToolResult>;

export type McpTool<
  TInputSchema extends z.ZodRawShape,
  TOutputSchema extends z.ZodRawShape
> = {
  name: string;
  title: string;
  description: string;
  inputSchema: TInputSchema;
  outputSchema: TOutputSchema;
  // Utilize the simplified and more direct callback type
  callback: McpToolCallback<TInputSchema>;
};

export const createMcpTool = <
  TInputSchema extends z.ZodRawShape,
  TOutputSchema extends z.ZodRawShape
>(
  tool: McpTool<TInputSchema, TOutputSchema>
): McpTool<TInputSchema, TOutputSchema> => {
  return tool;
};