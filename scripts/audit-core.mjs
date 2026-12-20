/**
 * Fragmenta NEXT — Runtime-agnostic zero-dependency static audit core.
 * Safe to import from Node.js CLI/CI AND Cloudflare Pages Functions (Workers).
 */

/**
 * Strip JS/TS/CSS/HTML comments without corrupting URLs like https://...
 * @param {string} source
 * @returns {string}
 */
export function stripComments(source) {
  let out = '';
  let i = 0;
  const len = source.length;
  let quote = null;

  while (i < len) {
    const ch = source[i];
    const next = source[i + 1];

    if (quote) {
      out += ch;
      if (ch === '\\' && i + 1 < len) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch;
      out += ch;
      i += 1;
      continue;
    }

    if (source.startsWith('<!--', i)) {
      const end = source.indexOf('-->', i + 4);
      i = end === -1 ? len : end + 3;
      continue;
    }

    if (ch === '/' && next === '*') {
      const end = source.indexOf('*/', i + 2);
      i = end === -1 ? len : end + 2;
      continue;
    }

    if (ch === '/' && next === '/' && (i === 0 || source[i - 1] !== ':')) {
      const end = source.indexOf('\n', i + 2);
      i = end === -1 ? len : end;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

/**
 * Extract opening HTML/JSX tags (multi-line safe, skips closing tags).
 * @param {string} source
 * @returns {string[]}
 */
export function extractOpeningTags(source) {
  const tags = [];
  const tagRegex = /<([A-Za-z][A-Za-z0-9.:-]*)(\s(?:[^"'<>]|"[^"]*"|'[^']*')*)?\s*\/?>/g;
  let match;
  while ((match = tagRegex.exec(source)) !== null) {
    tags.push(match[0]);
  }
  return tags;
}

function evaluateRule(rule, cleanCode, openingTags) {
  const flags = rule.flags ?? 'm';

  if (rule.check === 'source_must_match') {
    const re = new RegExp(rule.pattern, flags);
    return { passed: re.test(cleanCode) };
  }

  if (rule.check === 'source_must_not_match') {
    const re = new RegExp(rule.pattern, flags);
    const hit = cleanCode.match(re);
    return {
      passed: !hit,
      matched: hit ? hit[0] : undefined,
    };
  }

  if (rule.check === 'tag_attr_combo') {
    const ifRe = new RegExp(rule.if_tag_matches, flags);
    const thenRe = new RegExp(rule.then_tag_must_match, flags);
    for (const tag of openingTags) {
      if (ifRe.test(tag) && !thenRe.test(tag)) {
        return {
          passed: false,
          matched: tag.slice(0, 120).replace(/\s+/g, ' '),
        };
      }
    }
    return { passed: true };
  }

  throw new Error(`Unknown audit check type: ${rule.check}`);
}

/**
 * Run deterministic audit for a fragment rule spec against target source code.
 * @param {any} spec
 * @param {string} code
 */
export function auditCode(spec, code) {
  const cleanCode = stripComments(code);
  const openingTags = extractOpeningTags(cleanCode);
  const violations = [];

  for (const rule of spec.audit?.deterministic ?? []) {
    const res = evaluateRule(rule, cleanCode, openingTags);
    if (!res.passed) {
      violations.push({
        rule_id: rule.rule_id,
        severity: rule.severity ?? 'error',
        source: rule.source ?? 'fragmenta',
        fix_hint: rule.fix_hint,
        ...(res.matched ? { matched: res.matched } : {}),
      });
    }
  }

  const errorCount = violations.filter((v) => v.severity === 'error').length;
  const warnCount = violations.filter((v) => v.severity === 'warn').length;

  return {
    id: spec.id,
    version: spec.version ?? '2.0.0',
    passed: errorCount === 0,
    summary: {
      errors: errorCount,
      warnings: warnCount,
      rules_checked: (spec.audit?.deterministic ?? []).length,
    },
    violations,
    semantic_rubric: spec.audit?.semantic_rubric ?? [],
  };
}

/**
 * Self-test all rule specs against their embedded good/bad fixtures.
 * @param {any} rulesBundle
 */
export function runSelfTests(rulesBundle) {
  const specs = Array.isArray(rulesBundle) ? rulesBundle : rulesBundle.patterns ?? [];
  const failures = [];
  let totalCases = 0;

  for (const spec of specs) {
    const fixtures = spec.fixtures;
    if (!fixtures) continue;

    for (const good of fixtures.good ?? []) {
      totalCases += 1;
      const result = auditCode(spec, good.code);
      if (!result.passed) {
        failures.push({
          id: spec.id,
          fixture: good.name,
          expected: 'PASS (0 errors)',
          actual: result.violations,
        });
      }
    }

    for (const bad of fixtures.bad ?? []) {
      totalCases += 1;
      const result = auditCode(spec, bad.code);
      const hitIds = new Set(result.violations.map((v) => v.rule_id));
      for (const expectedRule of bad.expect_rules ?? []) {
        if (!hitIds.has(expectedRule)) {
          failures.push({
            id: spec.id,
            fixture: bad.name,
            expected: `FAIL containing ${expectedRule}`,
            actual: [...hitIds],
          });
        }
      }
    }
  }

  return {
    passed: failures.length === 0,
    patterns_tested: specs.length,
    cases_tested: totalCases,
    failures,
  };
}
