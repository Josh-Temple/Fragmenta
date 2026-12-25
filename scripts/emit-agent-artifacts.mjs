#!/usr/bin/env node
/**
 * Fragmenta NEXT — Build-time Agent Artifacts Emitter (Phase 1 + 2)
 *
 * Runs after `atlas/build.cjs` so it preserves existing `dist/llms.txt` and
 * `dist/_headers` checks (`check-atlas.mjs`, `browser-smoke.mjs`) while adding:
 *   - dist/api/v1/catalog.json
 *   - dist/api/v1/fragments/{id}.json
 *   - dist/p/{id}.md
 *   - dist/llms.txt (appends Agent Spec Index section without breaking existing lines)
 *   - dist/_headers (appends CORS & MIME rules for /api/v1/* and /p/*.md)
 *   - dist/_routes.json (limits Cloudflare Pages Functions strictly to /mcp)
 *   - dist/skills/fragmenta-next/{SKILL.md, references/catalog.json, references/audit-rules.json, scripts/audit.mjs}
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);

function parseArgs(argv) {
  const args = { repo: process.cwd(), out: 'dist', skillOut: null, jsonOnly: false };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--json-only') args.jsonOnly = true;
    else if (token === '--repo' && argv[i + 1]) args.repo = argv[++i];
    else if (token === '--out' && argv[i + 1]) args.out = argv[++i];
    else if (token === '--skill-out' && argv[i + 1]) args.skillOut = argv[++i];
  }
  return args;
}

function writeFile(targetPath, content) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, content, 'utf8');
}

function readJsonIfExists(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function defaultParams(params = []) {
  return Object.fromEntries(params.map((p) => [p.key, p.default]));
}

function loadCanonicalSources(repoRoot, jsonOnly) {
  const auditBundle = readJsonIfExists(path.join(repoRoot, 'data/agent-audit-rules.json'), { patterns: [] });
  const auditById = new Map((auditBundle.patterns ?? []).map((p) => [p.id, p]));

  const compositions = readJsonIfExists(path.join(repoRoot, 'data/composition-guides.json'), { guides: [] });
  const angles = readJsonIfExists(path.join(repoRoot, 'data/camera-angles.json'), { guides: [] });
  const poses = readJsonIfExists(path.join(repoRoot, 'data/pose-guides.json'), { guides: [] });

  let uiPatterns = [];
  let designStyles = [];

  if (!jsonOnly) {
    const loadDataPath = path.join(repoRoot, 'scripts/load-data.cjs');
    if (fs.existsSync(loadDataPath)) {
      const { load } = require(loadDataPath);
      const { definitions } = load('data/definitions.tsx');
      const { patternSelectionBrief } = load('data/pattern-selection.ts');
      const { designStyles: styles } = load('data/design-styles.ts');
      const { getDesignStyleAiPrompt, createStyleTokenBundle } = load('data/design-style-ai-prompts.ts');
      const { styleSelectionBrief } = load('data/design-style-guidance.ts');

      uiPatterns = Object.values(definitions).map((def) => {
        const vals = defaultParams(def.params);
        const codes = typeof def.generateCodes === 'function'
          ? def.generateCodes(vals)
          : { html: def.generateCode(vals) };
        const auditSpec = auditById.get(def.id);
        return {
          id: def.id,
          kind: 'ui-pattern',
          title: def.title,
          summary: def.description,
          category: def.category,
          tags: [def.category, def.kind].filter(Boolean),
          license: 'MIT',
          prompt: typeof def.generatePrompt === 'function' ? def.generatePrompt(vals) : '',
          brief: typeof patternSelectionBrief === 'function' ? patternSelectionBrief(def.id) : '',
          codes,
          audit: auditSpec?.audit ?? null,
        };
      });

      designStyles = (styles ?? []).map((style) => {
        const aiSpec = getDesignStyleAiPrompt(style);
        const tokenBundle = createStyleTokenBundle(style);
        const avoidTokens = aiSpec?.avoidTokens ?? [];
        const generatedStyleRules = avoidTokens.slice(0, 6).map((token, idx) => ({
          rule_id: `style-${style.id}-avoid-${idx + 1}`,
          severity: 'warn',
          source: 'design_style_avoid_tokens',
          check: 'source_must_not_match',
          pattern: token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
          fix_hint: `Avoid "${token}" when implementing the ${style.name} style.`,
        }));

        return {
          id: `style-${style.id}`,
          kind: 'design-style',
          title: style.ja ? `${style.name} (${style.ja})` : style.name,
          summary: style.summary ?? '',
          category: style.group ?? 'design-style',
          tags: [...(aiSpec?.primaryTokens ?? [])],
          license: 'MIT',
          prompt: aiSpec?.uiPromptJa ?? '',
          aiPrompt: aiSpec ?? null,
          brief: typeof styleSelectionBrief === 'function' ? styleSelectionBrief(style) : '',
          tokens: tokenBundle,
          audit: generatedStyleRules.length
            ? { deterministic: generatedStyleRules, semantic_rubric: [...(aiSpec?.guardHints ?? [])] }
            : null,
        };
      });
    }
  }

  const normalizeAtlas = (list, kind, prefix) =>
    (list ?? []).map((entry) => ({
      id: `${prefix}${entry.id}`,
      kind,
      title: entry.titleJa && entry.titleEn ? `${entry.titleJa} (${entry.titleEn})` : (entry.titleJa ?? entry.titleEn ?? entry.id),
      summary: entry.definition ?? entry.whyItWorks ?? '',
      category: entry.categoryId ?? kind,
      tags: entry.aliases ?? [],
      license: 'MIT',
      whyItWorks: entry.whyItWorks ?? '',
      comparison: entry.changed ? { changed: entry.changed, example: entry.example, contrast: entry.contrast } : null,
      pitfalls: entry.pitfalls ?? [],
      prompt: entry.aiInstruction ?? '',
      aiPrompt: entry.aiPromptSpec ?? null,
      audit: null,
    }));

  const atlasItems = [
    ...normalizeAtlas(compositions.guides, 'composition', 'comp-'),
    ...normalizeAtlas(angles.guides ?? angles.angles ?? angles.items, 'camera-angle', 'angle-'),
    ...normalizeAtlas(poses.guides ?? poses.poses ?? poses.items, 'pose-gesture', 'pose-'),
  ];

  const emittedIds = new Set([...uiPatterns, ...designStyles, ...atlasItems].map((x) => x.id));
  const auditPacks = (auditBundle.patterns ?? [])
    .filter((p) => !emittedIds.has(p.id) && p.audit)
    .map((p) => ({
      id: p.id,
      kind: 'audit-pack',
      title: p.title ?? p.id,
      summary: p.summary ?? '',
      category: p.category ?? 'audit-pack',
      tags: p.tags ?? ['audit'],
      license: 'MIT',
      prompt: '',
      brief: '',
      audit: p.audit,
    }));

  return {
    auditBundle,
    fragments: [...uiPatterns, ...designStyles, ...atlasItems, ...auditPacks],
  };
}

function renderFragmentMarkdown(item) {
  const lines = [
    '---',
    `id: ${item.id}`,
    `kind: ${item.kind}`,
    `category: ${item.category}`,
    `license: ${item.license}`,
    `has_audit: ${Boolean(item.audit)}`,
    '---',
    '',
    `# ${item.title}`,
    '',
    item.summary,
    '',
  ];

  if (item.whyItWorks) {
    lines.push('## Why It Works', '', item.whyItWorks, '');
  }
  if (item.comparison) {
    lines.push(
      '## 1-Variable Comparison',
      '',
      `- **Changed**: ${item.comparison.changed}`,
      `- **Good / Applied**: ${item.comparison.example}`,
      `- **Contrast / Baseline**: ${item.comparison.contrast}`,
      '',
    );
  }
  if ((item.pitfalls ?? []).length) {
    lines.push('## Pitfalls to Avoid', '', ...item.pitfalls.map((p) => `- ${p}`), '');
  }
  if (item.brief) {
    lines.push('## Selection Brief', '', typeof item.brief === 'string' ? item.brief : JSON.stringify(item.brief, null, 2), '');
  }
  if (item.prompt) {
    lines.push('## Implementation Spec / AI Prompt', '', item.prompt, '');
  }
  if (item.aiPrompt) {
    lines.push('## Structured AI Prompt Vocabulary', '', '```json', JSON.stringify(item.aiPrompt, null, 2), '```', '');
  }
  if (item.tokens?.tailwind) {
    lines.push('## Design Tokens (Tailwind v4 @theme)', '', '```css', item.tokens.tailwind.trim(), '```', '');
  }
  if (item.codes?.tailwind || item.codes?.html) {
    const body = item.codes.tailwind ?? item.codes.html;
    lines.push('## Reference Code (Tailwind / HTML)', '', '```html', body.trim(), '```', '');
  }
  if (item.audit) {
    lines.push('## Automated Audit Rules', '');
    for (const r of item.audit.deterministic ?? []) {
      lines.push(`- \`${r.rule_id}\` (${r.severity}): ${r.fix_hint}`);
    }
    if ((item.audit.semantic_rubric ?? []).length) {
      lines.push('', '### Self-Review Rubric', '');
      for (const s of item.audit.semantic_rubric) lines.push(`- ${s}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

function renderAgentLlmsSection(catalog) {
  const byKind = (kind) => catalog.filter((x) => x.kind === kind);
  const clip = (text, max = 72) => (text.length > max ? `${text.slice(0, max)}…` : text);
  const section = (heading, items) => {
    if (!items.length) return [];
    return [
      `### ${heading}`,
      ...items.map((x) => `- [${x.id}](/p/${x.id}.md): ${x.title} | ${clip(x.summary)}${x.has_audit ? ' [audit]' : ''}`),
      '',
    ];
  };

  return [
    '## Coding Agent Endpoints & Pure Markdown Specs',
    '- Agent Catalog JSON: /api/v1/catalog.json',
    '- Individual Pure Markdown Spec: /p/{id}.md',
    '- Individual Multi-Format JSON + Audit Rules: /api/v1/fragments/{id}.json',
    '- Portable Agent Skill: /skills/fragmenta-next/SKILL.md',
    '- Remote MCP (Streamable HTTP): /mcp',
    '',
    ...section('UI Patterns (v2)', byKind('ui-pattern')),
    ...section('Cross-Cutting Audit Packs', byKind('audit-pack')),
    ...section('Design Styles (v2)', byKind('design-style')),
    ...section('Composition, Camera & Pose Atlas', [
      ...byKind('composition'),
      ...byKind('camera-angle'),
      ...byKind('pose-gesture'),
    ]),
  ].join('\n');
}

function renderSkillMd() {
  return [
    '---',
    'name: fragmenta-next',
    'description: Implement accessible, 360px-safe UI patterns and design styles using Fragmenta NEXT specs and deterministic local code auditing.',
    '---',
    '',
    '# Fragmenta NEXT Coding Workflow',
    '',
    'Follow these 3 steps whenever implementing UI components, layouts, or visual styles:',
    '',
    '1. **Lookup**: Match the requested UI component or style against `references/catalog.json` to find its canonical `id`.',
    '2. **Fetch Spec**: Read `https://fragmenta-next.pages.dev/p/{id}.md` (or `/api/v1/fragments/{id}.json` for React TSX / HTML variants) and follow its 5-block prompt and Bad/Good constraints.',
    '3. **Auto-Audit (Offline)**: Run `node scripts/audit.mjs --id {id} --file <target-file> --rules references/audit-rules.json` and fix all `severity: "error"` violations before presenting code to the user. Review any `semantic_rubric` items manually.',
    '',
  ].join('\n');
}

export function emitAll({ repoRoot, outDir, skillDir, jsonOnly }) {
  const { auditBundle, fragments } = loadCanonicalSources(repoRoot, jsonOnly);

  const catalog = fragments.map((f) => ({
    id: f.id,
    kind: f.kind,
    title: f.title,
    summary: f.summary,
    category: f.category,
    tags: f.tags,
    spec_url: `/p/${f.id}.md`,
    json_url: `/api/v1/fragments/${f.id}.json`,
    has_audit: Boolean(f.audit),
  }));

  writeFile(path.join(outDir, 'api/v1/catalog.json'), JSON.stringify({
    schemaVersion: 1,
    count: catalog.length,
    items: catalog,
  }, null, 2) + '\n');

  for (const item of fragments) {
    writeFile(path.join(outDir, `p/${item.id}.md`), renderFragmentMarkdown(item));
    writeFile(path.join(outDir, `api/v1/fragments/${item.id}.json`), JSON.stringify(item, null, 2) + '\n');
  }

  // Append Agent Spec Index to dist/llms.txt while preserving existing lines required by CI
  const llmsPath = path.join(outDir, 'llms.txt');
  const existingLlms = fs.existsSync(llmsPath)
    ? fs.readFileSync(llmsPath, 'utf8').trimEnd()
    : '# Fragmenta';
  const marker = '## Coding Agent Endpoints & Pure Markdown Specs';
  const baseLlms = existingLlms.includes(marker)
    ? existingLlms.slice(0, existingLlms.indexOf(marker)).trimEnd()
    : existingLlms;
  writeFile(llmsPath, `${baseLlms}\n\n${renderAgentLlmsSection(catalog)}`);

  // Append CORS & MIME headers for agent endpoints to dist/_headers if present
  const headersPath = path.join(outDir, '_headers');
  if (fs.existsSync(headersPath)) {
    const existingHeaders = fs.readFileSync(headersPath, 'utf8');
    if (!existingHeaders.includes('/api/v1/*')) {
      writeFile(
        headersPath,
        `${existingHeaders.trimEnd()}\n/api/v1/*\n  Access-Control-Allow-Origin: *\n  Content-Type: application/json; charset=utf-8\n  Cache-Control: public, max-age=0, must-revalidate\n/p/*.md\n  Access-Control-Allow-Origin: *\n  Content-Type: text/markdown; charset=utf-8\n  Cache-Control: public, max-age=0, must-revalidate\n`,
      );
    }
  }

  // Ensure Cloudflare Pages Functions only execute on /mcp, preserving free-tier quota
  writeFile(path.join(outDir, '_routes.json'), JSON.stringify({
    version: 1,
    include: ['/mcp'],
    exclude: [],
  }, null, 2) + '\n');

  // Emit portable, offline-auditable Skill package into dist/skills/fragmenta-next (and optional --skill-out)
  const targetSkillDir = skillDir ?? path.join(outDir, 'skills/fragmenta-next');
  writeFile(path.join(targetSkillDir, 'SKILL.md'), renderSkillMd());
  writeFile(path.join(targetSkillDir, 'references/catalog.json'), JSON.stringify({ schemaVersion: 1, items: catalog }, null, 2) + '\n');
  writeFile(path.join(targetSkillDir, 'references/audit-rules.json'), JSON.stringify(auditBundle, null, 2) + '\n');

  const auditCoreSrc = path.join(repoRoot, 'scripts/audit-core.mjs');
  if (fs.existsSync(auditCoreSrc)) {
    writeFile(path.join(targetSkillDir, 'scripts/audit-core.mjs'), fs.readFileSync(auditCoreSrc, 'utf8'));
  }
  const auditEngineSrc = path.join(repoRoot, 'scripts/audit-engine.mjs');
  if (fs.existsSync(auditEngineSrc)) {
    writeFile(path.join(targetSkillDir, 'scripts/audit.mjs'), fs.readFileSync(auditEngineSrc, 'utf8'));
  }

  return {
    totalFragments: fragments.length,
    auditedPatterns: catalog.filter((c) => c.has_audit).length,
    outDir,
    skillDir: targetSkillDir,
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  const repoRoot = path.resolve(args.repo);
  const summary = emitAll({
    repoRoot,
    outDir: path.resolve(repoRoot, args.out),
    skillDir: args.skillOut ? path.resolve(args.skillOut) : null,
    jsonOnly: args.jsonOnly,
  });
  console.log(`Emitted ${summary.totalFragments} agent specs (${summary.auditedPatterns} with audit rules) -> ${summary.outDir}`);
}
