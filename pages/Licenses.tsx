import React from 'react';
import {patternRights} from '../data/pattern-rights';
import {patternLicense} from '../data/pattern-license';
export default function Licenses(){return <article className="max-w-prose space-y-5"><h1>権利・利用条件</h1><p>以下のUIパターンの出力コードと例文は、MITライセンスで商用利用・改変・再配布できます。配布時には著作権表示と許諾文を保持してください。</p><p>サイト本体、ブランド、図版、解説、AI指示文は対象外です。第三者ライブラリには個別の条件が適用されます。</p><details><summary>許諾文の原文</summary><pre lang="en" className="whitespace-pre-wrap">{patternLicense}</pre></details><h2>対象の作例</h2><ul>{Object.keys(patternRights).map(id=><li key={id}><a href={'/p/'+id}>{id}</a></li>)}</ul></article>}
