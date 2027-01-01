// Defterim Deutsch — what belongs to German in more.js: why an answer is wrong, and words that sound alike.
// A rule speaks only when it is sure; otherwise it stays silent. {…} can be tapped to hear it.
window.TRIP_RULES = (() => {
  const ENDS = { der: { m: ['der', 'den', 'dem', 'des'], f: ['die', 'die', 'der', 'der'], n: ['das', 'das', 'dem', 'des'] }, ein: { m: ['', 'en', 'em', 'es'], f: ['e', 'e', 'er', 'er'], n: ['', '', 'em', 'es'] } }; // nominative, accusative, dative, genitive
  const DAT = 'mit nach bei von zu aus seit gegenüber'.split(' '), ACC = 'für ohne durch gegen um'.split(' '), TWO = 'in an auf unter über vor hinter neben zwischen'.split(' '), ART = { m: 'der', f: 'die', n: 'das' };
  const HAVE = 'habe hast hat haben habt'.split(' '), BE = 'bin bist ist sind seid'.split(' '), SUB = 'weil dass wenn ob obwohl damit bevor nachdem während als'.split(' ');
  const forms = w => { const m = /^(ein|kein|mein|dein|sein|ihr|unser)(e|en|em|er|es)?$/.exec(w); return m ? g => ENDS.ein[g].map(e => m[1] + e) : /^(der|die|das|den|dem|des)$/.test(w) ? g => ENDS.der[g] : null; }, stem = w => (/^(ein|kein|mein|dein|sein|ihr|unser)/.exec(w) || ['d'])[0];
  return {
    tenses: ['the present', 'the Perfekt', 'the Präteritum', 'the future', 'the Konjunktiv II', 'the Plusquamperfekt'],
    who: ['ich', 'du', 'er', 'wir', 'ihr', 'sie'], person: { ich: [0], du: [1], er: [2], es: [2], man: [2], sie: [2, 5], wir: [3], ihr: [4] },
    small: (a, b) => !!forms(a) && !!forms(b), // little words whose meaning explains nothing
    noun(f) { const m = /^(der|die|das) (\S+)$/.exec(f); return m && [m[2], { der: 'm', die: 'f', das: 'n' }[m[1]]]; },
    order(W, G, { FORM, q, plain }) { // where the verb stands
      const verb = w => FORM.has((w || '').toLowerCase()), k = W.findIndex(w => SUB.includes(w.toLowerCase())), end = W[W.length - 1];
      if (k >= 0 && verb(end) && plain(G[G.length - 1]) !== plain(end) && W.slice(k + 1).length > 2) return `After {${W[k].toLowerCase()}} the verb goes to the end: ${q(end)}.`;
      if (k !== 0 && W.length > 2 && verb(W[1]) && !verb(W[0]) && plain(G[1]) !== plain(W[1]) && !verb(G[1])) return `The verb comes second: ${q(W.slice(0, 2))} …`; return '';
    },
    why({ g, r, G, W, before, after, all, q, genderOf, help, isVerb, gloss }) {
      const a = forms(G), b = forms(W), last = (before[before.length - 1] || '').toLowerCase(), noun = [after[0], after[1]].find(w => w && /^[A-ZÄÖÜ]/.test(w)) || '', sex = genderOf(noun);
      if (a && b && stem(G) === stem(W) && sex && ART[sex]) {
        const cases = [0, 1, 2, 3].filter(i => b(sex)[i] === W), mine = [0, 1, 2, 3].filter(i => a(sex)[i] === G), is = `{${noun}} is a {${ART[sex]}} word`; if (!cases.length) return '';
        if (!mine.length) return DAT.includes(last) && cases.includes(2) ? `${is}, and after {${last}} that makes {${W}}.` : `${is}, so here it is {${W}}, not {${G}}.`;
        if (DAT.includes(last) && cases.includes(2)) return `After {${last}} comes the dative: {${W} ${noun}}.`; if (ACC.includes(last) && cases.includes(1)) return `After {${last}} comes the accusative: {${W} ${noun}}.`;
        if (TWO.includes(last)) return cases.includes(2) && mine.includes(1) ? `Dative here, {${W}}: it says where or when. The accusative, {${G}}, says where to.` : cases.includes(1) && mine.includes(2) ? `Accusative here, {${W}}: it says where to. The dative, {${G}}, says where or when.` : '';
        if (sex === 'm' && cases[0] === 1 && mine[0] === 0) return `${is}. As the object it takes {${W}}.`; if (sex === 'm' && cases[0] === 0 && mine[0] === 1) return `{${G}} is for the object. Here it is {${W}}.`; return '';
      }
      const part = [after[0], all[all.length - 1]].find(w => help(w)), aux = help(part);
      if (BE.includes(W) && HAVE.includes(G) && aux === 'sein') return `{${part}} makes its past with {sein}, not {haben}.`; if (HAVE.includes(W) && BE.includes(G) && aux === 'haben') return `{${part}} makes its past with {haben}, not {sein}.`;
      if (/^kein/.test(W) && G === 'nicht' || W === 'nicht' && /^kein/.test(G)) return '{kein} stands before a noun without der, die, das. Everywhere else it is {nicht}.';
      if (G === 'du' && r[0] === 'Sie' || g[0] === 'Sie' && W === 'du') return '{du} is for a friend, {Sie} for a stranger.'; if (G === 'du' && W === 'ihr' || G === 'ihr' && W === 'du') return '{du} is one friend, {ihr} several.';
      if (/^(wo|wohin|woher)$/.test(G) && /^(wo|wohin|woher)$/.test(W)) return '{wo}: in what place. {wohin}: where to. {woher}: where from.';
      if (/^(zu|nach)$/.test(G) && /^(zu|nach)$/.test(W)) return '{nach} goes with cities, countries and {nach Hause}. {zu} with people and places in town.';
      if (/^(wenn|als)$/.test(G) && /^(wenn|als)$/.test(W)) return '{als}: one time in the past, or “than”. {wenn}: every time, or “if”.';
      if (g.length === 1 && r.length === 1 && !isVerb(G) && !isVerb(W) && /^(e|en|er|es|em)?$/.test(W.replace(G.replace(/(e|en|er|es|em)$/, ''), '')) && G.replace(/(en|er|es|em|e)$/, '') === W.replace(/(en|er|es|em|e)$/, '') && G.length > 4 && after[0] && /^[A-ZÄÖÜ]/.test(after[0]) && gloss(G) === gloss(W)) return `The ending has to fit {${after[0]}}: {${W} ${after[0]}}.`;
      return '';
    },
    say: {
      and: ' and ', order: 'The right words, in another order.', missing: (r, m) => `${r} is missing${m ? `: “${m}”` : ''}.`, extra: g => `${g} is not needed here.`,
      means: (g, a, r, b) => `${g} means “${a}”.${b ? ` Here it is ${r}, “${b}”.` : ''}`, is: (fr, en) => `${fr} means “${en}”.`, answers: o => `That answers another question: ${o}`,
      person: (who, r, g, mine) => `With ${who} it is ${r}. ${g} goes with ${mine}.`, goes: (g, mine) => `${g} goes with ${mine}.`, tense: (g, a, b) => `${g} is ${a}${b ? `, here it is ${b}` : ''}.`
    },
    sounds: [
      ['{u} is far back. {ü}: keep the lips round and say “ee”.', 'bruder|brother / brüder|brothers ; wurde|became / würde|would ; wurden|became / würden|would'],
      ['{o} is far back. {ö}: keep the lips round and say “ay”.', 'schon|already / schön|beautiful ; große|big / größe|size'],
      ['{e} is a smile, {ö} has round lips.', 'kennen|to know / können|can'],
      ['{a} is open, {ä} is like the e in “bed”.', 'hatte|had / hätte|would have ; hatten|had / hätten|would have'],
      ['{ie} is a long “ee”, {ei} sounds like “eye”.', 'lied|song / leid|sorrow ; sie|she, they / sei|be ; lieder|songs / leider|unfortunately'],
      ['{s} before a vowel hums, {z} is a sharp “ts”.', 'seit|since / zeit|time ; sehen|to see / zehn|ten'],
      ['{ihn} is long, {in} is short.', 'ihn|him / in|in ; ihm|to him / im|in the'],
      ['{e} at the end is soft, {er} is almost an “a”.', 'eine|a / einer|one ; diese|this, these / dieser|this ; jede|every / jeder|every ; meine|my / meiner|mine']
    ]
  };
})();
