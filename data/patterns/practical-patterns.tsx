import { PatternDefinition, PatternCategory, PatternKind } from '../../types';
import {
  InlineValidationPreview,
  generateInlineValidationCodes,
  generateInlineValidationPrompt,
  inlineValidationComparison,
  inlineValidationStates,
  inlineValidationVerification,
  inlineValidationXrayNotes,
} from './inline-validation-prototype';
import type { PracticalV2Bundle } from './practical-v2-shared';
import { readingV2Bundles } from './practical-v2-reading';
import { commerceTimelineV2Bundles } from './practical-v2-commerce-timeline';
import { navigationDataV2Bundles } from './practical-v2-navigation-data';

interface Example {
  id: string;
  title: string;
  description: string;
  category: PatternCategory;
  kind: PatternKind;
  tags: string[];
  guidance: string;
}

// Written for Fragmenta; no third-party templates, fonts, images, or runtime scripts.
// Preserve explicit `id: '...'` lines for scripts/check-content-ideas.cjs static ID scan.
export const practicalExamples: Example[] = [
  {
    id: 'inline-validation',
    title: '入力欄のエラー表示',
    category: 'input',
    kind: 'interaction',
    tags: ['フォーム', '入力検証', 'CSS', 'Tailwind', 'React'],
    description: 'メールアドレスの入力条件を欄のそばに常時表示し、編集後に色以外の手がかりと具体的な修正手順で知らせます。',
    guidance: '自分のフォーム内に組み込みます。アドレスの到達は確認できません。アプリ側でサーバー検証、aria-invalid、エラーの読み上げを実装し、色以外の手掛かりも用意します。古いブラウザでは :user-invalid の装飾が出ない場合があります。',
  },
  {
    id: 'article-table-of-contents',
    title: '記事の目次',
    category: 'layout',
    kind: 'layout',
    tags: ['読書', 'ナビゲーション', '画面幅への対応', 'Tailwind', 'React'],
    description: '見出しに移動する目次を日英の記事に添えます。狭い画面では目次と本文を縦に並べ、現在位置と44pxタップ領域を保ちます。',
    guidance: '見出しIDは重複させず、目次リンクも一緒に更新します。閲覧中の節を自動で示す機能はアプリ側で IntersectionObserver 等と連携してください。固定ヘッダー配下では scroll-margin-top を調整します。',
  },
  {
    id: 'readable-article',
    title: '読みやすい記事の組版',
    category: 'style',
    kind: 'style',
    tags: ['文字組み', '記事', '読書', 'Tailwind', 'React'],
    description: '一行の長さを62chに抑えた記事に、日本語と英語の段落、引用、出典をLight/Dark両対応で配置します。',
    guidance: '例文と出典を差し替え、見出しの階層をページに合わせます。実際の日英フォント、長いリンク、文字を200%に拡大した状態で確認してください。',
  },
  {
    id: 'native-faq',
    title: '開閉できるFAQ',
    category: 'feedback',
    kind: 'component',
    tags: ['開閉', 'FAQ', 'HTML', 'Tailwind', 'React'],
    description: 'HTMLの details と summary で質問と回答をまとめ、JavaScriptなしでキーボードでも個別に開閉できます。',
    guidance: 'summary の標準の意味と開閉状態を保ち、質問の中に別のボタンやリンクを入れないでください。Enter、スペースキー、フォーカス表示、複数の回答を開いた状態を確認します。',
  },
  {
    id: 'pricing-comparison',
    title: '料金プランの比較',
    category: 'card',
    kind: 'component',
    tags: ['料金', 'カード', '画面幅への対応', 'Tailwind', 'React'],
    description: '2つのプランを等高カードで並べます。画面幅に合わせて1〜2カラムを切り替え、税や解約条件の注記を近接配置します。',
    guidance: '料金と機能は架空の例です。リンクを実際のプランにつなぎ、請求・自動更新・解約条件を申込前に明示してください。決済や契約変更の機能は含みません。',
  },
  {
    id: 'release-timeline',
    title: '更新履歴',
    category: 'layout',
    kind: 'component',
    tags: ['時系列', '更新履歴', 'HTML', 'Tailwind', 'React'],
    description: '変更内容を日付順に並べ、機械可読な time 要素・種別バッジ・縦軸ラインで変化と影響度を一目で伝えます。',
    guidance: '日付と内容を確認済みの更新情報に置き換え、時系列と ISO 8601 の datetime 値を保ちます。破壊的変更は色だけでなくラベル文言と枠線で識別できるようにしてください。',
  },
  {
    id: 'metric-summary',
    title: '指標の要約',
    category: 'card',
    kind: 'component',
    tags: ['ダッシュボード', '指標', '画面幅への対応', 'Tailwind', 'React'],
    description: '実績値に単位・集計期間・前月比を添え、定義リスト（dl / dt / dd）と等幅数字で正確にまとめます。',
    guidance: '見本の数値を差し替え、集計期間、タイムゾーン、単位、更新時点を明示します。傾向を示す前に分母と集計方法を定義してください。',
  },
  {
    id: 'breadcrumb-trail',
    title: 'パンくずリスト',
    category: 'navigation',
    kind: 'component',
    tags: ['ナビゲーション', 'パンくず', 'HTML', 'Tailwind', 'React'],
    description: '現在地を aria-current="page" で明示し、上位の階層へ44px以上のリンクで戻れるようにします。狭幅では折り返します。',
    guidance: 'リンクを実際の親階層に合わせ、現在地は aria-current="page" を持つテキストで示します。区切り記号は装飾扱いにし、折り返しとキーボードフォーカスを確認します。',
  },
  {
    id: 'empty-state',
    title: '検索結果が0件のときの案内',
    category: 'feedback',
    kind: 'component',
    tags: ['フィードバック', '0件表示', 'コンテンツ', 'Tailwind', 'React'],
    description: '該当する項目がない理由とデータ未削除の安心説明に加え、絞り込み解除と検索ヒントへの回復導線を示します。',
    guidance: '検索が正常に完了して0件だったときに使います。読み込み中、権限不足、通信エラーは個別に扱い、動的に0件へ変わる場合は role="status" で読み上げ通知します。',
  },
  {
    id: 'responsive-data-table',
    title: '横にスクロールできる比較表',
    category: 'layout',
    kind: 'component',
    tags: ['表', 'データ', '画面幅への対応', 'Tailwind', 'React'],
    description: '見出し（caption / scope）とデータの対応を保った比較表です。狭い画面では表領域にフォーカスしてキーボードで横スクロールできます。',
    guidance: 'データを替えるときは caption と th[scope] を残し、横スクロールを .scroll 領域内に収めます。長いセルと360px画面でのキーボード操作を確認してください。',
  },
];

const practicalV2Bundles: Record<string, PracticalV2Bundle> = {
  ...readingV2Bundles,
  ...commerceTimelineV2Bundles,
  ...navigationDataV2Bundles,
};

const MIT_SOURCE = {
  label: 'Fragmenta オリジナル実装（MIT ライセンス対象）',
  note: 'Original implementation authored for Fragmenta. Generated code outputs are licensed under the scoped MIT License (Copyright (c) 2026 Josh Temple).',
};

const STANDARD_PARAMS = [
  { key: 'spacing', cssVar: '--space', label: '要素の間隔', type: 'number' as const, min: 8, max: 28, step: 1, default: 16, unit: 'px' },
  { key: 'radius', cssVar: '--radius', label: '角の丸み', type: 'number' as const, min: 0, max: 24, step: 1, default: 12, unit: 'px' },
];

export const practicalPatterns: Record<string, PatternDefinition> = Object.fromEntries(
  practicalExamples.map((example) => {
    if (example.id === 'inline-validation') {
      return [
        example.id,
        {
          id: example.id,
          title: example.title,
          description: example.description,
          category: example.category,
          kind: example.kind,
          tags: [...new Set([...example.tags, 'HTML', 'CSS'])],
          performanceScore: 100,
          a11yScore: 'AA',
          performanceNotes:
            'HTML+CSS版は外部ランタイム依存ゼロ・スクリプト不要。GPU負荷の高い描画を使わず軽量に動作します。',
          a11yNotes: example.guidance,
          responsiveNotes:
            '360px / 768px / 1280px で横はみ出しゼロを確認済み。入力欄は最小高さ44pxを確保し、長い日本語エラー文も自然に折り返します。',
          source: MIT_SOURCE,
          params: STANDARD_PARAMS,
          states: inlineValidationStates,
          comparison: inlineValidationComparison,
          xrayNotes: inlineValidationXrayNotes,
          verification: inlineValidationVerification,
          Preview: InlineValidationPreview,
          generateCode: (values) => generateInlineValidationCodes(values).html,
          generateCodes: generateInlineValidationCodes,
          generatePrompt: generateInlineValidationPrompt,
        },
      ];
    }

    const bundle = practicalV2Bundles[example.id];
    return [
      example.id,
      {
        id: example.id,
        title: example.title,
        description: example.description,
        category: example.category,
        kind: example.kind,
        tags: [...new Set([...example.tags, 'HTML', 'CSS'])],
        performanceScore: 100,
        a11yScore: 'AA',
        performanceNotes: bundle.performanceNotes,
        a11yNotes: example.guidance,
        responsiveNotes: bundle.responsiveNotes,
        source: MIT_SOURCE,
        params: STANDARD_PARAMS,
        states: bundle.states,
        comparison: bundle.comparison,
        xrayNotes: bundle.xrayNotes,
        verification: bundle.verification,
        Preview: bundle.Preview,
        generateCode: (values) => bundle.generateCodes(values).html,
        generateCodes: bundle.generateCodes,
        generatePrompt: bundle.generatePrompt,
      },
    ];
  }),
);
