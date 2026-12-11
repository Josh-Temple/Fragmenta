import type { PatternKind } from '../types';

// All 12 original planned UI pattern slots have been released into data/definitions.tsx.
// Keep this array typed for future reserved slots.
export interface PlannedPattern {
  id: string;
  title: string;
  description: string;
  kind: PatternKind;
  icon: string;
  tags: readonly string[];
  acceptance: string;
  status: 'planned';
}

export const plannedPatterns: readonly PlannedPattern[] = [];
