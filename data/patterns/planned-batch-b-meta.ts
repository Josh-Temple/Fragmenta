import type { PatternChoice } from '../pattern-choices';
import type { PatternGuide } from '../pattern-guides';
import type { PatternRightsRecord } from '../pattern-rights';

export const plannedBatchBRights: Record<string, PatternRightsRecord> = {
  'before-after-slider': {
    status: 'CONFIRMED',
    grantActive: true,
    sourcePath: 'data/patterns/planned-batch-b.tsx',
    outputFormat: 'HTML + CSS + JavaScript / Tailwind / React',
    dependencyNote: 'Self-contained inline SVG sample and native range input; no remote image or third-party library.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'scroll-progress-reveal': {
    status: 'CONFIRMED',
    grantActive: true,
    sourcePath: 'data/patterns/planned-batch-b.tsx',
    outputFormat: 'HTML + CSS + JavaScript / Tailwind / React',
    dependencyNote: 'Passive scroll listener and native IntersectionObserver; no third-party library.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'aurora-gradient': {
    status: 'CONFIRMED',
    grantActive: true,
    sourcePath: 'data/patterns/planned-batch-b.tsx',
    outputFormat: 'HTML + CSS / Tailwind / React',
    dependencyNote: 'Pure CSS radial gradients and native pause checkbox; no remote asset or runtime library.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'kinetic-typography': {
    status: 'CONFIRMED',
    grantActive: true,
    sourcePath: 'data/patterns/planned-batch-b.tsx',
    outputFormat: 'HTML + CSS / Tailwind / React',
    dependencyNote: 'System font stack and pure CSS keyframes with pause toggle; no third-party library.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'responsive-bento-grid': {
    status: 'CONFIRMED',
    grantActive: true,
    sourcePath: 'data/patterns/planned-batch-b.tsx',
    outputFormat: 'HTML + CSS / Tailwind / React',
    dependencyNote: 'Pure CSS Grid layout; no JavaScript or external library.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
  'file-upload-dropzone': {
    status: 'CONFIRMED',
    grantActive: true,
    sourcePath: 'data/patterns/planned-batch-b.tsx',
    outputFormat: 'HTML + CSS + JavaScript / Tailwind / React',
    dependencyNote: 'Native input[type="file"] and browser File API; server upload endpoint is intentionally unimplemented.',
    sampleTextNote: 'The rights holder authorized MIT for the exported code and sample text.',
  },
};

export const plannedBatchBGuides: Record<string, PatternGuide> = {
  'before-after-slider': {
    codeFormat: 'HTML + CSS + JavaScript / Tailwind / React',
    useWhen: '改修前後の画面や補正前後の写真など、同じ構図の2枚を1本の境界線で直接見比べたいときに使います。',
    integrationSteps: [
      '比較する2枚の画像またはSVGを同じアスペクト比で用意し、Before / After レイヤーへ差し替えます。',
      'ポインター操作と標準の input[type="range"] を同じ割合状態へ同期させます。',
      '比較する実素材の利用許諾と代替テキスト（aria-label / alt）を確認します。',
    ],
    limitations: [
      '異なるアスペクト比や解像度の画像を混ぜると境界線がずれます。同じ構図・比率のペアで使ってください。',
      '見本は自前SVGです。実写真を使う場合は権利処理と読み込み最適化をアプリ側で行います。',
    ],
    parameterTips: [
      '初期の境界位置は50%を基準にし、見せたい変化が端に寄る場合のみ20〜80%で調整します。',
      '角の丸みを大きくするときは、四隅の Before / After ラベルと重ならない余白を保ちます。',
    ],
    verificationChecks: [
      'マウスドラッグ、タッチ、Tab＋左右矢印キーのすべてで境界位置が動くかを確認します。',
      'スクリーンリーダーで aria-valuetext が現在の割合として読み上げられるかを確かめます。',
    ],
  },
  'scroll-progress-reveal': {
    codeFormat: 'HTML + CSS + JavaScript / Tailwind / React',
    useWhen: '長い記事や手順ガイドで読了までの目安を示しつつ、視界に入った節を控えめに強調したいときに使います。',
    integrationSteps: [
      '進行バーを記事コンテナの上端に配置し、対象記事の scrollHeight と clientHeight から割合を計算します。',
      'IntersectionObserver で表示済みクラスを付与し、未到達の節も読める下限コントラストを残します。',
      '動きを減らす設定（prefers-reduced-motion: reduce）で即座に全文が表示されることを確認します。',
    ],
    limitations: [
      'フッターや関連記事を含めたページ全体で割合を計算すると、本文を読み終えても100%になりません。',
      'JavaScript が動作しない環境で本文が透明のまま隠れない初期スタイルを保ってください。',
    ],
    parameterTips: [
      '進行バーの高さは 3〜6px 程度に抑え、本文や見出しの視認を妨げないようにします。',
      '表示時の移動距離を大きくしすぎると読み始めの位置がぶれるため、0〜20px の範囲から試します。',
    ],
    verificationChecks: [
      '360px幅と1280px幅の両方で、スクロール端（0%・100%）と進行バーが一致するかを確認します。',
      '動きを減らす設定を有効にしたとき、移動やフェードなしで要点が読めるかを確かめます。',
    ],
  },
  'aurora-gradient': {
    codeFormat: 'HTML + CSS / Tailwind / React',
    useWhen: 'ヒーロー領域や特集カードの背面に、色がゆっくり移り変わる落ち着いた背景演出を添えたいときに使います。',
    integrationSteps: [
      'オーロラ層を aria-hidden="true" と pointer-events: none で分離し、前景テキストの下に保護レイヤー（scrim）を敷きます。',
      '背景の動きを止められる一時停止コントロール（最小高さ44px）をコンポーネント内に残します。',
      'Light / Dark 両モードと実機端末でぼかし描画の負荷と文字コントラストを計測します。',
    ],
    limitations: [
      '大きな filter: blur() はモバイル端末のGPU負荷を高めることがあります。性能は実機で測って判断してください。',
      '背景色の変化だけで状態や意味を伝える用途には適しません。',
    ],
    parameterTips: [
      '変化の周期は10〜20秒のゆっくりした値から始め、光の強さを抑えて文字の読みやすさを優先します。',
      'ぼかし量を増やしたときは、コンテナの overflow: hidden で横はみ出しを防ぎます。',
    ],
    verificationChecks: [
      '一時停止操作と prefers-reduced-motion: reduce で背景が確実に静止するかを確認します。',
      '最も明るい色と暗い色が文字の背後に来た瞬間でも WCAG AA（4.5:1以上）を満たすかを確かめます。',
    ],
  },
  'kinetic-typography': {
    codeFormat: 'HTML + CSS / Tailwind / React',
    useWhen: 'セクションの扉や短いキーメッセージに、読みやすさを保ったまま控えめな登場演出を加えたいときに使います。',
    integrationSteps: [
      '見出し要素本体に統一した aria-label を置き、装飾用の行 span には aria-hidden="true" を付けます。',
      '再再生と一時停止の操作ボタン（各44px以上）を添え、長い日英見出しでも折り返すスタイルにします。',
      'prefers-reduced-motion: reduce では初手から静止表示になることを確認します。',
    ],
    limitations: [
      '長い本文段落やエラー案内・重要手順への適用は避け、短い見出しに限定してください。',
      '1文字単位の過度な span 分割は描画負荷と読み上げ崩れの原因になります。',
    ],
    parameterTips: [
      '登場時間は 500〜900ms、行ごとの時差は 80〜140ms 程度に抑えると待ち時間を感じにくくなります。',
      '時差を広げすぎると下段の行が読めるまで時間がかかるため、3行以内で調整します。',
    ],
    verificationChecks: [
      'スクリーンリーダーで1つの連続した見出しとして自然に読み上げられるかを確認します。',
      '360px幅で長い日本語・英語混在の見出しを入れ、一時停止と動きを減らす設定を試します。',
    ],
  },
  'responsive-bento-grid': {
    codeFormat: 'HTML + CSS / Tailwind / React',
    useWhen: '重要度の異なる概要カード・指標・補足情報を1画面に整理し、画面幅に応じて列数を切り替えたいときに使います。',
    integrationSteps: [
      '各カードを article 要素として重要度順に記述し、1列→2列→3列のブレークポイントを CSS Grid で定義します。',
      'すべての列に minmax(0, 1fr)、各カードに min-width: 0 と overflow-wrap: anywhere を指定します。',
      '固定高さを設けず、長文やフォントサイズ拡大に合わせて縦に伸びる挙動を確認します。',
    ],
    limitations: [
      'CSS の order で見た目だけ並び替えると、キーボード移動順と視覚順が食い違います。',
      '詳細な数値比較や多数の行を並べる用途にはレスポンシブデータテーブルが適します。',
    ],
    parameterTips: [
      '間隔は 12〜20px を目安にし、360px幅でカード内の余白が圧迫されないように調整します。',
      '主役カードの span 2 は2列以上表示できる幅に限定し、1列表示では自動で span 1 に戻します。',
    ],
    verificationChecks: [
      '360px・768px・1280px の各幅で、カード列数、間隔、読み順（Tab順）を確認します。',
      '日本語と英語の長文見出しを入れ、見切れや横スクロールが起きないかを確かめます。',
    ],
  },
  'file-upload-dropzone': {
    codeFormat: 'HTML + CSS + JavaScript / Tailwind / React',
    useWhen: '添付資料や画像をドラッグ＆ドロップとキーボードのファイル選択の両方から安全に選びたいときに使います。',
    integrationSteps: [
      'ネイティブの input[type="file"] と label ボタンを紐付け、対応形式と上限サイズを事前に明示します。',
      '選択直後は「端末内で選択済み（未送信）」として表示し、実際のサーバー送信は明示的な送信操作に分けます。',
      '実運用ではサーバー側でも MIME タイプ・拡張子・サイズ上限・ウイルス検査を必ず実施します。',
    ],
    limitations: [
      'このパターン単体にはサーバー送信処理やストレージ保存は含まれません。',
      'フロントエンドの accept 属性やサイズ検査は補助であり、サーバー側検証の代わりにはなりません。',
    ],
    parameterTips: [
      '上限サイズはバックエンドの実際の制限値と一致させ、超過時は具体的な対処手順を示します。',
      'ドラッグ中の視覚変化は破線枠と背景色の両方で示し、色だけに頼らない設計にします。',
    ],
    verificationChecks: [
      'ドラッグ＆ドロップに加え、Tab と Enter / Space で標準ファイル選択が開けるかを確認します。',
      '選択直後（未送信）と送信実行後の表示が明確に区別されているかを確かめます。',
    ],
  },
};

export const plannedBatchBChoices: Readonly<Record<string, PatternChoice>> = {
  'before-after-slider': {
    useJa: '改修前後の画面や補正前後の写真など、同じ構図の2枚を境界線で直接見比べたいとき。',
    avoidJa: '構図や比率が異なる2枚を重ねると比較にならず、細部の違いも読み取りにくい。',
    checkJa: 'ポインター操作、矢印キー操作、aria-valuetext の読み上げ、360px幅での切り抜きを確かめる。',
    avoidWhen: '構図が異なる画像や、3枚以上の案を同時に見比べたい場面には並列レイアウトを選びます。',
    startWith: '同比率の2枚を揃えて input[type="range"] と同期させ、44pxハンドルとキーボード操作を確認してから初期位置を調整します。',
    related: [
      { id: 'editorial-split-layout', reason: 'Compare two items side by side with written notes.', reasonJa: '文章の補足と一緒に2つを並べて見比べる。' },
      { id: 'glass-tilt', reason: 'Compare a single visual showcase card without split comparison.', reasonJa: '1枚のビジュアルを単体で見せるカードと比べる。' },
    ],
  },
  'scroll-progress-reveal': {
    useJa: '長い解説記事や手順書で、読了までの位置を示しながら節の切り替わりを穏やかに伝えたいとき。',
    avoidJa: '短いページや操作画面に付けると視線の邪魔になり、過度なフェードは本文の発見を遅らせる。',
    checkJa: '対象記事のスクロール量と進捗バーの一致、狭い画面での表示、動きを減らす設定で全文が読めるかを確認する。',
    avoidWhen: '1画面で収まる短い案内や、即座に全項目を見渡す必要があるフォームには不要です。',
    startWith: '対象コンテナの実高さに合わせて進捗バーを同期させ、動きを減らす設定で本文が隠れないことを確かめてから移動量を調整します。',
    related: [
      { id: 'article-table-of-contents', reason: 'Let readers jump directly between sections.', reasonJa: '読者が目当ての節へ直接移動するなら目次を使う。' },
      { id: 'readable-article', reason: 'Focus on clean long-form typography without scroll motion.', reasonJa: '動きを省いて読みやすい本文組版に集中する。' },
    ],
  },
  'aurora-gradient': {
    useJa: '特集ページやヒーロー領域の背景に、色がゆっくり移り変わる柔らかな奥行きを添えたいとき。',
    avoidJa: '背景の彩度が高すぎるまま文字を直接乗せるとコントラストが崩れ、集中して読む本文には不向き。',
    checkJa: '一時停止操作、動きを減らす設定、文字背後のコントラスト（AA以上）、実機での描画負荷を確認する。',
    avoidWhen: '長文の読み物や密なデータ表の全面背景、省電力・低負荷が最優先の画面では静止背景を選びます。',
    startWith: '保護レイヤー（scrim）と一時停止操作を先に組み込み、静止状態でも文字がくっきり読めることを確かめてから速度とぼかしを調整します。',
    related: [
      { id: 'warm-neo-brutalist-editorial', reason: 'Compare a static high-contrast editorial style.', reasonJa: '動きのない高コントラストな紙面表現と比べる。' },
      { id: 'glass-tilt', reason: 'Compare another ambient visual surface treatment.', reasonJa: '別の視覚的な奥行き表現と比較する。' },
    ],
  },
  'kinetic-typography': {
    useJa: 'セクション扉や短いキャッチコピーに、意味を損なわず控えめなリズムと登場感を加えたいとき。',
    avoidJa: '長い説明文やエラーメッセージに使うと読み始めが遅れ、文字分割で読み上げが壊れやすい。',
    checkJa: '統一 aria-label による読み上げ、一時停止、動きを減らす設定、長い日英見出しの360px折り返しを確認する。',
    avoidWhen: '重要な警告文、手順本文、頻繁に再表示されるUIラベルには静的な見出しを使います。',
    startWith: '見出し全体の aria-label と静止状態での組版を先に整え、360px幅で折り返しを確認してから登場時間と時差を加えます。',
    related: [
      { id: 'glitch-text', reason: 'Compare a sharper display-only text distortion effect.', reasonJa: 'より強い装飾向けのずれ表現と比べる。' },
      { id: 'readable-article', reason: 'Keep body copy static and easy to scan.', reasonJa: '本文は静かで読みやすい組版に任せる。' },
    ],
  },
  'responsive-bento-grid': {
    useJa: '重要度の異なる要約・指標・行動導線を大きさの違うカードで整理し、画面幅に合わせて組み替えたいとき。',
    avoidJa: '全項目が同じ構造の比較データや、大量の行を並べる一覧では視線の動きが散らばりやすい。',
    checkJa: 'PC・タブレット・360pxスマホでの列数と間隔、DOMの読み順、日英長文の折り返しを確認する。',
    avoidWhen: '複数項目を同じ列軸で厳密に比較したい場合はテーブルや料金比較表を選びます。',
    startWith: '1列（360px）の読み順と長文折り返しを先に整えてから、2列・3列での span 2 配分と間隔を調整します。',
    related: [
      { id: 'metric-summary', reason: 'Present uniform KPI cards with period context.', reasonJa: '同形のKPI数値を並べるなら指標カードを使う。' },
      { id: 'responsive-data-table', reason: 'Compare structured rows and columns directly.', reasonJa: '行と列で厳密に見比べるならデータ表を使う。' },
    ],
  },
  'file-upload-dropzone': {
    useJa: 'ユーザーがファイルをドラッグまたはキーボード操作で選び、内容を確認してから送信したいとき。',
    avoidJa: 'ドラッグ専用でキーボードから選べない設計や、選択しただけで送信完了に見せる表示は誤操作を招く。',
    checkJa: '標準ファイル選択、ドラッグ中の表示、対応形式と上限サイズの事前案内、端末内選択とサーバー送信の区別を確認する。',
    avoidWhen: '単純な1件の添付で画面スペースが限られる場合は、簡潔な標準ファイル入力とヒント文だけでも十分です。',
    startWith: 'ネイティブ input[type="file"] と形式・サイズ案内を組み込み、端末内選択（未送信）と送信実行の状態を分けてからドラッグ演出を足します。',
    related: [
      { id: 'inline-validation', reason: 'Provide clear field-level error recovery next to inputs.', reasonJa: '入力条件とエラー回復の伝え方を揃える。' },
      { id: 'empty-state', reason: 'Guide the user clearly when no file is attached yet.', reasonJa: '未選択時の案内設計を参考にする。' },
    ],
  },
};
