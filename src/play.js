// What RUNO Sholo Guti shows: beads left on each side, captures, the quiet-move count, and a stop button in a jump chain
import { COL } from './board.js';
const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]), CN = ['লাল', 'নীল'];
export default {
  tapRolls: false,
  badge: (G, p) => bn(G.left(p % 2)),
  made: (G, p) => G.left(p % 2) > G.left(1 - p % 2),
  color: (G, p) => COL[p % 2],
  status(G, p, me, on) { if (on && !G.over) return G.chain >= 0 ? 'আবার লাফ?' : 'চাল দিচ্ছে'; return `${CN[p % 2]} · ${bn(G.taken[p % 2])}টা খেয়েছে`; },
  score(G, name, me) {
    let h = `<b>লাল ${bn(G.left(0))} · নীল ${bn(G.left(1))}</b> গুটি বাকি · তুমি ${CN[me % 2]}${G.n === 4 ? ' দলে' : ''}<br>খাওয়া ছাড়া চাল: ${bn(G.quiet)}/${bn(G.limit)} · মোট চাল ${bn(G.plies)}/${bn(G.cap)}`;
    if (!G.over && G.turn === me) h += G.chain >= 0 ? '<br>আরও খাওয়া যায়! লাল দাগে লাফাও, বা থামো' : '<br>নিজের গুটি ছুঁয়ে জ্বলজ্বলে বিন্দুতে নাও; লাল দাগ মানে খাওয়া';
    return h;
  },
  buttons(G, me) { if (G.over || G.turn !== me || G.chain < 0) return []; return [{ label: 'থামো', a: { t: 'stop' }, cls: 'alt' }]; },
  botWait: () => 500,
  why: () => 'এখন তোমার পালা নয়',
  async show(ctx, p, a, res) {
    const { sfx } = ctx; if (!res) return;
    if (res.t === 'move') { if (res.cap != null) { sfx.hit(3); ctx.say(p, res.more ? 'খেলাম! আরও আছে…' : 'খেয়ে ফেললাম!', 'joy'); } else sfx.tick(); }
    else if (res.t === 'stop') ctx.say(p, 'থাক, এখানেই', '');
    await ctx.sleep(80);
  },
  end(G) { const draw = G.winSides.length === 2, rows = [...Array(G.n).keys()].sort((a, b) => G.winners.includes(b) - G.winners.includes(a)).map(p => [p, draw ? 'ড্র' : G.winners.includes(p) ? 'জয়ী' : 'হার', `${CN[p % 2]} · ${bn(G.left(p % 2))} গুটি বাকি · ${bn(G.taken[p % 2])}টা খেয়েছে`]); return { title: draw ? 'ড্র!' : null, rows, goal: G.why === 'all' ? 'সব গুটি খেয়ে জয়' : G.why === 'stuck' ? 'চাল দেওয়ার জায়গা নেই' : 'বেশি গুটি যার, জয় তার' }; },
};
