#!/usr/bin/env python3
"""Shrink derived images (needs Pillow: pip install Pillow).

  python3 scripts/optimize-images.py

Quantises the social preview to 256 colours (it is a flat gradient + text) and re-saves the
icons without metadata. Run after scripts/build-assets.js.
"""
import pathlib
from PIL import Image

A = pathlib.Path(__file__).resolve().parent.parent / "assets"

def size(p):
    return p.stat().st_size

og = A / "og.png"
if og.exists():
    before = size(og)
    im = Image.open(og).convert("RGB").quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    im.save(og, optimize=True)
    print(f"og.png: {before:,} -> {size(og):,} bytes")

for name in ("icon-192.png", "icon-512.png", "icon-maskable-512.png", "logo-180.png", "favicon-32.png", "logo-512.png"):
    p = A / name
    if p.exists():
        before = size(p)
        Image.open(p).save(p, optimize=True)
        print(f"{name}: {before:,} -> {size(p):,} bytes")
