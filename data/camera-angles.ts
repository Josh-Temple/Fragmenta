import type { AiPromptSpec } from '../types';
import raw from './camera-angles.json';

export interface CameraAngleGuide {
  id: string;
  titleJa: string;
  titleEn: string;
  aliases: string[];
  categoryId: 'shot-scale' | 'vertical-angle' | 'horizontal-pov' | 'lens-depth';
  definition: string;
  whyItWorks: string;
  changed: string;
  example: string;
  contrast: string;
  useCases: string[];
  pitfalls: string[];
  relatedCompositionIds: string[];
  aiInstruction: string;
  aiPromptSpec: AiPromptSpec;
}

export interface CameraAngleCatalog {
  schemaVersion: number;
  kind: string;
  status: string;
  intro: string;
  categories: { id: CameraAngleGuide['categoryId']; label: string }[];
  guides: CameraAngleGuide[];
}

export const cameraAngleCatalog = raw as CameraAngleCatalog;
export const cameraAngleGuides = cameraAngleCatalog.guides;
export const cameraAngleCategories = cameraAngleCatalog.categories;
export const cameraAngleById = new Map(cameraAngleGuides.map((g) => [g.id, g]));

export const cameraAngleCategoryLabel = (categoryId: string) =>
  cameraAngleCategories.find((c) => c.id === categoryId)?.label ?? categoryId;

export function cameraAngleBrief(guide: CameraAngleGuide): string {
  const spec = guide.aiPromptSpec;
  return [
    `${guide.id} ${guide.titleJa} (${guide.titleEn})`,
    `定義　${guide.definition}`,
    `効く理由　${guide.whyItWorks}`,
    `比較で変えた1要素　${guide.changed}`,
    `使いどころ　${guide.useCases.join(' ／ ')}`,
    `よくある失敗　${guide.pitfalls.join(' ／ ')}`,
    `AI英語キーワード　${spec.primaryTokens.join(', ')}`,
    `静止画プロンプト例 (EN)　${spec.templates.stillEn}`,
    ...(spec.templates.videoEn ? [`動画プロンプト例 (EN)　${spec.templates.videoEn}`] : []),
    `避ける曖昧語　${spec.avoidTokens.join(', ')}`,
    ...(spec.negativeHints?.length ? [`崩れ防止ヒント　${spec.negativeHints.join(', ')}`] : []),
    `日本語指示例　${guide.aiInstruction}`,
  ].join('\n');
}
