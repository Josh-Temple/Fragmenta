import type { DesignStyle } from './design-styles';

export type TokenFormat = 'css' | 'tailwind' | 'json';

export const MIT_TOKEN_HEADER = '/* Copyright (c) 2026 Josh Temple — MIT License */';

export interface DesignStyleAiPromptSpec {
  readonly id: string;
  readonly primaryTokens: readonly string[];
  readonly avoidTokens: readonly string[];
  readonly guardHints: readonly string[];
  readonly uiPromptJa: string;
  readonly imagePromptEn: string;
}

export interface DesignStyleTokenBundle {
  readonly css: string;
  readonly tailwind: string;
  readonly json: string;
}

interface RawAiPromptSpec {
  readonly primaryTokens: readonly string[];
  readonly avoidTokens: readonly string[];
  readonly guardHints: readonly string[];
  readonly uiDirectionJa: string;
  readonly imagePromptEn: string;
}

const fontStackMap: Readonly<Record<DesignStyle['tokens']['font'], string>> = {
  sans: 'Arial, "Noto Sans JP", sans-serif',
  serif: 'Georgia, "Noto Serif JP", serif',
  mono: '"Courier New", monospace',
};

const rawStyleAiPrompts: Readonly<Record<string, RawAiPromptSpec>> = {
  minimalism: {
    primaryTokens: [
      'reductive minimalism',
      'generous negative space',
      'hairline 1px borders',
      'achromatic quiet palette',
      'strict typographic hierarchy',
      'zero decorative chrome',
    ],
    avoidTokens: [
      'gratuitous drop shadows',
      'ornamental gradients',
      'low-contrast ghost buttons',
      'ambiguous click affordance',
    ],
    guardHints: [
      '主要操作ボタンは輪郭線または塗り面積で識別可能にし、余白に埋もれさせない',
      '本文と補助ラベルのコントラスト比4.5:1以上を確保し、薄すぎるグレーを避ける',
      'キーボードフォーカス枠（outline 2px）を省かず明示する',
    ],
    uiDirectionJa:
      '装飾を削ぎ落とし、広い余白・1pxの繊細な罫線・明確な見出しと本文のスケール差だけで情報階層を組み立てる。',
    imagePromptEn:
      'Minimalist editorial interface and spatial design, abundant negative space, crisp 1px hairline dividers, off-white stone paper canvas, charcoal grotesque typography, calm museum-grade restraint, flat diffused daylight, zero clutter',
  },
  swiss: {
    primaryTokens: [
      'International Typographic Style',
      'strict modular grid',
      'asymmetric flush-left layout',
      'neo-grotesque sans-serif',
      'signal vermilion accent',
      'zero border-radius precision',
    ],
    avoidTokens: [
      'centered symmetrical body text',
      'rounded playful pill cards',
      'decorative illustrations over grid',
      'inconsistent column gutters',
    ],
    guardHints: [
      '最長の日本語ラベルが2行に折り返されても列の整列軸が崩れないグリッド設計にする',
      '赤アクセントは重要指標・見出し番号など1〜2箇所に絞り、警告色と混同させない',
      'モバイル360px幅では複数列を縦積みへ切り替え、横スクロールを発生させない',
    ],
    uiDirectionJa:
      '厳格なモジュラーグリッドと左揃えの非対称構成を貫き、直角（radius 0px）・サンセリフ体・信号赤のアクセントで情報の軸を明快に示す。',
    imagePromptEn:
      'Swiss International Typographic Style poster layout, strict visible modular grid, asymmetric flush-left neo-grotesque typography, stark white surface on warm off-white paper, single bold vermilion red accent rule, sharp 90-degree corners, modernist graphic clarity',
  },
  bauhaus: {
    primaryTokens: [
      'Bauhaus geometric modernism',
      'primary color triad accents',
      'circle square triangle motifs',
      'bold 2px black framing',
      'hard offset block shadow',
      'functional geometric typography',
    ],
    avoidTokens: [
      'ornamental Victorian flourishes',
      'soft pastel watercolor washes',
      'overcrowded geometric clutter',
      'illegible rotated form labels',
    ],
    guardHints: [
      '基本図形（円・三角・矩形）は章の目印や見出し装飾に限定し、入力欄や本文と重ねない',
      '黒枠2pxとオフセット影を全要素へ乱用せず、カード単位の区切りに留める',
      '原色アクセント上の文字はコントラストを実測し、必要に応じ黒または白へ固定する',
    ],
    uiDirectionJa:
      '円・四角・三角の基本図形と2pxの黒枠・硬いオフセット影で機能的な幾何構成を作り、原色アクセントで領域の役割を区別する。',
    imagePromptEn:
      'Bauhaus modernist exhibition design, bold geometric circle triangle and square composition, warm parchment background with crisp black 2px structural rules, primary crimson blue and ochre accents, hard offset shadow, clean geometric sans-serif lettering, museum print quality',
  },
  editorial: {
    primaryTokens: [
      'high-contrast editorial typography',
      'magazine masthead scale',
      'classic serif headlines',
      'refined hairline rules',
      'warm ivory newsprint surface',
      'asymmetric multi-column pacing',
    ],
    avoidTokens: [
      'cramped dashboard widget grids',
      'tiny low-legibility body copy',
      'neon SaaS badges',
      'heavy drop-shadow card stacks',
    ],
    guardHints: [
      '本文は15〜16px以上・行間1.7前後・1行35〜42文字程度に抑えて長文の可読性を守る',
      '見出しセリフ体の極細ウェイトは小画面で潰れるためRegular〜Boldを基準にする',
      '装飾罫線とリンク下線が紛れないよう、リンクには明確なホバー・フォーカス状態を設ける',
    ],
    uiDirectionJa:
      '雑誌の組版のように大きなセリフ見出し・繊細な罫線・温かみのある紙面色で緩急をつけ、写真なしでも読み進めたくなる記事構造を作る。',
    imagePromptEn:
      'Contemporary print magazine editorial spread, authoritative high-contrast serif display headline, warm ivory paper texture, fine sepia hairline rules, rust terracotta editorial accent, generous column margins, refined literary art direction',
  },
  scandinavian: {
    primaryTokens: [
      'Nordic organic modernism',
      'muted botanical earth tones',
      'soft 14px rounded corners',
      'airy generous whitespace',
      'gentle diffused elevation',
      'warm approachable humanism',
    ],
    avoidTokens: [
      'harsh neon saturation',
      'monotonous identical card grids',
      'washed-out low-contrast beige text',
      'heavy dark industrial borders',
    ],
    guardHints: [
      '淡い自然色背景では本文とボタンの明度差が不足しやすいため、深緑系の文字色で4.5:1以上を保つ',
      '柔らかい角丸と薄い影だけでは押せる要素が曖昧になるため、主要ボタンには明確な塗りとフォーカス枠を置く',
      '同型のカードを延々と並べず、見出しと余白のリズムで情報のまとまりを示す',
    ],
    uiDirectionJa:
      '穏やかな自然色・14pxの柔らかい角丸・空気感のある余白と控えめな影で、安心感と読みやすさを両立した温かみのあるUIを構成する。',
    imagePromptEn:
      'Scandinavian Nordic lifestyle design aesthetic, soft birch and sage muted palette, airy natural daylight, clean rounded 14px cards with whisper-soft shadows, calm functional minimalism, tactile matte paper warmth, balanced whitespace',
  },
  constructivism: {
    primaryTokens: [
      'Russian Constructivist graphic',
      'dynamic diagonal tension',
      'monumental bold display type',
      'stark crimson and black contrast',
      'heavy 3px geometric borders',
      'agitprop poster hierarchy',
    ],
    avoidTokens: [
      'soft pastel gradients',
      'tilted long-form body paragraphs',
      'delicate thin script fonts',
      'passive low-energy spacing',
    ],
    guardHints: [
      '対角線や斜め要素はヒーロー見出し・背景帯のみに留め、本文と操作UIは必ず水平に整列させる',
      '強い赤・黒コントラストは長時間の閲覧で疲れやすいため、長文エリアは落ち着いた紙地で休ませる',
      '3pxの太線と硬い影がモバイル幅を圧迫しないよう、内側余白を十分に確保する',
    ],
    uiDirectionJa:
      '対角線パターン・3pxの力強い黒枠・赤と黒の明確な対比で主題を一瞬で伝えつつ、本文と操作部品は水平グリッドに保って実務性を維持する。',
    imagePromptEn:
      'Russian Constructivist graphic poster aesthetic, bold diagonal red and black geometric bars, cream newsprint surface, monumental condensed uppercase typography, heavy 3px solid black frames, hard offset block shadows, high-impact avant-garde print style',
  },
  brutalism: {
    primaryTokens: [
      'raw web brutalism',
      'exposed structural 3px borders',
      'unpolished monospace typography',
      'zero radius stark rectangles',
      'monochrome concrete paper',
      'anti-ornamental honesty',
    ],
    avoidTokens: [
      'broken unreadable navigation',
      'meaningless overlapping text',
      'soft glass blur effects',
      'hidden or unstyled focus states',
    ],
    guardHints: [
      '荒々しい造形でもリンク・ボタン・見出しの視覚的区別とタップ領域（44px以上）を必ず守る',
      'すべての区切り線を同じ3px黒にすると主従が消えるため、余白と文字サイズ差で階層を作る',
      '等幅フォントの長文は行間を広め（1.65以上）に取り、日本語の視認性を確保する',
    ],
    uiDirectionJa:
      '構造の区切り線（3px黒枠・角丸0px）と等幅フォントを隠さず前面に出し、装飾を排した無骨さと明快な情報順序を両立させる。',
    imagePromptEn:
      'Raw architectural web brutalism, exposed 3px solid black structural grid lines, raw concrete off-white background, stark utilitarian monospace typography, zero border radius, zero shadows, honest industrial print catalog aesthetic',
  },
  'neo-brutalism': {
    primaryTokens: [
      'neo-brutalist UI design',
      'thick 3px ink-black outlines',
      'hard 5px offset drop shadows',
      'high-saturation butter yellow and coral',
      'chunky tactile buttons',
      'bold pop-editorial contrast',
    ],
    avoidTokens: [
      'blurry diffused soft shadows',
      'excessive competing neon colors',
      'cluttered dense data tables',
      'weak text contrast on bright fills',
    ],
    guardHints: [
      '硬いオフセット影と高彩度色は主要CTAと注目カードに集中させ、説明枠と押せるボタンの差を明確にする',
      '黄色・オレンジ面の上では必ず濃色（#1D1D1D等）の文字を使い、白文字でコントラストを落とさない',
      '小画面で5px影が画面外へはみ出さないよう、コンテナに適切な水平パディングを設ける',
    ],
    uiDirectionJa:
      '3pxの黒太枠・5pxの硬いオフセット影・明るいイエローとコーラルの明快な対比で、押したくなる手触りと軽快な視線誘導を作る。',
    imagePromptEn:
      'Playful neo-brutalist digital product UI, thick 3px black outlines, crisp 5px solid black offset shadows, warm butter yellow canvas with cream cards and vibrant coral red buttons, bold modern sans-serif typography, crisp zine-like pop energy',
  },
  memphis: {
    primaryTokens: [
      '1980s Memphis Milano graphic',
      'playful geometric confetti motifs',
      'contrasting coral navy peach palette',
      'outlined 2px playful cards',
      'hard graphic offset shadow',
      'energetic asymmetric rhythm',
    ],
    avoidTokens: [
      'patterns colliding with body text',
      'overwhelming busy backgrounds',
      'muted corporate monochrome',
      'chaotic unreadable hierarchy',
    ],
    guardHints: [
      '幾何学ドット・波線模様は背景の余白部分に限定し、本文カード内は無地（#FFFDF7）で可読性を守る',
      '装飾図形にフォーカスやクリック判定を誤認させないよう、操作部品は統一されたボタン形で示す',
      '色数が増えやすいため、テキスト色は濃紺（#1F2348）に統一して情報の芯を保つ',
    ],
    uiDirectionJa:
      '遊び心のある幾何学パターンと鮮やかなピンク・ネイビー・ピーチの対比で楽しいリズムを生みつつ、本文面は無地で読みやすく保護する。',
    imagePromptEn:
      '1980s Memphis Milano graphic design aesthetic, playful geometric dots zigzags and squiggles on warm peach background, crisp navy 2px outlines, hot magenta coral accents, offset graphic shadows, joyful postmodern studio energy',
  },
  maximalism: {
    primaryTokens: [
      'ornate expressive maximalism',
      'rich layered jewel-tone surfaces',
      'dramatic serif display typography',
      'warm amber gold highlights',
      'deliberate visual abundance',
      'theatrical exhibition framing',
    ],
    avoidTokens: [
      'buried primary call-to-action',
      'chaotic unranked visual noise',
      'low-contrast text over busy gradients',
      'cramped mobile tap targets',
    ],
    guardHints: [
      '装飾を重ねるほど主役が埋もれるため、1画面につき最優先の見出しとCTAを1つだけ明確に立てる',
      '濃紫ベース上の白文字・薄紫補助文字はコントラスト4.5:1以上を維持し、装飾線と文字を重ねない',
      'モバイル360px幅では装飾の密度を段階的に落とし、情報の読み順を一直線に保つ',
    ],
    uiDirectionJa:
      '深みのある紫の重層面・アンバーの強調色・力強いセリフ見出しで祝祭的な密度を演出しつつ、視線の入り口と主要操作だけは一点突破で明快に保つ。',
    imagePromptEn:
      'Lush maximalist exhibition poster design, deep royal plum and violet layered surfaces, glowing amber gold typographic accents, ornate lilac border framing, rich theatrical serif display type, dramatic gallery lighting, curated abundance',
  },
  postmodern: {
    primaryTokens: [
      'postmodern editorial collage',
      'deliberate typographic tension',
      'eclectic serif and geometric mix',
      'asymmetric offset framing',
      'ironic quotation layering',
      'lavender plum ink contrast',
    ],
    avoidTokens: [
      'broken DOM reading order',
      'unnavigable experimental menus',
      'inaccessible color-only cues',
      'disorienting tilted forms',
    ],
    guardHints: [
      '非対称配置や異素材感の演出は見出し・装飾フレームに留め、DOM順と視覚的な読み順を一致させる',
      '斜線背景の上へ直接本文を置かず、不透明な白面（#FFFFFF）を敷いてコントラストを保証する',
      '引用的な書体対比を行っても本文サイズと行間は一定に保ち、読解負荷を抑える',
    ],
    uiDirectionJa:
      '意図的な非対称とセリフ体・斜線・硬い影の対比でカルチャー誌的な違和感を演出しながら、情報の読み順と操作の明確さは崩さない。',
    imagePromptEn:
      'Postmodern cultural magazine editorial design, eclectic collage layout, soft lavender background with diagonal stripe motif, crisp white cards with deep plum 2px borders and 4px offset shadows, dramatic serif headline typography, ironic avant-garde composition',
  },
  flat: {
    primaryTokens: [
      'clean flat UI design',
      'crisp semantic color coding',
      'zero drop-shadow surfaces',
      'clear 8px rounded geometry',
      'functional icon-and-label pairing',
      'high-clarity dashboard scannability',
    ],
    avoidTokens: [
      'ambiguous non-clickable flat labels',
      'color-only status indicators',
      'heavy glossy bevels',
      'excessive decorative gradients',
    ],
    guardHints: [
      '影がない分、押せる要素は明確な枠線・塗り・アイコン・ホバー変化で非操作要素と区別する',
      '選択中・無効・警告などの状態を色だけに頼らず、ラベル・枠線太さ・アイコンで併用表示する',
      '淡いブルー背景と白カードの境界が消えないよう、1px境界線（#C1D5E8）を確実に維持する',
    ],
    uiDirectionJa:
      '影を排したシンプルな面・8pxの整った角丸・明快なブルー系アクセントで状態の比較と業務操作のスピードを最大化する。',
    imagePromptEn:
      'Crisp modern flat UI design system, clean sky-tinted neutral canvas, pure white surface cards with subtle 1px cool blue-gray borders, cobalt blue primary controls, zero shadows, clean geometric sans-serif typography, sharp vector clarity',
  },
  glass: {
    primaryTokens: [
      'frosted glassmorphism',
      'translucent backdrop-filter blur',
      'luminous 1px specular glass edge',
      'deep violet layered depth',
      'soft 18px curved glass panels',
      'floating atmospheric elevation',
    ],
    avoidTokens: [
      'unreadable text over busy photos',
      'excessive nested backdrop blurs',
      'low-opacity washed-out borders',
      'GPU-heavy blur on every list item',
    ],
    guardHints: [
      '半透明面は暗色ベース（rgba(27,16,59,.65)以上）を確保し、背後に明るい要素が来ても白文字のコントラスト4.5:1以上を維持する',
      'backdrop-filter: blur()は主要カード数枚に限定し、低スペック端末での描画負荷とバッテリー消費を抑える',
      'reduced-transparency設定や非対応環境でも読めるよう、不透明フォールバック背景色を用意する',
    ],
    uiDirectionJa:
      '深い紫のグラデーション背景の上に半透明パネル（backdrop-filter）と繊細な白縁を重ね、奥行きと透明感を保ちながら文字の可読性を最優先に制御する。',
    imagePromptEn:
      'Refined frosted glassmorphism UI floating over a deep amethyst and indigo gradient backdrop, translucent dark smoked glass cards with subtle 1px luminous white rim highlight, 18px rounded corners, crisp white sans-serif text, soft ambient depth shadow',
  },
  neumorphism: {
    primaryTokens: [
      'soft tactile neumorphism',
      'monochromatic extruded surface',
      'dual opposing soft shadows',
      'debossed inset active state',
      'smooth 16px pillowed corners',
      'subtle physical control console',
    ],
    avoidTokens: [
      'invisible button boundaries',
      'low-contrast grey-on-grey text',
      'neumorphic long-form data tables',
      'missing keyboard focus rings',
    ],
    guardHints: [
      '凹凸影だけではボタン境界と選択状態が判別しにくいため、1pxの補助輪郭線とアクセント色インジケータを必ず併用する',
      '文字色は濃いスレート（#263448）を使い、背景同色の淡い面でも十分なコントラストを保つ',
      '複雑な業務フォーム全面には使わず、小規模なトグル・再生パネルなど限定的UIに留める',
    ],
    uiDirectionJa:
      '同色系の柔らかい面と2方向のソフトシャドウで物理的な凹凸を表現しつつ、境界線・フォーカスリング・アクセント色で操作可能性を補強する。',
    imagePromptEn:
      'Soft UI neumorphism tactile control panel, monochromatic cool pearl gray extruded surfaces, dual opposing light-top-left and shadow-bottom-right soft elevation, debossed inset toggle switch, subtle steel-blue active indicator, clean 16px rounded corners',
  },
  skeuomorphism: {
    primaryTokens: [
      'tactile hardware skeuomorphism',
      'brushed warm metal and paper gradients',
      'inset bevel top highlight',
      'physical dial and switch metaphor',
      'engraved serif labeling',
      'grounded drop shadow depth',
    ],
    avoidTokens: [
      'cluttered fake leather stitching',
      'slow heavy texture bitmaps',
      'obscure real-world jargon without labels',
      'ornament blocking current value readout',
    ],
    guardHints: [
      '実物の機器を知らない利用者にも操作が伝わるよう、つまみ・スイッチの近くに名称と現在値をテキストで明記する',
      '質感グラデーションや内向きハイライトはCSSで軽量に表現し、表示速度や操作応答を遅らせない',
      '装飾的な立体表現より、押下状態（pressed）と通常状態の明確な差を優先する',
    ],
    uiDirectionJa:
      '温かみのある素材グラデーション・上辺のハイライト・立体的な縁取りで実物機器の直感的な手触りを再現しつつ、名称と数値の読みやすさを守る。',
    imagePromptEn:
      'Crafted tactile skeuomorphic audio hardware interface, brushed warm anodized aluminum and stone surface gradients, crisp 1px top inset specular bevel, recessed analog dial and tactile push button, warm bronze accent, classic engraved serif labels, studio macro lighting',
  },
  claymorphism: {
    primaryTokens: [
      'playful 3D claymorphism',
      'plump 24px pill-like corners',
      'pastel lilac and cream clay surfaces',
      'stacked bottom thickness shadow',
      'soft friendly toy-like depth',
      'approachable rounded geometry',
    ],
    avoidTokens: [
      'confusing decorative icons with buttons',
      'washed-out pastel text on pastel clay',
      'infantile tone on formal legal screens',
      'muddy over-blurred dark shadows',
    ],
    guardHints: [
      '丸い立体カードがすべてボタンに見えないよう、イラスト装飾と操作ボタンの形状・ラベルを明確に分ける',
      'パステル面上の文字は深いプラム色（#3D3154）を徹底し、明るすぎる紫文字でのコントラスト低下を防ぐ',
      '厚み影（0 10px 0）による縦方向の占有を考慮し、360px幅でも要素同士が重ならない余白を取る',
    ],
    uiDirectionJa:
      '24pxの大きな丸み・粘土のような厚みの二重影・明るいライラック配色で親しみやすい体験を作り、濃い文字色で読みやすさを確実に支える。',
    imagePromptEn:
      'Friendly 3D claymorphism UI illustration, plump matte polymer clay cards with generous 24px rounded corners, soft lavender and warm marshmallow white palette, chunky stacked pastel drop shadows, joyful approachable toy-like tactile warmth, soft studio lighting',
  },
  'art-deco': {
    primaryTokens: [
      '1920s Art Deco geometric luxury',
      'symmetrical architectural framing',
      'burnished antique gold accents',
      'deep midnight navy surface',
      'elegant serif display typography',
      'fine stepped geometric linework',
    ],
    avoidTokens: [
      'gaudy fake metallic chrome gradients',
      'ultra-thin illegible body serif',
      'cluttered gold borders overlapping text',
      'low-contrast dark gold on navy',
    ],
    guardHints: [
      '幾何学の飾り枠と対称構成は見出しやセクション境界に絞り、本文の長い行が枠と干渉しない余白を確保する',
      '濃紺背景（#171C28）上の本文はクリーム色（#F9EDCC）を使い、暗い金色（#A4824B）は装飾線のみに留める',
      '本文に極細セリフ体を使わず、小画面でも線が掠れない通常ウェイトを選ぶ',
    ],
    uiDirectionJa:
      '深いミッドナイトネイビーの面・直角の幾何学フレーム・アンティークゴールドのアクセントと優雅なセリフ体で、格調高い展示・案内画面を組み立てる。',
    imagePromptEn:
      '1920s Art Deco architectural poster and UI aesthetic, symmetrical stepped geometric linework, deep midnight navy matte canvas, burnished antique gold hairline borders, warm champagne serif display typography, refined Gatsby-era cultural elegance',
  },
  y2k: {
    primaryTokens: [
      'Y2K cyber-pop futurism',
      'iridescent lavender and ice-blue gradient',
      'glossy 22px capsule geometry',
      'chrome metallic sheen highlights',
      'playful millennium tech optimism',
      'vibrant violet accent badges',
    ],
    avoidTokens: [
      'microscopic 9px pixel-cramped text',
      'overlapping chrome glare hiding labels',
      'excessive competing stickers',
      'unreadable white text on bright gloss',
    ],
    guardHints: [
      '光沢・メタリック反射が最も明るい部分でも文字が読めるよう、本文カードは不透明に近い白面（#FBFCFF）で保護する',
      '2000年代風の極小テキストを真似ず、本文は14〜16px以上・タップ領域44px以上を維持する',
      '装飾バッジや星モチーフを操作ボタンと混同させないよう、CTAの形状を一貫させる',
    ],
    uiDirectionJa:
      '水色〜紫の軽やかなグラデーション・22pxのカプセル角丸・鮮やかなバイオレットアクセントで2000年代的未来感を演出しつつ、現代的な可読性とサイズ基準を守る。',
    imagePromptEn:
      'Y2K millennium digital pop aesthetic, iridescent ice blue and pastel lilac gradient backdrop, glossy 22px pill-shaped translucent white panels, metallic chrome accent sheen, vibrant electric violet details, crisp futuristic sans-serif typography, clean studio glow',
  },
  vaporwave: {
    primaryTokens: [
      'retro-digital vaporwave aesthetic',
      'twilight magenta and violet gradient',
      'luminous cyan neon highlights',
      'retro perspective wireframe grid',
      'monospace nostalgic telemetry',
      'dreamy synth-sunset atmosphere',
    ],
    avoidTokens: [
      'text buried in busy sunset gradients',
      'blinding neon pink body paragraphs',
      'repetitive glitch distortion over UI',
      'invisible focus states on dark purple',
    ],
    guardHints: [
      'グラデーションは背景演出に限定し、情報パネルは濃い暗紫（rgba(39,26,83,.8)以上）で白文字のコントラストを確実に保つ',
      'シアン（#7FF0E8）はアクセント・見出し・フォーカス枠に使い、長文の本文色には使わない',
      'レトロなグリッド背景や色収差表現をテキスト領域に重ねて可読性を落とさない',
    ],
    uiDirectionJa:
      '夕暮れ紫〜マゼンタのグラデーション背景とグリッドの上に濃い半透明パネルを置き、シアン発光アクセントと等幅書体で電子的な郷愁を表現する。',
    imagePromptEn:
      'Vaporwave retro-digital art direction, dreamy twilight violet to rose-magenta gradient sky, fine nostalgic wireframe grid, deep indigo translucent floating panels, luminous mint-cyan neon accents, crisp monospace typography, 1990s synthwave nostalgia',
  },
  'retro-futurism': {
    primaryTokens: [
      'mid-century retro-futurism',
      'deep teal cockpit console palette',
      'warm amber CRT instrumentation',
      'technical monospace data readout',
      '2px beveled control borders',
      'atomic-age space transit graphic',
    ],
    avoidTokens: [
      'purely decorative fake gauges confusing values',
      'overly complex sci-fi cockpit clutter',
      'low-contrast dim phosphor text',
      'unusable novelty input controls',
    ],
    guardHints: [
      '計器・コンソール風の枠組みは数値指標やステータス表示に限定し、説明文や操作手順は通常の読みやすい組版にする',
      '濃いティール面（#203C41）上の文字は明るいアイボリー（#F3F5E8）を使い、アンバーは主要強調のみに絞る',
      'SF的な装飾線と実際の数値・日時・遷移先を取り違えないよう、情報ラベルを明確に分ける',
    ],
    uiDirectionJa:
      '深いティール色の計器パネル・アンバーの強調色・2pxのテクニカル枠と等幅数字で、過去が描いた未来の交通・宇宙案内のような機能美を構成する。',
    imagePromptEn:
      'Mid-century retro-futurist control console and transit signage, deep ocean teal matte surface, warm amber orange indicator accents, crisp 2px sage-teal framing, vintage monospace technical typography, clean atomic-age space exhibition aesthetic',
  },
  'pixel-art': {
    primaryTokens: [
      'crisp 8-bit pixel-art UI',
      'hard 90-degree stepped corners',
      'handheld olive-sage retro palette',
      'thick 3px dark-green pixel borders',
      'hard 4px stepped drop shadow',
      'monospace arcade HUD clarity',
    ],
    avoidTokens: [
      'blurry anti-aliased upscaled sprites',
      'unreadable pixel font in long Japanese prose',
      'thin 1px hairline strokes',
      'soft rounded modern gradients',
    ],
    guardHints: [
      '粗いドット・ピクセル表現はアイコン・見出し・枠線に限定し、日本語の長い本文は読みやすいゴシック／等幅フォントで組む',
      '表示倍率が変わっても輪郭が滲まないよう、直線・直角（radius 0px）と明確な3px枠線を維持する',
      '携帯ゲーム機風の淡い緑地では文字色を深い濃緑（#1B3020）にして十分な明度差を保つ',
    ],
    uiDirectionJa:
      '直角（radius 0px）・3pxの濃緑枠・4pxの硬いオフセット影とレトロ携帯機風のセージグリーン配色で、ゲームUIの明快な区切りと軽快さを再現する。',
    imagePromptEn:
      'Crisp 8-bit handheld console pixel-art UI design, retro sage-green LCD paper palette, sharp 90-degree corners, bold 3px dark forest-green pixel borders, hard 4px stepped offset shadow, clean grid background, nostalgic chiptune game menu clarity',
  },
  cyberpunk: {
    primaryTokens: [
      'high-tech dark cyberpunk HUD',
      'deep midnight slate obsidian canvas',
      'electric mint-cyan neon telemetry',
      'razor-thin 1px technical gridlines',
      'sharp 2px chamfered UI geometry',
      'glowing terminal status accents',
    ],
    avoidTokens: [
      'neon-colored body paragraphs',
      'strobing or flashing animations',
      'cluttered unreadable HUD overlays',
      'glaring chromatic aberration on text',
    ],
    guardHints: [
      'ネオン発光色（#4AF0C4）は主要CTA・ステータス指標・フォーカス枠に限定し、本文は落ち着いた白（#F3F8FF）で長文可読性を守る',
      '点滅や強いグロウの連続アニメーションを避け、prefers-reduced-motion時は静止表示にする',
      '輝度を落とした環境でも通常操作と警告が区別できるよう、色だけでなくアイコンや枠線スタイルを併用する',
    ],
    uiDirectionJa:
      '深い暗色ベース（#0F1523）に1pxのテクニカル細線とミントシアンのネオンアクセントを一点集中させ、SF的な緊張感と暗所での読みやすさを両立させる。',
    imagePromptEn:
      'Sleek dark cyberpunk HUD interface design, deep midnight obsidian background, dark slate technical panels with 1px steel-cyan hairline borders, electric mint-teal neon glow accents, sharp 2px corners, crisp monospace telemetry typography, atmospheric sci-fi restraint',
  },
  organic: {
    primaryTokens: [
      'biophilic organic modernism',
      'botanical leaf-green and linen palette',
      'flowing 28px pebble-like curves',
      'warm serif nature-editorial type',
      'soft dappled daylight shadows',
      'calm restorative whitespace',
    ],
    avoidTokens: [
      'cheesy stock leaf photo watermarks',
      'curves colliding with text columns',
      'low-contrast pastel green text',
      'rigid industrial spreadsheet density',
    ],
    guardHints: [
      '大きな曲線（28px角丸）や有機的シェイプはカード外枠や装飾区切りに絞り、文字やデータ列は直線的に整列させて読む順を保つ',
      '自然色の淡い背景上で文字が沈まないよう、深いフォレストグリーン（#27402E）で4.5:1以上のコントラストを確保する',
      '大きな角丸の隅に本文やボタンが食い込まないよう、十分な内側パディングを設定する',
    ],
    uiDirectionJa:
      '植物由来の穏やかな緑と生成り色・28pxの柔らかな曲線・セリフ体の落ち着いた見出しで、自然の流線形を抽象化した心地よいUIを構成する。',
    imagePromptEn:
      'Biophilic organic modern design aesthetic, soft moss sage and warm oat linen palette, smooth 28px pebble-curved cards, gentle dappled natural sunlight shadows, refined botanical serif typography, serene eco-wellness editorial atmosphere',
  },
  'wabi-sabi': {
    primaryTokens: [
      'quiet wabi-sabi minimalism',
      'unbleached washi and clay earth tones',
      'subtle asymmetric stillness',
      'refined 1px hairline restraint',
      'contemplative serif typography',
      'tactile matte zero-shadow calm',
    ],
    avoidTokens: [
      'superficial stereotypical Japanese clichés',
      'faint unreadable low-contrast beige text',
      'noisy decorative bamboo or stamp overlays',
      'harsh saturated digital neon',
    ],
    guardHints: [
      '和紙・土壁のような控えめな自然色でも、本文は濃い墨茶（#403C36）を使ってコントラスト4.5:1以上を必ず維持する',
      '表層的な和風アイコンや過度な縦書きで操作性を損なわず、余白と静かな非対称で世界観を伝える',
      '背景の微細な質感表現と文字・境界線が干渉しないよう、機能領域は明快に整理する',
    ],
    uiDirectionJa:
      '生成りと土壁を思わせる控えめな自然色・影を排した静かな面・1pxの細い罫線とセリフ体で、余白と不均質の美しさを尊重した落ち着いた画面を作る。',
    imagePromptEn:
      'Quiet Japanese wabi-sabi editorial design, unbleached warm washi paper and raw clay neutral tones, calm asymmetric composition, delicate 1px earth-taupe hairline rules, matte zero-shadow surfaces, understated ink-charcoal serif typography, contemplative gallery stillness',
  },
};

function buildUiPromptJa(style: DesignStyle, raw: RawAiPromptSpec): string {
  const t = style.tokens;
  return [
    `「${style.name}（${style.ja}）」の方向性で日本語Web UIを実装してください。`,
    `設計方針: ${raw.uiDirectionJa}`,
    `トークン基準: 背景 ${t.background} / 面 ${t.surface} / 本文 ${t.text} / 補助文字 ${t.muted} / アクセント ${t.accent} / 境界線 ${t.borderWidth}px ${t.border} / 角丸 ${t.radius}px / 影 ${t.shadow} / 書体 ${t.font} (${fontStackMap[t.font]})。`,
    `英語スタイル語彙: ${raw.primaryTokens.join(', ')}。`,
    `避けるべき表現 (Avoid): ${raw.avoidTokens.join(', ')}。`,
    `品質・可読性ガード: ${raw.guardHints.join(' / ')}`,
    '360pxモバイル幅で横スクロールを出さず、キーボード操作・フォーカス表示・WCAGコントラスト比を確認してください。',
  ].join('\n');
}

export const designStyleAiPrompts: Readonly<Record<string, DesignStyleAiPromptSpec>> = Object.fromEntries(
  Object.entries(rawStyleAiPrompts).map(([id, raw]) => [
    id,
    {
      id,
      primaryTokens: raw.primaryTokens,
      avoidTokens: raw.avoidTokens,
      guardHints: raw.guardHints,
      uiPromptJa: raw.uiDirectionJa,
      imagePromptEn: raw.imagePromptEn,
    },
  ]),
);

export function getDesignStyleAiPrompt(style: DesignStyle): DesignStyleAiPromptSpec {
  const raw = rawStyleAiPrompts[style.id];
  if (!raw) {
    throw new Error('Missing AI prompt spec for design style: ' + style.id);
  }
  return {
    id: style.id,
    primaryTokens: raw.primaryTokens,
    avoidTokens: raw.avoidTokens,
    guardHints: raw.guardHints,
    uiPromptJa: buildUiPromptJa(style, raw),
    imagePromptEn: raw.imagePromptEn,
  };
}

export function createStyleCssVariables(style: DesignStyle): string {
  const t = style.tokens;
  return [
    MIT_TOKEN_HEADER,
    `/* Fragmenta Design Style Tokens: ${style.name} (${style.id}) */`,
    ':root {',
    `  --color-bg: ${t.background};`,
    `  --color-surface: ${t.surface};`,
    `  --color-text: ${t.text};`,
    `  --color-muted: ${t.muted};`,
    `  --color-accent: ${t.accent};`,
    `  --color-border: ${t.border};`,
    `  --border-width: ${t.borderWidth}px;`,
    `  --radius-base: ${t.radius}px;`,
    `  --shadow-base: ${t.shadow};`,
    `  --font-family-base: ${fontStackMap[t.font]};`,
    '}',
  ].join('\n');
}

export function createStyleTailwindTheme(style: DesignStyle): string {
  const t = style.tokens;
  const bgProp = t.background.startsWith('linear-gradient')
    ? `  --background-image-style-bg: ${t.background};`
    : `  --color-style-bg: ${t.background};`;
  const surfaceProp = t.surface.startsWith('linear-gradient')
    ? `  --background-image-style-surface: ${t.surface};`
    : `  --color-style-surface: ${t.surface};`;
  return [
    MIT_TOKEN_HEADER,
    `/* Tailwind CSS v4 @theme — ${style.name} (${style.id}) */`,
    '@theme {',
    bgProp,
    surfaceProp,
    `  --color-style-text: ${t.text};`,
    `  --color-style-muted: ${t.muted};`,
    `  --color-style-accent: ${t.accent};`,
    `  --color-style-border: ${t.border};`,
    `  --border-width-style: ${t.borderWidth}px;`,
    `  --radius-style: ${t.radius}px;`,
    `  --shadow-style: ${t.shadow};`,
    `  --font-style: ${fontStackMap[t.font]};`,
    '}',
  ].join('\n');
}

export function createStyleJsonTokens(style: DesignStyle): string {
  const t = style.tokens;
  const doc = {
    $schema: 'https://tr.designtokens.org/format/',
    $metadata: {
      styleId: style.id,
      name: style.name,
      nameJa: style.ja,
      license: 'MIT',
      copyright: 'Copyright (c) 2026 Josh Temple — MIT License',
    },
    color: {
      background: {
        $type: t.background.startsWith('linear-gradient') ? 'gradient' : 'color',
        $value: t.background,
      },
      surface: {
        $type: t.surface.startsWith('linear-gradient') ? 'gradient' : 'color',
        $value: t.surface,
      },
      text: { $type: 'color', $value: t.text },
      muted: { $type: 'color', $value: t.muted },
      accent: { $type: 'color', $value: t.accent },
      border: { $type: 'color', $value: t.border },
    },
    dimension: {
      borderWidth: { $type: 'dimension', $value: `${t.borderWidth}px` },
      radius: { $type: 'dimension', $value: `${t.radius}px` },
    },
    shadow: {
      base: { $type: 'shadow', $value: t.shadow },
    },
    typography: {
      fontFamily: { $type: 'fontFamily', $value: fontStackMap[t.font] },
      fontCategory: { $type: 'string', $value: t.font },
    },
  };
  return JSON.stringify(doc, null, 2);
}

export function createStyleTokenBundle(style: DesignStyle): DesignStyleTokenBundle {
  return {
    css: createStyleCssVariables(style),
    tailwind: createStyleTailwindTheme(style),
    json: createStyleJsonTokens(style),
  };
}
