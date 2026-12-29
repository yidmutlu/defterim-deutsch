// Defterim Deutsch — a gentle look at the German you type when adding a word: a missing umlaut, a noun without its capital or article, a verb form instead of the verb.
// It knows the German inside this app, and words-de.txt: 48,000 written forms made from FrequencyWords (OpenSubtitles 2018, CC BY-SA 4.0).
// The list stays one piece of text and is searched in place, so it costs the phone next to nothing. No advice is better than wrong advice.
window.Spell = verbs => {
  const low = s => s.toLowerCase(), plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss'), split = s => low(s).match(/[a-zß-ÿ]+/g) || [];
  const D = new Map(), P = new Map(), V = new Map(), N = new Map(), OTHER = new Set(), LONE = new Set(), EN = new Set(); // every form and how often it is met; by its letters without umlauts; form -> verb; noun -> article; words that are not only nouns
  const put = (w, n = 1) => { if (!D.has(w)) { const k = plain(w); P.has(k) ? P.get(k).push(w) : P.set(k, [w]); } D.set(w, (D.get(w) || 0) + n); };
  const L = window.LESSONS, T = window.TRIP, whole = new Map(), key = s => plain(low(s)).replace(/[^a-z]+/g, ' ').trim();
  for (const x of window.TRIP_WORDS.split(';')) { split(x.split('=')[0]).forEach(w => put(w)); split(x.split('=')[1]).forEach(w => EN.add(w)); }
  const text = s => { split(s).forEach(w => put(w)); (s.match(/(?<= )[a-zß-ÿ]+/g) || []).forEach(w => OTHER.add(w)); }; // a small letter in the middle of a sentence: not a noun
  const item = (de, en) => { const k = key(de), m = /^(der|die|das) ([A-ZÄÖÜ][A-Za-zß-ÿ-]+)$/.exec(de); whole.has(k) ? whole.get(k).includes(de) || whole.get(k).push(de) : whole.set(k, [de]); split(de).forEach(w => put(w)); split(en || '').forEach(w => EN.add(w)); if (m) { const o = N.get(low(m[2])); if (!o) N.set(low(m[2]), { de, art: m[1], en }); else if (o.art !== m[1]) o.two = true; } else { split(de).forEach(w => OTHER.add(w)); if (!/ /.test(de)) LONE.add(low(de)); } };
  for (const r of T.raw) for (const l of r.split('\n')) {
    if (l.startsWith('= ')) l.slice(2).split(' ; ').forEach(x => item(...x.split('|')));
    else if (/^[A-Z]:/.test(l)) { const [f, e] = l.slice(2).split('|'); text(f.replace(/[\[\]]/g, '')); split(e).forEach(w => EN.add(w)); }
    else if (/^[A-Z?]\|/.test(l)) text(l.split('|')[1]);
  }
  L.words.forEach(u => u[1].split('\n').forEach(x => item(...x.split('|')))); L.phrases.forEach(u => u[1].split('\n').forEach(x => text(x.split('|')[0])));
  for (const { inf, en, forms } of verbs) { split(inf).forEach(w => put(w)); for (const f of forms) { split(f).forEach(w => put(w, .5)); OTHER.add(f); if (f !== inf && !V.has(f)) V.set(f, { inf, en }); } }
  for (const w of 'see leiter band steuer tor gehalt schild messer kiefer moment verdienst teil'.split(' ')) { const n = N.get(w); if (n) n.two = true; } // two nouns with two articles: der See, die See
  let big = ''; // one line for each spelling without umlauts: "schon 9 schön9". The digit says how common
  function look(k) {
    let lo = 0, hi = big.length; while (lo < hi) {
      const a = big.lastIndexOf('\n', (lo + hi >> 1) - 1) + 1, z = big.indexOf('\n', a), sp = big.indexOf(' ', a), x = big.slice(a, sp);
      if (x === k) return big.slice(sp + 1, z).split(' ').map(e => ({ w: e.slice(0, -1) || k, c: +e.slice(-1) }));
      if (x < k) lo = z + 1; else hi = a;
    } return [];
  }
  function near(w) { // one letter missing, too many, swapped or wrong: only when one common word clearly stands out
    const k = plain(w), out = new Map(), n = k.length, seen = new Set(), z = 'abcdefghijklmnopqrstuvwxyz', at = (s, bonus) => { if (seen.has(s) || s[0] !== k[0]) return; seen.add(s); const e = look(s)[0]; if (e && e.c > 3) out.set(e.w, Math.max(out.get(e.w) || 0, e.c + bonus)); };
    for (let i = 1; i < n - 1; i++) at(k.slice(0, i) + k[i + 1] + k[i] + k.slice(i + 2), 2);
    for (let i = 1; i <= n; i++) { for (const l of z) at(k.slice(0, i) + l + k.slice(i), k[i - 1] === l ? 2 : i === n ? -2 : 1); if (i < n) at(k.slice(0, i) + k.slice(i + 1), k[i - 1] === k[i] ? 2 : i === n - 1 ? -2 : 1); }
    for (let i = 1; i < n; i++) for (const l of z) at(k.slice(0, i) + l + k.slice(i + 1), 0);
    const r = [...out].sort((a, b) => b[1] - a[1]); return r.length && (r.length < 2 || r[0][1] > r[1][1]) ? r[0][0] : null;
  }
  function word(w, name) { // the same word with its umlauts, or null
    if (w.length < 3 || D.has(w)) return null; const best = k => { const c = P.get(k); return c && c.slice().sort((a, b) => D.get(b) - D.get(a))[0]; };
    if (big && look(plain(w)).some(x => x.w === w)) return null;
    const wide = w.replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/(?<![aeq])ue/g, 'ü'); if (wide !== w && (D.has(wide) || look(plain(wide)).some(x => x.w === wide))) return wide; // schoen, Tuer
    const g = best(plain(w)); if (g) return g; if (!big) return null;
    const e = look(plain(w)); return e.length ? e[0].w : w.length > 4 && !name ? near(w) : null;
  }
  const cap = s => s[0].toUpperCase() + s.slice(1);
  return {
    get size() { return big.length; },
    async more(url) { // fetched once, then kept on the phone
      if (big) return; let r; try { const c = await caches.open('defterim-de-words'); r = await c.match(url); if (!r) { r = await fetch(url); if (r.ok) await c.put(url, r.clone()); } } catch (e) { r = r || await fetch(url).catch(() => null); }
      if (r && r.ok) { const t = await r.text(); if (t.endsWith('\n') && t.length > 3e5) big = t; }
    },
    check(typed) {
      const t = typed.trim(); if (!t) return null;
      const all = whole.get(key(t)); if (all && all.length === 1 && / /.test(t) && low(all[0]) !== low(t.replace(/[.!?]+$/, '')) || all && all.length === 1 && / /.test(t) && /[A-ZÄÖÜ]/.test(all[0].slice(1)) && all[0].slice(1) !== t.replace(/[.!?]+$/, '').slice(1)) return { fix: all[0], why: 'accent' }; // a whole phrase or noun: die Nase voll haben, der Schlüssel
      let fix = t.replace(/[A-Za-zÀ-ÿ]+/g, w => { const g = word(low(w), /^[A-ZÀ-Ý]/.test(w) && w !== t && !/^(der|die|das|eine?) /i.test(t)); const v = g ? w[0] !== low(w)[0] ? cap(g) : g : w; return / /.test(t) && N.has(low(v)) && !OTHER.has(low(v)) ? cap(v) : v; }); // a noun keeps its capital inside a phrase
      const m = /^(der|die|das|eine?) ([A-Za-zÀ-ÿ]+)$/i.exec(fix), one = /^[A-Za-zÀ-ÿ]+$/.test(fix) && N.get(low(fix)); // one noun, with or without its article
      if (m && !(OTHER.has(low(m[2])) && !N.has(low(m[2])))) { const n = N.get(low(m[2])), a = low(m[1]); fix = `${n && !n.two && /^d/.test(a) && a !== n.art && !(a === 'die' && /(er|en|el|chen|lein)$/.test(low(m[2]))) ? n.art : m[1]} ${cap(m[2])}`; if (fix !== t) return { fix, why: 'noun', en: n && fix === n.de ? n.en : '' }; return null; }
      if (one && !one.two && (fix[0] !== low(fix)[0] || !OTHER.has(low(fix)))) return { fix: one.de, why: 'noun', en: one.en };
      if (fix !== t) return { fix, why: 'accent' };
      const f = /^(?:(ich|du|er|sie|es|wir|ihr|man) )?([a-zß-ÿ]+)$/i.exec(t), v = f && f[2].length > 2 && V.get(low(f[2])); // one verb form on its own
      if (v && low(f[2]) !== v.inf && !(LONE.has(low(f[2])) && !f[1]) && fix[0] === low(fix)[0]) return { fix: v.inf, why: 'verb', en: v.en };
      return null;
    },
    french(s) { const w = split(s); return w.length > 0 && w.length < 6 && w.every(x => D.has(x)) && w.some(x => !EN.has(x)) && !w.some(x => EN.has(x) && !D.has(x)); }
  };
};
