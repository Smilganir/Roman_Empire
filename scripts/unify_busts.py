#!/usr/bin/env python3
"""Rebuild the timeline busts as one sharp, aligned set.

Sources are the Tableau workbook shapes (146x300). Heads are scaled down
to Pompey's native head height. Nothing is enlarged. The export stays at
that native matched resolution so a 68px desktop bust is still at least
2x at devicePixelRatio 2.
"""

from __future__ import annotations

import os
from PIL import Image
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get("BUST_SRC", "/tmp/bust_sources")
OUT = os.path.join(ROOT, "public", "images", "busts")

# skull top, chin — measured on the 146x300 workbook shapes
BUSTS = [
    ("Pompei.png", "pompey.png", 133, 230),
    ("Julius.png", "caesar.png", 119, 246),
    ("Augutus.png", "augustus.png", 113, 226),
    ("Tiberius.png", "tiberius.png", 116, 246),
    ("Caligula.png", "caligula.png", 120, 248),
    ("Cladius.png", "claudius.png", 109, 230),
    ("Nero.png", "nero.png", 124, 246),
    ("Vespasian.png", "vespasian.png", 132, 246),
    ("Titus.png", "titus.png", 118, 226),
    ("Dominitan.png", "domitian.png", 109, 230),
    ("Nerva.png", "nerva.png", 113, 246),
    ("Tarjan.png", "trajan.png", 112, 248),
]

# Pompey's head is the shortest native head, so every other bust scales down.
TARGET_HEAD = 97
TOP_PAD = 4
SIDE_PAD = 6


def load_clean(path: str) -> Image.Image:
    arr = np.array(Image.open(path).convert("RGBA"))
    rgb = arr[:, :, :3].astype(np.float32)
    alpha = arr[:, :, 3].astype(np.float32)
    gray = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
    fringe = (alpha > 0) & (alpha < 240) & (gray < 24)
    alpha[fringe] = 0
    gray[alpha == 0] = 0
    rgba = np.dstack([gray, gray, gray, alpha]).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def tone_match(im: Image.Image, target_mean: float, target_std: float) -> Image.Image:
    arr = np.array(im).astype(np.float32)
    gray = arr[:, :, 0]
    alpha = arr[:, :, 3]
    pix = gray[alpha > 200]
    mean = float(pix.mean())
    std = float(pix.std())
    vis = alpha > 0
    if std > 1:
        gray[vis] = (gray[vis] - mean) * (target_std / std) + target_mean
    gray = np.clip(gray, 0, 255)
    gray[alpha == 0] = 0
    out = np.dstack([gray, gray, gray, alpha]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def head_center(im: Image.Image, top: float, chin: float) -> float:
    alpha = np.array(im)[:, :, 3]
    y0 = max(0, int(round(top)))
    y1 = min(alpha.shape[0], int(round(chin)) + 1)
    band = alpha[y0:y1] > 40
    ys, xs = np.where(band)
    if len(xs) == 0:
        return im.width / 2
    return float(xs.mean())


def main() -> None:
    scaled = []
    stats = []
    for src_name, out_name, top, chin in BUSTS:
        src_path = os.path.join(SRC, src_name)
        im = load_clean(src_path)
        head = chin - top
        scale = TARGET_HEAD / head
        if scale > 1.0001:
            raise SystemExit(f"{src_name} would be upscaled")
        if scale < 0.999:
            nw = max(1, round(im.width * scale))
            nh = max(1, round(im.height * scale))
            if nw > im.width or nh > im.height:
                raise SystemExit(f"{src_name} resize grew")
            im = im.resize((nw, nh), Image.Resampling.LANCZOS)
        else:
            scale = 1.0
        arr = np.array(im)
        pix = arr[:, :, 0][arr[:, :, 3] > 200]
        stats.append((float(pix.mean()), float(pix.std())))
        scaled.append((src_name, out_name, im, top * scale, chin * scale, scale))

    target_mean = float(np.median([m for m, _ in stats]))
    target_std = float(np.median([s for _, s in stats]))

    placed = []
    min_below = 1e9
    max_half = 0.0
    for src_name, out_name, im, top, chin, scale in scaled:
        im = tone_match(im, target_mean, target_std)
        cx = head_center(im, top, chin)
        alpha = np.array(im)[:, :, 3]
        cols = np.where((alpha > 20).any(axis=0))[0]
        max_half = max(max_half, cx - float(cols.min()), float(cols.max()) - cx)
        below = (im.height - 1) - chin
        min_below = min(min_below, below)
        placed.append((src_name, out_name, im, chin, cx, scale))

    below = int(np.floor(min_below))
    canvas_h = TOP_PAD + TARGET_HEAD + below
    canvas_w = int(np.ceil(max_half * 2 + SIDE_PAD * 2))
    if canvas_w % 2:
        canvas_w += 1
    if canvas_h % 2:
        canvas_h += 1
    chin_y = TOP_PAD + TARGET_HEAD

    os.makedirs(OUT, exist_ok=True)
    print(f"tone mean {target_mean:.1f} std {target_std:.1f}")
    print(f"canvas {canvas_w}x{canvas_h} chin_y {chin_y} below {below}")

    for src_name, out_name, im, chin, cx, scale in placed:
        canvas = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
        x = int(round(canvas_w / 2 - cx))
        y = int(round(chin_y - chin))
        canvas.alpha_composite(im, (x, y))
        arr = np.array(canvas)
        cut = chin_y + below
        if cut < canvas_h:
            arr[cut:, :, :] = 0
        arr[arr[:, :, 3] == 0, :3] = 0
        out = Image.fromarray(arr, "RGBA")
        dest = os.path.join(OUT, out_name)
        out.save(dest, optimize=True)
        src_im = Image.open(os.path.join(SRC, src_name))
        print(
            f"{out_name:16} {src_name} {src_im.size[0]}x{src_im.size[1]} "
            f"scale {scale:.3f} -> {out.size[0]}x{out.size[1]}"
        )


if __name__ == "__main__":
    main()
