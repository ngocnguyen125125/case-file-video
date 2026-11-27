/* The Black Friday Case: TypingMind Premium, 60% off (code BLACKFRIDAY2026, ends Nov 30). 9:16, tall board. */

// extra CSS for this video: polaroid develop entrance, tag shapes
(() => {
  const st = document.createElement('style');
  st.textContent = `
.in.a-develop{animation:develop 2.1s steps(10,end) both}
@keyframes develop{from{opacity:1;filter:brightness(2.5) contrast(.28) sepia(.9) blur(2px) drop-shadow(3px 8px 8px rgba(0,0,0,.55))}
 to{opacity:1;filter:brightness(1) contrast(1) sepia(0) blur(0) drop-shadow(3px 8px 8px rgba(0,0,0,.55))}}
.tagtx{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;font-family:var(--f-display);color:#1a1714;line-height:1;text-transform:uppercase}
.tagtx .t{font-family:var(--f-type);text-transform:none;letter-spacing:.5px}
.chat-h{height:50px;background:#1e1c19;color:#f1ead6;font-family:var(--f-display);font-size:32px;letter-spacing:1.5px;display:flex;align-items:center;padding-left:14px;gap:9px}
.chat-h i{width:11px;height:11px;border-radius:50%;background:#b3231d;display:inline-block}
.in.a-rise{animation:rise .6s steps(7,end) both}
@keyframes rise{from{opacity:1;transform:translateY(680px)}75%{opacity:1;transform:translateY(-12px)}to{opacity:1;transform:none}}
.lensv{border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;font-family:var(--f-display);color:#1a1714;line-height:1.04;
 box-shadow:inset 0 0 26px rgba(80,60,30,.45)}
`;
  document.head.appendChild(st);
})();

const TAG_CLIP = 'clip-path:polygon(23% 0,77% 0,100% 11%,100% 100%,0 100%,0 11%)';
const HTAG_CLIP = 'clip-path:polygon(0 50%,13% 0,100% 0,100% 100%,13% 100%)';
const hole = (l = '50%', t = 24) => `<div style="position:absolute;left:${l};top:${t}px;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:#1b120b;box-shadow:inset 0 3px 4px #000,0 0 0 7px #c9b48a"></div>`;
const TAGBG = 'background-color:#eadcbc;';
// a thin fishing line from the top edge of the board down to (x, y)
const fishLine = (B, x, y) => B.el(`<div class="abs" style="left:${x - 1}px;top:-20px;width:2px;height:${y + 20}px;background:linear-gradient(90deg,rgba(255,255,255,.75),rgba(140,140,140,.6));z-index:19"></div>`, 'base', 'none');

const SCENES = [
 { kicker: 'CASE FILE · BLACK FRIDAY', title: "What's the catch?", layout: 'full', head: false, transition: 'smash',
   fx: ['HOOK (0-3 s): smash cut; the question slams in word by word', 'HERO: a $198 price tag dangling from a fishing hook, like bait', 'red -60% clipping slaps onto the tag', 'punch-in on the tag', 'tag swings on the hook', 'CASE FILE stamp'],
   say: "Sixty percent off a lifetime A.I. license? So what's the catch?",
   build(B) {
     const bg = [B.fill('background:radial-gradient(ellipse at 50% 50%,#3a2716 0,#120d09 72%)'), B.news(-40, 880, 300, 300, -7), B.news(470, 900, 300, 280, 6)];
     const line = fishLine(B, 360, 372);
     const hook = B.sticker('hook', 288, 352, 214, 0, 22); hook.classList.replace('a-slide', 'a-base');
     const tag = B.piece({ x: 164, y: 522, w: 340, h: 314, rot: 4, cls: 'paper', tornJ: 0, z: 20, anim: 'base', shadow: 'shadow-lg',
       style: TAGBG + TAG_CLIP,
       html: hole() + `<div class="tagtx" style="top:62px"><div style="font-size:44px;letter-spacing:4px">Premium</div><div style="font-size:146px;margin-top:2px">$198</div></div>` });
     const q = B.question("60% off for life? What's the catch?", { y: 208, size: 60, hot: [0] });
     const off = B.piece({ x: 414, y: 446, cls: 'chip', html: '−60%', rot: 11, z: 40, shadow: 'shadow-lg', anim: 'drop', sfx: 'stamp',
       style: 'font-size:70px;background-color:#b3231d;color:#fff;font-family:var(--f-display);font-weight:400;padding:8px 18px 2px' });
     const file = B.stamp('Case file · Black Friday', 58, 788, 30, -4, { paper: true });
     B.hero(tag, hook, q.el);
     B.cue('@0', [...bg, line, hook, tag], { stagger: 0 });
     B.cue('@0', q.words, { stagger: .05 });
     B.cue('percent', [off]);
     B.cue('lifetime', [B.punch(340, 640, 1.14, 1.3)]);
     B.cue('catch?', [B.shake(tag, { deg: 6, px: 3, dur: .8 }), file]);
   } },

 { kicker: 'CASE FILE · THE SUSPECT', title: 'TypingMind Premium', transition: 'iris',
   fx: ['iris in', 'HERO: the suspect\'s polaroid develops (TypingMind icon)', 'typed name placard', 'known associates: GPT, Claude, Gemini, +20 pinned + strung to the suspect', 'price tag slides in, red marker circle on $198', 'yellow FULL PRICE label'],
   say: "Meet the suspect: TypingMind Premium. One chat app for GPT, Claude, Gemini, and twenty more. Usual price? $198.",
   build(B) {
     const bg = [B.piece({ x: 14, y: 16, w: 424, h: 540, rot: -1.2, cls: 'manila', tornJ: 3 }), B.news(452, 610, 280, 300, 4)];
     const pol = B.piece({ x: 34, y: 40, w: 380, h: 452, rot: -3, cls: '', tornJ: 0, z: 10, shadow: 'shadow-lg',
       style: 'background:#f3efe4;position:relative',
       html: '<div style="position:absolute;left:18px;top:18px;width:344px;height:344px;background:#2a2622"></div>' });
     const logo = B.sticker('logo', 58, 64, 330, -3, 12); logo.classList.replace('a-slide', 'a-develop');
     const name = B.piece({ x: 62, y: 418, cls: 'strip', html: 'TYPINGMIND PREMIUM', rot: -3, z: 14, anim: 'wipe', sfx: 'type', style: 'font-size:28px;padding:6px 12px 3px;background-color:transparent;background-image:none' });
     const hub = B.pin(392, 70);
     const known = B.piece({ x: 448, y: 34, cls: 'strip', html: 'KNOWN ASSOCIATES', rot: 1.5, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:24px;padding:5px 12px 3px' });
     const ass = [['GPT', 486, 96, -3], ['Claude', 476, 196, 2], ['Gemini', 482, 296, -2], ['+20 more', 456, 396, 3]].map(([t, x, y, r]) =>
       B.piece({ x, y, cls: 'chip', html: t, rot: r, z: 22, shadow: 'shadow-lg', style: 'font-size:46px' }));
     const pins = [[494, 106], [484, 206], [490, 306], [464, 406]].map(([x, y]) => B.pin(x, y));
     const strs = pins.map((p, k) => B.string(hub, p, 10 + k * 4));
     const tag = B.piece({ x: 58, y: 566, w: 372, h: 178, rot: -4, cls: 'paper', tornJ: 0, z: 30, shadow: 'shadow-lg', style: TAGBG + HTAG_CLIP,
       html: hole('34px', 74) + `<div class="tagtx" style="top:16px;left:60px"><div class="t" style="font-size:26px">usual price</div><div style="font-size:112px;margin-top:4px">$198</div></div>` });
     const ring = B.marker('circle', { cx: 268, cy: 678, rx: 132, ry: 62 }, { width: 6 });
     const full = B.piece({ x: 444, y: 506, cls: 'yellow', html: 'Full price', rot: -4, z: 40, style: 'font-size:48px' });
     B.hero(pol, logo, ass);
     B.cue('@0', [...bg, pol], { stagger: .1 });
     B.cue('suspect:', [logo, B.pin(224, 50)]);
     B.cue('Premium.', [name]);
     B.cue('chat', [known]);
     B.cue('GPT,', [hub, ass[0], pins[0], strs[0]], { stagger: .05 });
     B.cue('Claude,', [ass[1], pins[1], strs[1]], { stagger: .05 });
     B.cue('Gemini,', [ass[2], pins[2], strs[2]], { stagger: .05 });
     B.cue('twenty', [ass[3], pins[3], strs[3]], { stagger: .05 });
     B.cue('price?', [tag]);
     B.cue('$198.', [ring, full, B.punch(260, 660, 1.18, 1.2)], { stagger: .15 });
   } },

 { kicker: 'EXHIBIT A · THE MARKDOWN', title: '60% off, cut clean', transition: 'whip',
   fx: ['whip pan in', 'SIGNATURE HERO: scissors snip the $198 tag along a dashed line; the 60% piece falls off the board in stop-motion', 'typed code strip', '$79.20 label slaps onto the stub', 'EXHIBIT: the real price card slides in', 'PAID ONCE round stamp', 'NO RENEWAL strip'],
   say: "But right now, code BLACKFRIDAY2026 cuts sixty percent off: $79.20, paid once... no renewal.",
   build(B) {
     const bg = [B.news(-30, 80, 250, 300, -5), B.news(-20, 470, 240, 260, 4)];
     const line = fishLine(B, 440, 26);
     const hook = B.sticker('hook', 362, 0, 150, 0, 22); hook.classList.replace('a-slide', 'a-base');
     const top = B.piece({ x: 252, y: 128, w: 380, h: 232, rot: 0, cls: 'paper', tornJ: 0, z: 20, anim: 'base', shadow: 'shadow-lg', style: TAGBG + TAG_CLIP,
       html: hole('50%', 26) + `<div class="tagtx" style="top:74px"><div style="font-size:58px;letter-spacing:4px">Premium</div><div class="t" style="font-size:27px;margin-top:8px">lifetime license</div></div>` });
     const bot = B.piece({ x: 252, y: 360, w: 380, h: 344, rot: 0, cls: 'paper', tornJ: 0, z: 20, anim: 'base', shadow: 'shadow-lg', style: TAGBG + 'border-radius:0 0 10px 10px',
       html: `<div class="tagtx" style="top:34px"><div class="t" style="font-size:27px">regular price</div><div style="font-size:176px;margin-top:6px">$198</div></div>` });
     const minus = B.piece({ x: 266, y: 596, cls: 'chip', html: '−60%', rot: -6, z: 26, shadow: 'shadow-lg',
       style: 'font-size:62px;background-color:#b3231d;color:#fff;font-family:var(--f-display);font-weight:400;padding:8px 18px 2px' });
     const cut = B.el('<div class="abs" style="left:228px;top:358px;width:428px;height:0;border-top:4px dashed #b3231d;z-index:31"></div>', 'wipe', 'marker');
     const sc = B.sticker('scissors', 92, 318, 86, 0, 33);
     const code = B.piece({ x: 30, y: 712, cls: 'strip', html: 'CODE: BLACKFRIDAY2026', rot: -1.5, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:36px;padding:6px 14px 3px' });
     const price = B.piece({ x: 276, y: 258, cls: 'yellow', html: '$79.20', rot: -5, z: 45, anim: 'drop', sfx: 'stamp', style: 'font-size:104px;padding:8px 22px 0' });
     const ex = B.sticker('exhibit', 170, 420, 182, 2.5, 34);
     const exl = B.piece({ x: 140, y: 400, cls: 'strip', html: 'EXHIBIT A', rot: -6, z: 36, anim: 'wipe', sfx: 'none', style: 'font-size:24px;padding:5px 10px 3px' });
     const scOut = () => { const kf = [[470, 0], [560, -18], [660, -44], [780, -80]].map(([x, y], i) => ({ offset: i / 3, translate: `${x}px ${y}px`, easing: 'steps(1, end)' }));
       const a = sc.animate(kf, { duration: 330, delay: 250, fill: 'forwards' }); smAnims.add(a); };
     const once = B.stamp('Paid<br>once', 486, 604, 32, -14, { round: 146, paper: true });
     const renew = B.piece({ x: 58, y: 634, cls: 'strip', html: 'NO RENEWAL', rot: 2, z: 38, anim: 'wipe', sfx: 'type', style: 'font-size:34px;padding:6px 14px 3px' });
     B.hero(top, bot, hook);
     B.cue('@0', [...bg, line, hook, top, bot], { stagger: .06 });
     B.cue('right', [cut, sc, minus], { stagger: .12 });
     B.cue('code', [code]);
     B.cue('cuts', [B.move(sc, 470, 0, { frames: 9 }), () => sfx('snip')]);
     B.cue('sixty', [B.move(bot, -40, 880, { rot: -17, frames: 10 }), B.move(minus, -40, 880, { rot: -17, frames: 10, sound: false }), scOut]);
     B.cue('off:', [ex]);
     B.cue('$79.20,', [price, B.punch(440, 310, 1.15, 1.1)]);
     B.cue('paid', [exl]);
     B.cue('once...', [once]);
     B.cue('renewal.', [renew]);
   } },

 { kicker: 'EXHIBIT B · THE LINEUP', title: 'Just 20¢ apart', layout: 'full', head: false, transition: 'smash',
   fx: ['FULL-SCREEN MOMENT: smash cut to a police lineup where height = price', 'camera flash', 'HERO: Extended ($79) and Premium ($79.20) stand at the same height', 'red marker line at the $79 mark', 'punch-in on the tops: level', '+20¢ clipping and coins drop', 'SUSPICIOUS stamp'],
   say: "Here's the strange part. The middle plan, Extended, costs $79. So Premium is just twenty cents more.",
   build(B) {
     const bg = [B.fill('background:radial-gradient(ellipse at 50% 45%,#2d2a31 0,#0d0c10 76%)'), B.news(-40, 900, 300, 300, -6), B.news(470, 910, 300, 290, 5)];
     const lbl = (v, y) => `<div style="position:absolute;left:10px;top:${y + 6}px;font:700 24px var(--f-mono);color:#3d3a34">$${v}</div>`;
     const chart = B.piece({ x: 40, y: 232, w: 640, h: 620, cls: '', tornJ: 0, z: 2, anim: 'base',
       style: 'position:relative;background-color:#d9d3c2;background-image:repeating-linear-gradient(to top,transparent 0 73px,#5c574d 73px 75px)',
       html: [[80, 20], [60, 170], [40, 320], [20, 470]].map(([v, y]) => lbl(v, y)).join('') });
     const strip = B.piece({ x: 40, y: 202, cls: 'strip', html: 'LINEUP · HEIGHT = PRICE', rot: -1, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:27px;padding:6px 14px 3px' });
     const card = (name, price, no, x, y, h, ps) => B.piece({ x, y, w: 230, h, cls: 'paper', tornJ: 0, z: 20, shadow: 'shadow-lg', style: 'background-color:#efe7d2;border:3px solid #2a2620',
       html: `<div class="tagtx" style="top:16px"><div style="font-size:42px;letter-spacing:2px">${name}</div><div style="font-size:${ps}px;margin-top:8px;color:#b3231d">${price}</div>
         <div style="font-size:150px;margin-top:70px;color:#cfc4aa">${no}</div></div>` });
     const ext = card('Extended', '$79', '1', 110, 262, 590, 96);
     const prem = card('Premium', '$79.20', '2', 380, 260, 592, 76);
     [ext, prem].forEach(c => { c.classList.replace('a-base', 'a-rise'); c.dataset.sfx = 'slide'; });
     const mark = B.marker('path', { d: 'M54 261 L668 259' }, { width: 6 });
     const plus = B.piece({ x: 416, y: 512, cls: 'chip', html: '+20¢', rot: -8, z: 40, shadow: 'shadow-lg', anim: 'drop', sfx: 'stamp',
       style: 'font-size:64px;background-color:#b3231d;color:#fff;font-family:var(--f-display);font-weight:400;padding:8px 18px 2px' });
     const coins = B.sticker('coins', 452, 640, 150, 8, 42);
     const sus = B.stamp('Suspicious', 112, 586, 52, -12, { paper: true });
     B.hero(ext, prem);
     B.cue('@0', [...bg, chart], { stagger: .06 });
     B.cue('strange', [B.flash(), strip]);
     B.cue('middle', [ext]);
     B.cue('$79.', [mark]);
     B.cue('Premium', [prem]);
     B.cue('just', [B.punch(360, 300, 1.4, 1.3)]);
     B.cue('twenty', [plus, coins], { stagger: .15 });
     B.cue('more.', [sus]);
   } },

 { kicker: 'EXHIBIT C · WHAT 20¢ BUYS', title: 'Premium-only extras', transition: 'drop',
   fx: ['new sheet drops onto the board', 'coin callback', 'HERO: three chat windows (GPT, Claude, Gemini) type their answers in parallel', 'SIDE BY SIDE label', 'feature clippings land on each spoken word', 'FREE UPDATES label', 'PREMIUM ONLY stamp'],
   assets: ['optional: a screenshot of TypingMind multi-model chat (user) — fallback: drawn paper chat windows'],
   say: "So what do twenty cents buy? Models side by side. Projects, Artifacts, Canvas, unlimited plugins and MCPs, plus free updates.",
   build(B) {
     const bg = [B.piece({ x: 16, y: 16, w: 688, h: 760, rot: .5, cls: 'paper', tornJ: 3 })];
     const tp = [B.tape(30, 12, -24, 80), B.tape(610, 12, 20, 80)];
     const coin = B.sticker('coins', 28, 20, 118, -6, 22);
     const head = B.piece({ x: 160, y: 50, cls: 'strip', html: 'WHAT 20¢ BUYS:', rot: -1.5, z: 24, anim: 'wipe', sfx: 'type', style: 'font-size:40px;padding:6px 16px 3px' });
     const qm = B.piece({ x: 262, y: 170, cls: 'chip', html: '?', rot: 7, z: 18, shadow: 'shadow-lg', anim: 'drop', sfx: 'stamp',
       style: 'font-size:230px;line-height:1;background-color:#b3231d;color:#fff;font-family:var(--f-display);font-weight:400;padding:16px 56px 4px' });
     const names = ['GPT', 'Claude', 'Gemini'], cards = [], bars = [];
     names.forEach((n, k) => {
       const x = 28 + k * 230;
       cards.push(B.piece({ x, y: 140, w: 206, h: 290, cls: 'paper', tornJ: 0, z: 20, shadow: 'shadow-lg', style: 'background-color:#f6f2e7;border:3px solid #2a2620',
         html: `<div class="chat-h"><i></i>${n.toUpperCase()}</div><div style="margin:14px 12px 0 auto;width:110px;height:24px;border-radius:12px;background:#cbbf9f"></div>` }));
       [168, 146, 174, 120, 158].forEach((w, j) => bars.push({ k, j, el: B.el(`<div class="abs" style="left:${x + 16}px;top:${250 + j * 32}px;width:${w}px;height:15px;border-radius:3px;background:#6f675a;z-index:24"></div>`, 'wipe', j ? 'none' : 'type') }));
     });
     const typed = bars.sort((a, b) => a.j - b.j || a.k - b.k).map(b => b.el);      // all three type at once
     const sbs = B.piece({ x: 224, y: 414, cls: 'yellow', html: 'Side by side', rot: -3, z: 40, style: 'font-size:46px' });
     const chip = (t, x, y, r, extra = '') => B.piece({ x, y, cls: 'chip', html: t, rot: r, z: 30, shadow: 'shadow-lg', style: 'font-size:42px' + extra });
     const f = [chip('Projects', 34, 500, -3), chip('Artifacts', 300, 494, 2), chip('Canvas', 60, 590, 2), chip('∞ plugins', 262, 592, -2), chip('MCPs', 534, 584, 4, ';color:#b3231d')];
     const upd = B.piece({ x: 58, y: 678, cls: 'yellow', html: 'Free updates', rot: -2, z: 40, style: 'font-size:52px' });
     const only = B.stamp('Premium only', 402, 694, 34, -8);
     B.hero(cards);
     B.cue('@0', [...bg, ...tp, coin, head], { stagger: .1 });
     B.cue('twenty', [B.shake(coin, { deg: 10, px: 4, dur: .6 })]);
     B.cue('buy?', [qm]);
     B.cue('Models', [B.move(qm, 40, -760, { rot: 25, frames: 6 }), ...cards], { stagger: .1 });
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
     const bars = (y0, n, x0 = 28) => Array.from({ length: n }, (_, j) => `<div style="position:absolute;left:${x0}px;top:${y0 + j * 24}px;width:${[560, 520, 590, 470, 540, 380][j % 6]}px;height:9px;background:#9b9384;border-radius:2px"></div>`).join('');
     const sheet = B.piece({ x: 30, y: 20, w: 660, h: 744, rot: -.8, cls: 'paper', tornJ: 3, z: 1, style: 'position:relative',
       html: `<div style="position:absolute;left:28px;top:22px;font:400 44px var(--f-display);letter-spacing:2px;color:#1a1714">PREMIUM LICENSE</div>` + bars(92, 3)
         + `<div data-lint="ignore" style="position:absolute;left:28px;top:166px;font:700 13px var(--f-mono);color:#3a362f">* Price does not include API costs and additional cloud storage</div>` + bars(196, 2) });
     const tp = [B.tape(40, 14, -22, 80), B.tape(620, 18, 18, 80)];
     const mag = B.sticker('magnifier', 44, 50, 400, 0, 24);
     const lens = B.piece({ x: 92, y: 102, w: 212, h: 212, cls: 'paper', tornJ: 0, z: 26, shadow: '', anim: 'base', sfx: 'none',
       style: 'background-color:#f2ead8;border-radius:50%;overflow:hidden', html: '<div class="lensv" style="width:212px;height:212px;font-size:40px">API costs<br>not<br>included</div>' });
     const catchSt = B.stamp('Catch?', 450, 96, 52, 9);
     const key = B.sticker('key', 392, 330, 122, -8, 30);
     const own = B.piece({ x: 38, y: 452, cls: 'yellow', html: 'Bring your own keys', rot: -2, z: 40, style: 'font-size:46px' });
     const prov = [['OpenAI', 40, 560, -3], ['Anthropic', 224, 568, 2], ['Google', 486, 556, -2]].map(([t, x, y, r]) =>
       B.piece({ x, y, cls: 'chip', html: t, rot: r, z: 32, shadow: 'shadow-lg', style: 'font-size:40px' }));
     const hub = B.pin(470, 392, true);
     const pp = [[112, 566], [330, 574], [570, 562]].map(([x, y]) => B.pin(x, y));
     const ss = pp.map(p => B.string(hub, p, 14));
     const pay = B.piece({ x: 70, y: 666, cls: 'strip', html: 'PAY ONLY FOR WHAT YOU USE', rot: 1.5, z: 34, anim: 'wipe', sfx: 'type', style: 'font-size:30px;padding:6px 14px 3px' });
     B.hero(mag, lens);
     B.cue('@0', [sheet, ...tp], { stagger: .1 });
     B.cue('read', [mag]);
     B.cue('print:', [B.flash(), lens]);
     B.cue('API', [B.punch(198, 208, 1.3, 1.2)]);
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
       B.sticker('hook', 30, 24, 196, -8, 20),
       B.sticker('exhibit', 150, 36, 118, 3, 21),
       B.sticker('logo', 468, 24, 146, 6, 20),
       B.piece({ x: 446, y: 192, cls: 'yellow', html: '$79.20', rot: -5, z: 22, style: 'font-size:44px' }),
       B.sticker('coins', 604, 180, 104, 8, 21),
       B.sticker('key', 24, 258, 78, -12, 21),
     ];
     const hub = B.pin(360, 262);
     const ends = [[72, 44], [286, 48], [540, 38], [522, 200], [654, 188], [118, 280]].map(([x, y]) => B.pin(x, y));
     const strs = ends.map(p => B.string(p, hub, 16));
     const card = B.piece({ x: 140, y: 246, w: 440, h: 280, cls: 'card', rot: 1.5, z: 79, tornJ: 1, anim: 'drop', style: 'background-image:none;background-color:#f1ead6;padding:16px 22px',
       html: '<b style="font-family:var(--f-display);font-weight:400;font-size:50px;letter-spacing:2px">VERDICT</b>' });
     const l1 = B.piece({ x: 164, y: 338, cls: 'strip', html: '✓ NO SUBSCRIPTION', rot: 1.5, z: 80, anim: 'wipe', sfx: 'type', style: 'font-size:34px;padding:6px 12px 3px' });
     const l2 = B.piece({ x: 164, y: 418, cls: 'strip', html: '✓ 14-DAY MONEY-BACK', rot: 1.5, z: 80, anim: 'wipe', sfx: 'type', style: 'font-size:32px;padding:6px 12px 3px' });
     const watch = B.sticker('stopwatch', 38, 556, 214, -6, 30);
     const cal = B.piece({ x: 262, y: 552, w: 220, h: 218, rot: 3, cls: 'paper', tornJ: 0, z: 30, anim: 'drop', shadow: 'shadow-lg', style: 'background-color:#f4efe2;position:relative',
       html: '<div style="height:52px;background:#b3231d;color:#fff;font:400 34px var(--f-display);letter-spacing:3px;display:flex;align-items:center;justify-content:center">NOVEMBER</div><div style="text-align:center;font:400 138px/1 var(--f-display);color:#1a1714;margin-top:12px">30</div>' });
     const circ = B.marker('circle', { cx: 374, cy: 690, rx: 88, ry: 72 }, { width: 6 });
     const closed = B.stamp('Case<br>closed', 494, 576, 30, -14, { round: 148, paper: true });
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
   fx: ['PAYOFF: smash cut to a full-screen twist', 'HERO: savings counter races up to $118.80, more than the whole $79 Extended plan', 'coins', 'comment question slams in word by word', 'code + deadline strips', 'call to action drops in'],
   say: "One last clue: you save $118.80... more than the whole middle plan. So, which A.I. is your partner in crime? Tell me in the comments.",
   build(B) {
     const bg = [B.fill('background:radial-gradient(ellipse at 50% 40%,#3a2716 0,#100b08 74%)'), B.news(-30, 900, 280, 300, -5), B.news(480, 910, 280, 290, 6)];
     const clue = B.piece({ x: 48, y: 210, cls: 'strip', html: 'ONE LAST CLUE · YOU SAVE', rot: -1.5, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:28px;padding:6px 14px 3px' });
     const count = B.piece({ x: 40, y: 240, cls: 'yellow', html: '$<span class="n">118.80</span>', rot: -3, z: 40, anim: 'drop', style: 'font-size:122px;padding:10px 26px 2px' });
     const coins = B.sticker('coins', 524, 228, 168, 10, 35);
     const more = B.piece({ x: 40, y: 442, cls: 'strip', html: 'more than the whole $79 Extended plan', rot: 1, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:28px;padding:5px 12px 3px' });
     let t0 = null;
     B.onFrame(t => { const n = count.querySelector('.n'); if (!count.classList.contains('in')) { n.textContent = '0.00'; return; } if (t0 === null) t0 = t;
       const u = Math.min(1, (t - t0) / 1.5), e = 1 - Math.pow(1 - u, 3); n.textContent = (118.8 * e).toFixed(2); });
     const q = B.question('Which AI is YOUR partner in crime?', { y: 502, size: 62, hot: [3] });
     const cta = B.piece({ x: 44, y: 694, cls: 'yellow', html: 'Tell me in the comments ↓', rot: 2, z: 40, anim: 'drop', style: 'font-size:42px' });
     const code = B.piece({ x: 44, y: 760, cls: 'strip', html: 'CODE: BLACKFRIDAY2026', rot: -1.5, z: 30, anim: 'wipe', sfx: 'type', style: 'font-size:30px;padding:6px 14px 3px' });
     const ends = B.piece({ x: 60, y: 810, cls: 'strip', html: 'TYPINGMIND.COM · ENDS NOV 30', rot: 1, z: 30, anim: 'wipe', sfx: 'none', style: 'font-size:26px;padding:5px 12px 3px' });
     B.hero(count, q.el);
     B.cue('@0', [...bg, clue], { stagger: .08 });
     B.cue('clue:', [count]);
     B.cue('$118.80...', [coins]);
     B.cue('more', [more]);
     B.cue('which', q.words, { stagger: .08 });
     B.cue('crime?', [code, ends], { stagger: .25 });
     B.cue('Tell', [cta]);
     B.cue('comments.', [B.punch(330, 600, 1.08, 1.3)]);
     B.cue('@9.9', [B.marker('path', { d: 'M598 726 Q668 740 676 838 M660 818 L676 840 L690 814' }, { width: 6 })]);
     B.cue('@10.6', [B.highlight(46, 768, 396, 36, -1.5)]);
   } },
];
