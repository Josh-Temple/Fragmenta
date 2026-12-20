#!/usr/bin/env node
/**
 * Fragmenta NEXT — End-to-end tests for Stateless MCP handler (functions/mcp.ts -> scripts/mcp-handler.mjs)
 * Uses a local mock ASSETS binding backed by the built `dist/` directory.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { handleMcpRequest } from './mcp-handler.mjs';

const distDir = path.resolve(process.argv[2] ?? 'dist');

const mockEnv = {
  ASSETS: {
    async fetch(input) {
      const url = new URL(typeof input === 'string' ? input : input.url);
      const target = path.join(distDir, url.pathname.replace(/^\/+/, ''));
      if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
        return new Response('Not Found', { status: 404 });
      }
      const body = fs.readFileSync(target, 'utf8');
      return new Response(body, {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    },
  },
};

async function rpc(body) {
  const req = new Request('https://fragmenta-next.pages.dev/mcp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const res = await handleMcpRequest(req, mockEnv);
  return { status: res.status, headers: res.headers, json: res.status === 202 ? null : await res.json() };
}

async function run() {
  // 1. OPTIONS CORS preflight
  const optRes = await handleMcpRequest(new Request('https://fragmenta-next.pages.dev/mcp', { method: 'OPTIONS' }), mockEnv);
  assert.equal(optRes.status, 204);
  assert.equal(optRes.headers.get('Access-Control-Allow-Origin'), '*');

  // 2. GET discovery metadata
  const getRes = await handleMcpRequest(new Request('https://fragmenta-next.pages.dev/mcp', { method: 'GET' }), mockEnv);
  assert.equal(getRes.status, 200);
  const getBody = await getRes.json();
  assert.deepEqual(getBody.tools, ['search_fragments', 'get_fragment_spec', 'audit_fragment_code']);

  // 3. initialize & notifications/initialized
  const initRes = await rpc({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } });
  assert.equal(initRes.status, 200);
  assert.equal(initRes.json.result.serverInfo.name, 'fragmenta-next');

  const notifRes = await rpc({ jsonrpc: '2.0', method: 'notifications/initialized' });
  assert.equal(notifRes.status, 202);

  // 4. tools/list
  const listRes = await rpc({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.equal(listRes.json.result.tools.length, 3);

  // 5. search_fragments
  const searchRes = await rpc({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: { name: 'search_fragments', arguments: { query: 'Rule of Thirds', limit: 3 } },
  });
  const searchPayload = JSON.parse(searchRes.json.result.content[0].text);
  assert(searchPayload.results.some((r) => r.id === 'comp-C-001'), 'Expected comp-C-001 in search results');

  // 6. get_fragment_spec
  const specRes = await rpc({
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: { name: 'get_fragment_spec', arguments: { id: 'comp-C-001' } },
  });
  const specPayload = JSON.parse(specRes.json.result.content[0].text);
  assert.equal(specPayload.id, 'comp-C-001');

  // 7. Path traversal rejection
  const badIdRes = await rpc({
    jsonrpc: '2.0',
    id: 5,
    method: 'tools/call',
    params: { name: 'get_fragment_spec', arguments: { id: '../secret' } },
  });
  assert.equal(badIdRes.json.result.isError, true);

  // 8. audit_fragment_code (if modal-dialog-drawer is present in dist)
  const modalPath = path.join(distDir, 'api/v1/fragments/modal-dialog-drawer.json');
  if (fs.existsSync(modalPath)) {
    const goodAudit = await rpc({
      jsonrpc: '2.0',
      id: 6,
      method: 'tools/call',
      params: {
        name: 'audit_fragment_code',
        arguments: {
          id: 'modal-dialog-drawer',
          code: '<dialog aria-label="Confirm" className="w-full max-w-md"><button>OK</button></dialog>',
        },
      },
    });
    const goodPayload = JSON.parse(goodAudit.json.result.content[0].text);
    assert.equal(goodPayload.passed, true, 'Good modal code must PASS via MCP audit');

    const badAudit = await rpc({
      jsonrpc: '2.0',
      id: 7,
      method: 'tools/call',
      params: {
        name: 'audit_fragment_code',
        arguments: {
          id: 'modal-dialog-drawer',
          code: '<div className="w-[480px]"><button className="outline-none">OK</button></div>',
        },
      },
    });
    const badPayload = JSON.parse(badAudit.json.result.content[0].text);
    assert.equal(badPayload.passed, false, 'Bad modal code must FAIL via MCP audit');
    assert(badPayload.violations.some((v) => v.rule_id === 'mobile-360-no-fixed-width'));
  }

  console.log('PASS MCP handler end-to-end tests (OPTIONS, GET, initialize, tools/list, search, spec, traversal guard, audit)');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
