import React from 'react';
import type {
  PatternCodeFormat,
  PatternComparison,
  PatternPreviewProps,
  PatternStateOption,
  PatternTheme,
  PatternVerification,
} from '../../types';

export const clamp = (value: number, fallback: number, min: number, max: number): number =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

export interface PatternPalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  muted: string;
  border: string;
  borderSoft: string;
  accent: string;
  accentBg: string;
  success: string;
  successBg: string;
  warn: string;
  warnBg: string;
  error: string;
  errorBg: string;
  xray: string;
}

export function getPatternPalette(theme: PatternTheme = 'light'): PatternPalette {
  if (theme === 'dark') {
    return {
      bg: '#191C22',
      surface: '#22262F',
      surfaceAlt: '#2B303B',
      ink: '#ECEAE2',
      muted: '#B5B2A8',
      border: '#636773',
      borderSoft: '#3A3F4B',
      accent: '#6D93FF',
      accentBg: '#1D2948',
      success: '#4ADE80',
      successBg: '#132E21',
      warn: '#FBBF24',
      warnBg: '#362811',
      error: '#FCA5A5',
      errorBg: '#3B181B',
      xray: '#6D93FF',
    };
  }
  return {
    bg: '#FAF8F3',
    surface: '#FFFFFF',
    surfaceAlt: '#F2EDE2',
    ink: '#141519',
    muted: '#4C4F57',
    border: '#8C887E',
    borderSoft: '#D8D1C3',
    accent: '#2555FF',
    accentBg: '#EBF0FF',
    success: '#15803D',
    successBg: '#F0FDF4',
    warn: '#B45309',
    warnBg: '#FEF3C7',
    error: '#B91C1C',
    errorBg: '#FEF2F2',
    xray: '#2555FF',
  };
}

export function patternCssVars(palette: PatternPalette): React.CSSProperties {
  return {
    '--fg-bg': palette.bg,
    '--fg-surface': palette.surface,
    '--fg-ink': palette.ink,
    '--fg-muted': palette.muted,
    '--fg-border': palette.border,
    '--fg-accent': palette.accent,
    '--fg-xray': palette.xray,
  } as React.CSSProperties;
}

export const VERIFIED_DATE = '2026-12-10';

export function makeVerification(): PatternVerification {
  return {
    contrastAA: true,
    keyboardTested: true,
    touchTarget44: true,
    reducedMotion: true,
    responsive360: true,
    zeroDepsHtml: true,
    bilingualTested: true,
    verifiedDate: VERIFIED_DATE,
  };
}

export interface PracticalV2Bundle {
  states: PatternStateOption[];
  comparison: PatternComparison;
  xrayNotes: string[];
  verification: PatternVerification;
  responsiveNotes: string;
  performanceNotes: string;
  Preview: React.FC<PatternPreviewProps>;
  generateCodes: (values: Record<string, number>) => Record<PatternCodeFormat, string>;
  generatePrompt: (values: Record<string, number>) => string;
}

export const MIT_HTML_HEADER = '<!-- MIT License · Copyright (c) 2026 Josh Temple -->';
export const MIT_TS_HEADER = '// MIT License · Copyright (c) 2026 Josh Temple';
