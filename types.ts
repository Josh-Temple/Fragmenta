import React from 'react';

export type ParamType = 'number' | 'color';

export type PatternViewport = 'mobile' | 'tablet' | 'desktop';
export type PatternTheme = 'light' | 'dark';
export type PatternCodeFormat = 'html' | 'tailwind' | 'react';

export interface PatternStateOption {
  id: string;
  label: string;
}

export interface PatternComparison {
  changedElement: string;
  badLabel?: string;
  goodLabel?: string;
  badReason: string;
  goodReason: string;
}

export interface PatternVerification {
  contrastAA: boolean;
  keyboardTested: boolean;
  touchTarget44: boolean;
  reducedMotion: boolean;
  responsive360: boolean;
  zeroDepsHtml: boolean;
  bilingualTested?: boolean;
  verifiedDate: string;
}

export interface PatternPreviewProps {
  values: Record<string, number>;
  paused?: boolean;
  theme?: PatternTheme;
  state?: string;
  compare?: 'good' | 'bad';
  xray?: boolean;
}

export type PatternKind =
  | 'motion'
  | 'interaction'
  | 'style'
  | 'component'
  | 'layout'
  | 'text-effect';

export type PatternCategory =
  | 'button'
  | 'loader'
  | 'text'
  | 'card'
  | 'input'
  | 'navigation'
  | 'feedback'
  | 'style'
  | 'layout'
  | 'other';

export interface PatternParam {
  key: string;
  cssVar: string;
  label: string;
  type: ParamType;
  min?: number;
  max?: number;
  step?: number;
  default: number;
  unit?: string;
}

export interface PatternSource {
  label: string;
  url?: string;
  note?: string;
}

export interface PatternDefinition {
  id: string;
  title: string;
  description: string;
  params: PatternParam[];
  Preview: React.FC<PatternPreviewProps>;
  continuousMotion?: boolean;
  generateCode: (values: Record<string, number>) => string;
  generateCodes?: (values: Record<string, number>) => Record<PatternCodeFormat, string>;
  generatePrompt: (values: Record<string, number>) => string;
  tags: string[];
  category: PatternCategory;

  /**
   * Top-level discovery group. Optional during the incremental migration:
   * legacy animation definitions are mapped from category by getPatternKind().
   */
  kind?: PatternKind;

  states?: PatternStateOption[];
  comparison?: PatternComparison;
  xrayNotes?: string[];
  verification?: PatternVerification;

  performanceScore: number;
  a11yScore: string;
  performanceNotes?: string;
  a11yNotes?: string;
  responsiveNotes?: string;
  source?: PatternSource;
}

/**
 * Compatibility aliases for the original animation-only model.
 * New entries should use PatternDefinition / PatternParam.
 */
export type AnimationParam = PatternParam;
export type AnimationDefinition = PatternDefinition;

export interface Collection {
  id: string;
  title: string;
  description: string;
  includedAnimationIds: string[];
}

export interface NavigationItem {
  icon: string;
  label: string;
  path: string;
  isActive?: boolean;
}

export interface AiPromptModifiers {
  lens?: string[];
  lighting?: string[];
  motion?: string[];
}

export interface AiPromptTemplates {
  stillEn: string;
  videoEn?: string;
  jaGuide: string;
}

export interface AtlasPairings {
  compositionIds?: string[];
  angleIds?: string[];
  poseIds?: string[];
}

export interface AiPromptSpec {
  primaryTokens: string[];
  modifiers?: AiPromptModifiers;
  avoidTokens: string[];
  negativeHints?: string[];
  templates: AiPromptTemplates;
  pairings?: AtlasPairings;
}
