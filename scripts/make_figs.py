"""Real-data figures for the deck, from 10-minute thermal clips recorded in the sleep lab (256 x 192, 25 Hz).

Run:  uv run --with opencv-python-headless --with numpy --with scipy --with matplotlib python scripts/make_figs.py
Writes images, a clip and real.json into slides/apnea-eye/assets/. The processing follows Section 4.2 of the paper:
5 Hz samples, a third-order Butterworth band-pass at 0.1 to 0.7 Hz, the six pixels with the largest breathing-band
RMS, and Farneback optical flow for the chest.
"""
import json, subprocess, cv2, numpy as np
from scipy.signal import butter, filtfilt
import matplotlib

OD = "/Users/nipun/git/apnea-OD/scratch"
OUT = "slides/apnea-eye/assets"
FS = 25

def load(subj, t0, dur):
    cap = cv2.VideoCapture(f"{OD}/{subj}/Frag_10.avi"); cap.set(cv2.CAP_PROP_POS_FRAMES, int(t0 * FS)); fr = []
    for _ in range(int(dur * FS)):
        ok, f = cap.read()
        if not ok: break
        fr.append(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY))
    return np.array(fr, np.uint8)

def colour(img, cmap="inferno", lo=None, hi=None):
    x = img.astype(np.float32); lo = x.min() if lo is None else lo; hi = x.max() if hi is None else hi
    rgb = (matplotlib.colormaps[cmap](np.clip((x - lo) / (hi - lo + 1e-9), 0, 1))[..., :3] * 255).astype(np.uint8)
    return cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)

def up(img, k): return cv2.resize(img, None, fx=k, fy=k, interpolation=cv2.INTER_NEAREST)

b, a = butter(3, [0.1, 0.7], btype="band", fs=5.0)
bp = lambda x: filtfilt(b, a, x - x.mean(0), axis=0)
def rate(sig):  # dominant breathing frequency, breaths per minute
    f = np.fft.rfftfreq(len(sig) * 8, 1 / 5.0); p = np.abs(np.fft.rfft(sig * np.hanning(len(sig)), len(sig) * 8)) ** 2
    m = (f >= 0.1) & (f <= 0.7); return float(60 * f[m][np.argmax(p[m])])

# ---- the main example: one patient, one still minute
SUBJ, T0, DUR = "AP_01", 400, 60
v = load(SUBJ, T0, DUR); n = (len(v) // 5) * 5
v5 = v[:n].astype(np.float32).reshape(-1, 5, 192, 256).mean(1)          # 5 Hz, as in the paper
band = bp(v5); rms = band.std(0)

# nostril box: 9 x 6 pixels around the strongest breathing-band cluster inside the face
fy0, fy1, fx0, fx1 = 60, 100, 100, 140
sub = rms[fy0:fy1, fx0:fx1]; cy, cx = np.unravel_index(np.argmax(cv2.blur(sub, (5, 3))), sub.shape); cy += fy0; cx += fx0
box = [int(cx - 4), int(cy - 3), 9, 6]
ex0, ey0, ex1, ey1 = box[0] - 4, box[1] - 4, box[0] + 9 + 4, box[1] + 6 + 4   # enlarged by 4 px, as in the paper
sub = rms[ey0:ey1, ex0:ex1]; order = np.argsort(sub.ravel())[::-1][:6]
top6 = [[int(ex0 + i % sub.shape[1]), int(ey0 + i // sub.shape[1])] for i in order]
sig_top6 = np.mean([band[:, y, x] for x, y in top6], 0)
sig_box = bp(v5[:, box[1]:box[1] + 6, box[0]:box[0] + 9].mean((1, 2)))
skin = [box[0] - 8, box[1] - 6]                                           # a cheek pixel beside the box
sig_skin = band[:, skin[1], skin[0]]

# chest: dense optical flow between consecutive frames, mean magnitude in the chest box
chest = [58, 100, 128, 80]
x0, y0, w, h = chest; mags = []; fields = []
for i in range(1, len(v)):
    fl = cv2.calcOpticalFlowFarneback(v[i - 1], v[i], None, 0.5, 3, 15, 3, 5, 1.2, 0)[y0:y0 + h, x0:x0 + w]
    mags.append(np.linalg.norm(fl, axis=2).mean()); fields.append(fl[::8, ::8].copy())
mags = np.array([mags[0]] + mags); m5 = mags[:n].reshape(-1, 5).mean(1); sig_chest = bp(m5)
k = int(np.argmax(cv2.blur(mags.reshape(-1, 1), (1, 9)).ravel()[50:-50])) + 50
fld = np.mean(fields[k - 3:k + 3], 0)
arrows = [[int(x0 + 8 * j + 4), int(y0 + 8 * i + 4), float(fld[i, j, 0]), float(fld[i, j, 1])] for i in range(fld.shape[0]) for j in range(fld.shape[1])]

# vertical flow, signed: the chest moving up and down the image, for a readable trace
norm = lambda s: (s / np.percentile(np.abs(s), 98)).round(3).tolist()
lo, hi = np.percentile(v, 1), np.percentile(v, 99.8)
mid = v[len(v) // 2]
cv2.imwrite(f"{OUT}/real-frame.png", up(colour(mid, lo=lo, hi=hi), 6))
cx0, cy0, cw, ch = box[0] - 14, box[1] - 11, 36, 27                        # crop around the nose, 4:3
cv2.imwrite(f"{OUT}/real-nose.png", up(colour(mid[cy0:cy0 + ch, cx0:cx0 + cw], lo=lo, hi=hi), 32))
cv2.imwrite(f"{OUT}/real-rms.png", up(colour(rms[cy0:cy0 + ch, cx0:cx0 + cw], "magma", 0, float(np.percentile(rms[cy0:cy0 + ch, cx0:cx0 + cw], 99.9))), 32))

# a 30 s clip of the same minute, colour-mapped, for the slides
tmp = "paper/real/clip_raw.mp4"; wr = cv2.VideoWriter(tmp, cv2.VideoWriter_fourcc(*"mp4v"), FS, (1024, 768))
for f in v[:30 * FS]: wr.write(up(colour(f, lo=lo, hi=hi), 4))
wr.release()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-an", f"{OUT}/real-clip.mp4"], check=True)

# ---- other nights, to show what a sleeping patient really looks like
others = {"real-night-b.png": ("AP3_008", 180), "real-night-c.png": ("AP3_008", 430), "real-night-d.png": ("AP_45", 180), "real-night-e.png": ("AP3_016", 430)}
for name, (s, t) in others.items():
    f = load(s, t, 1)[0]; cv2.imwrite(f"{OUT}/{name}", up(colour(f, lo=np.percentile(f, 1), hi=np.percentile(f, 99.8)), 6))

json.dump({
    "source": f"{SUBJ}, 60 s starting at {T0} s of a 10 minute clip", "frame": [256, 192], "crop": [int(cx0), int(cy0), cw, ch],
    "box": box, "top6": top6, "skin": skin, "chest": chest, "arrows": arrows,
    "scale": float(np.percentile(np.abs(sig_top6), 98)),
    "top6sig": norm(sig_top6), "boxsig": (sig_box / np.percentile(np.abs(sig_top6), 98)).round(3).tolist(),
    "skinsig": (sig_skin / np.percentile(np.abs(sig_top6), 98)).round(3).tolist(), "chestsig": norm(sig_chest),
    "ratio": {"box": float(sig_box.std() / sig_top6.std()), "skin": float(sig_skin.std() / sig_top6.std())},
    "rate": {"nose": round(rate(sig_top6), 1), "chest": round(rate(sig_chest), 1)},
    "rms": {"top6": float(np.mean([rms[y, x] for x, y in top6])), "box": float(rms[box[1]:box[1] + 6, box[0]:box[0] + 9].mean()), "skin": float(rms[skin[1], skin[0]])},
}, open(f"{OUT}/real.json", "w"))
print("box", box, "top6", top6, "rates", rate(sig_top6), rate(sig_chest), "k", k)
