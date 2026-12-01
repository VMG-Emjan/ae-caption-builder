# AE Caption Builder

An Adobe After Effects ExtendScript that turns a timed caption list into styled, animated text layers for vertical short-form videos, so captions don't have to be placed and keyframed by hand.

<!-- TODO: add demo GIF here -->

## What it does

Running `build_captions.jsx` on a project:

1. Picks the active composition (or the first composition in the project).
2. Looks for the main video layer (a layer whose source name contains `NAL5`) and uses its in-point as the time offset; otherwise starts at 0.
3. Deletes the text layers it created on a previous run (names starting with `TXT_`), so it can be re-run safely.
4. Creates one text layer per caption: white fill, black stroke, centered justification, anchor point centered on the text bounds, a short scale "pop" on entry and opacity fades in and out.
5. Wraps everything in a single undo group and shows a summary alert (layers created, comp name, detected start time, missing-font warning, per-caption errors).

Positions and font sizes are authored for a 1080 px wide frame and scaled to the comp's actual width.

## Input format

Captions live in the `DATA` array inside the script. Each entry is:

```js
// [inSec, outSec, x, y, fontSize, zone, text]
[1.00, 1.80, 540, 1320, 160, "INTRO", "FIRST\rLINE"]
```

- `inSec` / `outSec`: caption start and end in seconds, relative to the video layer's start
- `x`, `y`, `fontSize`: in 1080-wide reference pixels
- `zone`: a label used only in the layer name (`TXT_01_INTRO`)
- `text`: the caption; `\r` inserts a line break

The checked-in `DATA` holds 30 pre-chunked, all-caps captions (up to 3 words each) for one 1080x1920, 30 fps video.

## Configuration

Tweakables at the top of the script:

| Variable | Default | Purpose |
|---|---|---|
| `FONT` | `"LuckiestGuy-Regular"` | Font PostScript name |
| `FILL` / `STROKE` | `[1,1,1]` / `[0,0,0]` | Fill and stroke colors (RGB 0-1) |
| `STROKE_PCT` | `0.10` | Stroke width as a fraction of font size |
| `FADE_FRAMES` | `2` | Length of the fade / pop in frames |
| `POP` | `0.90` | Entry scale (1 disables the pop) |
| `PREFIX` | `"TXT_"` | Layer-name prefix used for cleanup on re-run |

## Usage

1. Install the font set in `FONT` (Luckiest Guy by default).
2. Open the project in After Effects and select the target composition.
3. Run *File > Scripts > Run Script File...* and choose `build_captions.jsx`.
4. To change captions, edit `DATA` and run the script again; *Edit > Undo* reverts a whole run.

## Limitations

- Caption data is hard-coded for a single video; there is no SRT/JSON import yet.
- Video-start detection matches the `NAL5` substring of the original footage name; adjust `findVideoStart()` for other files.
- Alert messages are in Turkish.
