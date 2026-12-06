"""Looping GIFs for the deck, all from the study's thermal clips (256 x 192, 25 Hz). No drawn stand-ins.

Run:  uv run --with opencv-python-headless --with numpy --with scipy --with matplotlib python scripts/make_gifs.py
Needs slides/apnea-eye/assets/real.json from make_figs.py (nostril box, six pixels, chest box).

  g-night.gif      one patient breathing, real speed
  g-nose.gif       the pixels around the nose, next to the signal read from six of them
  g-chest.gif      optical-flow arrows on the chest, next to the chest signal
  g-breathband.gif the same video with everything removed except change at breathing rates
  g-both.gif       the nose and chest signals drawing together
  g-nights.gif     four patients, four nights
  g-turn.gif       a patient turning over, four times real speed
"""
import json, os, shutil, subprocess, sys, cv2, numpy as np
from scipy.signal import butter, filtfilt
import matplotlib

OD = "/Users/nipun/git/apnea-OD/scratch"
OUT = "slides/apnea-eye/assets"
TMP = sys.argv[1] if len(sys.argv) > 1 else "paper/gif-frames"
FS = 25
real = json.load(open(f"{OUT}/real.json"))
NIGHT = (32, 8, 13)          # the deck's dark background, BGR
BLUE = (255, 168, 111)       # nose trace on dark, BGR of #6fa8ff
ORANGE = (82, 138, 240)      # chest trace on dark, BGR of #f08a52

def load(subj, t0, dur, step=1):
    cap = cv2.VideoCapture(f"{OD}/{subj}/Frag_10.avi"); cap.set(cv2.CAP_PROP_POS_FRAMES, int(t0 * FS)); fr = []
    for i in range(int(dur * FS)):
        ok, f = cap.read()
        if not ok: break
        if i % step == 0: fr.append(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY))
    return np.array(fr, np.uint8)

def lut(name):
    c = (matplotlib.colormaps[name](np.linspace(0, 1, 256))[:, :3] * 255).astype(np.uint8)
    return c[:, ::-1].copy()  # BGR
INF = lut("inferno")

def colour(img, lo, hi, table=INF):
    x = np.clip((img.astype(np.float32) - lo) / (hi - lo + 1e-9), 0, 1)
    return table[(x * 255).astype(np.uint8)]

def up(img, k): return cv2.resize(img, None, fx=k, fy=k, interpolation=cv2.INTER_NEAREST)

def gif(name, frames, fps, colors=128):
    d = f"{TMP}/{name}"; shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    for i, f in enumerate(frames): cv2.imwrite(f"{d}/{i:04d}.png", f)
    vf = f"split[a][b];[a]palettegen=max_colors={colors}:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(fps), "-i", f"{d}/%04d.png", "-vf", vf, "-loop", "0", f"{OUT}/{name}.gif"], check=True)
    print(name, len(frames), "frames", round(os.path.getsize(f"{OUT}/{name}.gif") / 1e6, 2), "MB")

def trace_panel(w, h, series, t, T):
    """Signals on the dark background: the whole minute faint, the part played so far bright, a dot at the head."""
    S = 2; img = np.full((h * S, w * S, 3), NIGHT, np.uint8); n = len(series)
    for k, (y, col) in enumerate(series):
        y0 = (h * S) * (k + 0.5) / n; amp = (h * S) / n * 0.38
        xs = np.linspace(20 * S, (w - 20) * S, len(y)); pts = np.stack([xs, y0 - np.clip(y, -1.3, 1.3) * amp], 1).astype(np.int32)
        dim = tuple(int(c * 0.28 + b * 0.72) for c, b in zip(col, NIGHT))
        cv2.polylines(img, [pts], False, dim, 2 * S, cv2.LINE_AA)
        m = max(2, int(len(y) * t / T))
        cv2.polylines(img, [pts[:m]], False, col, 3 * S, cv2.LINE_AA)
        cv2.circle(img, tuple(int(v) for v in pts[m - 1]), 7 * S, col, -1, cv2.LINE_AA)
    return cv2.resize(img, (w, h), interpolation=cv2.INTER_AREA)

b, a = butter(3, [0.1, 0.7], btype="band", fs=5.0)

# ---- the main example: the minute used everywhere else in the deck
SUBJ, T0 = "AP_01", 400
v = load(SUBJ, T0, 60)
lo, hi = np.percentile(v, 1), np.percentile(v, 99.8)
DUR = 20; FPS = 12.5
v2 = v[: DUR * FS].astype(np.float32).reshape(-1, 2, 192, 256).mean(1)       # 12.5 frames a second
nose = np.interp(np.linspace(0, DUR * 5 - 1, len(v2)), np.arange(DUR * 5), np.array(real["top6sig"][: DUR * 5]))
chest = np.interp(np.linspace(0, DUR * 5 - 1, len(v2)), np.arange(DUR * 5), np.array(real["chestsig"][: DUR * 5]))

gif("g-night", [colour(f, lo, hi) for f in v2], FPS, 64)

# the pixels around the nose, stretched in contrast so the swing is visible, beside the signal from six of them
cx, cy, cw, ch = real["crop"]; crop = v2[:, cy:cy + ch, cx:cx + cw]
clo, chi = np.percentile(crop, 2), np.percentile(crop, 99.5)
frames = []
for i, f in enumerate(crop):
    left = up(colour(f, clo, chi), 16)                                        # 576 x 432
    for x, y in real["top6"]:
        cv2.rectangle(left, ((x - cx) * 16, (y - cy) * 16), ((x - cx + 1) * 16 - 1, (y - cy + 1) * 16 - 1), (255, 255, 255), 1)
    right = trace_panel(864, 432, [(nose, BLUE)], i, len(crop))
    frames.append(np.hstack([left, right]))
gif("g-nose", frames, FPS, 64)

# optical flow on the chest
x0, y0, w, h = real["chest"]; raw = v[: DUR * FS]; frames = []; prev = None
flows = [cv2.calcOpticalFlowFarneback(raw[i - 1], raw[i], None, 0.5, 3, 15, 3, 5, 1.2, 0)[y0:y0 + h, x0:x0 + w] for i in range(1, len(raw))]
flows = np.array([flows[0]] + flows).reshape(-1, 2, h, w, 2).mean(1)        # 12.5 a second
flows = np.stack([cv2.blur(f, (9, 9)) for f in flows])
smooth = np.stack([flows[max(0, i - 2): i + 3].mean(0) for i in range(len(flows))])
k = 24 / np.percentile(np.linalg.norm(smooth, axis=-1), 99.5)                # arrows enlarged to be visible
for i, f in enumerate(v2):
    left = up(colour(f, lo, hi), 2)                                           # 512 x 384
    cv2.rectangle(left, (x0 * 2, y0 * 2), ((x0 + w) * 2, (y0 + h) * 2), (138, 179, 255), 1)
    for yy in range(8, h, 12):
        for xx in range(8, w, 12):
            dx, dy = smooth[i, yy, xx] * k
            p = ((x0 + xx) * 2, (y0 + yy) * 2); q = (int(p[0] + dx), int(p[1] + dy))
            cv2.arrowedLine(left, p, q, (255, 255, 255), 1, cv2.LINE_AA, tipLength=0.35)
    right = trace_panel(640, 384, [(chest, ORANGE)], i, len(v2))
    frames.append(np.hstack([left, right]))
gif("g-chest", frames, FPS, 64)

# both signals drawing together, no video
gif("g-both", [trace_panel(1400, 460, [(nose, BLUE), (chest, ORANGE)], i, len(v2)) for i in range(len(v2))], FPS, 32)

# everything removed except change at breathing rates: cooler than usual in blue, warmer in orange
n = (len(v) // 5) * 5; v5 = v[:n].astype(np.float32).reshape(-1, 5, 192, 256).mean(1)
band = filtfilt(b, a, v5 - v5.mean(0), axis=0)[: DUR * 5]
band = np.stack([cv2.GaussianBlur(f, (0, 0), 0.8) for f in band]); s = np.percentile(np.abs(band), 98.8)
base = colour(v5.mean(0), lo, hi, lut("gray")).astype(np.float32) * 0.32
frames = []
for j in np.linspace(0, len(band) - 1, DUR * 10):                            # 10 a second, interpolated
    i0 = int(j); i1 = min(i0 + 1, len(band) - 1); f = band[i0] * (1 - (j - i0)) + band[i1] * (j - i0)
    x = np.clip(f / s, -1, 1)[..., None]
    img = base + np.where(x > 0, x * np.array([40, 140, 255.0]), -x * np.array([255, 150, 60.0]))
    frames.append(np.clip(img, 0, 255).astype(np.uint8))
gif("g-breathband", frames, 10, 64)

# four patients, four nights
quad = []
for subj, t in [("AP_01", 400), ("AP3_008", 180), ("AP_45", 180), ("AP3_016", 300)]:
    q = load(subj, t, 8).astype(np.float32); q = q[: (len(q) // 2) * 2].reshape(-1, 2, 192, 256).mean(1)
    quad.append([colour(f, np.percentile(q, 1), np.percentile(q, 99.8)) for f in q])
m = min(len(q) for q in quad)
gif("g-nights", [np.vstack([np.hstack([quad[0][i], quad[1][i]]), np.hstack([quad[2][i], quad[3][i]])]) for i in range(m)], FPS, 64)

# a patient turning over: one minute shown in fifteen seconds
t = load("AP3_008", 190, 60, step=8).astype(np.float32)
gif("g-turn", [colour(f, np.percentile(t, 1), np.percentile(t, 99.8)) for f in t], 12.5, 64)
