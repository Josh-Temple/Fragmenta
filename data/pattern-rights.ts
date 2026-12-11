import { practicalExamples } from './patterns/practical-patterns';
import { plannedBatchAExamples } from './patterns/planned-batch-a';
import { plannedBatchBRights } from './patterns/planned-batch-b-meta';

/**
 * Rights inventory for all entries in data/definitions.tsx.
 *
 * These are review findings, NOT copyright grants. Changing an entry to
 * CONFIRMED must be coupled with a legally reviewed, complete, ID-scoped
 * operative license and copy UX. Do not infer rights from commit authorship.
 */
export type PatternRightsStatus = 'CONFIRMED' | 'UNCLEAR' | 'EXCLUDED';

export interface PatternRightsRecord {
  status: PatternRightsStatus;
  grantActive: boolean;
  sourcePath: string;
  outputFormat: string;
  dependencyNote: string;
  sampleTextNote: string;
}

export const patternRights: Record<string, PatternRightsRecord> = {
  ...Object.fromEntries(practicalExamples.map(example => [example.id, {
    status: 'CONFIRMED' as const, grantActive: true,
    sourcePath: 'data/patterns/practical-patterns.tsx', outputFormat: 'HTML + native nested CSS',
    dependencyNote: 'Written during the ten-pattern addition; no imported template, remote asset, or runtime script.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  }])),
  ...Object.fromEntries(plannedBatchAExamples.map(example => [example.id, {
    status: 'CONFIRMED' as const, grantActive: true,
    sourcePath: 'data/patterns/planned-batch-a.tsx', outputFormat: 'HTML + native nested CSS + inline JS (plus Tailwind / React variants)',
    dependencyNote: 'Written for Fragmenta v2 batch A; no imported template, remote asset, or third-party runtime library.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  }])),
  ...plannedBatchBRights,
  'elastic-button': {
    status: 'CONFIRMED', grantActive: true,
    sourcePath: 'data/animations/elastic-button.tsx', outputFormat: 'HTML + CSS',
    dependencyNote: 'System fonts; no remote asset in generated output.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'smart-skeleton': {
    status: 'CONFIRMED', grantActive: true,
    sourcePath: 'data/animations/smart-skeleton.tsx', outputFormat: 'HTML + CSS',
    dependencyNote: 'Native checkbox; no remote library in generated output.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'glass-tilt': {
    status: 'CONFIRMED', grantActive: true,
    sourcePath: 'data/animations/glass-tilt.tsx', outputFormat: 'React JSX + CSS',
    dependencyNote: 'Requires React and JSX build; React has a separate third-party license.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'fluid-toggle': {
    status: 'CONFIRMED', grantActive: true,
    sourcePath: 'data/animations/fluid-toggle.tsx', outputFormat: 'HTML + CSS',
    dependencyNote: 'Native checkbox; no remote library in generated output.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'glitch-text': {
    status: 'CONFIRMED', grantActive: true,
    sourcePath: 'data/animations/glitch-text.tsx', outputFormat: 'HTML + CSS',
    dependencyNote: 'CSS and native pause checkbox; no remote library in generated output.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'morph-fab': {
    status: 'CONFIRMED', grantActive: true,
    sourcePath: 'data/animations/morph-fab.tsx', outputFormat: 'HTML + CSS + JavaScript',
    dependencyNote: 'Inline JavaScript; no remote library in generated output.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'warm-neo-brutalist-editorial': {
    status: 'CONFIRMED', grantActive: true,
    sourcePath: 'data/patterns/warm-neo-brutalist-editorial.tsx', outputFormat: 'HTML + CSS',
    dependencyNote: 'System font stack; no remote image or font in generated output.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'editorial-split-layout': {
    status: 'CONFIRMED', grantActive: true,
    sourcePath: 'data/patterns/editorial-split-layout.tsx', outputFormat: 'HTML + CSS',
    dependencyNote: 'System font stack; no remote image or font in generated output.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
};
