/**
 * Fragmenta NEXT — Stateless Streamable HTTP MCP Handler (Phase 3)
 *
 * Exposes exactly 3 tools backed by static assets via Cloudflare Pages `env.ASSETS`:
 *   1. search_fragments(query, category?, limit?)
 *   2. get_fragment_spec(id, format?)
 *   3. audit_fragment_code(id, code)
 */

import { auditCode } from './audit-core.mjs';

const SERVER_INFO = {
  name: 'fragmenta-next',
  version: '1.0.0',
};

const DEFAULT_PROTOCOL_VERSION = '2025-03-26';

export const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
};

export const MCP_TOOLS = [
  {
    name: 'search_fragments',
    description:
      'Search Fragmenta NEXT UI patterns, design styles, and 3-axis visual composition guides. Returns concise top matches (id, kind, title, 1-line summary, has_audit) to save tokens.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Intent keywords, component name, style name, or visual concept (Japanese or English).',
        },
        category: {
          type: 'string',
          description: 'Optional filter by kind (ui-pattern, design-style, composition, camera-angle, pose-gesture) or category.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 10,
          default: 5,
          description: 'Maximum results to return (default 5, max 10).',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_fragment_spec',
    description:
      'Fetch the full implementation specification, AI prompt blocks, Bad/Good rules, reference code, and audit rules for a Fragmenta NEXT item by ID.',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Canonical Fragmenta ID from search_fragments (e.g. "modal-dialog-drawer", "style-swiss", "comp-C-001").',
        },
        format: {
          type: 'string',
          enum: ['tailwind', 'html', 'react', 'all'],
          default: 'tailwind',
          description: 'Preferred reference code/token format (default "tailwind").',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'audit_fragment_code',
    description:
      'Run deterministic accessibility, 360px mobile durability, and design-style token checks on generated HTML/Tailwind/React code against a Fragmenta NEXT pattern or style ID.',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Canonical Fragmenta ID with audit rules (e.g. "modal-dialog-drawer", "command-palette", "style-swiss").',
        },
        code: {
          type: 'string',
          description: 'Generated HTML, Tailwind, or React TSX source code to audit.',
        },
      },
      required: ['id', 'code'],
    },
  },
];

const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,80}$/;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

function rpcResult(id, result) {
  return { jsonrpc: '2.0', id, result };
}

function rpcError(id, code, message, data) {
  return {
    jsonrpc: '2.0',
    id: id ?? null,
    error: { code, message, ...(data !== undefined ? { data } : {}) },
  };
}

function toolTextResult(payload, isError = false) {
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(payload, null, 2),
      },
    ],
    ...(isError ? { isError: true } : {}),
  };
}

async function fetchJsonAsset(assets, requestUrl, assetPath) {
  if (!assets || typeof assets.fetch !== 'function') {
    throw new Error('Static ASSETS binding is unavailable');
  }
  const url = new URL(assetPath, requestUrl);
  const res = await assets.fetch(new Request(url.toString(), { method: 'GET' }));
  if (!res.ok) return null;
  return res.json();
}

function scoreCatalogItem(item, tokens) {
  const idLower = (item.id ?? '').toLowerCase();
  const titleLower = (item.title ?? '').toLowerCase();
  const summaryLower = (item.summary ?? '').toLowerCase();
  const categoryLower = `${item.kind ?? ''} ${item.category ?? ''}`.toLowerCase();
  const tagsLower = (item.tags ?? []).join(' ').toLowerCase();

  let score = 0;
  for (const tok of tokens) {
    if (idLower === tok) score += 20;
    else if (idLower.includes(tok)) score += 10;
    if (titleLower.includes(tok)) score += 8;
    if (tagsLower.includes(tok)) score += 6;
    if (categoryLower.includes(tok)) score += 4;
    if (summaryLower.includes(tok)) score += 3;
  }
  if (score > 0 && item.has_audit) score += 1;
  return score;
}

async function handleToolCall(name, args, assets, requestUrl) {
  if (name === 'search_fragments') {
    const query = String(args?.query ?? '').trim();
    if (!query) return toolTextResult({ error: 'query is required' }, true);

    const catalogDoc = await fetchJsonAsset(assets, requestUrl, '/api/v1/catalog.json');
    if (!catalogDoc?.items) {
      return toolTextResult({ error: 'Catalog asset not found' }, true);
    }

    const categoryFilter = args?.category ? String(args.category).trim().toLowerCase() : '';
    const limit = Math.min(Math.max(Number(args?.limit ?? 5) || 5, 1), 10);
    const tokens = query
      .toLowerCase()
      .split(/[\s,/・、]+/)
      .filter(Boolean);

    const filtered = categoryFilter
      ? catalogDoc.items.filter((item) =>
          (item.kind ?? '').toLowerCase() === categoryFilter ||
          (item.category ?? '').toLowerCase().includes(categoryFilter),
        )
      : catalogDoc.items;

    const ranked = filtered
      .map((item) => ({ item, score: scoreCatalogItem(item, tokens) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(({ item }) => ({
        id: item.id,
        kind: item.kind,
        title: item.title,
        summary: item.summary,
        spec_url: item.spec_url,
        has_audit: Boolean(item.has_audit),
      }));

    return toolTextResult({
      query,
      total_matches: ranked.length,
      results: ranked,
    });
  }

  if (name === 'get_fragment_spec') {
    const id = String(args?.id ?? '').trim();
    if (!SAFE_ID_RE.test(id)) {
      return toolTextResult({ error: `Invalid fragment id: ${id}` }, true);
    }
    const spec = await fetchJsonAsset(assets, requestUrl, `/api/v1/fragments/${id}.json`);
    if (!spec) {
      return toolTextResult({ error: `Fragment not found: ${id}` }, true);
    }

    const format = String(args?.format ?? 'tailwind');
    const out = {
      id: spec.id,
      kind: spec.kind,
      title: spec.title,
      summary: spec.summary,
      category: spec.category,
      license: spec.license,
      ...(spec.whyItWorks ? { whyItWorks: spec.whyItWorks } : {}),
      ...(spec.comparison ? { comparison: spec.comparison } : {}),
      ...(spec.pitfalls?.length ? { pitfalls: spec.pitfalls } : {}),
      ...(spec.brief ? { brief: spec.brief } : {}),
      ...(spec.prompt ? { prompt: spec.prompt } : {}),
      ...(spec.aiPrompt ? { aiPrompt: spec.aiPrompt } : {}),
      ...(spec.audit ? { audit: spec.audit } : {}),
    };

    if (spec.codes) {
      if (format === 'all') out.codes = spec.codes;
      else out.code = spec.codes[format] ?? spec.codes.tailwind ?? spec.codes.html ?? Object.values(spec.codes)[0];
    }
    if (spec.tokens) {
      if (format === 'all') out.tokens = spec.tokens;
      else out.tokens = { [format]: spec.tokens[format] ?? spec.tokens.tailwind ?? spec.tokens.css };
    }

    return toolTextResult(out);
  }

  if (name === 'audit_fragment_code') {
    const id = String(args?.id ?? '').trim();
    const code = typeof args?.code === 'string' ? args.code : '';
    if (!SAFE_ID_RE.test(id)) {
      return toolTextResult({ error: `Invalid fragment id: ${id}` }, true);
    }
    if (!code.trim()) {
      return toolTextResult({ error: 'code is required and must be non-empty' }, true);
    }

    const spec = await fetchJsonAsset(assets, requestUrl, `/api/v1/fragments/${id}.json`);
    if (!spec) {
      return toolTextResult({ error: `Fragment not found: ${id}` }, true);
    }
    if (!spec.audit) {
      return toolTextResult({
        id: spec.id,
        passed: true,
        note: 'No deterministic audit rules are registered for this fragment yet.',
        summary: { errors: 0, warnings: 0, rules_checked: 0 },
        violations: [],
        semantic_rubric: [],
      });
    }

    const result = auditCode(spec, code);
    return toolTextResult(result);
  }

  return null;
}

async function processRpcMessage(msg, assets, requestUrl) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return rpcError(msg?.id, -32600, 'Invalid Request');
  }

  // Notifications have no id and expect no JSON-RPC body
  const isNotification = msg.id === undefined;

  if (msg.method === 'initialize') {
    const protocolVersion = typeof msg.params?.protocolVersion === 'string'
      ? msg.params.protocolVersion
      : DEFAULT_PROTOCOL_VERSION;
    return rpcResult(msg.id, {
      protocolVersion,
      capabilities: { tools: {} },
      serverInfo: SERVER_INFO,
    });
  }

  if (msg.method === 'notifications/initialized') {
    return isNotification ? null : rpcResult(msg.id, {});
  }

  if (msg.method === 'ping') {
    return rpcResult(msg.id, {});
  }

  if (msg.method === 'tools/list') {
    return rpcResult(msg.id, { tools: MCP_TOOLS });
  }

  if (msg.method === 'tools/call') {
    const toolName = msg.params?.name;
    const toolArgs = msg.params?.arguments ?? {};
    try {
      const result = await handleToolCall(toolName, toolArgs, assets, requestUrl);
      if (result === null) {
        return rpcError(msg.id, -32602, `Unknown tool: ${toolName}`);
      }
      return rpcResult(msg.id, result);
    } catch (err) {
      return rpcError(msg.id, -32603, err instanceof Error ? err.message : 'Internal tool error');
    }
  }

  if (isNotification) return null;
  return rpcError(msg.id, -32601, `Method not found: ${msg.method}`);
}

export async function handleMcpRequest(request, env = {}) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === 'GET') {
    return jsonResponse({
      server: SERVER_INFO,
      protocol: 'mcp-streamable-http',
      protocolVersion: DEFAULT_PROTOCOL_VERSION,
      endpoint: '/mcp',
      tools: MCP_TOOLS.map((t) => t.name),
    });
  }

  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method Not Allowed' }, 405);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse(rpcError(null, -32700, 'Parse error'), 400);
  }

  const assets = env?.ASSETS;

  if (Array.isArray(payload)) {
    if (payload.length === 0) {
      return jsonResponse(rpcError(null, -32600, 'Invalid Request'), 400);
    }
    const responses = [];
    for (const msg of payload) {
      const res = await processRpcMessage(msg, assets, request.url);
      if (res !== null) responses.push(res);
    }
    if (responses.length === 0) {
      return new Response(null, { status: 202, headers: CORS_HEADERS });
    }
    return jsonResponse(responses, 200);
  }

  const response = await processRpcMessage(payload, assets, request.url);
  if (response === null) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }
  return jsonResponse(response, 200);
}
