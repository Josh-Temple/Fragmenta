import { patternLicense } from './pattern-license';
import { PatternDefinition, PatternKind } from '../types';
import { elasticButton } from './animations/elastic-button';
import { smartSkeleton } from './animations/smart-skeleton';
import { glassTilt } from './animations/glass-tilt';
import { fluidToggle } from './animations/fluid-toggle';
import { glitchText } from './animations/glitch-text';
import { morphFab } from './animations/morph-fab';
import { warmNeoBrutalistEditorial } from './patterns/warm-neo-brutalist-editorial';
import { editorialSplitLayout } from './patterns/editorial-split-layout';

import { practicalPatterns } from './patterns/practical-patterns';
import { plannedBatchAPatterns } from './patterns/planned-batch-a';
import { plannedBatchBPatterns } from './patterns/planned-batch-b';

const originals: Record<string, PatternDefinition> = {
  ...practicalPatterns,
  ...plannedBatchAPatterns,
  ...Object.fromEntries(plannedBatchBPatterns.map((p) => [p.id, p])),
  'elastic-button': elasticButton,
  'smart-skeleton': smartSkeleton,
  'glass-tilt': glassTilt,
  'fluid-toggle': fluidToggle,
  'glitch-text': glitchText,
  'morph-fab': morphFab,
  'warm-neo-brutalist-editorial': warmNeoBrutalistEditorial,
  'editorial-split-layout': editorialSplitLayout,
};

export const definitions: Record<string, PatternDefinition> = Object.fromEntries(Object.entries(originals).map(([id, def]) => [id, {
  ...def,
  generateCode(values: Record<string,number>) {
    const notice = id === 'glass-tilt' ? '/*\n'+patternLicense+'\n*/' : '<!--\n'+patternLicense+'\n-->';
    return def.generateCode(values)+'\n\n'+notice;
  },
  ...(def.generateCodes ? {
    generateCodes(values: Record<string,number>) {
      const out = def.generateCodes!(values);
      return {
        html: out.html + '\n\n<!--\n' + patternLicense + '\n-->',
        tailwind: out.tailwind + '\n\n<!--\n' + patternLicense + '\n-->',
        react: out.react + '\n\n/*\n' + patternLicense + '\n*/',
      };
    },
  } : {}),
}]));

export const patternKindLabels: Record<PatternKind, string> = {
  motion: '動き', interaction: '操作', style: 'スタイル',
  component: '部品', layout: 'レイアウト', 'text-effect': '文字の演出',
};

export const getPatternKind = (definition: PatternDefinition): PatternKind => {
  if (definition.kind) return definition.kind;

  switch (definition.category) {
    case 'button':
    case 'input':
    case 'feedback':
      return 'interaction';
    case 'loader':
      return 'motion';
    case 'text':
      return 'text-effect';
    case 'card':
    case 'navigation':
      return 'component';
    case 'style':
      return 'style';
    case 'layout':
      return 'layout';
    case 'other':
    default:
      return 'motion';
  }
};
