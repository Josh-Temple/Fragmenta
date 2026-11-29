/* Regression checks for the 72 rendered diagrams and guides layer across all 36 curated guides. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript-legacy');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const catalog = require('../data/composition-guides.json');
const filename = path.join(__dirname, '../components/CompositionDiagram.tsx');
const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  fileName: filename, reportDiagnostics: true,
  compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  },
});
assert.deepEqual(compiled.diagnostics.filter(d => d.category === ts.DiagnosticCategory.Error), []);
const component = { exports: {} };
new Function('require', 'exports', 'module', compiled.outputText)(require, component.exports, component);
const Diagram = component.exports.default;

assert.equal(catalog.guides.length, 36, 'expected 36 curated guides');
for (const guide of catalog.guides) {
  for (const variant of ['example', 'comparison']) {
    const html = renderToStaticMarkup(React.createElement(Diagram, { guide, variant }));
    const id = html.match(/aria-describedby="([^"]+)"/)?.[1];
    assert(id && html.includes('<desc id="' + id + '">'), guide.id + '/' + variant + ' missing linked description');
    assert(html.includes(variant === 'example' ? guide.example : guide.contrast),
      guide.id + '/' + variant + ' description lacks the actual figure text');
    assert(html.includes('data-layer="guides"'), guide.id + '/' + variant + ' missing structure guides layer');
  }
}

console.log('PASS 72 rendered descriptions and structure guides layers across 36 curated guides');
