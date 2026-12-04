import DetailNavigation from '../components/DetailNavigation';
import { patternSelectionBrief } from '../data/pattern-selection';
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { definitions, getPatternKind, patternKindLabels } from '../data/definitions';
import { patternGuides } from '../data/pattern-guides';
import PatternUsage from '../components/PatternUsage';
import type { PatternCodeFormat, PatternTheme, PatternViewport } from '../types';

type Props = { relatedEntries?: { id: string; titleJa: string }[] };

const VIEWPORT_WIDTHS: Record<PatternViewport, string> = {
  mobile: '375px',
  tablet: '768px',
  desktop: '100%',
};

const CODE_FORMAT_LABELS: Record<PatternCodeFormat, string> = {
  html: 'HTML + CSS',
  tailwind: 'Tailwind v4',
  react: 'React (TSX)',
};

const PatternDetail: React.FC<Props> = ({ relatedEntries = [] }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'code' | 'prompt' | 'parameters'>('code');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [motionPaused, setMotionPaused] = useState(false);
  const [viewport, setViewport] = useState<PatternViewport>('desktop');
  const [previewTheme, setPreviewTheme] = useState<PatternTheme>('light');
  const [previewState, setPreviewState] = useState<string>('error');
  const [compareMode, setCompareMode] = useState<'good' | 'bad'>('good');
  const [xrayOn, setXrayOn] = useState<boolean>(false);
  const [codeFormat, setCodeFormat] = useState<PatternCodeFormat>('html');
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (copyStatus === 'idle') return;
    const timeout = window.setTimeout(() => setCopyStatus('idle'), 3000);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  const def = id ? definitions[id] : null;
  const [paramValues, setParamValues] = useState<Record<string, number>>({});

  useEffect(() => {
    function selectView() {
      const hashId = window.location.hash.slice(1);
      if (hashId === 'structure') setActiveTab('parameters');
      if (hashId === 'ai-code') setActiveTab('code');
      if (hashId) requestAnimationFrame(() => document.getElementById(hashId)?.scrollIntoView());
    }
    selectView();
    if (!def) return;

    const defaults: Record<string, number> = {};
    def.params.forEach(param => {
      defaults[param.key] = param.default;
    });
    setParamValues(defaults);
    setMotionPaused(false);
    setViewport('desktop');
    setPreviewTheme('light');
    setCompareMode('good');
    setXrayOn(false);
    setCodeFormat('html');
    if (def.states?.length) {
      setPreviewState(def.states.some(s => s.id === 'error') ? 'error' : def.states[0].id);
    }
    window.addEventListener('hashchange', selectView);
    return () => window.removeEventListener('hashchange', selectView);
  }, [def, id]);

  if (!def) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-paper text-ink">
        <h1 ref={titleRef} tabIndex={-1} className="text-xl font-bold mb-4 font-display">パターンが見つかりません</h1>
        <button onClick={() => navigate('/')} className="text-primary hover:underline">ホームへ</button>
      </div>
    );
  }

  const relatedKnowledge = relatedEntries;
  const kind = getPatternKind(def);
  const kindLabel = patternKindLabels[kind];

  const handleParamChange = (key: string, value: number) => {
    setParamValues(prev => ({ ...prev, [key]: value }));
  };

  const handleResetParams = () => {
    const defaults: Record<string, number> = {};
    def.params.forEach(param => {
      defaults[param.key] = param.default;
    });
    setParamValues(defaults);
  };

  const handleCopy = async (text: string) => {
    setCopyStatus('idle');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access unavailable');
      await navigator.clipboard.writeText(text);
      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      window.location.assign('/browse');
    }
  };

  const values = { ...Object.fromEntries(def.params.map(param => [param.key, param.default])), ...paramValues };
  const codes = def.generateCodes ? def.generateCodes(values) : null;
  const code = codes ? codes[codeFormat] : def.generateCode(values);
  const prompt = [def.generatePrompt(values), patternSelectionBrief(def.id)].join('\n\n');
  const activeCopyText = activeTab === 'prompt' ? prompt : code;

  const segBtn = (active: boolean) =>
    `min-h-9 px-2.5 py-1 text-[11px] font-mono border transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
      active
        ? 'border-ink bg-ink text-paper font-semibold'
        : 'border-ink-border bg-paper text-ink-muted hover:text-ink'
    }`;

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex items-center justify-between gap-3 py-3 border-b border-ink-border">
        <button
          onClick={handleBack}
          className="text-ink-muted hover:text-ink inline-flex min-h-11 px-2 items-center gap-1.5 text-xs font-medium transition-colors"
          aria-label="戻る"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>一覧へ</span>
        </button>
        <h1 ref={titleRef} tabIndex={-1} className="text-ink text-xl font-medium leading-tight tracking-tight flex-1 font-display">
          {def.title}
        </h1>
        <span className="px-2 py-0.5 border border-ink-border text-[11px] font-mono text-ink-muted">
          {kindLabel}
        </span>
      </div>

      <DetailNavigation />
      <div className="flex-1 flex min-w-0 flex-col">
        <section id="visual" className="py-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border border-ink-border bg-surface p-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="プレビュー幅の切替">
              {(['mobile', 'tablet', 'desktop'] as PatternViewport[]).map(vp => (
                <button
                  key={vp}
                  type="button"
                  aria-pressed={viewport === vp}
                  onClick={() => setViewport(vp)}
                  className={segBtn(viewport === vp)}
                >
                  {vp === 'mobile' ? '375px' : vp === 'tablet' ? '768px' : '100%'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <div className="flex items-center gap-1" role="group" aria-label="プレビューの明暗切替">
                <button
                  type="button"
                  aria-pressed={previewTheme === 'light'}
                  onClick={() => setPreviewTheme('light')}
                  className={segBtn(previewTheme === 'light')}
                >
                  Light
                </button>
                <button
                  type="button"
                  aria-pressed={previewTheme === 'dark'}
                  onClick={() => setPreviewTheme('dark')}
                  className={segBtn(previewTheme === 'dark')}
                >
                  Dark
                </button>
              </div>

              {def.comparison && (
                <div className="flex items-center gap-1" role="group" aria-label="改善例と失敗例の比較">
                  <button
                    type="button"
                    aria-pressed={compareMode === 'good'}
                    onClick={() => setCompareMode('good')}
                    className={segBtn(compareMode === 'good')}
                  >
                    {def.comparison.goodLabel ?? '改善例'}
                  </button>
                  <button
                    type="button"
                    aria-pressed={compareMode === 'bad'}
                    onClick={() => setCompareMode('bad')}
                    className={segBtn(compareMode === 'bad')}
                  >
                    {def.comparison.badLabel ?? '失敗例'}
                  </button>
                </div>
              )}

              {def.xrayNotes && (
                <button
                  type="button"
                  aria-pressed={xrayOn}
                  onClick={() => setXrayOn(v => !v)}
                  className={`min-h-9 px-2.5 py-1 text-[11px] font-mono border transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                    xrayOn
                      ? 'border-[#2555FF] bg-[#2555FF] text-white font-semibold'
                      : 'border-ink-border bg-paper text-ink-muted hover:text-ink'
                  }`}
                >
                  X-RAY {xrayOn ? 'ON' : 'OFF'}
                </button>
              )}
            </div>
          </div>

          {def.states && def.states.length > 0 && compareMode === 'good' && (
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="UI状態の切替">
              <span className="text-[11px] font-mono text-ink-muted mr-1">STATE:</span>
              {def.states.map(st => (
                <button
                  key={st.id}
                  type="button"
                  aria-pressed={previewState === st.id}
                  onClick={() => setPreviewState(st.id)}
                  className={segBtn(previewState === st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          )}

          <div
            className={`relative w-full ${
              kind === 'style' || kind === 'layout' || Boolean(def.states) ? 'min-h-[280px] py-8' : 'aspect-[4/3]'
            } border border-ink-border flex flex-col items-center justify-center overflow-x-auto group transition-colors ${
              previewTheme === 'dark' ? 'bg-[#121419]' : 'bg-surface'
            }`}
          >
            <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-45"></div>
            <div
              className="relative z-10 flex items-center justify-center px-3 mx-auto transition-[max-width] duration-200"
              style={{ width: '100%', maxWidth: VIEWPORT_WIDTHS[viewport] }}
            >
              <def.Preview
                values={values}
                paused={motionPaused}
                theme={previewTheme}
                state={previewState}
                compare={compareMode}
                xray={xrayOn}
              />
            </div>

            <div className="absolute bottom-3 right-3 flex border border-ink-border bg-paper/90 px-2.5 py-1">
              <div className="flex items-center gap-2 text-[11px] font-mono text-ink-muted">
                <span className="flex size-1.5 rounded-full bg-accent"></span>
                {compareMode === 'bad' ? 'BAD EXAMPLE' : 'LIVE PREVIEW'} · {VIEWPORT_WIDTHS[viewport]}
              </div>
            </div>
          </div>

          {def.comparison && (
            <div className="border border-ink-border bg-surface p-3 text-xs leading-relaxed space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 border border-ink-border bg-paper font-mono text-[11px] text-ink">
                  変えた1要素：{def.comparison.changedElement}
                </span>
                <span className="font-semibold text-ink">
                  {compareMode === 'good' ? '改善例のポイント' : '失敗例の問題点'}
                </span>
              </div>
              <p className="text-ink-muted">
                {compareMode === 'good' ? def.comparison.goodReason : def.comparison.badReason}
              </p>
            </div>
          )}

          {xrayOn && def.xrayNotes && (
            <div className="border border-[#2555FF] bg-surface p-3 text-xs space-y-1">
              <div className="font-mono font-semibold text-[#2555FF]">X-RAY 構造チェック</div>
              <ul className="list-disc pl-5 space-y-1 text-ink-muted">
                {def.xrayNotes.map(note => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          {def.continuousMotion && (
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <button type="button" aria-pressed={motionPaused} onClick={() => setMotionPaused(value => !value)}
                className="min-h-11 px-3 py-2 border border-ink-border bg-surface text-xs text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                プレビューの動きを一時停止
              </button>
              <span role="status" className="text-xs text-ink-muted">{motionPaused ? '動きを一時停止しました。' : '端末の設定に合わせて表示しています。'}</span>
            </div>
          )}
        </section>

        <section id="structure" className="pb-5 border-t border-ink-border pt-4">
          <p className="text-sm leading-relaxed text-ink">{def.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {def.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 border border-ink-border text-[11px] font-mono text-ink-muted">
                {tag}
              </span>
            ))}
          </div>
        </section>

        {relatedKnowledge.length > 0 && <section aria-labelledby="related-knowledge-heading" className="mb-5 border-t border-ink-border pt-4" lang="ja">
          <h2 id="related-knowledge-heading" className="text-sm font-bold">知識ベースの関連企画</h2>
          <ul className="mt-2 space-y-1">{relatedKnowledge.map(item => <li key={item.id}><Link to={`/knowledge/${item.id}`} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">{item.titleJa}（企画段階）</Link></li>)}</ul>
        </section>}

        <div id="ai-code" className="bg-paper border-y border-ink-border">
          <div className="flex justify-between items-end">
            <button
              aria-pressed={activeTab === 'code'} onClick={() => setActiveTab('code')}
              className={`flex-1 min-h-11 pb-2.5 pt-2.5 text-center text-xs font-medium border-b-2 transition-colors ${activeTab === 'code' ? 'border-primary text-ink font-semibold' : 'border-transparent text-ink-muted hover:text-ink'}`}
            >
              コード
            </button>
            <button
              aria-pressed={activeTab === 'prompt'} onClick={() => setActiveTab('prompt')}
              className={`flex-1 min-h-11 pb-2.5 pt-2.5 text-center text-xs font-medium border-b-2 transition-colors ${activeTab === 'prompt' ? 'border-primary text-ink font-semibold' : 'border-transparent text-ink-muted hover:text-ink'}`}
            >
              AIへの指示文
            </button>
            <button
              aria-pressed={activeTab === 'parameters'} onClick={() => setActiveTab('parameters')}
              className={`flex-1 min-h-11 pb-2.5 pt-2.5 text-center text-xs font-medium border-b-2 transition-colors ${activeTab === 'parameters' ? 'border-primary text-ink font-semibold' : 'border-transparent text-ink-muted hover:text-ink'}`}
            >
              詳細
            </button>
          </div>
        </div>

        <div className="py-4">
          <p role="status" aria-label="コピー結果" aria-live="polite" className={`text-xs font-medium mb-2 ${copyStatus === 'error' ? 'text-red-700' : 'text-ink-muted'}`}>
            {copyStatus === 'error' ? 'コピーできませんでした。文章を選択してコピーするか、ブラウザのクリップボード設定を確認してください。' : copyStatus === 'success' ? 'クリップボードにコピーしました。' : ''}
          </p>
          {activeTab === 'code' && (
            <p className="text-xs font-mono text-ink-muted mb-2">MITライセンス · 商用利用・改変・再配布可</p>
          )}
          {activeTab !== 'parameters' && (
            <button
              title={activeTab === 'prompt' ? 'AIへの指示文をコピー' : 'コードをコピー'}
              onClick={() => handleCopy(activeCopyText)}
              className="min-h-11 px-5 py-2.5 border border-ink bg-ink text-paper hover:opacity-90 text-xs font-semibold inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {copyStatus === 'success' ? 'コピーしました' : activeTab === 'prompt' ? 'AIへの指示文をコピー' : 'コードをコピー'}
            </button>
          )}
        </div>

        {activeTab === 'parameters' && (
          <section className="py-2 space-y-6">
            {def.params.length > 0 ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-ink-muted">パラメータ調整</span>
                  <button
                    type="button"
                    onClick={handleResetParams}
                    className="min-h-9 px-2.5 py-1 border border-ink-border text-[11px] font-mono text-ink-muted hover:text-ink"
                  >
                    初期値に戻す
                  </button>
                </div>
                {def.params.map(param => {
                  const min = param.min ?? 0;
                  const max = param.max ?? 100;
                  const value = paramValues[param.key] ?? param.default;
                  const percent = max === min ? 0 : ((value - min) / (max - min)) * 100;

                  return (
                    <div key={param.key} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label htmlFor={`pattern-param-${param.key}`} className="text-xs font-semibold text-ink">
                          {param.label}
                        </label>
                        <span className="text-xs font-mono px-2 py-0.5 text-ink border border-ink-border bg-surface">
                          {value}{param.unit}
                        </span>
                      </div>
                      <div className="relative h-6 flex items-center focus-within:ring-2 focus-within:ring-primary">
                        <div className="absolute left-0 right-0 h-0.5 bg-ink-border overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${percent}%` }}></div>
                        </div>
                        <input
                          id={`pattern-param-${param.key}`}
                          className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                          max={param.max}
                          min={param.min}
                          step={param.step}
                          type="range"
                          value={value}
                          onChange={e => handleParamChange(param.key, parseFloat(e.target.value))}
                          aria-label={param.label}
                        />
                        <div
                          className="absolute top-1/2 w-3.5 h-3.5 bg-ink rounded-full border-2 border-paper z-0 pointer-events-none"
                          style={{
                            left: `${percent}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="border border-ink-border bg-surface p-4 text-sm text-ink-muted">
                このパターンには調整できる項目がありません。
              </div>
            )}

            {def.verification ? (
              <div className="border-t border-ink-border pt-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold font-display text-ink">検証済み品質ゲート</h2>
                  <span className="text-[11px] font-mono text-ink-muted">確認日：{def.verification.verifiedDate}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {[
                    ['WCAG AA コントラスト', def.verification.contrastAA],
                    ['キーボード＆ARIA', def.verification.keyboardTested],
                    ['タップ領域 44px+', def.verification.touchTarget44],
                    ['動きを減らす対応', def.verification.reducedMotion],
                    ['360px〜1280px 耐久', def.verification.responsive360],
                    ['HTML版 外部依存ゼロ', def.verification.zeroDepsHtml],
                  ].map(([label, ok]) => (
                    <div key={String(label)} className="border border-ink-border bg-surface px-2.5 py-2 flex items-center gap-1.5">
                      <span aria-hidden="true" className="font-mono font-bold text-ink">{ok ? '✓' : '—'}</span>
                      <span className="text-ink">{String(label)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-ink-border pt-5">
                <div className="bg-surface p-3.5 border border-ink-border flex flex-col gap-1.5">
                  <div className="text-xs font-mono text-ink-muted">描画性能</div>
                  <span className="text-xs font-semibold text-ink">未計測</span>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {def.performanceNotes ?? '組み込み先の画面と端末で描画の負荷を確認してください。'}
                  </p>
                </div>
                <div className="bg-surface p-3.5 border border-ink-border flex flex-col gap-1.5">
                  <div className="text-xs font-mono text-ink-muted">アクセシビリティ</div>
                  <span className="text-xs font-semibold text-ink">未監査</span>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {def.a11yNotes ?? '実際の画面で、動きを減らす設定、フォーカスの見やすさ、コントラストを確認してください。'}
                  </p>
                </div>
              </div>
            )}

            {patternGuides[def.id] && (
              <div className="border-t border-ink-border pt-6 space-y-4">
                <h2 className="text-base font-bold font-display">このパターンの使い方</h2>
                <PatternUsage guide={patternGuides[def.id]} id={def.id} />
                <Link to="/guide" className="inline-block text-sm text-ink underline underline-offset-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">使い方ガイドを読む</Link>
              </div>
            )}

            {def.responsiveNotes && (
              <div className="border border-ink-border bg-surface p-3.5">
                <div className="text-xs font-bold text-ink mb-1">画面幅に応じた調整</div>
                <p className="text-xs leading-relaxed text-ink-muted">{def.responsiveNotes}</p>
              </div>
            )}

            {def.source && (
              <div className="border border-ink-border p-3.5">
                <div className="text-xs font-bold text-ink mb-1">出典・着想</div>
                {def.source.url ? (
                  <a href={def.source.url} className="text-xs text-primary font-medium underline underline-offset-4" target="_blank" rel="noreferrer">
                    {def.source.label}
                  </a>
                ) : (
                  <p lang="en" className="text-xs text-ink-muted">{def.source.label}</p>
                )}
                {def.source.note && <p lang="en" className="text-[11px] leading-relaxed text-ink-muted mt-1">{def.source.note}</p>}
              </div>
            )}

            <div role="note" className="border border-ink-border bg-surface p-3.5 text-xs leading-relaxed text-ink">
              <p>コードと例文はMITライセンスで利用できます。配布時には著作権表示と許諾文を保持してください。</p>
              <Link to="/licenses" className="text-primary underline underline-offset-2">権利の確認状況と適用範囲を見る</Link>
            </div>
          </section>
        )}

        {activeTab === 'code' && (
          <section className="py-2 space-y-3">
            {codes && (
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="出力コード形式の切替">
                {(['html', 'tailwind', 'react'] as PatternCodeFormat[]).map(fmt => (
                  <button
                    key={fmt}
                    type="button"
                    aria-pressed={codeFormat === fmt}
                    onClick={() => setCodeFormat(fmt)}
                    className={segBtn(codeFormat === fmt)}
                  >
                    {CODE_FORMAT_LABELS[fmt]}
                  </button>
                ))}
              </div>
            )}
            <div role="note" className="border border-ink-border bg-surface p-3.5 text-xs leading-relaxed text-ink">
              <p>コードと例文はMITライセンスで利用できます。配布時には著作権表示と許諾文を保持してください。</p>
              <Link to="/licenses" className="text-primary underline underline-offset-2">権利・利用条件を読む</Link>
            </div>
            <div className="bg-surface p-4 border border-ink-border relative">
              <pre className="text-xs font-mono text-ink overflow-x-auto whitespace-pre-wrap break-words leading-relaxed">
                {code}
              </pre>
            </div>
          </section>
        )}

        {activeTab === 'prompt' && (
          <section className="py-2">
            <div className="bg-surface p-4 border border-ink-border relative">
              <h3 className="text-xs font-mono text-ink-muted uppercase tracking-wider mb-2">ChatGPT / Codex / Claude / v0</h3>
              <p className="text-xs text-ink leading-relaxed font-mono whitespace-pre-wrap break-words">{prompt}</p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default PatternDetail;
