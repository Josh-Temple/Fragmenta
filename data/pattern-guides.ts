import { practicalExamples } from './patterns/practical-patterns';
import { plannedBatchAExamples } from './patterns/planned-batch-a';
import { plannedBatchBGuides } from './patterns/planned-batch-b-meta';

export interface PatternGuide {
  codeFormat: string;
  useWhen: string;
  integrationSteps: string[];
  limitations: string[];
  parameterTips: string[];
  verificationChecks: string[];
}

// Describe the current generated examples, not certified components.
export const patternGuides: Record<string, PatternGuide> = {
  ...plannedBatchBGuides,
  ...Object.fromEntries(plannedBatchAExamples.map(example => [example.id, {
    codeFormat: 'HTML + CSS + インラインJS（Tailwind / React版あり）',
    useWhen: example.description,
    integrationSteps: [
      'HTML・CSS・インラインJS（またはTailwind / React版）をまとめて組み込みます。外部UIライブラリは不要です。',
      '文言、候補データ、実際の操作ハンドラーをアプリ仕様に合わせて差し替えます。',
      '360px〜1280pxの画面幅、キーボード操作、Light/Dark配色、動きを減らす設定を実画面で確認します。',
    ],
    limitations: [
      example.guidance,
      'プレビューは単体デモです。本番アプリでは状態管理、通信エラー処理、フォーカス復帰をアプリ全体の設計に合わせて接続してください。',
    ],
    parameterTips: [
      '要素の間隔（--space）を変えると外枠・内側の余白と要素間ギャップが連動します。',
      '角の丸み（--radius）は外観トーンの調整用です。操作性と44px最小タップ領域は保たれます。',
    ],
    verificationChecks: [
      '画面幅360・768・1280pxで横はみ出しとタップ領域（44px以上）を確認します。',
      'キーボード操作（Tab / Enter / Escape / 矢印キー）と prefers-reduced-motion: reduce を確認します。',
    ],
  }])),
  ...Object.fromEntries(practicalExamples.map(example => [example.id, {
    codeFormat: 'HTML + CSS（ネイティブCSSネスト）',
    useWhen: example.description,
    integrationSteps: ['sectionとstyleを一緒に組み込みます。外部ライブラリは不要です。', '例文、データ、リンク先を差し替えます。同じ作例を複数置く場合は、各IDと参照先が重複しないようにします。', 'CSSネストに対応したブラウザで、組み込み先のレイアウトを確認します。'],
    limitations: [example.guidance, 'プレビューは独立した文書です。組み込み先の画面遷移、フォーム、フォント、セキュリティ設定を別途確認してください。再利用の許諾は未確定です。'],
    parameterTips: ['要素の間隔を変えると、隙間と内側の余白がピクセル単位で変わります。', '角の丸みは外観を調整する値です。操作の仕組みは変わりません。'],
    verificationChecks: ['画面幅360、768、1280pxで、表示とキーボード操作を試します。', '初期値と変更後の値、長文、複数の作例を並べた状態を試します。性能やアクセシビリティの認証は受けていません。'],
  }])),
  'elastic-button': {
    codeFormat: 'HTML + CSS',
    useWhen: '通常のボタンに、ポインターを重ねたときと押したときの反応を加えたいときに使います。',
    parameterTips: [
      '時間を変え、キーボードでのフォーカスとポインターでの反応を別々に試します。',
      '浮き上がる距離に合わせ、フォーカスの枠が欠けない余白を取ります。',
      '押したときの倍率を下げても、ラベルが読めて周囲の部品がずれないかを確認します。',
    ],
    verificationChecks: [
      '実際の操作をキーボードとタッチで試し、使用不可や処理待ちの状態も確認します。',
      '動きを減らす設定で、組み込み先の枠内にボタンとフォーカスが収まるかを確認します。',
    ],
    integrationSteps: [
      'ボタンとCSSをまとめてコピーし、ラベルを実際の操作名に変えます。',
      '通常の操作には type="button"、フォームの送信には type="submit" を指定し、処理をつなぎます。',
      '既定値で試した後、距離、倍率、時間を一つずつ変えて比べます。',
    ],
    limitations: [
      '操作の実行、使用不可や読み込み中の状態はアプリ側で実装します。',
      'ホバーは補助的な反応です。動きを減らしても、フォーカスとタッチで押せる範囲を保ちます。',
    ],
  },
  'smart-skeleton': {
    codeFormat: 'HTML + CSS',
    useWhen: 'データを待っている間、後から入る内容のおおよその形を示すときに使います。',
    parameterTips: [
      '光が横切る時間は1周期の長さです。大きい値ほどゆっくり動き、通信の所要時間とは関係しません。',
      '光の不透明度で明暗差が変わります。一時停止中や動きを減らす設定でも見比べます。',
    ],
    verificationChecks: [
      '内容あり、0件、エラーのいずれでも、読み込み後に仮表示が消えるかを確認します。',
      'Tabで一時停止に移動し、スペースで切り替えます。複数置いた場合も選んだ例だけが止まるかを確かめます。',
    ],
    integrationSteps: [
      '仮表示のHTMLとCSSを、取得した内容を入れる領域に置きます。',
      '通信が終わったら、内容、0件の案内、またはエラーに切り替えます。',
      '読み込み通知は一度にし、装飾図形を読み上げから除きます。',
    ],
    limitations: [
      '通信、進捗の推定、エラーからの復帰はアプリ側で実装します。',
      '生成コードの一時停止操作を残し、通信が終わったら仮表示を取り除きます。',
    ],
  },
  'glass-tilt': {
    codeFormat: 'React JSX',
    useWhen: 'ホバーしなくても読める小さなカードに、奥行きを添えたいときに使います。',
    parameterTips: [
      '傾きは小さな値から試します。',
      'ぼかしは背面の描画に作用します。実際の背景と端末で負荷を測って調整します。',
    ],
    verificationChecks: [
      '傾いた状態で一時停止し、元の角度に戻って、再開までポインターに反応しないかを確かめます。',
      'ポインターを離す操作、タッチ、動きを減らす設定で試し、静止中も内容を読めるかを確認します。',
    ],
    integrationSteps: [
      'Reactのインポート、コンポーネント、スタイルを含むJSX全体をコピーします。',
      'ReactとJSXのコンパイルに対応したプロジェクトに組み込みます。',
      'カードの内容を差し替え、キーボード、タッチ、動きを減らす設定で試します。',
    ],
    limitations: [
      '傾きと光沢は装飾です。重要な情報や操作はポインターを動かさなくても利用できるようにします。',
      '一時停止の操作を残し、実際の画面でぼかしの負荷を測ります。',
      'カードには画像の役割が付いています。リンクやボタンを入れる場合は支援技術からも操作できる構造に変更してください。',
    ],
  },
  'fluid-toggle': {
    codeFormat: 'HTML + CSS',
    useWhen: 'オン・オフの設定をスイッチで示すときに使います。',
    parameterTips: [
      '動きの時間にかかわらず、選択状態は切り替えた時点で変わるようにします。',
      'つまみの横幅を変えたら、オンとオフの両端で枠からはみ出さないかを見ます。',
    ],
    verificationChecks: [
      '設定名を保って切り替え、オン・オフが読み上げで区別できるかを確認します。',
      '実際のページを再読み込みして設定の保存を確かめます。作例単体には保存処理がありません。',
    ],
    integrationSteps: [
      'label、標準のチェックボックス、CSSを一緒にコピーします。切り替え自体にJavaScriptは不要です。',
      '見える設定名を付け、読み上げ名と一致させます。',
      'チェック状態をアプリの設定につなぎます。フォームで送る場合は name を指定します。',
    ],
    limitations: [
      '設定の保存やAPIの呼び出しはアプリ側で実装します。',
      'スペースキー、フォーカス、状態の読み上げ、タッチ領域を確かめ、状態が変わってもラベルを保ちます。',
    ],
  },
  'glitch-text': {
    codeFormat: 'HTML + CSS',
    useWhen: 'ずれの演出を止めても意味が通じる短い題字に使います。',
    parameterTips: [
      'ずれの量を変えると、切り出した層が左右に動きます。一時停止した題字と比較します。',
    ],
    verificationChecks: [
      '一時停止をスペースキーで操作し、文字を残して両方の層が止まるかを確かめます。',
      '表示文字、data-text、読み上げ名の一致と、狭い画面での折り返しを確認します。',
    ],
    integrationSteps: [
      '文字のHTML、疑似要素のCSS、キーフレームをまとめてコピーします。',
      '見本の「GLITCH」を替えるときは、表示文字、data-text、読み上げ名をそろえます。',
      '長い説明は静止した本文に置き、題字を狭い画面でも確認します。',
    ],
    limitations: [
      '作例は文字の演出に画像の役割を使います。実際のページには適切な見出し構造を用意してください。',
      '一時停止と動きを減らす設定に対応しています。光刺激への安全性やアクセシビリティ全体への適合を示すものではありません。',
    ],
  },
  'morph-fab': {
    codeFormat: 'HTML + CSS + JavaScript',
    useWhen: '小さなボタンが広がり、補助操作の候補を表示する動きを試すときに使います。',
    parameterTips: [
      '角の丸みは展開した面に適用されます。閉じた円形のボタンと開いた状態の両方を確認します。',
    ],
    verificationChecks: [
      'Enterとスペースキーで開閉し、その都度 aria-expanded の値を確かめます。',
      '操作を追加したら、それぞれの処理、フォーカスの順序、閉じるときの挙動を確かめます。',
    ],
    integrationSteps: [
      'ボタン、CSS、スクリプトを一緒にコピーします。スクリプトはHTMLの後に置くか、DOMの準備後に実行します。',
      '展開状態に応じて aria-expanded と読み上げ名が変わる関係を保ちます。',
      '実際の操作には個別のボタン、ラベル、処理を用意し、フォーカス順を決めます。',
    ],
    limitations: [
      '編集・削除・共有は操作名の見本です。各操作の処理やメニュー一式は含まれません。',
      '複数置くときはスクリプトと状態を作例ごとに分け、開閉、フォーカス、動きを減らす設定で試します。',
    ],
  },
  'warm-neo-brutalist-editorial': {
    codeFormat: 'HTML + CSS',
    useWhen: '短い記事や告知で、暖色の面と力強い文字、枠、影を使って見出しを目立たせるときに使います。',
    parameterTips: [
      '角の丸みは枠の太さとあわせて調整します。',
      '枠線を太くすると、枠の内側で使える幅が狭まります。',
      '影をずらす分だけ外側に余白を取ります。値が0なら狭い画面でも影はずれません。',
      '内側の余白は最長の見出しと日英両方の本文を入れて調整します。',
    ],
    verificationChecks: [
      '設定の異なる作例を並べ、角、枠、影、余白が互いに影響しないかを確かめます。',
      '作例の外に置いた .meta や .badge の見た目が変わらないかを確認します。',
    ],
    integrationSteps: [
      'HTMLとCSSをコピーし、見出し、補足情報、本文を実際の内容に替えます。',
      '組み込み先に合わせて見出しの階層を決め、意味の通る順番に並べます。',
      '角、枠、影、余白を調整し、長い日英の文章を入れて確認します。',
    ],
    limitations: [
      '記事の一部の外観を扱います。サイト全体の構造、長文の組版、操作部品は別途設計します。',
      '補足とバッジのCSSは .editorial-card 内に限定します。組み込み先とクラス名が重なる場合は変更し、調整値は作例ごとに持たせます。',
      '実際の色でコントラストを確かめ、影を画面内に収めます。装飾ラベルが実際の処理状態に見えないようにします。',
    ],
  },
  'editorial-split-layout': {
    codeFormat: 'HTML + CSS',
    useWhen: '日付や出典などの補足情報を本文のそばに載せるときに使います。',
    parameterTips: [
      '補足の列を広げると本文の幅が狭まります。',
      '列の間隔は長い出典名と実際の段落を入れて調整します。',
      '区切り線の太さで境界を強調できます。読み順は変わりません。',
    ],
    verificationChecks: [
      '単体ページを640px以下とそれより広い幅で開き、横罫・縦罫の切り替えと、補足から本文に進む読み順を確かめます。',
      '日英の長い見出し、文字拡大、設定の異なる例を二つ並べた状態を試します。',
    ],
    integrationSteps: [
      'section、aside、articleとCSSをHTMLページにコピーします。',
      '文章を替え、DOMでは補足を本文の前に置きます。',
      '長い出典名と本文を入れ、画面幅640pxの前後で段組みを確認します。',
    ],
    limitations: [
      '一覧では二段組みを縮小して示します。生成CSSは画面幅を基準にするため、コンテナだけのリサイズでは段組みが変わりません。',
      '補足情報を載せる列です。目次、現在の節の追跡、追従ナビは含みません。',
    ],
  },
};
