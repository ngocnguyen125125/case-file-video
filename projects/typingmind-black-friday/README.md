# The Black Friday Case (TypingMind)

A case-file video, made with the `case-file-video` skill, introducing the TypingMind Black Friday / Cyber Monday 2026 sale:
Premium lifetime license for $79.20 instead of $198 (60% off) with code `BLACKFRIDAY2026`, ends November 30.
Source: https://feedback.typingmind.com/changelog/black-friday-cyber-monday-2026-sale

- Format: 16:9 (1920x1080), classic board with three full-screen moments (hook, lineup, payoff). About 76 s.
- Voice: Kokoro `am_michael:60,am_fenrir:40` at speed 1.05, noir treatment.
- `page.html`: the playable page with the narration baked in. `storyboard.jpg`: every scene's frame, narration and effects.

## Files
| File | What it is |
|---|---|
| `scenes.js` | the 8 scenes for 16:9 (narration, layout, cues) |
| `scenes_916.js`, `topic_916.json` | the earlier vertical 9:16 cut (same narration) |
| `topic.json` | page title, series line, end-card line, format and board shape |
| `pron.json` | spoken-only pronunciation fixes (prices, the code, TypingMind) |
| `stickers.json`, `svg/`, `raw/` | prop specs and sources: fishing hook and key (drawn here), TypingMind icon, price card cropped from the sale image |
| `align.py` | trims long pauses in the narration and times every word with faster-whisper |

## Rebuild
From this folder, with the skill at `SKILL_DIR` (the `case-file-video/` folder of this repo):
```bash
cp -r "$SKILL_DIR/scripts" kit && cp "$SKILL_DIR"/assets/svg/*.svg svg/
npm i && pip install --break-system-packages -q kokoro-onnx soundfile opencv-python-headless scipy pillow numpy faster-whisper
mkdir -p tts && curl -sSL -o tts/kokoro.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx \
  && curl -sSL -o tts/voices.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
node kit/render_svgs.js svg raw && python3 kit/stickers.py raw stickers.json stickers.js preview
python3 kit/build.py kit/engine.template.html stickers.js page.html --scenes scenes.js --topic topic.json
# narration: dry voice, tighten pauses + add the noir treatment, time each word
node kit/export.js page.html node_modules/@fontsource exp out/video.mp4 --models tts --pron pron.json --voice-only --speed 1.05 --fx clean
python3 align.py exp/voice exp/says.json --pron pron.json --fx noir --max-gap 0.27 --keep-gap 0.24
python3 kit/build.py kit/engine.template.html stickers.js page.html --scenes scenes.js --topic topic.json --voice exp/voice
# QA, then the MP4 (+ .srt)
node kit/check.js page.html node_modules/@fontsource qa lint && node kit/motion.js page.html node_modules/@fontsource exp qa/motion
node kit/export.js page.html node_modules/@fontsource exp out/typingmind-black-friday-16x9.mp4 --models tts --pron pron.json --reuse-voice
```
`render_svgs.js` overwrites `raw/` only for the SVG props; `logo_raw.png` and `exhibit_raw.png` are kept.
