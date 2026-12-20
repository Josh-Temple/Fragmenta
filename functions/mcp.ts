import { handleMcpRequest, type McpEnv } from '../scripts/mcp-handler.mjs';

interface PagesContext {
  request: Request;
  env: McpEnv;
}

export async function onRequestOptions(context: PagesContext): Promise<Response> {
  return handleMcpRequest(context.request, context.env);
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  return handleMcpRequest(context.request, context.env);
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  return handleMcpRequest(context.request, context.env);
}
