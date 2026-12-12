const { background } = require('./references.cjs');
const { load } = require('../scripts/load-data.cjs');
const { compositionGuides, compositionCategories, compositionCatalog, compositionBrief } =
  load('data/composition');
const { cameraAngleGuides, cameraAngleCategories, cameraAngleBrief } = load('data/camera-angles');
const { poseGuides, poseCategories, poseBrief } = load('data/pose-guides');
const { compositionPurposes, getCompositionDiscovery, getCompositionChoices, getReview } = load(
  'data/composition-discovery',
);
const { designStyles, designStyleGroups } = load('data/design-styles');
const { styleSearchAliases, patternSearchAliases } = load('data/discovery');
const { definitions, getPatternKind, patternKindLabels } = load('data/definitions');
const { patternRights } = load('data/pattern-rights');
const { liveTools } = load('data/live-tools');
const { collections } = load('data/collections');
const { ideas, categories, sourceById, knowledgeReviewBrief } = load('data/knowledge');
const { plannedPatterns } = load('data/planned-patterns');
const { plannedTools } = load('data/planned-tools');
const { statuses } = require('./html.mjs');
const sections = {
  composition: ['構図図鑑', 'Composition'],
  angles: ['カメラ・アングル図鑑', 'Camera & Angle'],
  poses: ['ポーズ・所作図鑑', 'Pose & Gesture'],
  styles: ['デザインスタイル', 'Design styles'],
  browse: ['UIパターン', 'UI patterns'],
  tools: ['実用ツール', 'Tools'],
  collections: ['コレクション', 'Collections'],
  knowledge: ['知識台帳', 'Knowledge index'],
  upcoming: ['UIパターンの企画', 'Pattern proposals'],
  'tools/upcoming': ['ツールの企画', 'Tool proposals'],
};
const labels = Object.fromEntries(
  [...compositionCategories, ...cameraAngleCategories, ...poseCategories, ...designStyleGroups, ...categories].map((c) => [c.id, c.label]),
);
Object.assign(labels, patternKindLabels, {
  writing: '文章作成',
  development: '開発',
  design: 'デザイン',
  content: 'コンテンツ',
});
const items = [];
function add(section, id, title, summary, status, record, opts = {}) {
  const path = opts.path || '/' + section + '/' + id;
  const artwork = ['composition', 'angles', 'poses', 'styles', 'browse'].includes(section)
    ? '/art/' + section + '/' + id + '.svg'
    : undefined;
  const row = {
    section,
    id,
    title,
    summary,
    status,
    path,
    artwork,
    category: opts.category,
    purposes: opts.purposes || [],
    keywords: (opts.keywords || []).filter(Boolean).join(' '),
    guide: opts.guide,
  };
  items.push({ ...row, record, data: opts.data || {}, index: row });
}
const art = require('./art.cjs');
const { guidesToPath } = require('../scripts/composition/render.cjs');
const { styleGuide } = require('./style-art.cjs');
const { guides: patternGuides } = require('./pattern-art.cjs');
const { angleGuide } = require('./angle-art.cjs');
const { poseGuide } = require('./pose-art.cjs');
for (const g of compositionGuides) {
  const choices = getCompositionChoices(g.id),
    discovery = getCompositionDiscovery(g);
  const sources = g.sourceIds.map((id) => ({ id, ...compositionCatalog.sources[id] }));
  const guidePath = art.covers[g.id]
    ? art.guides[g.id]
    : g.diagram.guides?.example?.length
      ? guidesToPath(g.diagram.guides.example, 300, 200)
      : art.guides[g.id];
  add('composition', g.id, g.titleJa, g.definition, 'draft', g, {
    category: g.categoryId,
    purposes: choices.map((c) => c.purposeId),
    guide: guidePath || undefined,
    keywords: [
      g.titleEn,
      ...(g.aliases || []),
      ...(g.mergedIds || []),
      labels[g.categoryId],
      ...choices.map((c) => c.titleJa),
      g.whyItWorks,
      g.changed,
      ...(g.useCases || []),
      g.example,
      g.contrast,
    ],
    data: {
      ...g,
      sources,
      discovery: {
        ...discovery,
        choices: discovery.choices.map((c) => ({
          ...c,
          href: '/composition/' + g.id + '?purpose=' + c.purposeId,
        })),
      },
      aiBrief: compositionBrief(g),
      rights: '図の制作経緯と利用条件は確認中。参考資料の権利は各出典の記載を参照。',
    },
  });
}
for (const a of cameraAngleGuides) {
  add('angles', a.id, a.titleJa, a.definition, 'draft', a, {
    category: a.categoryId,
    guide: angleGuide(a) || undefined,
    keywords: [
      a.titleEn,
      ...(a.aliases || []),
      labels[a.categoryId],
      a.whyItWorks,
      a.changed,
      ...(a.useCases || []),
      ...(a.aiPromptSpec?.primaryTokens || []),
      ...(a.aiPromptSpec?.avoidTokens || []),
    ],
    data: {
      ...a,
      ...background(a.id),
      aiBrief: cameraAngleBrief(a),
      rights: 'Fragmenta独自の幾何模式図・AIプロンプト語彙（MIT準拠）。利用条件は /licenses を参照。',
    },
  });
}
for (const p of poseGuides) {
  add('poses', p.id, p.titleJa, p.definition, 'draft', p, {
    category: p.categoryId,
    guide: poseGuide(p) || undefined,
    keywords: [
      p.titleEn,
      ...(p.aliases || []),
      labels[p.categoryId],
      p.whyItWorks,
      p.changed,
      ...(p.useCases || []),
      ...(p.aiPromptSpec?.primaryTokens || []),
      ...(p.aiPromptSpec?.avoidTokens || []),
    ],
    data: {
      ...p,
      ...background(p.id),
      aiBrief: poseBrief(p),
      rights: '人体図はMannequin.jsで作成した静止画です。プログラム本体のGPLと生成画像の利用条件は異なります。利用条件は /licenses を参照。',
    },
  });
}
for (const s of designStyles)
  add('styles', s.id, s.ja, s.summary, 'live', s, {
    category: s.group,
    guide: styleGuide(s),
    keywords: [s.name, s.use, ...s.features, styleSearchAliases[s.id]],
    data: {
      ...s,
      reviewStatus: 'illustrative',
      rights: 'Fragmentaによる様式の解釈。利用条件は /licenses を参照。',
      selection: load('data/design-style-guidance').getStyleSelection(s),
      aiBrief: load('data/design-style-guidance').styleSelectionBrief(s),
    },
  });
for (const p of Object.values(definitions))
  add('browse', p.id, p.title, p.description, 'live', p, {
    path: '/p/' + p.id,
    category: getPatternKind(p),
    guide: patternGuides[p.id],
    keywords: [patternSearchAliases[p.id], ...p.tags, patternKindLabels[getPatternKind(p)]],
    data: {
      source: p.source || null,
      defaultCode: p.generateCode(Object.fromEntries(p.params.map((v) => [v.key, v.default]))),
      defaultPrompt:
        p.generatePrompt(Object.fromEntries(p.params.map((v) => [v.key, v.default]))) +
        '\n\n' +
        load('data/pattern-selection').patternSelectionBrief(p.id),
      rights: patternRights[p.id],
      reviewStatus: 'see_item_notes',
      previewParameters: p.params,
      accessibilityNotes: p.a11yNotes,
      performanceNotes: p.performanceNotes,
      selection: load('data/pattern-selection').patternSelectionBrief(p.id),
    },
  });
for (const t of liveTools)
  add('tools', t.id, t.titleJa, t.description, 'tool', t, {
    path: t.path,
    keywords: [t.title, ...t.tags],
    data: { ...t, rights: '利用条件は /licenses を参照。', reviewStatus: 'see_tool_notes' },
  });
for (const c of collections)
  add('collections', c.id, c.title, c.description, 'collection', c, {
    data: { ...c, rights: '収録項目ごとの条件を参照。' },
  });
for (const k of ideas)
  add('knowledge', k.id, k.titleJa, k.editorial?.summary || '制作予定の知識項目。', k.editorial?.summary && k.editorial?.practicalExample ? 'draft' : 'proposal', k, {
    category: k.categoryId,
    keywords: [
      k.titleEn,
      ...(k.aliases || []),
      ...(k.tags || []),
      labels[k.categoryId],
      ...(k.editorial?.appropriateUses || []),
    ],
    data: {
      ...k,
      sources: (k.editorial?.sourceIds || []).map((id) => ({ id, ...sourceById[id] })),
      aiBrief: knowledgeReviewBrief(k),
      rights: '出典ごとの利用条件を参照。項目全体の独立レビューは未完了。',
    },
  });
for (const p of plannedPatterns)
  add('upcoming', p.id, p.title, p.description, 'proposal', p, {
    category: p.kind,
    keywords: p.tags,
    data: { ...p, rights: '企画段階。再利用許諾の対象外。' },
  });
for (const p of plannedTools)
  add('tools/upcoming', p.id, p.titleJa, p.purpose, 'proposal', p, {
    category: p.category,
    keywords: [p.title],
    data: { ...p, rights: '企画段階。再利用許諾の対象外。' },
  });
const byPath = new Map(items.map((item) => [item.path, item]));
const byId = new Map(items.map((item) => [item.id, item]));
const exportPath = (item) => '/catalog/items' + item.path + '.json';
const indexRow = (item) => ({
  ...item.index,
  guide: undefined,
  xray: Boolean(item.guide),
  categoryLabel: item.category ? labels[item.category] || item.category : '',
  linkedCount: item.section === 'knowledge' ? (item.record.relatedExisting?.length || 0) : 0,
});
function itemJson(item) {
  return {
    ...item.data,
    id: item.id,
    title: item.title,
    description: item.summary,
    section: item.section,
    publicationStatus: item.status,
    statusLabel: statuses[item.status],
    canonical: 'https://fragmenta-6ke.pages.dev' + item.path,
    licenses: '/licenses',
  };
}
function compactAxisItem(section, g) {
  const spec = g.aiPromptSpec || {};
  return {
    id: g.id,
    titleJa: g.titleJa,
    titleEn: g.titleEn,
    categoryId: g.categoryId,
    definition: g.definition,
    path: '/' + section + '/' + g.id,
    aiInstruction: g.aiInstruction || '',
    relatedCompositionIds: g.relatedCompositionIds || [],
    relatedAngleIds: g.relatedAngleIds || [],
    aiPromptSpec: {
      primaryTokens: spec.primaryTokens || [],
      modifiers: {
        lens: spec.modifiers?.lens || [],
        lighting: spec.modifiers?.lighting || [],
        motion: spec.modifiers?.motion || [],
      },
      avoidTokens: spec.avoidTokens || [],
      negativeHints: spec.negativeHints || [],
      templates: {
        stillEn: spec.templates?.stillEn || '',
        videoEn: spec.templates?.videoEn || '',
        jaGuide: spec.templates?.jaGuide || '',
      },
      pairings: {
        compositionIds: spec.pairings?.compositionIds || [],
        angleIds: spec.pairings?.angleIds || [],
        poseIds: spec.pairings?.poseIds || [],
      },
    },
  };
}
function promptBuilderPayload() {
  return {
    version: '1.0',
    axes: {
      composition: {
        labelJa: '構図',
        labelEn: 'Composition',
        categories: compositionCategories.map(({ id, label }) => ({ id, label })),
        items: compositionGuides.map((g) => compactAxisItem('composition', g)),
      },
      angles: {
        labelJa: 'カメラ・アングル',
        labelEn: 'Camera & Angle',
        categories: cameraAngleCategories.map(({ id, label }) => ({ id, label })),
        items: cameraAngleGuides.map((g) => compactAxisItem('angles', g)),
      },
      poses: {
        labelJa: 'ポーズ・所作',
        labelEn: 'Pose & Gesture',
        categories: poseCategories.map(({ id, label }) => ({ id, label })),
        items: poseGuides.map((g) => compactAxisItem('poses', g)),
      },
    },
  };
}
module.exports = {
  promptBuilderPayload,
  sections,
  items,
  byPath,
  byId,
  labels,
  compositionPurposes,
  getReview,
  compositionBrief,
  indexRow,
  itemJson,
  exportPath,
};
