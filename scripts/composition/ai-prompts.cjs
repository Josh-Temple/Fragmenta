'use strict';

/**
 * Normalized AI prompt vocabulary specifications for all 36 curated composition guides.
 * Merged into data/composition-guides.json by scripts/composition/build.cjs.
 *
 * Pairing IDs reference the planned Camera & Angle Atlas (A-001..A-024)
 * and Pose & Gesture Atlas (P-001..P-024) defined in the Fragmenta master spec.
 */
const aiPromptSpecs = {
  'C-001': {
    primaryTokens: ['rule of thirds composition', 'off-center focal point on right third', 'open negative space on opposite two-thirds'],
    modifiers: {
      lens: ['35mm prime lens', '50mm natural perspective'],
      lighting: ['soft directional side light'],
      motion: ['slow lateral pan keeping subject on vertical third'],
    },
    avoidTokens: ['balanced photo', 'nice composition'],
    negativeHints: ['no dead-center subject', 'no competing clutter on empty third'],
    templates: {
      stillEn: '{subject} positioned along the right vertical third intersection, {setting} stretching across the open left two-thirds, rule of thirds composition, horizon on the lower third, clean visual hierarchy',
      videoEn: 'Steady tracking shot keeping {subject} locked on the right vertical third as {setting} glides across the open left two-thirds, natural 35mm lens, smooth cinematic motion',
      jaGuide: '主題を左右どちらかの1/3線上に寄せ、反対側2/3を空間として開けることで視線の流れと余白を作る。',
    },
    pairings: { angleIds: ['A-002', 'A-007', 'A-020'], poseIds: ['P-001', 'P-013', 'P-019'] },
  },
  'C-002': {
    primaryTokens: ['dead-center composition', 'central focal point', 'equal margins on both sides'],
    modifiers: {
      lens: ['50mm prime lens', '85mm portrait lens'],
      lighting: ['even frontal key light', 'clean rim separation'],
      motion: ['slow symmetrical dolly-in toward center'],
    },
    avoidTokens: ['normal framing', 'simple shot'],
    negativeHints: ['no distracting background objects', 'no accidental off-center drift'],
    templates: {
      stillEn: '{subject} placed dead-center in the frame, {setting} kept minimal and unobtrusive behind, central composition, equal left and right margins, direct visual authority',
      videoEn: 'Slow symmetrical push-in keeping {subject} anchored dead-center against {setting}, locked horizon, calm deliberate pacing',
      jaGuide: '主題を画面中央に据え、左右の余白と背景ノイズを抑えることで象徴性と正面対峙の強さを出す。',
    },
    pairings: { angleIds: ['A-005', 'A-013', 'A-020'], poseIds: ['P-003', 'P-019'] },
  },
  'C-003': {
    primaryTokens: ['strict bilateral symmetry', 'mirrored left and right architecture', 'centered vertical axis'],
    modifiers: {
      lens: ['24mm wide-angle lens', '35mm rectilinear lens'],
      lighting: ['balanced overhead or axial light'],
      motion: ['dead-level forward dolly along central axis'],
    },
    avoidTokens: ['symmetrical vibes', 'neat layout'],
    negativeHints: ['no tilted horizon', 'no accidental camera offset from center axis'],
    templates: {
      stillEn: '{subject} aligned precisely on the vertical center axis of {setting}, strict bilateral symmetry, mirrored architectural geometry left and right, perfectly level horizon',
      videoEn: 'Perfectly centered forward tracking shot gliding down the symmetry axis of {setting} toward {subject}, rectilinear wide lens, zero camera roll',
      jaGuide: '左右が鏡像になる建築や水面の中心軸にカメラを正対させ、傾きをゼロに保って静謐な秩序を作る。',
    },
    pairings: { angleIds: ['A-007', 'A-013', 'A-019'], poseIds: ['P-003', 'P-016'] },
  },
  'C-004': {
    primaryTokens: ['asymmetric visual balance', 'large quiet mass counterbalanced by small high-contrast accent', 'off-center equilibrium'],
    modifiers: {
      lens: ['35mm prime lens', '50mm standard lens'],
      lighting: ['directional sunlight carving distinct shadow mass'],
      motion: ['gentle horizontal pan revealing counterweight element'],
    },
    avoidTokens: ['unbalanced look', 'artistic layout'],
    negativeHints: ['no heavy clutter on both sides', 'no equal-sized competing subjects'],
    templates: {
      stillEn: 'Asymmetric balanced composition pairing a large muted form on one side with {subject} as a small high-contrast focal anchor on the opposite side, {setting}, deliberate visual counterweight',
      videoEn: 'Slow composed pan across {setting} establishing a large quiet foreground mass balanced by {subject} entering on the opposite third, natural 50mm perspective',
      jaGuide: '大きな静的面と小さな強いアクセントを左右に振り分け、非対称のまま視覚的な釣り合いを取る。',
    },
    pairings: { angleIds: ['A-002', 'A-014', 'A-020'], poseIds: ['P-001', 'P-004'] },
  },
  'C-006': {
    primaryTokens: ['triangular composition', 'stable pyramidal silhouette', 'broad grounded base tapering to apex'],
    modifiers: {
      lens: ['35mm prime lens', '50mm prime lens'],
      lighting: ['key light accentuating apex highlight'],
      motion: ['subtle slow push-in toward triangle apex'],
    },
    avoidTokens: ['pyramid shape', 'stable photo'],
    negativeHints: ['no cropped apex at top edge', 'no floating unstable base'],
    templates: {
      stillEn: '{subject} arranged in a stable triangular composition with a broad grounded base and clear apex, {setting}, cohesive pyramidal visual structure',
      videoEn: 'Steady slow dolly-in framing {subject} in a grounded triangular silhouette within {setting}, calm camera stability reinforcing weight',
      jaGuide: '底辺を広く取り頂点へ視線を集める三角形の塊を作ることで、安定感や緊張したまとまりを生む。',
    },
    pairings: { angleIds: ['A-002', 'A-008', 'A-020'], poseIds: ['P-003', 'P-005', 'P-006'] },
  },
  'C-011': {
    primaryTokens: ['frame within a frame composition', 'foreground doorway or arch framing subject', 'layered aperture depth'],
    modifiers: {
      lens: ['35mm lens', '50mm lens with soft foreground blur'],
      lighting: ['darker foreground frame silhouette with illuminated inner subject'],
      motion: ['slow push-through dolly moving past foreground frame'],
    },
    avoidTokens: ['framed picture', 'border around photo'],
    negativeHints: ['no literal picture frame graphic border', 'no brighter foreground frame than subject'],
    templates: {
      stillEn: 'Frame within a frame composition looking through a dark foreground architectural opening toward {subject} illuminated inside {setting}, layered spatial depth',
      videoEn: 'Slow forward dolly gliding through a shadowed foreground archway to reveal {subject} in brightly lit {setting}, crisp rack focus onto subject',
      jaGuide: '門・窓・柱などの暗い前景を額縁として使い、奥の明るい主題へ視線を強制的に絞り込む。',
    },
    pairings: { angleIds: ['A-004', 'A-017', 'A-022'], poseIds: ['P-004', 'P-019'] },
  },
  'C-010': {
    primaryTokens: ['strong leading lines', 'converging pathways guiding eye to focal point', 'directional architectural geometry'],
    modifiers: {
      lens: ['24mm wide-angle lens', '35mm lens'],
      lighting: ['raking side light emphasizing line edges'],
      motion: ['forward tracking shot following leading lines'],
    },
    avoidTokens: ['nice lines', 'guiding lines'],
    negativeHints: ['no lines leading out of the frame away from subject', 'no broken cluttered pathways'],
    templates: {
      stillEn: 'Strong leading lines from foreground railings, roads, or shadows converging directly onto {subject} in {setting}, 24mm wide-angle lens, unmistakable eye path',
      videoEn: 'Smooth forward tracking shot advancing along converging lines in {setting} straight toward {subject}, dynamic perspective pull',
      jaGuide: '道・手すり・影などの直線を画面手前から主題へ収束させ、視線を迷わせず目的地へ運ぶ。',
    },
    pairings: { angleIds: ['A-002', 'A-012', 'A-019'], poseIds: ['P-013', 'P-016'] },
  },
  'C-005': {
    primaryTokens: ['strong diagonal composition', 'dynamic oblique lines across frame', 'energetic directional tension'],
    modifiers: {
      lens: ['24mm wide-angle lens', '35mm lens'],
      lighting: ['hard diagonal cast shadows'],
      motion: ['fast diagonal tracking shot'],
    },
    avoidTokens: ['angled photo', 'dynamic look'],
    negativeHints: ['no flat horizontal static horizon', 'no rigid vertical symmetry'],
    templates: {
      stillEn: 'Dynamic diagonal composition with strong oblique lines cutting from lower-left to upper-right across {setting}, {subject} aligned with the diagonal thrust, kinetic energy',
      videoEn: 'Energetic tracking camera sweeping along a bold diagonal axis as {subject} moves through {setting}, crisp directional motion',
      jaGuide: '水平・垂直を避けて強い斜め軸を画面に通し、速度・勢い・緊張感を一気に立ち上げる。',
    },
    pairings: { angleIds: ['A-008', 'A-019', 'A-024'], poseIds: ['P-002', 'P-014', 'P-016'] },
  },
  'C-008': {
    primaryTokens: ['S-curve composition', 'winding serpentine path through frame', 'graceful continuous flow'],
    modifiers: {
      lens: ['35mm lens', '85mm telephoto lens compressing curves'],
      lighting: ['warm golden hour light skimming curved surfaces'],
      motion: ['gliding crane shot tracing the S-curve'],
    },
    avoidTokens: ['curvy layout', 'soft composition'],
    negativeHints: ['no abrupt jagged horizontal cuts', 'no crowded foreground blocking the curve'],
    templates: {
      stillEn: 'Graceful S-curve composition tracing a winding path from foreground through {setting} toward {subject}, continuous rhythmic eye flow, balanced depth',
      videoEn: 'Fluid elevated glide following a sweeping S-curve through {setting} until resting on {subject}, smooth cinematic tempo',
      jaGuide: '川・道・体幹のS字カーブで手前から奥へ視線を蛇行させ、奥行きと優雅なリズムを両立する。',
    },
    pairings: { angleIds: ['A-001', 'A-010', 'A-021'], poseIds: ['P-002', 'P-018'] },
  },
  'C-007': {
    primaryTokens: ['radial composition', 'lines radiating outward from central focal point', 'centripetal visual pull'],
    modifiers: {
      lens: ['18mm ultra-wide lens', '24mm wide-angle lens'],
      lighting: ['central backlight rays or starburst'],
      motion: ['rapid push-in toward radial center'],
    },
    avoidTokens: ['burst effect', 'cool rays'],
    negativeHints: ['no off-center messy radiation', 'no competing secondary hubs'],
    templates: {
      stillEn: 'Radial composition with structural lines and light rays converging on {subject} at the hub, {setting}, intense centripetal focus, wide-angle perspective',
      videoEn: 'Dramatic push-in centered on {subject} as radial geometry in {setting} streams outward toward the frame edges',
      jaGuide: '放射状に広がる構造線や光を1点に集め、爆発的な注目とスピード感を主題へ集中させる。',
    },
    pairings: { angleIds: ['A-009', 'A-013', 'A-019'], poseIds: ['P-016', 'P-017'] },
  },
  'C-009': {
    primaryTokens: ['L-frame composition', 'strong vertical anchor on one edge with horizontal ground band', 'open corner breathing room'],
    modifiers: {
      lens: ['35mm prime lens', '50mm lens'],
      lighting: ['crisp side light separating L-frame mass from open sky'],
      motion: ['slow pan revealing open corner beyond L-frame'],
    },
    avoidTokens: ['L shape', 'corner framing'],
    negativeHints: ['no clutter filling the open negative corner', 'no weak thin vertical edge'],
    templates: {
      stillEn: 'L-frame anchor composition using a strong vertical pillar or silhouette along the left edge and a solid horizontal ground plane at the bottom, framing {subject} against open {setting}',
      videoEn: 'Composed static-to-slow-pan shot anchored by a strong L-shaped foreground structure on the left and bottom while {subject} moves across open {setting}',
      jaGuide: '片側の強い縦柱と下辺の水平面でL字の枠を作り、残りの広い空間に主題と余白を浮かせる。',
    },
    pairings: { angleIds: ['A-002', 'A-007', 'A-020'], poseIds: ['P-004', 'P-009'] },
  },
  'C-012': {
    primaryTokens: ['golden spiral composition', 'fibonacci curve flow tightening onto focal point', 'organic proportional balance'],
    modifiers: {
      lens: ['35mm lens', '50mm prime lens'],
      lighting: ['soft natural chiaroscuro guiding spiral curve'],
      motion: ['gentle curved arc dolly tightening onto subject'],
    },
    avoidTokens: ['golden ratio overlay', 'math spiral drawn on image'],
    negativeHints: ['no visible drawn spiral grid lines', 'no stiff mechanical symmetry'],
    templates: {
      stillEn: 'Organic golden spiral composition where sweeping environmental curves in {setting} tighten naturally onto {subject}, harmonious proportional spacing, no visible grid lines',
      videoEn: 'Graceful arcing camera move tracing a natural spiral inward through {setting} to settle on {subject}',
      jaGuide: '大きな弧から小さな詳細へと渦を巻くように視線を導き、自然な密度の濃淡で主題へ着地させる。',
    },
    pairings: { angleIds: ['A-004', 'A-014', 'A-020'], poseIds: ['P-002', 'P-007', 'P-018'] },
  },
  'C-014': {
    primaryTokens: ['generous negative space', 'minimalist composition with 70% empty breathing room', 'isolated small focal subject'],
    modifiers: {
      lens: ['50mm prime lens', '85mm telephoto compressing clean backdrop'],
      lighting: ['soft overcast or clean uniform background light'],
      motion: ['locked-off static frame emphasizing stillness'],
    },
    avoidTokens: ['empty background', 'plain photo'],
    negativeHints: ['no busy background textures', 'no centered oversized subject'],
    templates: {
      stillEn: 'Minimalist negative space composition with {subject} occupying a small corner against a vast uncluttered expanse of {setting}, calm isolation and breathing room',
      videoEn: 'Static locked-off shot holding vast empty {setting} while {subject} moves quietly through a small fraction of the frame',
      jaGuide: '画面の7割前後を静かな無地・空・壁として空け、小さな主題の孤独感や余韻・コピー配置余白を作る。',
    },
    pairings: { angleIds: ['A-001', 'A-016', 'A-021'], poseIds: ['P-009', 'P-019'] },
  },
  'C-017': {
    primaryTokens: ['extreme scale contrast', 'tiny human figure dwarfed by monumental structure', 'dominant mass vs miniature subject'],
    modifiers: {
      lens: ['24mm wide-angle lens', '35mm lens'],
      lighting: ['dramatic directional light carving monumental scale'],
      motion: ['slow pull-back revealing overwhelming scale'],
    },
    avoidTokens: ['big and small', 'huge background'],
    negativeHints: ['no medium-sized subject blurring scale ratio', 'no cropped top of towering structure'],
    templates: {
      stillEn: 'Extreme scale contrast showing {subject} as a tiny silhouette dwarfed by towering monumental architecture in {setting}, overwhelming sense of grandeur',
      videoEn: 'Slow crane pull-back starting near {subject} and widening to reveal the colossal scale of {setting}',
      jaGuide: '巨大な構造物と極小の人物を同居させ、面積比のギャップで壮大さや圧倒感を一撃で伝える。',
    },
    pairings: { angleIds: ['A-001', 'A-008', 'A-009'], poseIds: ['P-003', 'P-011'] },
  },
  'C-021': {
    primaryTokens: ['rhythmic visual repetition', 'repeating architectural columns or geometric pattern', 'ordered cadence across frame'],
    modifiers: {
      lens: ['85mm telephoto lens stacking repeating elements', '50mm lens'],
      lighting: ['striped sunlight and shadow rhythm'],
      motion: ['steady lateral tracking past repeating forms'],
    },
    avoidTokens: ['many objects', 'lots of things'],
    negativeHints: ['no random chaotic spacing', 'no cluttered foreground breaking pattern'],
    templates: {
      stillEn: 'Rhythmic repetition composition featuring a clean repeating sequence of forms across {setting} with {subject} integrated into the visual cadence, crisp graphic pattern',
      videoEn: 'Smooth lateral tracking shot gliding past repeating architectural columns in {setting} as {subject} moves in rhythm',
      jaGuide: '同じ形・間隔を3回以上反復させて規則正しいリズムを作り、画面にグラフィックな統一感を与える。',
    },
    pairings: { angleIds: ['A-011', 'A-015', 'A-021'], poseIds: ['P-013', 'P-009'] },
  },
  'C-022': {
    primaryTokens: ['pattern break isolation', 'single contrasting subject disrupting uniform repetition', 'one anomaly in ordered crowd'],
    modifiers: {
      lens: ['85mm telephoto lens', '50mm prime lens'],
      lighting: ['spotlight or distinct color contrast on the lone break'],
      motion: ['slow push-in isolating the lone anomaly'],
    },
    avoidTokens: ['stand out', 'different person'],
    negativeHints: ['no multiple competing anomalies', 'no messy irregular background pattern'],
    templates: {
      stillEn: 'Pattern break composition where a uniform repeating pattern across {setting} is disrupted by {subject} as the lone contrasting element, instant focal isolation',
      videoEn: 'Steady camera holding a uniform repeating crowd or grid in {setting} as {subject} breaks the pattern and draws focus',
      jaGuide: '均一な反復パターンの中に1つだけ色・向き・形が違う要素を置き、説明なしで視線を釘付けにする。',
    },
    pairings: { angleIds: ['A-010', 'A-011', 'A-021'], poseIds: ['P-007', 'P-011', 'P-019'] },
  },
  'C-020': {
    primaryTokens: ['density contrast composition', 'busy detailed zone juxtaposed with sparse quiet space', 'visual rest vs complexity'],
    modifiers: {
      lens: ['35mm lens', '50mm lens'],
      lighting: ['clean light separating quiet zone from textured cluster'],
      motion: ['pan transitioning from dense detail into open calm'],
    },
    avoidTokens: ['detailed background', 'busy photo'],
    negativeHints: ['no uniform all-over noise', 'no detail spread evenly across every corner'],
    templates: {
      stillEn: 'Density contrast composition pairing a richly detailed cluster on one side of {setting} against a calm uncluttered void housing {subject}, clear visual breathing room',
      videoEn: 'Controlled pan moving from densely textured detail in {setting} out into a calm open zone framing {subject}',
      jaGuide: '情報密度の高い「密」のエリアと何もない「疎」のエリアを対比させ、目の休まる先として主題を際立たせる。',
    },
    pairings: { angleIds: ['A-002', 'A-010', 'A-023'], poseIds: ['P-004', 'P-009'] },
  },
  'C-023': {
    primaryTokens: ['intentional lead room', 'open space in front of gaze or movement direction', 'edge tension framing'],
    modifiers: {
      lens: ['50mm prime lens', '85mm lens'],
      lighting: ['directional key light from the open lead-room side'],
      motion: ['tracking pan preserving lead space ahead of subject'],
    },
    avoidTokens: ['space on side', 'looking side'],
    negativeHints: ['no subject nose pressed against frame edge unless intentional claustrophobia', 'no centered gaze'],
    templates: {
      stillEn: '{subject} placed near one edge of {setting} facing inward with generous lead room ahead of their gaze and motion, purposeful directional tension',
      videoEn: 'Side tracking shot pacing {subject} in {setting} with generous lead room ahead of their movement direction',
      jaGuide: '視線や進行方向の先に余白（リードルーム）を開ければ開放感、逆に端へ詰めれば圧迫感と緊張を演出できる。',
    },
    pairings: { angleIds: ['A-004', 'A-015', 'A-020'], poseIds: ['P-013', 'P-014', 'P-019'] },
  },
  'C-025': {
    primaryTokens: ['crisp figure-ground separation', 'unmistakable bold silhouette against clean contrasting backdrop', 'high contrast graphic contour'],
    modifiers: {
      lens: ['50mm lens', '85mm lens'],
      lighting: ['strong backlight or clean rim light separating contour'],
      motion: ['clean lateral move keeping silhouette unbroken'],
    },
    avoidTokens: ['clear subject', 'good contrast'],
    negativeHints: ['no overlapping dark shapes merging with dark subject', 'no busy tangent lines behind head'],
    templates: {
      stillEn: 'High-contrast figure-ground separation placing {subject} as an unmistakable bold silhouette against a clean bright expanse of {setting}, zero overlapping background tangents',
      videoEn: 'Crisp lateral tracking shot keeping the silhouette of {subject} cleanly separated from bright uncluttered {setting}',
      jaGuide: '主題（図）と背景（地）の明暗をきっぱり分け、輪郭に余計な背景物を重ねないことで一目で読める形にする。',
    },
    pairings: { angleIds: ['A-002', 'A-015', 'A-022'], poseIds: ['P-009', 'P-024'] },
  },
  'C-027': {
    primaryTokens: ['proximity grouping composition', 'tightly clustered visual group separated by clear gap', 'shared enclosing region'],
    modifiers: {
      lens: ['35mm lens', '50mm lens'],
      lighting: ['pool of light defining common region'],
      motion: ['slow reveal separating grouped elements from lone figure'],
    },
    avoidTokens: ['group photo', 'together'],
    negativeHints: ['no uniform spacing erasing group boundaries', 'no accidental overlapping clutter'],
    templates: {
      stillEn: 'Proximity grouping composition organizing elements of {setting} into a clear cohesive cluster illuminated by a shared pool of light, distinctly separated from {subject}',
      videoEn: 'Composed wide shot holding a tight group inside a shared lit zone in {setting} separated by clear empty space from {subject}',
      jaGuide: '関係する要素同士を近づけたり同じ光・枠で囲ったりして1つの塊に見せ、他との距離で関係性を語る。',
    },
    pairings: { angleIds: ['A-002', 'A-010', 'A-023'], poseIds: ['P-005', 'P-006'] },
  },
  'C-028': {
    primaryTokens: ['visual similarity and alignment', 'echoing shapes and aligned baselines across frame', 'cohesive geometric echo'],
    modifiers: {
      lens: ['50mm lens', '85mm telephoto flattening alignment'],
      lighting: ['consistent directional light unifying repeated forms'],
      motion: ['level dolly parallel to aligned plane'],
    },
    avoidTokens: ['matching style', 'aligned nicely'],
    negativeHints: ['no mismatched chaotic heights', 'no crooked camera angle breaking alignment'],
    templates: {
      stillEn: 'Cohesive composition using aligned baselines and echoing silhouettes between {subject} and architectural forms in {setting}, crisp visual harmony',
      videoEn: 'Level parallel dolly gliding past cleanly aligned elements in {setting} echoing the posture of {subject}',
      jaGuide: '色・形・高さのラインを揃えて配置することで、離れた要素同士に視覚的なつながりと秩序を作る。',
    },
    pairings: { angleIds: ['A-007', 'A-015', 'A-021'], poseIds: ['P-001', 'P-008'] },
  },
  'C-029': {
    primaryTokens: ['intentional occlusion and visual closure', 'partially concealed subject emerging from foreground overlap', 'implied complete form'],
    modifiers: {
      lens: ['50mm lens', '85mm lens'],
      lighting: ['dramatic shadow carving implied contour'],
      motion: ['slow lateral parallax reveal from behind foreground element'],
    },
    avoidTokens: ['hidden person', 'cut off awkwardly'],
    negativeHints: ['no awkward joint crops at wrists or ankles', 'no total obstruction hiding identity'],
    templates: {
      stillEn: 'Artful occlusion composition where {subject} is partially concealed by a clean foreground element in {setting}, inviting visual closure and depth',
      videoEn: 'Slow lateral parallax slide revealing {subject} from behind a dark foreground architectural edge in {setting}',
      jaGuide: 'あえて一部を前景や影で隠すことで、観る側の脳に全体像を補完させ、奥行きとミステリアスな余韻を生む。',
    },
    pairings: { angleIds: ['A-005', 'A-017', 'A-022'], poseIds: ['P-007', 'P-020'] },
  },
  'C-013': {
    primaryTokens: ['clear primary-secondary visual hierarchy', 'dominant foreground hero with subordinate background counterpoint', 'stepped focal reading order'],
    modifiers: {
      lens: ['35mm lens', '50mm lens'],
      lighting: ['strongest key light on primary subject, softer fill on secondary'],
      motion: ['rack focus shifting from primary hero to secondary element'],
    },
    avoidTokens: ['two main subjects', 'everything in focus equally'],
    negativeHints: ['no equal-sized equally bright competing focal points'],
    templates: {
      stillEn: 'Clear primary-secondary hierarchy placing {subject} largest and brightest in the foreground while a smaller secondary narrative detail sits deeper in {setting}, effortless reading order',
      videoEn: 'Composed shot anchoring {subject} as dominant foreground hero before a smooth rack focus reveals the secondary detail in {setting}',
      jaGuide: '大きさ・明暗・ピントに明確な差をつけ、「最初に見る主題」と「次に見る副題」の視線順を設計する。',
    },
    pairings: { angleIds: ['A-004', 'A-017', 'A-022'], poseIds: ['P-008', 'P-012'] },
  },
  'C-088': {
    primaryTokens: ['eye-line relay framing', 'subject gaze directing viewer toward secondary focal object', 'implied sightline connection'],
    modifiers: {
      lens: ['50mm prime lens', '85mm portrait lens'],
      lighting: ['catchlight in eyes illuminating gaze direction'],
      motion: ['gentle pan following the subject sightline'],
    },
    avoidTokens: ['looking at something', 'eye contact'],
    negativeHints: ['no blank empty space where gaze points', 'no conflicting gaze vectors'],
    templates: {
      stillEn: 'Eye-line relay composition where {subject} gazes decisively across the frame toward a secondary focal element in {setting}, connecting both points through an unmistakable implied sightline',
      videoEn: 'Intimate medium shot capturing {subject} shifting gaze across {setting}, camera panning smoothly along the sightline to reveal the target',
      jaGuide: '人物の視線の先に別の対象や光景を置き、見えない視線ベクトルで画面内の2点を物語的につなぐ。',
    },
    pairings: { angleIds: ['A-004', 'A-017', 'A-020'], poseIds: ['P-007', 'P-019', 'P-022'] },
  },
  'C-037': {
    primaryTokens: ['one-point linear perspective', 'strong vanishing point convergence', 'deep architectural corridor geometry'],
    modifiers: {
      lens: ['24mm wide-angle lens', '28mm architectural lens'],
      lighting: ['light source glowing near vanishing point'],
      motion: ['steady forward dolly straight into vanishing point'],
    },
    avoidTokens: ['3D look', 'deep photo'],
    negativeHints: ['no warped inconsistent perspective lines', 'no flat perpendicular wall blocking depth'],
    templates: {
      stillEn: 'Crisp one-point linear perspective down a deep corridor in {setting} with all architectural lines converging onto {subject} near the vanishing point, 24mm wide-angle lens',
      videoEn: 'Steady forward dolly advancing straight toward the vanishing point of {setting} where {subject} stands framed in deep perspective',
      jaGuide: '一点・二点透視の消失点付近に主題を置き、建築や道路の収束線で強烈な奥行きと吸い込みを作る。',
    },
    pairings: { angleIds: ['A-002', 'A-013', 'A-019'], poseIds: ['P-003', 'P-013'] },
  },
  'C-041': {
    primaryTokens: ['distinct foreground midground background layers', 'three-plane spatial depth', 'soft blurred foreground element framing midground subject'],
    modifiers: {
      lens: ['35mm lens', '50mm lens f/2.8'],
      lighting: ['layered tonal separation from dark foreground to hazy background'],
      motion: ['slow lateral parallax slide separating all three depth planes'],
    },
    avoidTokens: ['deep background', 'layered look'],
    negativeHints: ['no flat single-plane staging', 'no foreground object blocking subject face'],
    templates: {
      stillEn: 'Three-layer spatial composition with a softly out-of-focus foreground silhouette, sharp {subject} in the midground, and atmospheric {setting} receding into the far background',
      videoEn: 'Smooth lateral parallax tracking shot emphasizing separation between foreground foliage/architecture, midground {subject}, and distant {setting}',
      jaGuide: '前景・中景・背景の3層を明暗とボケで重ね、平面画面に立体的な空間の奥行きを生む。',
    },
    pairings: { angleIds: ['A-004', 'A-017', 'A-022'], poseIds: ['P-004', 'P-013'] },
  },
  'C-040': {
    primaryTokens: ['deliberate low horizon line', 'expansive upper sky occupying two-thirds of frame', 'grounded lower strip'],
    modifiers: {
      lens: ['24mm wide-angle lens', '35mm lens'],
      lighting: ['dramatic sky gradient or low-angle sun'],
      motion: ['slow upward tilt expanding sky above horizon'],
    },
    avoidTokens: ['nice horizon', 'landscape view'],
    negativeHints: ['no dead-center 50/50 horizon split', 'no crooked unintentional tilt'],
    templates: {
      stillEn: 'Low horizon placement positioned along the bottom fifth of the frame, letting vast dramatic sky tower over {subject} and {setting}, expansive open atmosphere',
      videoEn: 'Calm wide shot anchored on a low horizon as clouds drift across the upper four-fifths above {subject} in {setting}',
      jaGuide: '地平線を下1/5に下げれば空と解放感、上1/5に上げれば大地や床の広がり・閉塞感を強調できる。',
    },
    pairings: { angleIds: ['A-001', 'A-008', 'A-019'], poseIds: ['P-011', 'P-024'] },
  },
  'C-049': {
    primaryTokens: ['deliberate shot scale contrast', 'wide establishing shot vs intimate close-up framing', 'controlled subject-to-frame ratio'],
    modifiers: {
      lens: ['24mm wide for establishing', '85mm prime for close-up'],
      lighting: ['consistent environmental light matching chosen distance'],
      motion: ['slow continuous dolly-in changing shot scale'],
    },
    avoidTokens: ['good distance', 'medium framing'],
    negativeHints: ['no accidental awkward crop through forehead or ankles'],
    templates: {
      stillEn: 'Wide establishing shot framing {subject} full-body within expansive {setting} so environment and figure carry equal narrative weight, crisp 35mm framing',
      videoEn: 'Continuous slow dolly-in transitioning from a wide establishing shot of {setting} into an intimate medium close-up on {subject}',
      jaGuide: '引き（環境説明）と寄り（感情没入）を意識的に選び分け、画面占有率で情報量と心理距離を制御する。',
    },
    pairings: { angleIds: ['A-001', 'A-002', 'A-005', 'A-006'], poseIds: ['P-001', 'P-019'] },
  },
  'C-054': {
    primaryTokens: ['low-angle upward camera perspective', 'heroic towering scale', 'high-angle downward overview contrast'],
    modifiers: {
      lens: ['24mm wide-angle lens', '35mm lens'],
      lighting: ['dramatic sky backlight or strong key from above'],
      motion: ['low-angle upward tilt reveal'],
    },
    avoidTokens: ['cool angle', 'dramatic camera'],
    negativeHints: ['no neutral eye-level flattening when power or vulnerability is intended'],
    templates: {
      stillEn: 'Low-angle shot positioned below waist height looking upward at {subject} towering against {setting} and open sky, imposing heroic presence',
      videoEn: 'Sweeping low-angle tracking shot looking up at {subject} advancing through {setting}, emphasizing stature and momentum',
      jaGuide: 'カメラを下げて見上げれば威厳と迫力、上から見下ろせば状況把握や可憐さ・脆さを演出できる。',
    },
    pairings: { angleIds: ['A-008', 'A-009', 'A-010', 'A-011'], poseIds: ['P-003', 'P-011', 'P-012'] },
  },
  'C-056': {
    primaryTokens: ['dutch angle canted horizon', '15-to-20 degree camera roll', 'dramatic wide-angle foreshortening'],
    modifiers: {
      lens: ['18mm-24mm wide-angle lens'],
      lighting: ['harsh high-contrast directional light'],
      motion: ['handheld dutch-angle push-in'],
    },
    avoidTokens: ['crooked photo', 'crazy angle'],
    negativeHints: ['no subtle 2-degree tilt that looks like an accident', 'no flat telephoto compression'],
    templates: {
      stillEn: 'Dutch angle composition tilting the horizon 18 degrees with 24mm wide-angle foreshortening as {subject} leans dynamically inside {setting}, palpable tension and kinetic disorientation',
      videoEn: 'Urgent handheld dutch-angle push-in tilting 15 degrees as {subject} surges forward through {setting}',
      jaGuide: '水平線を15〜20度しっかり傾け、広角の遠近誇張と組み合わせて不穏さ・めまい・極限のスピード感を出す。',
    },
    pairings: { angleIds: ['A-019', 'A-024'], poseIds: ['P-014', 'P-016', 'P-017'] },
  },
  'C-061': {
    primaryTokens: ['bold two-value notan massing', 'large unified black shadow shapes against crisp light planes', 'high-contrast graphic light and dark design'],
    modifiers: {
      lens: ['35mm lens', '50mm lens'],
      lighting: ['hard single-source raking light carving pure shadow blocks'],
      motion: ['slow shadow crawl across stark light plane'],
    },
    avoidTokens: ['black and white filter', 'dark aesthetic'],
    negativeHints: ['no muddy midtone clutter', 'no fragmented speckled shadows breaking large black masses'],
    templates: {
      stillEn: 'Bold notan value design organizing {setting} into two clear graphic masses of deep unified shadow and crisp light, placing {subject} cleanly across the light-dark boundary, strong angular contours',
      videoEn: 'Stark high-contrast shot as {subject} steps from a large unified shadow mass into a sharp slash of light across {setting}',
      jaGuide: '色や細部より先に「大きな黒面と白面の2値設計」を固めることで、縮小表示でも揺るがない強い絵を作る。',
    },
    pairings: { angleIds: ['A-013', 'A-015', 'A-023'], poseIds: ['P-009', 'P-010'] },
  },
  'C-067': {
    primaryTokens: ['localized focal contrast', 'brightest highlight placed directly beside deepest shadow on subject', 'quiet low-contrast surroundings'],
    modifiers: {
      lens: ['50mm prime lens', '85mm portrait lens'],
      lighting: ['focused pool of light hitting only the focal area'],
      motion: ['gentle push-in toward high-contrast focal pool'],
    },
    avoidTokens: ['high contrast everywhere', 'HDR look'],
    negativeHints: ['no competing bright specular highlights in background corners'],
    templates: {
      stillEn: 'Localized focal contrast concentrating the brightest highlight and deepest shadow directly on {subject}, while the rest of {setting} remains softly compressed in calm midtones',
      videoEn: 'Intimate slow dolly-in keeping peak contrast locked on {subject} inside a quiet low-contrast {setting}',
      jaGuide: '画面全体のコントラストを上げず、主題の1点だけに最も明るい白と最も暗い黒を隣接させて視線を固定する。',
    },
    pairings: { angleIds: ['A-005', 'A-006', 'A-022'], poseIds: ['P-019', 'P-020'] },
  },
  'C-065': {
    primaryTokens: ['dramatic low-key chiaroscuro lighting', 'deep enveloping shadows with selective key light', 'airy high-key bright tonal palette'],
    modifiers: {
      lens: ['50mm prime lens', '85mm lens'],
      lighting: ['single hard side key light (low-key) or soft wrap-around diffused light (high-key)'],
      motion: ['slow atmospheric drift through light key'],
    },
    avoidTokens: ['dark mood', 'bright photo'],
    negativeHints: ['no crushed detail-less muddy gray', 'no blown-out flat overexposure without form'],
    templates: {
      stillEn: 'Low-key tonal composition immersing {setting} in rich deep shadow while a sculpted beam of light carves out {subject}, moody chiaroscuro atmosphere',
      videoEn: 'Atmospheric slow push-in on {subject} emerging gently out of deep low-key shadows inside {setting}',
      jaGuide: '画面全体を暗調（ローキー）か明調（ハイキー）のどちらかに振り切り、一目で世界観の温度と感情を伝える。',
    },
    pairings: { angleIds: ['A-005', 'A-014', 'A-022'], poseIds: ['P-010', 'P-011', 'P-020'] },
  },
  'C-068': {
    primaryTokens: ['crisp backlit rim light', 'glowing luminous outline separating subject from dark backdrop', 'directional edge highlight'],
    modifiers: {
      lens: ['85mm portrait lens', '50mm prime lens'],
      lighting: ['strong rear key light, subtle front fill, atmospheric haze'],
      motion: ['slow arc orbit catching rim-light flare'],
    },
    avoidTokens: ['glowing aura', 'lens flare everywhere'],
    negativeHints: ['no washed-out hazy face losing silhouette edge', 'no flat front flash killing rim'],
    templates: {
      stillEn: 'Dramatic backlit rim light tracing a crisp luminous edge along the hair and shoulders of {subject} against darker {setting}, sculptural depth and separation',
      videoEn: 'Slow cinematic arc around {subject} in {setting} as strong backlighting ignites a crisp glowing rim along their silhouette',
      jaGuide: '被写体の背後から強い光を当てて輪郭を光らせ（リムライト）、暗い背景から立体的に浮かび上がらせる。',
    },
    pairings: { angleIds: ['A-005', 'A-015', 'A-022'], poseIds: ['P-007', 'P-015', 'P-018'] },
  },
  'C-070': {
    primaryTokens: ['restrained monochrome palette with single bold color accent', '90-10 color mass ratio', 'isolated vivid focal hue'],
    modifiers: {
      lens: ['35mm lens', '50mm lens'],
      lighting: ['clean directional light keeping accent hue pure'],
      motion: ['tracking shot following the lone color accent'],
    },
    avoidTokens: ['colorful aesthetic', 'vibrant colors'],
    negativeHints: ['no rainbow clutter', 'no scattered secondary saturated colors competing with focal accent'],
    templates: {
      stillEn: 'Restrained muted palette across {setting} using a single vivid crimson or cobalt accent exclusively on {subject}, unmistakable 90-10 color hierarchy',
      videoEn: 'Controlled tracking shot following {subject} wearing a lone vivid accent color moving through a muted desaturated {setting}',
      jaGuide: '画面の大部分を無彩色や低彩度で抑え、主題の1点だけに高彩度のアクセント色を置いて視線を一瞬で奪う。',
    },
    pairings: { angleIds: ['A-001', 'A-002', 'A-021'], poseIds: ['P-013', 'P-018', 'P-023'] },
  },
  'C-072': {
    primaryTokens: ['sharp foreground edges receding into soft atmospheric depth', 'aerial perspective tonal haze', 'controlled hard-to-soft edge hierarchy'],
    modifiers: {
      lens: ['50mm lens', '135mm telephoto emphasizing layered haze'],
      lighting: ['backlit morning mist or soft atmospheric scattering'],
      motion: ['slow forward glide into misty depth layers'],
    },
    avoidTokens: ['foggy photo', 'blurry far away'],
    negativeHints: ['no uniform sharpness flattening distant layers', 'no heavy opaque fog erasing depth cues'],
    templates: {
      stillEn: 'Atmospheric perspective composition with razor-sharp edges and high contrast on {subject} in the foreground, while distant layers of {setting} soften into pale low-contrast mist',
      videoEn: 'Dreamy slow forward glide past crisp foreground {subject} as misty atmospheric layers of {setting} recede smoothly into distance',
      jaGuide: '手前の主題は硬いエッジと強いコントラストで描き、遠くの層ほど輪郭を柔らかく淡く溶かして空気の厚みを作る。',
    },
    pairings: { angleIds: ['A-001', 'A-016', 'A-021'], poseIds: ['P-004', 'P-011', 'P-019'] },
  },
};

module.exports = { aiPromptSpecs };
