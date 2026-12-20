#!/usr/bin/env node
/**
 * Fragmenta NEXT — Zero-dependency static code audit CLI
 *
 * Usage:
 *   node scripts/audit-engine.mjs --id modal-dialog-drawer --file ./Modal.tsx --rules ./data/agent-audit-rules.json
 *   node scripts/audit-engine.mjs --self-test --rules ./data/agent-audit-rules.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditCode, extractOpeningTags, runSelfTests, stripComments } from './audit-core.mjs';

export { auditCode, extractOpeningTags, runSelfTests, stripComments };

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--self-test') args.selfTest = true;
    else if (token === '--json') args.json = true;
    else if (token.startsWith('--') && i + 1 < argv.length) {
      args[token.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  const defaultRulesPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data/agent-audit-rules.json');
  const rulesPath = path.resolve(args.rules ?? defaultRulesPath);
  const rulesBundle = JSON.parse(fs.readFileSync(rulesPath, 'utf8'));

  if (args.selfTest) {
    const report = runSelfTests(rulesBundle);
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.passed ? 0 : 1);
  }

  if (!args.id || !args.file) {
    console.error('Usage: node audit-engine.mjs --id <pattern-id> --file <code-file> [--rules <rules.json>] [--json]');
    console.error('   or: node audit-engine.mjs --self-test [--rules <rules.json>]');
    process.exit(2);
  }

  const specs = Array.isArray(rulesBundle) ? rulesBundle : rulesBundle.patterns ?? [];
  const spec = specs.find((item) => item.id === args.id);
  if (!spec) {
    console.error(`No audit rules found for pattern id: ${args.id}`);
    process.exit(2);
  }

  const code = fs.readFileSync(path.resolve(args.file), 'utf8');
  const result = auditCode(spec, code);
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.passed ? 0 : 1);
}
