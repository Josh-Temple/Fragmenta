import type { AiPromptSpec } from '../types';
import raw from './pose-guides.json';

export interface PoseGuide {
  id: string;
  titleJa: string;
  titleEn: string;
  aliases: string[];
  categoryId: 'stance-weight' | 'torso-silhouette' | 'motion-action' | 'hands-gaze';
  definition: string;
  whyItWorks: string;
  changed: string;
  example: string;
  contrast: string;
  useCases: string[];
  pitfalls: string[];
  relatedCompositionIds: string[];
  relatedAngleIds: string[];
  aiInstruction: string;
  aiPromptSpec: AiPromptSpec;
}

export interface PoseCatalog {
  schemaVersion: number;
  kind: string;
  status: string;
  intro: string;
  categories: { id: PoseGuide['categoryId']; label: string }[];
  guides: PoseGuide[];
}

export const poseCatalog = raw as PoseCatalog;
export const poseGuides = poseCatalog.guides;
export const poseCategories = poseCatalog.categories;
export const poseById = new Map(poseGuides.map((g) => [g.id, g]));

export const poseCategoryLabel = (categoryId: string) =>
  poseCategories.find((c) => c.id === categoryId)?.label ?? categoryId;

export function poseBrief(guide: PoseGuide): string {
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
