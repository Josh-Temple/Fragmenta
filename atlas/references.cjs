const references = {
  shots: {
    title: 'Different types of shots and camera angles in film',
    publisher: 'Adobe',
    url: 'https://www.adobe.com/creativecloud/video/production/cinematography/camera-shots-and-angles.html',
    scope: 'ショットの大きさとカメラ位置の分類。各図の角度や印象は本図鑑の例です。',
  },
  lens: {
    title: 'Understanding Focal Length',
    publisher: 'Nikon',
    url: 'https://www.nikonusa.com/learn-and-explore/c/products-and-innovation/understanding-focal-length',
    scope: '焦点距離と画角・倍率の関係。',
  },
  perspective: {
    title: 'Using Wide Angle Lenses',
    publisher: 'Cambridge in Colour',
    url: 'https://www.cambridgeincolour.com/tutorials/wide-angle-lenses.htm',
    scope: '撮影位置と、近くの物と遠くの物の大きさの比の関係。',
  },
  depth: {
    title: 'Understanding Depth of Field in Photography',
    publisher: 'Cambridge in Colour',
    url: 'https://www.cambridgeincolour.com/tutorials/depth-of-field.htm',
    scope: '絞り、ピントを合わせる距離、鑑賞条件と被写界深度の関係。',
  },
  gesture: {
    title: 'How to Draw Gesture',
    publisher: 'Proko',
    url: 'https://www.proko.com/course-lesson/how-to-draw-gesture/',
    scope: '人体の動きを線とリズムで捉える描画の基礎。個別のポーズ名や感情の解釈は本図鑑の例です。',
  },
  pose: {
    title: 'Hand and sitting poses for photography',
    publisher: 'Adobe',
    url: 'https://www.adobe.com/creativecloud/photography/discover/sitting-poses-and-hand-poses.html',
    scope: '座り方や手の位置を調整するポートレートの撮影例。',
  },
  torso: {
    title: 'How to Simplify the Motion of the Torso – The Bean',
    publisher: 'Proko',
    url: 'https://www.proko.com/course-lesson/how-to-simplify-the-motion-of-the-torso-the-bean/',
    scope: '胴体の傾きやひねり、奥行きを単純な形で捉える練習。',
  },
  contrapposto: {
    title: 'Contrapposto',
    publisher: 'Smarthistory',
    url: 'https://smarthistory.org/technique/contrapposto/',
    scope: '片脚に体重をかけ、左右非対称に立つ姿勢の定義。',
  },
  eyes: {
    title: 'Portrait photography tips and ideas from experts',
    publisher: 'Adobe',
    url: 'https://www.adobe.com/creativecloud/photography/discover/portrait-photography.html',
    scope: 'ポートレートで目元に焦点を置く撮影の基本。視線の心理的効果は対象外です。',
  },
};
function background(id) {
  const n = Number(id.slice(2));
  let keys;
  if (id[0] === 'A') {
    keys = n >= 19 && n <= 21 ? ['lens', 'perspective'] : n === 22 || n === 23 ? ['depth'] : ['shots'];
  } else if (n === 1) keys = ['contrapposto', 'gesture'];
  else if ([5, 6, 20, 21, 22, 23].includes(n)) keys = ['pose', 'gesture'];
  else if ([7, 8, 11, 12, 16, 18].includes(n)) keys = ['torso', 'gesture'];
  else if (n === 19) keys = ['eyes', 'gesture'];
  else keys = ['gesture'];
  return {
    reviewStatus: 'draft_unreviewed',
    evidenceStatus: 'not_checked',
    sourceNote:
      '関連する基礎資料です。個別の作例、推奨設定、生成結果については独立した検証を行っていません。',
    sources: keys.map((key) => ({ id: key, ...references[key] })),
  };
}
module.exports = { background };
