function plate(guide, variant = 'example') {
  return require('./pose-plates/' + guide.id + '.json')[variant];
}

function poseArt(guide, variant = 'example', showGuide = true) {
  const { src, guide: path } = plate(guide, variant);
  const label = guide.titleJa.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="300" height="200" role="img" aria-label="' +
    label + (variant === 'comparison' ? ' 対照例' : ' 作例') + '">' +
    '<image width="300" height="200" href="data:image/webp;base64,' + src + '"/>' +
    (showGuide
      ? '<g class="composition-guides" data-layer="guides" fill="none" stroke-linecap="round">' +
        '<path stroke="white" stroke-width="3" d="' + path + '"/>' +
        '<path stroke="#244ad4" stroke-width="1.6" stroke-dasharray="4 3" d="' + path + '"/></g>'
      : '') +
    '</svg>'
  );
}

const poseThumb = (guide) => poseArt(guide, 'example', false);
const poseGuide = (guide) => plate(guide).guide;
const posesPosterSvg = poseArt({ id: 'P-014', titleJa: 'ポーズ・所作図鑑' });
module.exports = { poseArt, poseThumb, poseGuide, posesPosterSvg };
