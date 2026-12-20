export interface AuditViolation {
  rule_id: string;
  severity: string;
  source: string;
  fix_hint: string;
  matched?: string;
}

export interface AuditResult {
  id: string;
  version: string;
  passed: boolean;
  summary: {
    errors: number;
    warnings: number;
    rules_checked: number;
  };
  violations: AuditViolation[];
  semantic_rubric: string[];
}

export function stripComments(source: string): string;
export function extractOpeningTags(source: string): string[];
export function auditCode(spec: Record<string, unknown>, code: string): AuditResult;
export function runSelfTests(rulesBundle: unknown): {
  passed: boolean;
  patterns_tested: number;
  cases_tested: number;
  failures: unknown[];
};
