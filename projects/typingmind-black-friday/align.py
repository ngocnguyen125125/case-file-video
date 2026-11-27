"""Tighten the narration and time every word from what the voice actually says.
Usage: python3 align.py <voice_dir> <says.json> [--pron pron.json] [--max-gap 0.34] [--keep-gap 0.28] [--model base.en]
1. Shortens pauses inside each clip: any silence longer than --max-gap is cut down to --keep-gap (short crossfades).
2. Transcribes each clip with faster-whisper (word timestamps, prompted with the spoken text) and maps the script's
   words onto the recognised words with a character-level alignment, so captions and cues land on the real words.
Rewrites <voice_dir>/scene_N.wav and narration.json in place (dur + times), keeping lead."""
import sys, os, re, json, argparse, numpy as np, soundfile as sf
from difflib import SequenceMatcher
from scipy.signal import resample_poly

ap = argparse.ArgumentParser()
ap.add_argument('voice'); ap.add_argument('says')
ap.add_argument('--pron', default=None); ap.add_argument('--max-gap', type=float, default=.34); ap.add_argument('--keep-gap', type=float, default=.28)
ap.add_argument('--fx', default='none', choices=['none', 'noir']); ap.add_argument('--model', default='base.en'); ap.add_argument('--models-dir', default='tts/whisper')
a = ap.parse_args()

pron = {"A.I.s": "AIs", "A.I.": "AI", "R's": "Rs"}
if a.pron: pron.update(json.load(open(a.pron)))
def spoken(w):
    for s, d in pron.items(): w = w.replace(s, d)
    return w

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
def n2w(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + (ONES[n % 10] if n % 10 else '')
    if n < 1000: return ONES[n // 100] + 'hundred' + (n2w(n % 100) if n % 100 else '')
    if 2000 <= n < 2100: return 'twenty' + (n2w(n % 100) if n % 100 else 'hundred')    # years read as "twenty twenty-six"
    return n2w(n // 1000) + 'thousand' + (n2w(n % 1000) if n % 1000 else '')
def letters(t):
    t = t.lower().replace('%', ' percent ').replace('&', ' and ')
    t = re.sub(r'(\d+)(st|nd|rd|th)\b', lambda m: n2w(int(m.group(1))) + 'th', t)
    t = re.sub(r'\d+', lambda m: n2w(int(m.group(0))), t)
    return re.sub(r'[^a-z]', '', t)

SR = 24000
def rms_frames(x, hop):
    n = len(x) // hop
    return np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1))
def tighten(x):
    hop = int(.01 * SR); r = rms_frames(x, hop); thr = max(0.004, 0.06 * np.percentile(r, 95)); quiet = r < thr
    cuts, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]: j += 1
            if (j - i) * .01 > a.max_gap and i > 0 and j < len(quiet): cuts.append((i * hop, j * hop))
            i = j
        else: i += 1
    if not cuts: return x, 0.0
    keep, fade = int(a.keep_gap * SR), int(.012 * SR)
    bounds, prev = [], 0
    for s, e in cuts:
        s2 = s + keep // 2; e2 = e - (keep - keep // 2)      # keep half the kept pause on each side of the cut
        bounds.append((prev, s2)); prev = e2
    bounds.append((prev, len(x)))
    out = []
    for k, (p0, p1) in enumerate(bounds):
        seg = x[p0:p1].copy()
        if k and len(seg) > fade: seg[:fade] *= np.linspace(0, 1, fade)
        if k < len(bounds) - 1 and len(seg) > fade: seg[-fade:] *= np.linspace(1, 0, fade)
        out.append(seg)
    y = np.concatenate(out).astype(np.float32)
    return y, (len(x) - len(y)) / SR

from faster_whisper import WhisperModel
model = WhisperModel(a.model, device='cpu', compute_type='int8', download_root=a.models_dir)
nar = json.load(open(os.path.join(a.voice, 'narration.json'))); says = json.load(open(a.says))
total_cut = 0
for si, (n, text) in enumerate(zip(nar, says)):
    wav = n['wav'] if os.path.exists(n['wav']) else os.path.join(a.voice, os.path.basename(n['wav']))
    x, sr = sf.read(wav, dtype='float32'); assert sr == SR, sr
    if x.ndim > 1: x = x.mean(1)
    x, cut = tighten(x); total_cut += cut
    sf.write(wav, x, SR); dry = x.copy()
    if a.fx == 'noir':      # same radio-narrator chain as narrate.py, applied after the pauses are tightened
        NOIR_FX = ('highpass=f=75,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1.2:g=2,'
                   'acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,aecho=0.85:0.6:38|67:0.12|0.07')
        import subprocess; raw = wav + '.dry.wav'; os.replace(wav, raw)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', NOIR_FX, '-ar', str(SR), '-ac', '1', wav], check=True); os.remove(raw)
        x = sf.read(wav, dtype='float32')[0]
    words = text.split(); sp = [spoken(w) for w in words]
    segs, _ = model.transcribe(resample_poly(x, 2, 3).astype(np.float32), word_timestamps=True, beam_size=5, language='en',
                               initial_prompt=' '.join(sp), condition_on_previous_text=False)
    ww = [w for s in segs for w in s.words]
    # character strings with a time for every recognised character
    cw, ct = [], []
    for w in ww:
        L = letters(w.word)
        for j, ch in enumerate(L): cw.append(ch); ct.append(w.start + (w.end - w.start) * j / max(1, len(L)))
    cs, starts = [], []
    for w in sp: starts.append(len(cs)); cs.extend(letters(w))
    mp = {}
    for b in SequenceMatcher(None, cs, cw, autojunk=False).get_matching_blocks():
        for k in range(b.size): mp[b.a + k] = b.b + k
    times = []
    for i, st in enumerate(starts):
        en = starts[i + 1] if i + 1 < len(starts) else len(cs)
        hit = next((mp[c] for c in range(st, en) if c in mp), None)
        if hit is not None:
            off = next(c for c in range(st, en) if c in mp) - st          # matched a later letter of the word: back up a little
            times.append(max(0.0, ct[hit] - off * .06))
        else: times.append(None)
    # fill gaps by interpolation (spoken length), force monotonic
    voiced_end = len(x) / SR
    for i in range(len(times)):
        if times[i] is None:
            j = next((k for k in range(i + 1, len(times)) if times[k] is not None), None)
            t0 = times[i - 1] if i else 0.0; t1 = times[j] if j is not None else voiced_end - .15
            span = list(range(i, j if j is not None else len(times)))
            wts = [len(letters(sp[k])) + 1.5 for k in ([i - 1] if i else []) + span]
            tot = sum(wts); acc = wts[0] if i else 0
            for k in span: times[k] = t0 + (t1 - t0) * acc / tot; acc += len(letters(sp[k])) + 1.5
    # after a pause, snap the next word to the real voice onset (whisper tends to start such words late)
    hop = int(.01 * SR); r = rms_frames(dry, hop); thr = max(0.004, 0.06 * np.percentile(r, 95)); q = r < thr
    runs, i0 = [], None
    for f in range(len(q) + 1):
        if f < len(q) and q[f]: i0 = f if i0 is None else i0
        elif i0 is not None:
            if f - i0 >= 8: runs.append((i0 * .01, f * .01))
            i0 = None
    for i in range(1, len(times)):
        if not re.search(r'[,.:;?!…]["\')]*$', words[i - 1]) or re.match(r'^([A-Za-z]\.)+s?$', words[i - 1]): continue
        cand = [e for s0, e in runs if times[i - 1] + .12 < e <= times[i] + .15]
        if cand: times[i] = cand[-1]
    for i in range(1, len(times)): times[i] = max(times[i], times[i - 1] + .05)
    times = [round(t, 3) for t in times]
    miss = sum(1 for i, st in enumerate(starts) if not any(c in mp for c in range(st, starts[i + 1] if i + 1 < len(starts) else len(cs))))
    n['dur'] = round(len(x) / SR, 3); n['times'] = times
    print(f'scene {si + 1}: {n["dur"]:.2f}s (cut {cut:.2f}s), {len(words)} words, {miss} interpolated · ' + ' '.join(f'{w}@{t:.2f}' for w, t in zip(words, times)), flush=True)
json.dump(nar, open(os.path.join(a.voice, 'narration.json'), 'w'))
print(f'total pause trimmed: {total_cut:.1f}s')
