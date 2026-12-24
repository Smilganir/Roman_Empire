#!/usr/bin/env python3
"""Rebuild the timeline busts as one sharp, aligned set.

Sources are the Tableau workbook shapes (146x300). Each head is measured
the same way: crown is the top of the hair, chin is the bottom of the jaw.
Every bust is scaled so that crown-to-chin height matches. The shared
height is the largest value that does not enlarge any source, which is
below the set median because the shortest heads cannot be upscaled.
Chins sit on one baseline, with the same length of neck below. The export
stays at native matched resolution so a timeline bust is still at least
2x at devicePixelRatio 2.
"""

from __future__ import annotations

import os
from PIL import Image
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get("BUST_SRC", "/tmp/bust_sources")
OUT = os.path.join(ROOT, "public", "images", "busts")

# crown (top of hair), chin (bottom of jaw) — checked by eye on the 146x300 shapes
BUSTS = [
    ("Pompei.png", "pompey.png", 132, 278),
    ("Julius.png", "caesar.png", 118, 267),
    ("Augutus.png", "augustus.png", 108, 247),
    ("Tiberius.png", "tiberius.png", 114, 263),
    ("Caligula.png", "caligula.png", 119, 263),
    ("Cladius.png", "claudius.png", 105, 257),
    ("Nero.png", "nero.png", 122, 263),
    ("Vespasian.png", "vespasian.png", 130, 260),
    ("Titus.png", "titus.png", 118, 256),
    ("Dominitan.png", "domitian.png", 106, 259),
    ("Nerva.png", "nerva.png", 111, 263),
    ("Tarjan.png", "trajan.png", 111, 263),
]

TOP_PAD = 4
SIDE_PAD = 6
CHEEK_FRACTION = 0.70


def keep_largest_component(alpha: np.ndarray) -> np.ndarray:
    """Drop stray specks so the crown is the top of the hair."""
    mask = alpha > 20
    h, w = mask.shape
    seen = np.zeros_like(mask, dtype=bool)
    best = []
    for y in range(h):
        for x in range(w):
            if not mask[y, x] or seen[y, x]:
                continue
            stack = [(y, x)]
            seen[y, x] = True
            cells = []
            while stack:
                cy, cx = stack.pop()
                cells.append((cy, cx))
                for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        stack.append((ny, nx))
            if len(cells) > len(best):
                best = cells
    cleaned = np.zeros_like(alpha)
    for y, x in best:
        cleaned[y, x] = alpha[y, x]
    return cleaned


def load_clean(path: str) -> Image.Image:
    arr = np.array(Image.open(path).convert("RGBA"))
    rgb = arr[:, :, :3].astype(np.float32)
    alpha = arr[:, :, 3].astype(np.float32)
    gray = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
    fringe = (alpha > 0) & (alpha < 240) & (gray < 24)
    alpha[fringe] = 0
    alpha = keep_largest_component(alpha)
    gray[alpha == 0] = 0
    rgba = np.dstack([gray, gray, gray, alpha]).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def row_span(alpha: np.ndarray, y: int) -> tuple[int, int] | None:
    xs = np.where(alpha[y] > 40)[0]
    if len(xs) == 0:
        return None
    return int(xs.min()), int(xs.max())


def cheek_width(im: Image.Image, crown: float, chin: float) -> int:
    alpha = np.array(im)[:, :, 3]
    y = int(round(crown + CHEEK_FRACTION * (chin - crown)))
    y = min(max(y, 0), alpha.shape[0] - 1)
    span = row_span(alpha, y)
    if span is None:
        return 0
    return span[1] - span[0] + 1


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


def detect_crown(im: Image.Image) -> int:
    alpha = np.array(im)[:, :, 3]
    for y in range(alpha.shape[0]):
        span = row_span(alpha, y)
        if span and span[1] - span[0] + 1 >= 12:
            return y
    raise SystemExit("no crown")


def main() -> None:
    heads = [chin - crown for _, _, crown, chin in BUSTS]
    ordered = sorted(heads)
    median = (ordered[len(ordered) // 2 - 1] + ordered[len(ordered) // 2]) / 2
    # Median cannot be the shared height: the shortest heads would have to grow.
    target_head = min(ordered)
    print(f"native crown-to-chin {ordered}")
    print(f"median {median:.1f} shortest {target_head} (shared height, no upscale)")

    scaled = []
    stats = []
    for src_name, out_name, crown, chin in BUSTS:
        src_path = os.path.join(SRC, src_name)
        im = load_clean(src_path)
        head = chin - crown
        width = cheek_width(im, crown, chin)
        scale = target_head / head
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
        scaled.append((src_name, out_name, im, crown * scale, chin * scale, scale, head, width))

    target_mean = float(np.median([m for m, _ in stats]))
    target_std = float(np.median([s for _, s in stats]))

    placed = []
    min_below = 1e9
    max_half = 0.0
    for src_name, out_name, im, crown, chin, scale, head, width in scaled:
        im = tone_match(im, target_mean, target_std)
        cx = head_center(im, crown, chin)
        alpha = np.array(im)[:, :, 3]
        cols = np.where((alpha > 20).any(axis=0))[0]
        max_half = max(max_half, cx - float(cols.min()), float(cols.max()) - cx)
        below = (im.height - 1) - chin
        min_below = min(min_below, below)
        placed.append((src_name, out_name, im, chin, cx, scale, head, width))

    below = int(np.floor(min_below))
    canvas_h = TOP_PAD + target_head + below
    canvas_w = int(np.ceil(max_half * 2 + SIDE_PAD * 2))
    if canvas_w % 2:
        canvas_w += 1
    if canvas_h % 2:
        canvas_h += 1
    chin_y = TOP_PAD + target_head

    os.makedirs(OUT, exist_ok=True)
    print(f"tone mean {target_mean:.1f} std {target_std:.1f}")
    print(f"canvas {canvas_w}x{canvas_h} chin_y {chin_y} below {below}")

    for src_name, out_name, im, chin, cx, scale, head, width in placed:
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
        measured = chin_y - detect_crown(out)
        cheek = cheek_width(out, detect_crown(out), chin_y)
        src_im = Image.open(os.path.join(SRC, src_name))
        print(
            f"{out_name:16} {src_name} {src_im.size[0]}x{src_im.size[1]} "
            f"native head {head} cheek {width} scale {scale:.3f} "
            f"-> head {measured} cheek {cheek}"
        )


if __name__ == "__main__":
    main()
