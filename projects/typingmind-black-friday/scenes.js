/* The Black Friday Case: TypingMind Premium, 60% off (code BLACKFRIDAY2026, ends Nov 30). 16:9: classic board + full-screen moments. */

// extra CSS for this video: polaroid develop, lineup rise, tag text, chat windows, magnifier lens
(() => {
  const st = document.createElement('style');
  st.textContent = `
.in.a-develop{animation:develop 2.1s steps(10,end) both}
@keyframes develop{from{opacity:1;filter:brightness(2.5) contrast(.28) sepia(.9) blur(2px) drop-shadow(3px 8px 8px rgba(0,0,0,.55))}
 to{opacity:1;filter:brightness(1) contrast(1) sepia(0) blur(0) drop-shadow(3px 8px 8px rgba(0,0,0,.55))}}
.in.a-rise{animation:rise .6s steps(7,end) both}
@keyframes rise{from{opacity:1;transform:translateY(720px)}75%{opacity:1;transform:translateY(-12px)}to{opacity:1;transform:none}}
.tagtx{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;font-family:var(--f-display);color:#1a1714;line-height:1;text-transform:uppercase}
.tagtx .t{font-family:var(--f-type);text-transform:none;letter-spacing:.5px}
.chat-h{height:36px;background:#1e1c19;color:#f1ead6;font-family:var(--f-display);font-size:22px;letter-spacing:1.5px;display:flex;align-items:center;padding-left:10px;gap:7px}
.chat-h i{width:9px;height:9px;border-radius:50%;background:#b3231d;display:inline-block}
.lensv{border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;font-family:var(--f-display);color:#1a1714;line-height:1.04;
 box-shadow:inset 0 0 22px rgba(80,60,30,.45)}
`;
  document.head.appendChild(st);
})();

const TAG_CLIP = 'clip-path:polygon(23% 0,77% 0,100% 11%,100% 100%,0 100%,0 11%)';
const HTAG_CLIP = 'clip-path:polygon(0 50%,13% 0,100% 0,100% 100%,13% 100%)';
const hole = (l = '50%', t = 24) => `<div style="position:absolute;left:${l};top:${t}px;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:#1b120b;box-shadow:inset 0 3px 4px #000,0 0 0 7px #c9b48a"></div>`;
const TAGBG = 'background-color:#eadcbc;';
// a thin fishing line from the top edge of the board down to (x, y)
const fishLine = (B, x, y) => B.el(`<div class="abs" style="left:${x - 1}px;top:-20px;width:2px;height:${y + 20}px;background:linear-gradient(90deg,rgba(255,255,255,.75),rgba(140,140,140,.6));z-index:19"></div>`, 'base', 'none');
const redChip = (B, html, x, y, size, rot, z = 40, anim = 'drop') => B.piece({ x, y, cls: 'chip', html, rot, z, shadow: 'shadow-lg', anim, sfx: 'stamp',
  style: `font-size:${size}px;background-color:#b3231d;color:#fff;font-family:var(--f-display);font-weight:400;padding:8px 18px 2px` });

const SCENES = [
 { kicker: 'CASE FILE · BLACK FRIDAY', title: "What's the catch?", layout: 'full', head: false, transition: 'smash',
   fx: ['HOOK (0-3 s): smash cut; the question slams in word by word', 'HERO: a $198 price tag dangling from a fishing hook, like bait', 'red -60% clipping slaps on', 'punch-in on the tag', 'tag swings on the hook', 'CASE FILE stamp'],
   say: "Sixty percent off a lifetime A.I. license? So what's the catch?",
   build(B) {
     const bg = [B.fill('background:radial-gradient(ellipse at 64% 46%,#3a2716 0,#120d09 72%)'), B.news(-40, 580, 320, 220, -6), B.news(1000, 596, 320, 200, 5)];
     const line = fishLine(B, 990, 96);
     const hook = B.sticker('hook', 925, 70, 200, 0, 22); hook.classList.replace('a-slide', 'a-base');
     const tag = B.piece({ x: 800, y: 214, w: 330, h: 332, rot: 4, cls: 'paper', tornJ: 0, z: 20, anim: 'base', shadow: 'shadow-lg', style: TAGBG + TAG_CLIP,
       html: hole() + `<div class="tagtx" style="top:66px"><div style="font-size:46px;letter-spacing:4px">Premium</div><div style="font-size:156px;margin-top:4px">$198</div></div>` });
     const q = B.question("60% off for life? What's the catch?", { x: 24, y: 180, w: 760, size: 66, hot: [0] });
     const off = redChip(B, '−60%', 1036, 146, 66, 9);
     const file = B.stamp('Case file · Black Friday', 70, 470, 42, -5, { paper: true });
     B.hero(tag, hook, q.el);
     B.cue('@0', [...bg, line, hook, tag], { stagger: 0 });
     B.cue('@0', q.words, { stagger: .05 });
     B.cue('percent', [off]);
     B.cue('lifetime', [B.punch(965, 380, 1.12, 1.3)]);
     B.cue('catch?', [B.shake(tag, { deg: 6, px: 3, dur: .8 }), file]);
   } },

 { kicker: 'CASE FILE · THE SUSPECT', title: 'TypingMind Premium', transition: 'iris',
   fx: ['iris in', "HERO: the suspect's polaroid develops (TypingMind icon)", 'typed name on the polaroid', 'known associates: GPT, Claude, Gemini, +20 pinned and strung to the suspect', 'price tag slides in, red marker circle on $198', 'yellow FULL PRICE label'],
   say: "Meet the suspect: TypingMind Premium. One chat app for GPT, Claude, Gemini, and twenty more. Usual price? $198.",
   build(B) {
     const bg = [B.piece({ x: 10, y: 10, w: 304, h: 384, rot: -1, cls: 'manila', tornJ: 3 }), B.news(586, 262, 190, 190, 4)];
     const pol = B.piece({ x: 26, y: 20, w: 268, h: 334, rot: -3, cls: '', tornJ: 0, z: 10, shadow: 'shadow-lg', style: 'background:#f3efe4;position:relative',
       html: '<div style="position:absolute;left:14px;top:14px;width:240px;height:240px;background:#2a2622"></div>' });
     const logo = B.sticker('logo', 44, 36, 230, -3, 12); logo.classList.replace('a-slide', 'a-develop');
     const name = B.piece({ x: 42, y: 290, cls: 'strip', html: 'TYPINGMIND PREMIUM', rot: -3, z: 14, anim: 'wipe', sfx: 'type', style: 'font-size:21px;padding:5px 10px 3px;background-color:transparent;background-image:none' });
     const hub = B.pin(284, 34);
     const known = B.piece({ x: 338, y: 14, cls: 'strip', html: 'KNOWN ASSOCIATES', rot: 1.5, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:20px;padding:5px 12px 3px' });
     const ass = [['GPT', 350, 58, -3], ['Claude', 504, 54, 2], ['Gemini', 350, 126, -2], ['+20 more', 500, 124, 3]].map(([t, x, y, r]) =>
       B.piece({ x, y, cls: 'chip', html: t, rot: r, z: 22, shadow: 'shadow-lg', style: 'font-size:34px' }));
     const pins = [[360, 66], [514, 62], [360, 134], [510, 132]].map(([x, y]) => B.pin(x, y));
     const strs = pins.map((p, k) => B.string(hub, p, 8 + k * 3));
     const tag = B.piece({ x: 332, y: 184, w: 310, h: 148, rot: -4, cls: 'paper', tornJ: 0, z: 30, shadow: 'shadow-lg', style: TAGBG + HTAG_CLIP,
       html: hole('30px', 60) + `<div class="tagtx" style="top:12px;left:48px"><div class="t" style="font-size:20px">usual price</div><div style="font-size:98px;margin-top:4px">$198</div></div>` });
     const ring = B.marker('circle', { cx: 510, cy: 278, rx: 112, ry: 52 }, { width: 5 });
     const full = B.piece({ x: 470, y: 328, cls: 'yellow', html: 'Full price', rot: -4, z: 40, style: 'font-size:32px' });
     B.hero(pol, logo, ass);
     B.cue('@0', [...bg, pol], { stagger: .1 });
     B.cue('suspect:', [logo, B.pin(160, 26)]);
     B.cue('Premium.', [name]);
     B.cue('chat', [known]);
     B.cue('GPT,', [hub, ass[0], pins[0], strs[0]], { stagger: .05 });
     B.cue('Claude,', [ass[1], pins[1], strs[1]], { stagger: .05 });
     B.cue('Gemini,', [ass[2], pins[2], strs[2]], { stagger: .05 });
     B.cue('twenty', [ass[3], pins[3], strs[3]], { stagger: .05 });
     B.cue('price?', [tag]);
     B.cue('$198.', [ring, full, B.punch(500, 268, 1.16, 1.2)], { stagger: .15 });
   } },

 { kicker: 'EXHIBIT A · THE MARKDOWN', title: '60% off, cut clean', transition: 'whip',
   fx: ['whip pan in', 'SIGNATURE HERO: scissors snip the $198 tag along a dashed line; the 60% piece falls off the board in stop-motion', 'typed code strip', '$79.20 label slaps onto the stub', 'EXHIBIT A: the real price card slides in', 'PAID ONCE round stamp', 'NO RENEWAL strip'],
   say: "But right now, code BLACKFRIDAY2026 cuts sixty percent off: $79.20, paid once... no renewal.",
   build(B) {
     const bg = [B.news(-24, 262, 220, 200, -5), B.news(596, -24, 200, 150, 4)];
     const left = B.piece({ x: 70, y: 66, w: 250, h: 196, cls: 'paper', tornJ: 0, z: 20, anim: 'base', shadow: 'shadow-lg', style: TAGBG + HTAG_CLIP,
       html: hole('34px', 83) + `<div class="tagtx" style="top:56px;left:44px"><div style="font-size:44px;letter-spacing:3px">Premium</div><div class="t" style="font-size:19px;margin-top:10px">lifetime license</div></div>` });
     const right = B.piece({ x: 320, y: 66, w: 370, h: 196, cls: 'paper', tornJ: 0, z: 20, anim: 'base', shadow: 'shadow-lg', style: TAGBG + 'border-radius:0 10px 10px 0',
       html: `<div class="tagtx" style="top:22px"><div class="t" style="font-size:19px">regular price</div><div style="font-size:128px;margin-top:4px">$198</div></div>` });
     const pin = B.pin(104, 164, true);
     const minus = redChip(B, '−60%', 566, 72, 40, 8, 26, 'slide');
     const cut = B.el('<div class="abs" style="left:318px;top:44px;width:0;height:244px;border-left:4px dashed #b3231d;z-index:31"></div>', 'print', 'marker');
     const sc = B.sticker('scissors', 240, 30, 84, 90, 33);
     const code = B.piece({ x: 70, y: 316, cls: 'strip', html: 'CODE: BLACKFRIDAY2026', rot: -1.5, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:30px;padding:6px 14px 3px' });
     const price = B.piece({ x: 92, y: 198, cls: 'yellow', html: '$79.20', rot: -5, z: 45, anim: 'drop', sfx: 'stamp', style: 'font-size:78px;padding:6px 18px 0' });
     const ex = B.sticker('exhibit', 372, 62, 130, 2.5, 34);
     const exl = B.piece({ x: 350, y: 44, cls: 'strip', html: 'EXHIBIT A', rot: -6, z: 36, anim: 'wipe', sfx: 'none', style: 'font-size:19px;padding:4px 10px 2px' });
     const once = B.stamp('Paid<br>once', 586, 176, 22, -14, { round: 106, paper: true });
     const renew = B.piece({ x: 398, y: 228, cls: 'strip', html: 'NO RENEWAL', rot: 2, z: 38, anim: 'wipe', sfx: 'type', style: 'font-size:27px;padding:5px 12px 3px' });
     const scOut = () => { const kf = [[0, 210], [0, 290], [10, 380], [20, 480]].map(([x, y], i) => ({ offset: i / 3, translate: `${x}px ${y}px`, easing: 'steps(1, end)' }));
       const a = sc.animate(kf, { duration: 330, delay: 250, fill: 'forwards' }); smAnims.add(a); };
     B.hero(left, right);
     B.cue('@0', [...bg, left, right, pin], { stagger: .06 });
     B.cue('right', [cut, sc, minus], { stagger: .12 });
     B.cue('code', [code]);
     B.cue('cuts', [B.move(sc, 0, 210, { frames: 9 }), () => sfx('snip')]);
     B.cue('sixty', [B.move(right, 40, 470, { rot: 12, frames: 10 }), B.move(minus, 40, 470, { rot: 12, frames: 10, sound: false }), scOut]);
     B.cue('off:', [ex]);
     B.cue('$79.20,', [price, B.punch(200, 220, 1.15, 1.1)]);
     B.cue('paid', [exl]);
     B.cue('once...', [once]);
     B.cue('renewal.', [renew]);
   } },

 { kicker: 'EXHIBIT B · THE LINEUP', title: 'Just 20¢ apart', layout: 'full', head: false, transition: 'smash',
   fx: ['FULL-SCREEN MOMENT: smash cut to a police lineup where height = price', 'camera flash', 'HERO: the three plans rise into the lineup; Extended ($79) and Premium ($79.20) stand at the same height', 'red marker line at the $79 mark', 'punch-in on the tops: level', '+20¢ clipping and coins drop', 'SUSPICIOUS stamp'],
   say: "Here's the strange part. The middle plan, Extended, costs $79. So Premium is just twenty cents more.",
   build(B) {
     const bg = [B.fill('background:radial-gradient(ellipse at 50% 42%,#2d2a31 0,#0d0c10 76%)'), B.news(-40, 600, 300, 190, -6), B.news(1020, 606, 300, 180, 5)];
     const lbl = (v, y) => `<div style="position:absolute;left:12px;top:${y + 6}px;font:700 24px var(--f-mono);color:#3d3a34">$${v}</div>`;
     const chart = B.piece({ x: 140, y: 40, w: 1000, h: 540, cls: '', tornJ: 0, z: 2, anim: 'base',
       style: 'position:relative;background-color:#d9d3c2;background-image:repeating-linear-gradient(to top,transparent 0 58px,#5c574d 58px 60px)',
       html: [[80, 60], [60, 180], [40, 300], [20, 420]].map(([v, y]) => lbl(v, y)).join('') });
     const strip = B.piece({ x: 160, y: 20, cls: 'strip', html: 'LINEUP · HEIGHT = PRICE', rot: -1, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:26px;padding:6px 14px 3px' });
     const card = (name, price, no, x, y, h, ps, ns) => B.piece({ x, y, w: 220, h, cls: 'paper', tornJ: 0, z: 20, shadow: 'shadow-lg', anim: 'base', style: 'background-color:#efe7d2;border:3px solid #2a2620',
       html: `<div class="tagtx" style="top:14px"><div style="font-size:38px;letter-spacing:2px">${name}</div><div style="font-size:${ps}px;margin-top:8px;color:#b3231d">${price}</div>
         <div style="font-size:${ns}px;margin-top:${ns > 90 ? 50 : 8}px;color:#cfc4aa">${no}</div></div>` });
     const std = card('Standard', '$39', '1', 270, 346, 234, 76, 72);
     const ext = card('Extended', '$79', '2', 530, 106, 474, 92, 120);
     const prem = card('Premium', '$79.20', '3', 790, 105, 475, 72, 120);
     [std, ext, prem].forEach(c => { c.classList.replace('a-base', 'a-rise'); c.dataset.sfx = 'slide'; });
     const mark = B.marker('path', { d: 'M150 106 L1130 105' }, { width: 6 });
     const plus = redChip(B, '+20¢', 822, 298, 60, -8);
     const coins = B.sticker('coins', 942, 418, 128, 8, 42);
     const sus = B.stamp('Suspicious', 520, 336, 50, -12, { paper: true });
     B.hero(std, ext, prem);
     B.cue('@0', [...bg, chart], { stagger: .06 });
     B.cue('strange', [B.flash(), strip, std], { stagger: .2 });
     B.cue('middle', [ext]);
     B.cue('$79.', [mark]);
     B.cue('Premium', [prem]);
     B.cue('just', [B.punch(780, 150, 1.5, 1.3)]);
     B.cue('twenty', [plus, coins], { stagger: .15 });
     B.cue('more.', [sus]);
   } },

 { kicker: 'EXHIBIT C · WHAT 20¢ BUYS', title: 'Premium-only extras', transition: 'drop',
   fx: ['new sheet drops onto the board', 'coin callback', 'big red ? clipping, swept off by the chat windows', 'HERO: three chat windows (GPT, Claude, Gemini) type their answers in parallel', 'SIDE BY SIDE label', 'feature clippings land on each spoken word', 'FREE UPDATES label', 'PREMIUM ONLY stamp'],
   assets: ['optional: a screenshot of TypingMind multi-model chat (user) — fallback: drawn paper chat windows'],
   say: "So what do twenty cents buy? Models side by side. Projects, Artifacts, Canvas, unlimited plugins and MCPs, plus free updates.",
   build(B) {
     const bg = [B.piece({ x: 10, y: 10, w: 700, h: 385, rot: .4, cls: 'paper', tornJ: 3 })];
     const tp = [B.tape(24, 4, -24, 70), B.tape(632, 4, 20, 70)];
     const coin = B.sticker('coins', 22, 14, 60, -6, 22);
     const head = B.piece({ x: 92, y: 24, cls: 'strip', html: 'WHAT 20¢ BUYS:', rot: -1.5, z: 24, anim: 'wipe', sfx: 'type', style: 'font-size:27px;padding:5px 14px 3px' });
     const qm = redChip(B, '?', 196, 86, 150, 7, 18);
     qm.firstChild.style.lineHeight = '1'; qm.firstChild.style.padding = '12px 40px 2px';
     const names = ['GPT', 'Claude', 'Gemini'], cards = [], bars = [];
     names.forEach((n, k) => {
       const x = 20 + k * 150;
       cards.push(B.piece({ x, y: 72, w: 140, h: 222, cls: 'paper', tornJ: 0, z: 20, shadow: 'shadow-lg', style: 'background-color:#f6f2e7;border:3px solid #2a2620',
         html: `<div class="chat-h"><i></i>${n.toUpperCase()}</div><div style="margin:10px 8px 0 auto;width:70px;height:16px;border-radius:8px;background:#cbbf9f"></div>` }));
       [112, 96, 118, 80, 104].forEach((w, j) => bars.push({ k, j, el: B.el(`<div class="abs" style="left:${x + 11}px;top:${150 + j * 25}px;width:${w}px;height:11px;border-radius:3px;background:#6f675a;z-index:24"></div>`, 'wipe', j ? 'none' : 'type') }));
     });
     const typed = bars.sort((a, b) => a.j - b.j || a.k - b.k).map(b => b.el);      // all three type at once
     const sbs = B.piece({ x: 104, y: 298, cls: 'yellow', html: 'Side by side', rot: -3, z: 40, style: 'font-size:32px' });
     const chip = (t, x, y, r, extra = '') => B.piece({ x, y, cls: 'chip', html: t, rot: r, z: 30, shadow: 'shadow-lg', style: 'font-size:30px' + extra });
     const f = [chip('Projects', 488, 46, -3), chip('Artifacts', 506, 98, 2), chip('Canvas', 490, 150, 2), chip('∞ plugins', 500, 202, -2), chip('MCPs', 494, 254, 3, ';color:#b3231d')];
     const upd = B.piece({ x: 476, y: 314, cls: 'yellow', html: 'Free updates', rot: -2, z: 40, style: 'font-size:32px' });
     const only = B.stamp('Premium only', 318, 334, 24, -6);
     B.hero(cards);
     B.cue('@0', [...bg, ...tp, coin, head], { stagger: .1 });
     B.cue('twenty', [B.shake(coin, { deg: 10, px: 4, dur: .6 })]);
     B.cue('buy?', [qm]);
     B.cue('Models', [B.move(qm, 30, -520, { rot: 25, frames: 6 }), ...cards], { stagger: .1 });
     B.cue('side', typed, { stagger: .07 });
     B.cue('side.', [sbs]);
     B.cue('Projects,', [f[0]]);
     B.cue('Artifacts', [f[1]]);
     B.cue('Canvas,', [f[2]]);
     B.cue('plugins', [f[3]]);
     B.cue('MCPs,', [f[4]]);
     B.cue('free', [upd]);
     B.cue('updates.', [only]);
   } },

 { kicker: 'EXHIBIT D · THE FINE PRINT', title: 'Bring your own keys', transition: 'iris',
   fx: ['iris in on a license sheet', 'HERO: magnifying glass slides over the fine print; the lens shows it big', 'punch-in on the lens', 'CATCH? stamp', 'a key slides in: bring your own API keys', 'provider clippings strung to the key', 'typed PAY ONLY FOR WHAT YOU USE strip'],
   say: "But read the fine print: API costs aren't included. You bring your own keys and pay providers only for what you use.",
   build(B) {
     const bars = (y0, n, x0 = 20) => Array.from({ length: n }, (_, j) => `<div style="position:absolute;left:${x0}px;top:${y0 + j * 18}px;width:${[360, 330, 372, 300, 350, 250][j % 6]}px;height:7px;background:#9b9384;border-radius:2px"></div>`).join('');
     const sheet = B.piece({ x: 14, y: 12, w: 420, h: 380, rot: -.8, cls: 'paper', tornJ: 3, z: 1, style: 'position:relative',
       html: `<div style="position:absolute;left:20px;top:14px;font:400 30px var(--f-display);letter-spacing:2px;color:#1a1714">PREMIUM LICENSE</div>` + bars(62, 3)
         + `<div data-lint="ignore" style="position:absolute;left:20px;top:120px;font:700 9px var(--f-mono);color:#3a362f">* Price does not include API costs and additional cloud storage</div>` + bars(142, 2) + bars(206, 6) });
     const tp = [B.tape(30, 4, -22, 70), B.tape(370, 6, 18, 70)];
     const mag = B.sticker('magnifier', 30, 26, 266, 0, 24);
     const lens = B.piece({ x: 60, y: 56, w: 140, h: 140, cls: 'paper', tornJ: 0, z: 26, shadow: '', anim: 'base', sfx: 'none',
       style: 'background-color:#f2ead8;border-radius:50%;overflow:hidden', html: '<div class="lensv" style="width:140px;height:140px;font-size:26px">API costs<br>not<br>included</div>' });
     const catchSt = B.stamp('Catch?', 300, 34, 38, 9);
     const key = B.sticker('key', 468, 24, 66, -8, 30);
     const own = B.piece({ x: 36, y: 300, cls: 'yellow', html: 'Bring your own keys', rot: -2, z: 40, style: 'font-size:32px' });
     const prov = [['OpenAI', 524, 116, -3], ['Anthropic', 498, 172, 2], ['Google', 524, 228, -2]].map(([t, x, y, r]) =>
       B.piece({ x, y, cls: 'chip', html: t, rot: r, z: 32, shadow: 'shadow-lg', style: 'font-size:28px' }));
     const hub = B.pin(500, 60, true);
     const pp = [[534, 124], [508, 180], [534, 236]].map(([x, y]) => B.pin(x, y));
     const ss = pp.map(p => B.string(hub, p, 10));
     const pay = B.piece({ x: 376, y: 300, cls: 'strip', html: 'PAY ONLY FOR WHAT YOU USE', rot: 1.5, z: 34, anim: 'wipe', sfx: 'type', style: 'font-size:21px;padding:5px 12px 3px' });
     B.hero(mag, lens);
     B.cue('@0', [sheet, ...tp], { stagger: .1 });
     B.cue('read', [mag]);
     B.cue('print:', [B.flash(), lens]);
     B.cue('API', [B.punch(130, 126, 1.3, 1.2)]);
     B.cue('included.', [catchSt]);
     B.cue('bring', [key]);
     B.cue('keys', [own]);
     B.cue('providers', [...prov, hub, ...pp, ...ss], { stagger: .06 });
     B.cue('use.', [pay]);
   } },

 { kicker: 'THE VERDICT', title: "So, what's the catch?",
   fx: ['HERO (WOW): recap board, every clue strings into the verdict card as the hook question is answered', 'typed verdict lines', 'stopwatch slides in and ticks: the real catch is the clock', 'calendar page NOV 30 drops, red circle', 'CASE CLOSED stamp'],
   say: "So what's the catch? No subscription. Fourteen-day money-back guarantee. The real catch is the clock: it ends November thirtieth. Case closed.",
   build(B) {
     const clues = [
       B.sticker('hook', 16, 6, 108, -8, 20),
       B.sticker('exhibit', 84, 12, 66, 3, 21),
       B.piece({ x: 262, y: 18, cls: 'yellow', html: '$79.20', rot: -5, z: 22, style: 'font-size:28px' }),
       B.sticker('logo', 430, 8, 84, 6, 20),
       B.sticker('coins', 540, 16, 60, 8, 21),
       B.sticker('key', 614, 30, 40, -12, 21),
     ];
     const hub = B.pin(205, 124);
     const ends = [[44, 18], [158, 20], [330, 26], [472, 14], [570, 22], [650, 42]].map(([x, y]) => B.pin(x, y));
     const strs = ends.map(p => B.string(p, hub, 12));
     const card = B.piece({ x: 40, y: 118, w: 330, h: 188, cls: 'card', rot: 1.5, z: 79, tornJ: 1, anim: 'drop', style: 'background-image:none;background-color:#f1ead6;padding:12px 18px',
       html: '<b style="font-family:var(--f-display);font-weight:400;font-size:38px;letter-spacing:2px">VERDICT</b>' });
     const l1 = B.piece({ x: 58, y: 178, cls: 'strip', html: '✓ NO SUBSCRIPTION', rot: 1.5, z: 80, anim: 'wipe', sfx: 'type', style: 'font-size:24px;padding:5px 12px 3px' });
     const l2 = B.piece({ x: 58, y: 236, cls: 'strip', html: '✓ 14-DAY MONEY-BACK', rot: 1.5, z: 80, anim: 'wipe', sfx: 'type', style: 'font-size:22px;padding:5px 12px 3px' });
     const watch = B.sticker('stopwatch', 396, 132, 152, -6, 30);
     const cal = B.piece({ x: 548, y: 122, w: 150, h: 170, rot: 3, cls: 'paper', tornJ: 0, z: 30, anim: 'drop', shadow: 'shadow-lg', style: 'background-color:#f4efe2;position:relative',
       html: '<div style="height:38px;background:#b3231d;color:#fff;font:400 24px var(--f-display);letter-spacing:2px;display:flex;align-items:center;justify-content:center">NOVEMBER</div><div style="text-align:center;font:400 104px/1 var(--f-display);color:#1a1714;margin-top:12px">30</div>' });
     const circ = B.marker('circle', { cx: 622, cy: 224, rx: 62, ry: 52 }, { width: 5 });
     const closed = B.stamp('Case<br>closed', 412, 288, 22, -14, { round: 108, paper: true });
     B.hero(clues, card);
     B.cue('@0', clues, { stagger: .09 });
     B.cue('catch?', [...ends, hub, ...strs, card], { stagger: .05 });
     B.cue('subscription.', [l1]);
     B.cue('guarantee.', [l2]);
     B.cue('real', [watch]);
     B.cue('clock:', [B.shake(watch, { deg: 7, px: 3, dur: .8 })]);
     B.cue('November', [cal]);
     B.cue('thirtieth.', [circ]);
     B.cue('Case', [closed]);
   } },

 { kicker: 'ONE LAST CLUE', title: 'Partner in crime?', layout: 'full', head: false, transition: 'smash',
   fx: ['PAYOFF: smash cut to a full-screen twist', 'HERO: savings counter races up to $118.80, more than the whole $79 Extended plan', 'coins', 'comment question slams in word by word', 'code + deadline strips', 'call to action drops in', 'arrow down to the comments, highlighter on the code'],
   say: "One last clue: you save $118.80... more than the whole middle plan. So, which A.I. is your partner in crime? Tell me in the comments.",
   build(B) {
     const bg = [B.fill('background:radial-gradient(ellipse at 40% 40%,#3a2716 0,#100b08 74%)'), B.news(-40, 606, 300, 190, -5), B.news(1020, 612, 300, 180, 6)];
     const clue = B.piece({ x: 90, y: 38, cls: 'strip', html: 'ONE LAST CLUE · YOU SAVE', rot: -1.5, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:30px;padding:6px 14px 3px' });
     const count = B.piece({ x: 80, y: 80, cls: 'yellow', html: '$<span class="n">118.80</span>', rot: 2, z: 40, anim: 'drop', style: 'font-size:132px;padding:10px 26px 2px' });
     const coins = B.sticker('coins', 604, 92, 132, 10, 35);
     const rcpt = B.sticker('exhibit', 790, 64, 158, 4, 34);
     const rl = B.piece({ x: 776, y: 46, cls: 'strip', html: 'EXHIBIT A', rot: -5, z: 36, anim: 'wipe', sfx: 'none', style: 'font-size:22px;padding:4px 10px 2px' });
     const more = B.piece({ x: 100, y: 290, cls: 'strip', html: 'more than the whole $79 Extended plan', rot: 1, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:30px;padding:5px 12px 3px' });
     let t0 = null;
     B.onFrame(t => { const n = count.querySelector('.n'); if (!count.classList.contains('in')) { n.textContent = '0.00'; return; } if (t0 === null) t0 = t;
       const u = Math.min(1, (t - t0) / 1.5), e = 1 - Math.pow(1 - u, 3); n.textContent = (118.8 * e).toFixed(2); });
     const q = B.question('Which AI is YOUR partner in crime?', { x: 190, y: 342, w: 900, size: 64, hot: [3] });
     const cta = B.piece({ x: 86, y: 514, cls: 'yellow', html: 'Tell me in the comments ↓', rot: 2, z: 40, anim: 'drop', style: 'font-size:44px' });
     const code = B.piece({ x: 722, y: 506, cls: 'strip', html: 'CODE: BLACKFRIDAY2026', rot: -1.5, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:32px;padding:6px 14px 3px' });
     const ends = B.piece({ x: 738, y: 556, cls: 'strip', html: 'TYPINGMIND.COM · ENDS NOV 30', rot: 1, z: 30, anim: 'wipe', sfx: 'none', style: 'font-size:26px;padding:5px 12px 3px' });
     B.hero(count, q.el);
     B.cue('@0', [...bg, clue], { stagger: .08 });
     B.cue('clue:', [count]);
     B.cue('$118.80...', [coins, rcpt, rl], { stagger: .2 });
     B.cue('more', [more]);
     B.cue('which', q.words, { stagger: .08 });
     B.cue('crime?', [code, ends], { stagger: .25 });
     B.cue('Tell', [cta]);
     B.cue('comments.', [B.punch(640, 400, 1.06, 1.3)]);
     B.cue('@9.9', [B.marker('path', { d: 'M672 566 Q722 596 690 652 M674 634 L690 654 L710 636' }, { width: 6 })]);
     B.cue('@10.6', [B.highlight(726, 512, 420, 38, -1.5)]);
   } },
];
