// The Sholo Guti board on the table: the grid of points with its diagonals and the two end triangles, painted on wood,
// sixteen beads a side (twelve in Baro Guti), and the captured beads lined up beside the board. Your side is always near you.
// Tap one of your beads, then a glowing point.
import { THREE, PI, V, INK, ink, lights, slab, piece, clock, hop, pulse, boardRoot, ground, inkText } from './kit3d.js';
import { BOARDS } from './engine.js';
import { L } from './scene.js';

export const COL = ['#e5233a', '#1f78e0'];
let W = 4.6, D = 5.6;
export function createBoard({ scene, camera }) {
  lights(scene);
  const root = boardRoot(scene, .3), C = clock();
  let Lt = null, SP = .6, mid = 2;
  const pt = i => { const [c, r] = Lt.P[i]; return V((c - 2) * SP, .13, (r - mid) * SP); };
  let slabMesh = null;
  function paintFor(lt, sp, m) { return (g, w, h) => {
    const k = w / W, P = (x, z) => [(x + W / 2) * k, (z + D / 2) * k], at = i => { const [c, r] = lt.P[i]; return P((c - 2) * sp, (r - m) * sp); };
    const grad = g.createLinearGradient(0, 0, w, h); grad.addColorStop(0, '#e0b878'); grad.addColorStop(1, '#c48f4c'); g.fillStyle = grad; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(90,50,15,.14)'; g.lineWidth = 3; for (let i = 0; i < 34; i++) { g.beginPath(); g.moveTo(0, i * h / 34); g.bezierCurveTo(w * .3, i * h / 34 + 9, w * .6, i * h / 34 - 9, w, i * h / 34); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round';
    for (const Ln of lt.lines) { g.beginPath(); g.moveTo(...at(Ln[0])); for (const i of Ln.slice(1)) g.lineTo(...at(i)); g.stroke(); }
    for (let i = 0; i < lt.P.length; i++) { const [x, y] = at(i); g.beginPath(); g.arc(x, y, 15, 0, 7); g.fillStyle = '#fff4dc'; g.fill(); g.lineWidth = 6; g.stroke(); }
    g.save(); g.translate(...P(-W / 2 + .3, 0)); g.rotate(-PI / 2); inkText(g, lt.P.length > 30 ? 'SHOLO GUTI' : 'BARO GUTI', 0, 0, 46, '#ffcf6a'); g.restore();
    g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, w - 10, h - 10);
  }; }
  const holder = new THREE.Group(); root.add(holder);
  function build(G) {
    Lt = G.L; const rows = Lt.P.map(p => p[1]), lo = Math.min(...rows), hi = Math.max(...rows); mid = (lo + hi) / 2; SP = hi - lo > 4 ? .6 : .85; D = (hi - lo) * SP + .9; W = 4 * SP + 2.2;
    holder.clear(); const g = new THREE.Group(); slab(g, W, D, paintFor(Lt, SP, mid), { edge: '#4a2c12' }); holder.add(g);
  }
  const beads = [0, 1].map(s => [...Array(16)].map(() => { const o = piece(COL[s], 'cyl', { scale: .82 }); root.add(o); return o; }));
  const marks = [...Array(37)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.1, .17, 28).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#fff36a', transparent: true, opacity: .9, depthWrite: false })); m.visible = false; root.add(m); return m; });
  const deadAt = (s, k) => V((s ? -1 : 1) * (W / 2 + .3 + (k % 2) * .3), .13, (s ? -1 : 1) * (D / 2 - .4 - Math.floor(k / 2) * .34));
  let spot = new Map(), state = null, me = 0, on = false, sel = -1, built = '';
  function layout(G) {
    if (built !== G.rules) { build(G); built = G.rules; }
    spot = new Map(); const used = [0, 0];
    for (let i = 0; i < G.board.length; i++) { const v = G.board[i]; if (!v) continue; const s = v - 1, o = beads[s][used[s]++]; o.visible = true; o.rotation.z = 0; o.position.copy(pt(i)); spot.set(i, o); }
    for (const s of [0, 1]) { const dead = G.taken[1 - s]; for (let k = 0; k < dead; k++) { const o = beads[s][used[s]++]; if (!o) break; o.visible = true; o.position.copy(deadAt(s, k)); } beads[s].slice(used[s]).forEach(o => { o.visible = false; }); }
    marks.forEach((m, i) => { if (i < G.board.length) m.position.copy(pt(i)).setY(.15); });
  }
  const mine = G => !G.over && G.turn === me;
  const steps = G => G.moves().filter(m => m.t === 'move');
  function glow() {
    const G = state; beads.flat().forEach(o => { o.userData.ring.visible = false; }); marks.forEach(m => { m.visible = false; });
    if (!G || !on || !mine(G)) return;
    const ms = steps(G); if (G.chain >= 0) sel = G.chain;
    const from = new Set(ms.map(m => m.from)); from.forEach(i => { const o = spot.get(i); if (o) o.userData.ring.visible = i === sel || sel < 0; });
    if (sel >= 0) ms.filter(m => m.from === sel).forEach(m => { marks[m.to].visible = true; marks[m.to].material.color.set(m.cap != null ? '#ff6a4a' : '#fff36a'); });
  }
  function at(x, y) { const p = ground(camera, root, x, y, .14); if (!p || !Lt) return -1; let best = -1, d = SP * .45; for (let i = 0; i < Lt.P.length; i++) { const q = pt(i), e = Math.hypot(q.x - p.x, q.z - p.z); if (e < d) { d = e; best = i; } } return best; }
  function tap(G, i) {
    const ms = steps(G); if (i < 0) return null;
    if (sel >= 0) { const m = ms.find(m => m.from === sel && m.to === i); if (m) return { t: 'move', from: m.from, to: m.to }; }
    if (G.chain < 0 && ms.some(m => m.from === i)) { sel = i; glow(); return 'sel'; }
    return null;
  }
  return {
    root,
    async sync(G, viewer, { instant = false, res } = {}) {
      me = viewer; root.rotation.y = me % 2 === 1 ? PI : 0; sel = -1;
      if (!instant && res && state && res.t === 'move') {
        layout(state); const o = spot.get(res.from);
        if (o) { if (res.cap != null) { const v = spot.get(res.cap); await hop(C, o, pt(res.to), { h: .6, dur: .4 }); if (v) { const s = state.board[res.cap] - 1; await hop(C, v, deadAt(s, state.taken[1 - s]), { h: .8, dur: .4 }); } }
          else await hop(C, o, pt(res.to), { h: .22, dur: .28 }); }
      }
      state = G; layout(G); glow();
    },
    hilite(G, viewer, v) { me = viewer; root.rotation.y = me % 2 === 1 ? PI : 0; state = G; on = v; if (!v) sel = -1; glow(); },
    pointer(type, { x, y, G, can, choose }) {
      if (!can || !on || !G || G.turn !== me) return type === 'move' ? '' : false;
      const i = at(x, y);
      if (type === 'move') { if (i < 0) return ''; const ms = steps(G); return ms.some(m => (m.from === sel && m.to === i) || (G.chain < 0 && m.from === i)) ? 'pointer' : ''; }
      if (type !== 'down') return false;
      const r = tap(G, i); if (r && r !== 'sel') { sel = -1; choose(r); } return !!r;
    },
    screen(i) { const w = root.localToWorld(pt(i)).project(camera); return [(w.x + 1) / 2 * innerWidth, (1 - w.y) / 2 * innerHeight]; },
    update(dt, T) { root.scale.setScalar(L.tall ? .95 : 1); root.position.z = L.tall ? -.35 : .3; C.update(dt); pulse(beads.flat(), T); const s = 1 + Math.sin(T * 6) * .12; marks.forEach(m => { if (m.visible) m.scale.set(s, 1, s); }); },
    clear() { on = false; sel = -1; glow(); },
  };
}
