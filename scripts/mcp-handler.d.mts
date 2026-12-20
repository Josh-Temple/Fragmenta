export interface AssetsBinding {
  fetch(input: Request | string): Promise<Response>;
}

export interface McpEnv {
  ASSETS?: AssetsBinding;
}

export const CORS_HEADERS: Record<string, string>;
export const MCP_TOOLS: ReadonlyArray<Record<string, unknown>>;
export function handleMcpRequest(request: Request, env?: McpEnv): Promise<Response>;
