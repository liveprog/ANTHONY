// Le cerveau de l'IA. Il ne contient aucune connaissance : tout vient des leçons.
// Une leçon : { s: sujet, q: question éventuelle, p: [{ t: phrase, l: { mot: poids } }], at }
// "l" contient les liens appris grâce aux corrections (de -1 à 1).
(function (root) {
  const VIDES = new Set(`a ai as au aux avec c ca ce cela ces cet cette ceci d dans de des du elle elles en es est et etait etaient ete etre eu fait faire fais font il ils j je l la le les leur leurs lui m ma mais me mes moi mon n ne nos notre nous on ont ou par pas peut plus pour qu que quel quelle quelles quels qui quoi s sa se ses si son sont sur t ta te tes toi ton tu un une va vas vos votre vous y comment combien pourquoi quand lequel laquelle lesquels lesquelles trouve situe sais connais connait dis dit parle explique signifie veut dire appelle appelait donne donner chose propos sujet temps`.split(/\s+/));
  const PRONOM = /^(il|elle|ils|elles|ce|c|cet|cette|ces|on|son|sa|ses|leur|leurs|celui|celle)$/;

  const mots = x => (x || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) || [];

  // Ramène "planètes", "planète" à la même racine.
  function racine(m) {
    if (m.length < 5 || /\d/.test(m)) return m.length === 4 ? m.replace(/[sx]$/, '') : m;
    m = m.replace(/eaux$/, 'eau').replace(/([^e])aux$/, '$1al').replace(/[sx]$/, '');
    const c = m.replace(/(aient|ent|ait|er|ez|ee|e)$/, '');
    return c.length >= 4 ? c : m.replace(/e$/, '');
  }
  const cles = x => [...new Set(mots(x).filter(m => !VIDES.has(m)).map(racine))];

  // Vrai si les deux mots diffèrent d'une seule faute de frappe.
  function proche(a, b) {
    if (a === b) return true;
    if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1 || /\d/.test(a + b)) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    const x = a.slice(i), y = b.slice(i);
    return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1)
      || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  }

  const decouper = x => (x || '').split(/\n+|(?<=[.!?…])\s+(?=[A-ZÀ-ÖØ-Þ0-9«"])/).map(s => s.trim()).filter(s => mots(s).length);
  const borne = x => Math.max(-1, Math.min(1, x));

  // Prépare la mémoire pour la recherche.
  function indexer(lecons) {
    const parts = [], df = new Map();
    for (const [id, l] of lecons) {
      let ctx = [];
      (l.p || []).forEach((p, i) => {
        const propres = cles(p.t), w = new Map();
        for (const k of cles(l.s)) w.set(k, .6);
        if (PRONOM.test(mots(p.t)[0])) { for (const k of ctx) w.set(k, .8); ctx = [...new Set([...ctx, ...propres])]; }
        else ctx = propres;
        for (const k of propres) w.set(k, 1);
        for (const k of cles(l.q)) w.set(k, 1);
        for (const k of w.keys()) df.set(k, (df.get(k) || 0) + 1);
        parts.push({ id, i, t: p.t, s: l.s, q: l.q ? mots(l.q) : null, w, l: p.l || {} });
      });
    }
    return { parts, df };
  }

  function chercher(index, question) {
    const Q = cles(question), brut = mots(question), n = index.parts.length;
    const poids = Q.map(k => {
      let d = index.df.get(k);
      if (!d) for (const [m, v] of index.df) if (proche(k, m)) { d = v; break; }
      if (!d && index.parts.some(p => p.l[k] > 0)) d = 1;
      return Math.log(1 + n / (d || .3));
    });
    const total = poids.reduce((a, b) => a + b, 0);
    const res = [];
    for (const p of index.parts) {
      let s = 0;
      Q.forEach((k, j) => {
        let m = p.w.get(k) || 0;
        if (!m) for (const [x, v] of p.w) if (proche(k, x)) { m = .85 * v; break; }
        s += poids[j] * borne(m + (p.l[k] || 0));
      });
      s = total ? s / total : 0;
      // Question déjà enseignée mot pour mot, ou presque ("comment ça va ?").
      if (p.q && brut.length) {
        const A = new Set(p.q), B = new Set(brut), c = [...B].filter(m => A.has(m)).length;
        const j = c / (A.size + B.size - c);
        if (j === 1) s = 2; else if (!Q.length || !p.q.some(m => !VIDES.has(m))) s = Math.max(s, j);
      }
      const kq = p.q ? cles(p.q.join(' ')) : [];
      const net = kq.length ? kq.filter(k => Q.some(x => proche(x, k))).length / kq.length : 0;
      if (s > 0) res.push({ ...p, score: s, net });
    }
    return res.sort((a, b) => (b.score + .15 * b.net) - (a.score + .15 * a.net) || (b.q ? 1 : 0) - (a.q ? 1 : 0));
  }

  function repondre(index, question) {
    const r = chercher(index, question), b = r[0];
    if (!b || b.score < .25) return { etat: 'inconnu', parts: [] };
    if (b.score < .5) return { etat: 'proche', parts: [b], score: b.score };
    let parts = [b];
    if (b.q) parts = r.filter(x => x.id === b.id).sort((x, y) => x.i - y.i);
    else parts = r.filter(x => !x.q && x.score >= b.score * .97).slice(0, 3);
    return { etat: b.score >= .75 ? 'sur' : 'hesite', parts, score: b.score };
  }

  // Apprentissage par correction : renforce ou affaiblit les liens entre les mots et la phrase.
  function corriger(lecon, i, question, juste) {
    const n = JSON.parse(JSON.stringify(lecon)), p = n.p[i], l = p.l = p.l || {};
    const connus = indexer([['x', { ...n, p: n.p.map(x => ({ t: x.t })) }]]).parts[i].w;
    for (const k of cles(question)) {
      const d = connus.has(k) ? (juste ? .1 : -.15) : (juste ? .8 : -.8);
      l[k] = +borne((l[k] || 0) + d).toFixed(2);
      if (!l[k]) delete l[k];
    }
    return n;
  }

  root.Cerveau = { mots, cles, decouper, indexer, chercher, repondre, corriger };
})(typeof window === 'undefined' ? globalThis : window);
