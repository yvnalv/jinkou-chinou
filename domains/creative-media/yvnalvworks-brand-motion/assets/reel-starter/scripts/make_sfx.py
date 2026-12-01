#!/usr/bin/env python3
"""Generate the yvnalvworks sound set with numpy only -> public/sfx/*.wav (48 kHz mono, 16-bit).

A clean, soft "engineer's desk" palette, distinct from other brands' kits:
  typing.wav  1.6 s  muted low-profile keyboard: short thocks with a little click on top, human timing
  click.wav   0.12 s trackpad click: a tight transient with a soft body
  pop.wav     0.22 s rounded bubble pop for pills, tiles and callouts appearing
  ding.wav    0.9 s  glassy two-partial chime (E6 + B6) for a highlight box landing on the proof
  whoosh.wav  0.6 s  airy band sweep for scene changes
  swish.wav   0.3 s  short sweep for camera zooms and capture cuts
  riser.wav   1.6 s  filtered noise + rising sine that swells into the payoff word
  impact.wav  1.1 s  soft sub thump + short bright tick, lands on the payoff word

  python scripts/make_sfx.py [--out public/sfx]    (needs numpy, for example the alignment venv)
The files are already bundled; rerun only to change them. Deterministic (fixed seed).
"""
import argparse
import os
import sys
import wave

try:
    import numpy as np
except ImportError:
    sys.exit("error: needs numpy (pip install numpy, or run with the alignment venv)")

SR = 48000
_ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
_ap.add_argument("--out", default=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "sfx"), help="output folder (default public/sfx)")
OUT = _ap.parse_args().out
rng = np.random.default_rng(11)


def lowpass(x, cutoff_hz):
    """One-pole low-pass with a per-sample cutoff (array or scalar)."""
    c = np.broadcast_to(np.asarray(cutoff_hz, dtype=np.float64), x.shape)
    a = np.exp(-2 * np.pi * c / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a[i]) * x[i] + a[i] * acc
        y[i] = acc
    return y


def save(name, x, peak_db=-3.0):
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (peak_db / 20)
    fade = int(0.003 * SR)
    x[:fade] *= np.linspace(0, 1, fade)
    x[-fade:] *= np.linspace(1, 0, fade)
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
    print(name, f"{len(x) / SR:.2f}s")


def keystroke(n, body_hz, bright):
    t = np.arange(n) / SR
    thock = np.sin(2 * np.pi * body_hz * t) * np.exp(-t * 55)
    tick = lowpass(rng.standard_normal(n), bright) * np.exp(-t * 420)
    return 0.8 * thock + 0.55 * tick


os.makedirs(OUT, exist_ok=True)

# typing: about 11 keys per second with jitter; spaces are lower and longer
n = int(1.6 * SR)
typing = np.zeros(n)
t = 0.03
k = 0
while t < 1.52:
    space = k % 6 == 5
    m = int(0.07 * SR)
    s = keystroke(m, 150 if space else 210 + rng.uniform(-25, 25), 2600 if space else 4200 + rng.uniform(-600, 600))
    i = int(t * SR)
    typing[i:i + m] += s[: max(0, min(m, n - i))] * (0.75 + rng.uniform(0, 0.25))
    t += (0.14 if space else 0.075) + rng.uniform(-0.015, 0.03)
    k += 1
save("typing.wav", typing, -6.0)

# click: tight transient, soft low body
n = int(0.12 * SR); t = np.arange(n) / SR
click = 0.9 * lowpass(rng.standard_normal(n), 5000) * np.exp(-t * 600) + 0.6 * np.sin(2 * np.pi * 320 * t) * np.exp(-t * 80)
save("click.wav", click, -4.0)

# pop: pitch drops quickly from 900 to 380 Hz, rounded by a low-pass
n = int(0.22 * SR); t = np.arange(n) / SR
f = 380 + 520 * np.exp(-t * 45)
pop = lowpass(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22), 3500)
save("pop.wav", pop, -4.0)

# ding: E6 (1318.5 Hz) + B6 (1975.5 Hz), slow decay, faint shimmer
n = int(0.9 * SR); t = np.arange(n) / SR
ding = (np.sin(2 * np.pi * 1318.5 * t) * np.exp(-t * 5.5) + 0.45 * np.sin(2 * np.pi * 1975.5 * t) * np.exp(-t * 8)
        + 0.12 * np.sin(2 * np.pi * 2637 * t) * np.exp(-t * 14)) * (1 - np.exp(-t * 900))
save("ding.wav", ding, -6.0)

# whoosh: noise band that opens and closes under a bell, slightly longer and darker than the swish
n = int(0.6 * SR); t = np.arange(n) / SR; p = t / t[-1]
src = rng.standard_normal(n)
band = lowpass(src, 400 + 3800 * np.sin(np.pi * p) ** 1.5) - lowpass(src, 180)
save("whoosh.wav", band * np.sin(np.pi * p) ** 2.2, -5.0)

# swish: short bright sweep for zooms and capture cuts
n = int(0.3 * SR); t = np.arange(n) / SR; p = t / t[-1]
src = rng.standard_normal(n)
sw = lowpass(src, 900 + 6000 * np.sin(np.pi * p)) - lowpass(src, 300)
save("swish.wav", sw * np.sin(np.pi * p) ** 2, -7.0)

# riser: filtered noise + rising sine, swells and stops dead on the payoff word
n = int(1.6 * SR); t = np.arange(n) / SR; p = t / t[-1]
freq = 220 * (6 ** p)
sweep = np.sin(2 * np.pi * np.cumsum(freq) / SR) + 0.25 * np.sin(2 * np.pi * np.cumsum(freq * 1.5) / SR)
noise = lowpass(rng.standard_normal(n), 400 + 6000 * p ** 2)
riser = (0.5 * sweep + 0.7 * noise) * p ** 2.4
riser[-int(0.015 * SR):] *= np.linspace(1, 0, int(0.015 * SR))
save("riser.wav", riser, -5.0)

# impact: soft sub thump (pitch 110 -> 42 Hz) + a short bright tick
n = int(1.1 * SR); t = np.arange(n) / SR
f = 42 + 68 * np.exp(-t * 16)
thump = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4)
tick = lowpass(rng.standard_normal(n), 3500) * np.exp(-t * 60)
save("impact.wav", thump + 0.45 * tick, -2.5)
