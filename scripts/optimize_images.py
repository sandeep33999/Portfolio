#!/usr/bin/env python3
"""Automated image optimization pipeline for Sandeep's Portfolio.

Compresses raster assets inside src/assets/ into lightweight WebP files under
src/assets/opt/ while preserving the original source files and leaving the
profile picture (`IMG_20260504_061737.png`) untouched at full quality.

Usage:
    python3 scripts/optimize_images.py [--force]
"""

from __future__ import annotations

import os
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    Image = None  # type: ignore[assignment]
    ImageOps = None  # type: ignore[assignment]

ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT / "src" / "assets"
OUT_DIR = ASSETS_DIR / "opt"

# Exact filenames preserved untouched (high-resolution portrait)
PRESERVE_EXACT = {
    "IMG_20260504_061737.png",
}

SUPPORTED_EXTS = {".png", ".jpg", ".jpeg", ".webp"}

# Max bounding dimensions by asset category
DEFAULT_MAX_SIZE = (1400, 1400)
COVER_MAX_SIZE = (1280, 960)
PLOT_MAX_SIZE = (1600, 1100)


def pick_settings(rel_path: Path) -> tuple[tuple[int, int], int]:
    parts = {p.lower() for p in rel_path.parts}
    if "covers" in parts:
        return COVER_MAX_SIZE, 82
    if "quantum" in parts or "ml" in parts:
        return PLOT_MAX_SIZE, 86
    return DEFAULT_MAX_SIZE, 82


def optimize_one(src: Path, dst: Path, max_size: tuple[int, int], quality: int) -> tuple[int, int]:
    dst.parent.mkdir(parents=True, exist_ok=True)
    before = src.stat().st_size
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        has_alpha = im.mode in ("RGBA", "LA", "P")
        if has_alpha:
            im = im.convert("RGBA")
        else:
            im = im.convert("RGB")
        im.thumbnail(max_size, Image.Resampling.LANCZOS)
        # Keep transparency where present; WebP supports lossless/lossy alpha
        im.save(dst, "WEBP", quality=quality, method=5)
    after = dst.stat().st_size
    return before, after


def main() -> int:
    force = "--force" in sys.argv
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    in_ci = bool(os.environ.get("CI"))

    if Image is None and not force:
        print("Skipping image optimization: Pillow not installed; using pre-optimized assets.")
        return 0

    total_before = 0
    total_after = 0
    converted = 0
    skipped = 0

    for src in sorted(ASSETS_DIR.rglob("*")):
        if not src.is_file():
            continue
        if OUT_DIR in src.parents:
            continue
        if "sarc-ecommerce" in src.parts:
            # Already captured as optimized WebP
            continue
        if src.name in PRESERVE_EXACT:
            skipped += 1
            continue
        if src.suffix.lower() not in SUPPORTED_EXTS:
            continue

        rel = src.relative_to(ASSETS_DIR)
        dst = (OUT_DIR / rel).with_suffix(".webp")
        max_size, quality = pick_settings(rel)

        if not force and dst.exists() and (in_ci or dst.stat().st_mtime >= src.stat().st_mtime):
            total_before += src.stat().st_size
            total_after += dst.stat().st_size
            skipped += 1
            continue

        if Image is None:
            print(f"ERROR: Pillow is required to generate missing asset {dst}", file=sys.stderr)
            return 1

        before, after = optimize_one(src, dst, max_size, quality)
        total_before += before
        total_after += after
        converted += 1
        pct = (1 - after / max(before, 1)) * 100
        print(f"  {rel}  {before/1024:7.1f} KB -> {after/1024:6.1f} KB  ({pct:+.1f}%)")

    print(
        f"\nDone: {converted} converted, {skipped} skipped | "
        f"{total_before/1024/1024:.2f} MB -> {total_after/1024/1024:.2f} MB"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
