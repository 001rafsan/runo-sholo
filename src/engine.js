// RUNO Sholo Guti (ষোলো গুটি): the village board game of sixteen beads each. Pure rules: no screen, no network.
// The board is a 5 x 5 grid of points with diagonals and a triangle at each end (37 points). Move a bead one step along a
// line to an empty point, or capture by jumping over an enemy bead to the empty point right behind it; after a capture
// you may keep jumping with the same bead. Take all the other side's beads, or leave them with no move, to win.
// If nobody captures for a while, or the move limit is reached, the side with more beads left wins.
// The quick game is Baro Guti: twelve beads each on the plain 5 x 5 grid. 2 players, or 4 in two teams (0 and 2 against 1 and 3).
export function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// a layout: points as [column, row], lines as lists of points; steps and jumps come from neighbours along a line
function layout(big) {
  const P = [], at = new Map(), id = (c, r) => { const k = c + ',' + r; if (!at.has(k)) { at.set(k, P.length); P.push([c, r]); } return at.get(k); };
  const lines = [], line = pts => lines.push(pts.map(([c, r]) => id(c, r)));
  for (let r = 0; r < 5; r++) line([0, 1, 2, 3, 4].map(c => [c, r]));
  for (let c = 0; c < 5; c++) line((c === 2 && big ? [-2, -1, 0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4]).map(r => [c, r]));
  line([[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]]); line([[4, 0], [3, 1], [2, 2], [1, 3], [0, 4]]);
  if (big) { line([[0, -2], [1, -1], [2, 0], [3, 1], [4, 2]]); line([[4, -2], [3, -1], [2, 0], [1, 1], [0, 2]]); line([[0, 2], [1, 3], [2, 4], [3, 5], [4, 6]]); line([[4, 2], [3, 3], [2, 4], [1, 5], [0, 6]]);
    line([[1, -1], [2, -1], [3, -1]]); line([[0, -2], [2, -2], [4, -2]]); line([[1, 5], [2, 5], [3, 5]]); line([[0, 6], [2, 6], [4, 6]]); }
  else { line([[2, 0], [3, 1], [4, 2]]); line([[2, 0], [1, 1], [0, 2]]); line([[0, 2], [1, 3], [2, 4]]); line([[4, 2], [3, 3], [2, 4]]); }
  const n = P.length, adj = [...Array(n)].map(() => new Set()), jump = [...Array(n)].map(() => []);
  for (const L of lines) for (let k = 0; k < L.length; k++) { if (k + 1 < L.length) { adj[L[k]].add(L[k + 1]); adj[L[k + 1]].add(L[k]); } if (k + 2 < L.length) { jump[L[k]].push([L[k + 1], L[k + 2]]); jump[L[k + 2]].push([L[k + 1], L[k]]); } }
  // starting beads: side 1 (top) and side 0 (bottom)
  const start = Array(n).fill(0); P.forEach(([c, r], i) => { if (big) { if (r < 2) start[i] = 2; else if (r > 2) start[i] = 1; } else { if (r < 2 || (r === 2 && c < 2)) start[i] = 2; else if (r > 2 || (r === 2 && c > 2)) start[i] = 1; } });
  return { P, lines, adj: adj.map(s => [...s]), jump, start };
}
export const BOARDS = { classic: layout(true), quick: layout(false) };
export const RULES = { classic: { quiet: 30, cap: 140 }, quick: { quiet: 24, cap: 90 } };

// raw rules on a board array (also used by the bot's search): 1 = side 0's bead, 2 = side 1's bead
export function gen(B, Lt, side, chain = -1) {
  const me = side + 1, out = [];
  const from = chain >= 0 ? [chain] : B.map((v, i) => v === me ? i : -1).filter(i => i >= 0);
  for (const i of from) {
    for (const [m, j] of Lt.jump[i]) if (B[m] && B[m] !== me && !B[j]) out.push({ t: 'move', from: i, to: j, cap: m });
    if (chain < 0) for (const j of Lt.adj[i]) if (!B[j]) out.push({ t: 'move', from: i, to: j });
  }
  if (chain >= 0) out.push({ t: 'stop' });
  return out;
}
export class Game {
  constructor({ n = 2, rnd = Math.random, rules = 'classic' } = {}) {
    const R = RULES[rules] || RULES.classic, Lt = BOARDS[rules] || BOARDS.classic;
    n = n === 4 ? 4 : 2; Object.assign(this, { n, rnd, rules, next: [0, 0], round: 1, over: false, winner: -1, winners: [], gained: 0, prize: 0, phase: 'play', chain: -1, quiet: 0, limit: R.quiet, cap: R.cap, plies: 0, last: null,
      board: Lt.start.slice(), taken: [0, 0], made: [0, 0] });
    this.total = this.board.filter(v => v === 1).length; this.sd = Math.floor(rnd() * 2); this.first = this.sd; this.turn = this.seat(this.sd);
  }
  seat(s) { const m = [...Array(this.n).keys()].filter(p => p % 2 === s); return m[this.next[s] % m.length]; }
  get L() { return BOARDS[this.rules] || BOARDS.classic; }
  left(p) { return this.board.filter(v => v === p + 1).length; }
  moves() { if (this.over) return []; return gen(this.board, this.L, this.sd, this.chain); }
  act(p, a) {
    if (this.over || p !== this.turn || !a) return false; const sd = this.sd;
    if (a.t === 'stop') { if (this.chain < 0) return false; const res = { t: 'stop' }; this.chain = -1; this.last = { p, ...res }; this.pass(res); return res; }
    const m = this.moves().find(m => m.t === 'move' && m.from === a.from && m.to === a.to); if (!m) return false;
    this.plies++; const B = this.board; B[m.to] = B[m.from]; B[m.from] = 0; const res = { t: 'move', from: m.from, to: m.to };
    if (m.cap != null) { B[m.cap] = 0; res.cap = m.cap; this.taken[sd]++; this.quiet = 0;
      if (!this.left(1 - sd)) { this.last = { p, ...res }; this.finish([sd], 'all'); res.end = true; return res; }
      if (gen(B, this.L, sd, m.to).length > 1) { this.chain = m.to; res.more = true; this.last = { p, ...res }; return res; } }
    else this.quiet++;
    this.chain = -1; this.last = { p, ...res }; this.pass(res); return res;
  }
  pass(res) {
    const q = 1 - this.sd; if (q === this.first) this.round++; this.next[this.sd]++;
    if (this.quiet >= this.limit || this.plies >= this.cap) { const a = this.left(0), b = this.left(1); this.finish(a === b ? [0, 1] : [a > b ? 0 : 1], 'quiet'); res.end = true; return; }
    this.sd = q; this.turn = this.seat(q);
    if (!this.moves().length) { this.finish([1 - q], 'stuck'); res.end = true; }
  }
  finish(sides, why) { this.phase = 'over'; this.over = true; this.why = why; this.winSides = sides; this.winners = [...Array(this.n).keys()].filter(p => sides.includes(p % 2)); this.winner = this.winners[0]; this.turn = this.winner; this.gained = 30 + this.left(sides[0]) * 3; this.prize = this.gained; }
  snapshot() { const { rnd, ...s } = this; return JSON.parse(JSON.stringify(s)); }
  static fromSnapshot(s, rnd = Math.random) { const g = Object.create(Game.prototype); Object.assign(g, JSON.parse(JSON.stringify(s)), { rnd }); return g; }
}
export const viewFor = g => g.snapshot();
export const adopt = s => Game.fromSnapshot(s);
export function legal(g, p) { return g.over || p !== g.turn ? [] : g.moves(); }
// bots: a short alpha-beta search on bead count (a capture chain counts as more moves of the same side)
function search(B, Lt, side, chain, depth, alpha, beta, me) {
  const ms = gen(B, Lt, side, chain), mine = B.filter(v => v === me + 1).length, theirs = B.filter(v => v && v !== me + 1).length;
  if (!theirs) return 100; if (!mine) return -100;
  if (depth <= 0 || !ms.length) return !ms.length && chain < 0 ? (side === me ? -100 : 100) : mine - theirs;
  const maxi = side === me; let best = maxi ? -Infinity : Infinity;
  for (const m of ms) { let v;
    if (m.t === 'stop') v = search(B, Lt, 1 - side, -1, depth - 1, alpha, beta, me);
    else { const b = B.slice(); b[m.to] = b[m.from]; b[m.from] = 0; let next = 1 - side, ch = -1; if (m.cap != null) { b[m.cap] = 0; if (gen(b, Lt, side, m.to).length > 1) { next = side; ch = m.to; } } v = search(b, Lt, next, ch, depth - 1, alpha, beta, me); }
    if (maxi) { best = Math.max(best, v); alpha = Math.max(alpha, v); } else { best = Math.min(best, v); beta = Math.min(beta, v); } if (beta <= alpha) break; }
  return best;
}
export function think(g, rnd = Math.random) {
  if (g.over) return null; const p = g.sd, ms = g.moves(); if (!ms.length) return null; const Lt = g.L;
  let best = null, s = -Infinity;
  for (const m of ms) { let v;
    if (m.t === 'stop') v = search(g.board, Lt, 1 - p, -1, 2, -Infinity, Infinity, p);
    else { const b = g.board.slice(); b[m.to] = b[m.from]; b[m.from] = 0; let next = 1 - p, ch = -1; if (m.cap != null) { b[m.cap] = 0; if (gen(b, Lt, p, m.to).length > 1) { next = p; ch = m.to; } } v = search(b, Lt, next, ch, 2, -Infinity, Infinity, p); }
    v += rnd() * .4; if (m.cap != null) v += .1; if (v > s) { s = v; best = m; } }
  return best.t === 'stop' ? { t: 'stop' } : { t: 'move', from: best.from, to: best.to };
}
export function applyMove(g, p, a) { if (!a || (a.t !== 'move' && a.t !== 'stop')) return false; return g.act(p, a); }
export function sanitize(m) { const t = String(m?.t || ''); if (t === 'stop') return { t }; if (t === 'move') { const c = v => Math.max(0, Math.min(36, v | 0)); return { t, from: c(m.from), to: c(m.to) }; } return null; }
export function waitFor(g, a, res) { if (a.t === 'deal') return 1500; return res?.cap != null ? 900 : 600; }
export const GAME = { id: 'sholo', min: 2, max: 4, modes: [2, 4], mode: 2 };
export const VARIANTS = ['classic', 'quick'];
export const create = ({ n, rnd, rules }) => new Game({ n, rnd, rules });
