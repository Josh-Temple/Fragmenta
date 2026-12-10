import DetailNavigation from '../components/DetailNavigation';
import CopyReviewBrief from '../components/CopyReviewBrief';
import { getStyleSelection, styleSelectionBrief, styleSearchFields } from '../data/design-style-guidance';
import { matchesSearch, styleSearchAliases } from '../data/discovery';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DesignStyleSpecimen } from '../components/DesignStyleSpecimen';
import { getStyleMotion } from '../data/design-style-motion';
import { designStyleGroups, designStyles, type DesignStyleGroup } from '../data/design-styles';
import {
  createStylePrompt,
  createBlendedStylePrompt,
  createStyleTokenBundle,
  getDesignStyleAiPrompt,
  type DemoScreen,
  type TokenFormat,
} from '../data/design-style-export';

type Family = 'all' | DesignStyleGroup;
type PromptTab = 'ui' | 'tokens' | 'image' | 'brief';

const promptTabs: ReadonlyArray<{ id: PromptTab; label: string; copyLabel: string }> = [
  { id: 'ui', label: 'Web UI実装 (JA)', copyLabel: 'Web UI実装プロンプト' },
  { id: 'tokens', label: '英語キーワード', copyLabel: '英語スタイルキーワード' },
  { id: 'image', label: '画像生成 (EN)', copyLabel: '画像生成プロンプト' },
  { id: 'brief', label: '詳細ブリーフ', copyLabel: '詳細プロンプト' },
];

const tokenTabs: ReadonlyArray<{ id: TokenFormat; label: string; copyLabel: string }> = [
  { id: 'css', label: 'CSS Variables', copyLabel: 'CSS Variablesトークン' },
  { id: 'tailwind', label: 'Tailwind v4 @theme', copyLabel: 'Tailwind v4 @themeトークン' },
  { id: 'json', label: 'W3C JSON', copyLabel: 'W3C JSONトークン' },
];

type Props = { styleId?: string; relatedEntries?: { id: string; titleJa: string }[] };
const DesignStyles: React.FC<Props> = ({ styleId, relatedEntries = [] }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedStyle = styleId ?? searchParams.get('style');
  const [family, setFamily] = useState<Family>('all');
  const [query, setQuery] = useState('');
  const primary = designStyles.find(style => style.id === requestedStyle)?.id ?? 'swiss';
  const [compare, setCompare] = useState(styleId ? 'none' : 'neo-brutalism');
  const [screen, setScreen] = useState<DemoScreen>('dashboard');
  const [copyStatus, setCopyStatus] = useState('');
  const [promptTab, setPromptTab] = useState<PromptTab>('ui');
  const [tokenFormat, setTokenFormat] = useState<TokenFormat>('css');
  const [showTokens, setShowTokens] = useState(Boolean(styleId));
  const [mixEnabled, setMixEnabled] = useState(false);
  const [secondaryWeight, setSecondaryWeight] = useState(30);
  const first = designStyles.find(item => item.id === primary) ?? designStyles[0];
  const selection = getStyleSelection(first);
  const relatedKnowledge = relatedEntries;
  const second = compare === 'none' ? null : designStyles.find(item => item.id === compare) ?? null;
  const results = useMemo(() => {
    return designStyles.filter(item =>
      (family === 'all' || item.group === family) &&
      matchesSearch(query, [...styleSearchFields(item), styleSearchAliases[item.id] ?? ''])
    );
  }, [family, query]);
  const canMix = Boolean(second && first.id !== second.id);
  const mixing = mixEnabled && canMix;
  useEffect(() => {
    if (!canMix) setMixEnabled(false);
  }, [canMix]);
  useEffect(() => {
    setCopyStatus('');
  }, [primary]);
  const selectPrimary = (id: string) => {
    if (styleId && styleId !== id) {
      window.location.assign('/styles/' + encodeURIComponent(id));
      return;
    }
    if (requestedStyle !== id) {
      const next = new URLSearchParams(searchParams);
      next.set('style', id);
      setSearchParams(next);
    }
    if (!second || second.id === id) setMixEnabled(false);
    setCopyStatus('');
  };
  const selectCompare = (id: string) => {
    setCompare(id);
    if (id === 'none' || id === primary) setMixEnabled(false);
    setCopyStatus('');
  };
  const briefPrompt = mixing && second ? createBlendedStylePrompt(first, second, screen, secondaryWeight) : createStylePrompt(first, screen);
  const aiPrompt = getDesignStyleAiPrompt(first);
  const tokenBundle = createStyleTokenBundle(first);
  const activePrompt = mixing
    ? briefPrompt
    : promptTab === 'ui'
      ? aiPrompt.uiPromptJa
      : promptTab === 'tokens'
        ? aiPrompt.primaryTokens.join(', ')
        : promptTab === 'image'
          ? aiPrompt.imagePromptEn
          : briefPrompt;
  const activePromptMeta = promptTabs.find(tab => tab.id === promptTab) ?? promptTabs[0];
  const activeTokenCode = tokenBundle[tokenFormat];
  const activeTokenMeta = tokenTabs.find(tab => tab.id === tokenFormat) ?? tokenTabs[0];
  const copyText = async (value: string, label: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      setCopyStatus(label + 'をコピーしました。');
    } catch {
      setCopyStatus('コピーできませんでした。下の欄から手動で選択してください。');
    }
  };

  return (
    <div className="min-w-0 flex flex-col pb-8">
      <header className="pt-3 pb-4 border-b border-ink-border">
        <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">Design Styles · {first.name}</p>
        <h1 className="mt-1 text-2xl font-bold text-ink">{styleId ? first.ja : 'デザインの名前から探す'}</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {styleId ? first.summary : designStyles.length + '系統の特徴を見比べられます。'}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
          プレビューは各様式から着想を得て独自に作った簡易解釈です。歴史的な正解や公式デザインシステムの再現ではありません。
        </p>
      </header>

      {styleId && <DetailNavigation />}
      {!styleId && <section aria-labelledby="atlas-list-heading" className="py-6">
        <h2 id="atlas-list-heading" className="text-lg font-bold">スタイルを探す</h2>
        <label htmlFor="atlas-search" className="block mt-4 text-sm font-semibold">名前・特徴・使いどころで検索</label>
        <input id="atlas-search" type="search" value={query} onChange={e => setQuery(e.target.value)}
          placeholder="例：Swiss、和、グラデーション"
          className="w-full mt-2 border border-ink-border bg-paper p-3 text-ink text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"/>
        <div role="group" aria-label="スタイル分類" className="flex flex-wrap gap-2 mt-4">
          {[{ id: 'all' as const, label: 'すべて' }, ...designStyleGroups].map(group => (
            <button key={group.id} type="button" aria-pressed={family === group.id} onClick={() => setFamily(group.id)}
              className={'motion-control border px-3 py-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
                (family === group.id ? 'bg-ink text-paper border-ink' : 'bg-surface text-ink border-ink-border hover:border-primary')}>
              {group.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-muted" role="status">全{designStyles.length}種類中{results.length}種類を表示</p>
        {results.length ? (
          <div className="grid grid-cols-2 gap-3 mt-4">
            {results.map(item => (
              <button type="button" aria-pressed={primary === item.id} key={item.id}
                onClick={() => selectPrimary(item.id)}
                className={'motion-card min-w-0 text-left border p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
                  (primary === item.id ? 'border-primary ring-1 ring-primary' : 'border-ink-border hover:border-primary')}>
                <div aria-hidden="true" className="h-16 p-2 flex items-end gap-2 overflow-hidden"
                  style={{ background: item.tokens.background, border: '1px solid ' + item.tokens.border }}>
                  <span className="h-8 w-8 shrink-0" style={{
                    background: item.tokens.surface,
                    border: String(item.tokens.borderWidth) + 'px solid ' + item.tokens.border,
                    borderRadius: item.tokens.radius,
                    boxShadow: item.tokens.shadow,
                  }}/>
                  <span className="h-5 flex-1" style={{ background: item.tokens.accent, borderRadius: item.tokens.radius }}/>
                </div>
                <p className="mt-2 text-xs font-bold text-ink break-words">{item.name}</p>
                <p className="mt-1 text-[11px] leading-snug text-ink-muted">{item.ja}</p>
              </button>
            ))}
          </div>
        ) : <p className="mt-4 p-4 bg-surface border border-ink-border text-sm">該当するスタイルがありません。検索語や分類を変えてください。</p>}
      </section>}

      <section id="visual" aria-labelledby="compare-heading" className="pt-4 pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="compare-heading" className="text-lg font-bold">{second ? '同じ内容で見比べる' : '画面プレビュー'}</h2>
          <p className="text-xs text-ink-muted">動きの例：{getStyleMotion(first.id).description}（動きを減らす設定では停止）</p>
        </div>
        <details className="compare-settings"><summary>{second ? '比較するスタイル・画面・配合を変更する' : '他のスタイルと比較・配合する（画面切替）'}</summary>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="style-a" className="block mb-1 text-xs font-semibold">スタイルA</label>
            <select id="style-a" value={primary} onChange={e => selectPrimary(e.target.value)}
              className="w-full bg-paper text-ink border border-ink-border p-2.5 text-sm">
              {designStyles.map(item => <option key={item.id} value={item.id}>{item.name} / {item.ja}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="style-b" className="block mb-1 text-xs font-semibold">比較対象B</label>
            <select id="style-b" value={compare} onChange={e => selectCompare(e.target.value)}
              className="w-full bg-paper text-ink border border-ink-border p-2.5 text-sm">
              <option value="none">比較しない</option>
              {designStyles.map(item => <option key={item.id} value={item.id}>{item.name} / {item.ja}</option>)}
            </select>
          </div>
        </div>
        <fieldset className="mt-4">
          <legend className="text-xs font-semibold">比較する画面</legend>
          <div className="flex flex-wrap gap-4 mt-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="atlas-example" value="dashboard" checked={screen === 'dashboard'} onChange={() => setScreen('dashboard')}/>
              Dashboard
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="atlas-example" value="article" checked={screen === 'article'} onChange={() => setScreen('article')}/>
              Article
            </label>
          </div>
        </fieldset>
        <div className="mt-4 border border-ink-border bg-surface p-4">
          <label className="flex items-start gap-3 text-sm font-semibold">
            <input type="checkbox" checked={mixEnabled} disabled={!canMix} onChange={e => { setMixEnabled(e.target.checked); setCopyStatus(''); }}
              className="mt-1 size-4 shrink-0 accent-primary"/>
            2つのデザインを組み合わせたAI指示を作る
          </label>
          {!canMix && (
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">異なる2つのスタイルを選ぶと配合できます。</p>
          )}
          {mixing && second && (
            <div className="mt-4">
              <label htmlFor="style-mix-weight" className="block text-sm font-bold">
                Bの採用優先度：{secondaryWeight}%（A：{100 - secondaryWeight}%）
              </label>
              <input id="style-mix-weight" type="range" min={10} max={90} step={10} value={secondaryWeight}
                onChange={e => { setSecondaryWeight(Number(e.target.value)); setCopyStatus(''); }}
                className="mt-3 w-full accent-primary"/>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                比率の高い{secondaryWeight > 50 ? 'B' : 'A'}のレイアウト・情報階層を基調に、
                {secondaryWeight > 50 ? 'A' : 'B'}のアクセントや質感を取り入れる指示です。
                比率はAIに伝える優先度の目安で、CSS値を正確に混色するものではありません。
              </p>
            </div>
          )}
        </div>
        </details>
        <div className="style-pair grid grid-cols-1 gap-4 mt-4">
          <div className="border border-ink-border overflow-hidden">
            <div className="px-3 py-2 bg-surface border-b border-ink-border text-xs font-mono font-semibold">{first.name} / {first.ja}</div>
            <DesignStyleSpecimen style={first} screen={screen}/>
          </div>
          {second && (
            <div className="border border-ink-border overflow-hidden">
              <div className="px-3 py-2 bg-surface border-b border-ink-border text-xs font-mono font-semibold">{second.name} / {second.ja}</div>
              <DesignStyleSpecimen style={second} screen={screen}/>
            </div>
          )}
          {mixing && second && (
            <div className="border border-ink-border overflow-hidden">
              <div className="px-3 py-2 bg-surface border-b border-ink-border text-xs font-mono font-semibold">配合指示の雰囲気図（A {100 - secondaryWeight}% / B {secondaryWeight}%）</div>
              <DesignStyleSpecimen style={secondaryWeight > 50 ? second : first} screen={screen}
                secondaryStyle={secondaryWeight > 50 ? first : second} secondaryWeight={Math.min(secondaryWeight, 100 - secondaryWeight)}/>
              <p className="p-3 text-xs leading-relaxed text-ink-muted">
                プレビューは比率が高いスタイルの構成と、もう一方の色見本を表示します。AIが生成する合成デザインを完全に再現したものではありません。
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="structure" aria-labelledby="recipe-heading" className="pt-6 pb-5 border-t border-ink-border">
        <h2 id="recipe-heading" className="text-lg font-bold">特徴とAI用の指定文</h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="min-w-0 space-y-3 text-sm leading-relaxed">
            <h3 className="text-base font-bold">{first.name} / {first.ja}</h3>
            <p>{first.summary}。{first.use}に向いています。</p>
            <p><strong>向く理由　</strong>{selection.reason}</p>
            <p><strong>向きにくい場面　</strong>{selection.avoid}</p>
            <p><strong>最初に調整すること　</strong>{selection.adjustment}</p>
            <p><strong>完成画面での確認　</strong>{selection.check}</p>
            <h4 className="font-bold pt-2">指定するとよい特徴</h4>
            <ul className="list-disc pl-5 text-sm leading-loose">
              {first.features.map(value => <li key={value}>{value}</li>)}
            </ul>
            <h4 className="font-bold pt-1">避けたいこと</h4>
            <ul className="list-disc pl-5 text-sm leading-loose">
              {first.avoid.map(value => <li key={value}>{value}</li>)}
            </ul>
          </div>
          <div className="min-w-0 space-y-4">
            <div className="border border-ink-border bg-surface p-4 text-sm leading-relaxed">
              <h4 className="font-bold">条件を変えて試すスタイル</h4>
              <ul className="mt-2 space-y-2">{selection.alternatives.map(a => <li key={a.id}><Link to={'/styles/' + a.id} className="font-semibold underline underline-offset-4">{a.titleJa}</Link>　{a.reason}</li>)}</ul>
              <p className="mt-3 text-xs text-ink-muted">{selection.sourceScope}</p>
              <CopyReviewBrief text={styleSelectionBrief(first)} />
            </div>

            <div id="ai-code" className="min-w-0 border border-ink-border p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold">{mixing ? 'AI向け配合プロンプト' : '構造化AIプロンプト語彙'}</h3>
                <button type="button" onClick={() => void copyText(activePrompt, mixing ? '配合プロンプト' : activePromptMeta.copyLabel)}
                  className="motion-control min-h-11 border border-ink-border bg-surface px-3 py-2 text-xs font-semibold hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  コピー
                </button>
              </div>
              {!mixing && (
                <div role="group" aria-label="AIプロンプト形式の切替" className="mt-3 flex flex-wrap gap-1.5">
                  {promptTabs.map(tab => (
                    <button key={tab.id} type="button" aria-pressed={promptTab === tab.id}
                      onClick={() => { setPromptTab(tab.id); setCopyStatus(''); }}
                      className={'motion-control border px-2.5 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
                        (promptTab === tab.id ? 'bg-ink text-paper border-ink' : 'bg-surface text-ink border-ink-border hover:border-primary')}>
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}
              <textarea readOnly aria-label="AI用プロンプト" rows={7}
                lang={!mixing && (promptTab === 'tokens' || promptTab === 'image') ? 'en' : 'ja'}
                value={activePrompt}
                onFocus={e => e.currentTarget.select()}
                className="mt-2 min-w-0 w-full bg-surface border border-ink-border p-3 font-mono text-xs leading-relaxed text-ink resize-y"/>

              {!mixing && (
                <div className="mt-3 space-y-3 border-t border-ink-border pt-3">
                  <div>
                    <h4 className="text-xs font-bold text-ink-muted">避けるべき表現・AI定型 (Avoid)</h4>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {aiPrompt.avoidTokens.map(token => (
                        <span key={token} lang="en"
                          className="inline-block max-w-full break-words border border-dashed border-ink-border bg-paper px-2 py-1 font-mono text-[11px] leading-snug text-ink-muted">
                          {token}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-ink-muted">可読性・コントラスト指針 (Guard)</h4>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {aiPrompt.guardHints.map(hint => (
                        <span key={hint}
                          className="inline-block max-w-full break-words border border-ink-border bg-surface px-2 py-1 text-[11px] leading-snug text-ink">
                          {hint}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {mixing && <p className="mt-2 text-xs leading-relaxed text-ink-muted">下のトークンはスタイルAのみの出力です。配合した完成CSSを生成する機能はまだありません。</p>}

              <button type="button" onClick={() => setShowTokens(value => !value)} aria-expanded={showTokens} aria-controls="atlas-css"
                className="motion-control mt-3 min-h-11 w-full text-left border border-ink-border bg-surface px-3 py-2 text-xs font-bold hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                {showTokens ? '3形式デザイントークンを閉じる −' : '3形式デザイントークンを見る（CSS / Tailwind v4 / JSON） ＋'}
              </button>
              {showTokens && (
                <div id="atlas-css" className="mt-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div role="group" aria-label="デザイントークン形式の切替" className="flex flex-wrap gap-1.5">
                      {tokenTabs.map(tab => (
                        <button key={tab.id} type="button" aria-pressed={tokenFormat === tab.id}
                          onClick={() => { setTokenFormat(tab.id); setCopyStatus(''); }}
                          className={'motion-control border px-2.5 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
                            (tokenFormat === tab.id ? 'bg-ink text-paper border-ink' : 'bg-surface text-ink border-ink-border hover:border-primary')}>
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    <button type="button" onClick={() => void copyText(activeTokenCode, activeTokenMeta.copyLabel)}
                      className="motion-control min-h-11 border border-ink-border bg-surface px-3 py-2 text-xs font-semibold hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                      {activeTokenMeta.label}をコピー
                    </button>
                  </div>
                  <textarea aria-label={activeTokenMeta.label} readOnly rows={12} lang="en" value={activeTokenCode}
                    onFocus={e => e.currentTarget.select()}
                    className="mt-2 min-w-0 w-full bg-surface border border-ink-border p-3 font-mono text-xs leading-relaxed text-ink resize-y"/>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">MITライセンス表記付きの設計トークン例です。実画面のコンテンツに合わせてコントラストとフォーカス状態を検証してください。</p>
                </div>
              )}
              <p className="mt-2 text-xs text-primary" role="status" aria-live="polite">{copyStatus}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="related-knowledge-heading" className="mt-3 border-t border-ink-border pt-4">
        <h2 id="related-knowledge-heading" className="text-sm font-bold">知識ベースの関連企画</h2>
        {relatedKnowledge.length ? <ul className="mt-2 space-y-1">
          {relatedKnowledge.map(item => <li key={item.id}>
            <Link to={`/knowledge/${item.id}`} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{item.titleJa}（企画段階）</Link>
          </li>)}
        </ul> : <p className="mt-2 text-xs text-ink-muted">このスタイルに直接紐付けた企画はまだありません。</p>}
        <Link to="/knowledge" className="mt-1 inline-flex min-h-11 items-center text-xs font-semibold underline underline-offset-4">すべての企画180件を見る</Link>
      </section>
      <aside className="mt-3 p-4 bg-surface border border-ink-border text-xs leading-relaxed text-ink-muted">
        <h2 className="text-xs font-bold text-ink">類型を混同しないために</h2>
        <p className="mt-1.5">
          この図鑑は歴史的な様式、表面の質感、表現傾向、世界観を便宜上分けています。
          Bento GridやSplit-screenは主にレイアウトの形式です。
          Material Design、Fluent、Carbonは製品のデザインシステムであり、同じ分類ではありません。
          既存の実装済み18パターンとは別枠で、既存パターンの再利用許諾は変更していません。
          <Link to="/licenses" className="underline font-semibold ml-1 text-ink">ライセンス表示</Link>
        </p>
      </aside>
    </div>
  );
};

export default DesignStyles;
