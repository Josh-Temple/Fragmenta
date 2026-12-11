export function normalizeToken(raw) {
  return String(raw || '')
    .trim()
    .replace(/\s+/g, ' ');
}
function dedupeTokens(list) {
  const out = [];
  const seen = [];
  for (const raw of list) {
    const clean = normalizeToken(raw);
    if (!clean) continue;
    const lower = clean.toLowerCase();
    if (seen.some((prev) => prev === lower || prev.includes(lower))) continue;
    const subsumedIdx = seen.findIndex((prev) => lower.includes(prev));
    if (subsumedIdx !== -1) {
      out[subsumedIdx] = clean;
      seen[subsumedIdx] = lower;
    } else {
      out.push(clean);
      seen.push(lower);
    }
  }
  return out;
}
function fillTemplate(tpl, subject) {
  let text = String(tpl || '');
  const subj = normalizeToken(subject);
  if (subj) {
    text = text.replaceAll('{subject}', () => subj);
    if (/\b(in|on|at|beside|under|inside|against|through|across|near)\b/i.test(subj)) {
      text = text
        .replace(/\s+(?:in|inside|within|across|against)\s+(?:vast\s+)?\{setting\}/gi, '')
        .replace(/of\s+\{setting\},\s*/gi, '')
        .replaceAll('{setting}', 'the surrounding environment');
    } else {
      text = text.replaceAll('{setting}', 'an atmospheric environment');
    }
  } else {
    text = text.replaceAll('{subject}', 'the subject').replaceAll('{setting}', 'an atmospheric environment');
  }
  return text
    .replace(/\s+,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim();
}
export function buildCombined(state, maps) {
  const comp = maps.composition.get(state.c) || null;
  const angle = maps.angles.get(state.a) || null;
  const pose = maps.poses.get(state.p) || null;
  const active = [comp, angle, pose].filter(Boolean);
  const subj = normalizeToken(state.s);
  if (!active.length) {
    return {
      text: '上のプリセット、または構図・アングル・ポーズの少なくとも1軸を選ぶと、統合プロンプトがここに生成されます。',
      lang: 'ja',
      empty: true,
      avoid: [],
      guard: [],
    };
  }
  const ordered = [angle, pose, comp].filter(Boolean);
  const primary = dedupeTokens(ordered.flatMap((x) => x.aiPromptSpec?.primaryTokens || []));
  const lens =
    angle?.aiPromptSpec?.modifiers?.lens?.[0] ||
    comp?.aiPromptSpec?.modifiers?.lens?.[0] ||
    pose?.aiPromptSpec?.modifiers?.lens?.[0] ||
    '';
  const lighting = dedupeTokens(ordered.flatMap((x) => x.aiPromptSpec?.modifiers?.lighting || [])).slice(
    0,
    2,
  );
  const motion = dedupeTokens(
    [angle, comp, pose].filter(Boolean).flatMap((x) => x.aiPromptSpec?.modifiers?.motion || []),
  );
  const avoid = dedupeTokens(active.flatMap((x) => x.aiPromptSpec?.avoidTokens || []));
  const guard = dedupeTokens(active.flatMap((x) => x.aiPromptSpec?.negativeHints || []));

  let text = '';
  let lang = 'en';
  if (state.mode === 'still') {
    if (active.length === 1 && active[0].aiPromptSpec?.templates?.stillEn) {
      const base = fillTemplate(active[0].aiPromptSpec.templates.stillEn, subj);
      const extras = dedupeTokens([lens, ...lighting]).filter(
        (tok) => !base.toLowerCase().includes(tok.toLowerCase()),
      );
      text = extras.length ? base + ', ' + extras.join(', ') : base;
    } else {
      const parts = dedupeTokens([subj, ...primary, lens, ...lighting]);
      text = parts.join(', ');
    }
  } else if (state.mode === 'video') {
    if (active.length === 1 && active[0].aiPromptSpec?.templates?.videoEn) {
      const base = fillTemplate(active[0].aiPromptSpec.templates.videoEn, subj);
      const extras = dedupeTokens([...motion, lens, ...lighting]).filter(
        (tok) => !base.toLowerCase().includes(tok.toLowerCase()),
      );
      text = extras.length ? base + ', ' + extras.join(', ') : base;
    } else {
      const parts = dedupeTokens([
        subj,
        ...primary,
        ...motion,
        lens,
        ...lighting,
        'smooth continuous cinematic motion',
      ]);
      text = parts.join(', ');
    }
  } else if (state.mode === 'tokens') {
    text = dedupeTokens([subj, ...primary, lens, ...lighting, ...motion]).join(', ');
  } else {
    lang = 'ja';
    const lines = [];
    if (subj) lines.push('【被写体】' + subj);
    if (comp) {
      lines.push(
        '【構図】' +
          comp.id +
          ' ' +
          comp.titleJa +
          '（' +
          comp.titleEn +
          '）\n  ' +
          comp.aiInstruction +
          (comp.aiPromptSpec?.templates?.jaGuide ? '\n  要点: ' + comp.aiPromptSpec.templates.jaGuide : ''),
      );
    }
    if (angle) {
      lines.push(
        '【カメラ・アングル】' +
          angle.id +
          ' ' +
          angle.titleJa +
          '（' +
          angle.titleEn +
          '）\n  ' +
          angle.aiInstruction +
          (angle.aiPromptSpec?.templates?.jaGuide ? '\n  要点: ' + angle.aiPromptSpec.templates.jaGuide : ''),
      );
    }
    if (pose) {
      lines.push(
        '【ポーズ・所作】' +
          pose.id +
          ' ' +
          pose.titleJa +
          '（' +
          pose.titleEn +
          '）\n  ' +
          pose.aiInstruction +
          (pose.aiPromptSpec?.templates?.jaGuide ? '\n  要点: ' + pose.aiPromptSpec.templates.jaGuide : ''),
      );
    }
    if (avoid.length) lines.push('【避けるべき曖昧語】' + avoid.join(' / '));
    if (guard.length) lines.push('【破綻防止ガード】' + guard.join(' / '));
    text = lines.join('\n\n');
  }
  return { text, lang, empty: false, avoid, guard };
}
