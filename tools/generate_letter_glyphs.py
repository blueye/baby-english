#!/usr/bin/env python3
"""
Letter Glyph Generator
======================

Letters in the picture cards (public/images/letters, the phonics word cards) are
drawn as outlines, not as SVG text: an <img> cannot use the app's web fonts, so
SVG text falls back to whatever the system has, and some fallbacks draw letters
children do not know (Century Gothic's t has no curved foot).

The outlines come from Andika Bold (SIL, Open Font License), a font made for
beginning readers: single-storey a and g, a t with a curved foot, an l that does
not look like I. This script writes

  tools/letter-glyphs.json                  outlines of a-z, A-Z and the few symbols the cards use,
                                            in font units with y pointing down, read by the card generators
  public/fonts/andika-bold-letters.ttf      the same characters as a small web font, so letters shown
                                            as page text (blend and spelling games) look the same
  public/fonts/Andika-OFL.txt               the font license, which must travel with the font

Usage:
    python3 tools/generate_letter_glyphs.py [Andika-Bold.ttf]

Without an argument the font is downloaded from the Google Fonts repository.
Requires fontTools (`pip install fonttools`).
"""

import json
import string
import sys
import tempfile
import urllib.request
from pathlib import Path

from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).parent.parent
GLYPHS_JSON = Path(__file__).parent / "letter-glyphs.json"
FONT_DIR = ROOT / "public" / "fonts"
SOURCE = "https://github.com/google/fonts/raw/main/ofl/andika"

CHARACTERS = string.ascii_letters + "/ə.,!?'"


def fetch(name, target):
    with urllib.request.urlopen(f"{SOURCE}/{name}") as response:
        target.write_bytes(response.read())


def outlines(font):
    glyph_set = font.getGlyphSet()
    cmap = font.getBestCmap()
    glyphs = {}
    for char in CHARACTERS:
        glyph = glyph_set[cmap[ord(char)]]
        pen = SVGPathPen(glyph_set, ntos=lambda n: f"{n:.0f}")
        glyph.draw(TransformPen(pen, (1, 0, 0, -1, 0, 0)))
        bounds = BoundsPen(glyph_set)
        glyph.draw(bounds)
        x_min, y_min, x_max, y_max = bounds.bounds
        glyphs[char] = {
            "d": pen.getCommands(),
            "advance": glyph.width,
            # y flipped like the path: top is negative, the baseline is 0
            "box": [round(x_min), round(-y_max), round(x_max), round(-y_min)],
        }
    return glyphs


def main():
    with tempfile.TemporaryDirectory() as tmp:
        source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tmp) / "Andika-Bold.ttf"
        if len(sys.argv) <= 1:
            fetch("Andika-Bold.ttf", source)
        FONT_DIR.mkdir(parents=True, exist_ok=True)
        fetch("OFL.txt", FONT_DIR / "Andika-OFL.txt")

        font = TTFont(source)
        data = {"unitsPerEm": font["head"].unitsPerEm, "xHeight": font["OS/2"].sxHeight, "capHeight": font["OS/2"].sCapHeight, "glyphs": outlines(font)}
        GLYPHS_JSON.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
        print(f"  ✓ {GLYPHS_JSON.name}: {len(data['glyphs'])} glyphs")

        options = subset.Options()
        options.layout_features = ["kern"]
        subsetter = subset.Subsetter(options)
        subsetter.populate(text=CHARACTERS + " -")
        subsetter.subset(font)
        target = FONT_DIR / "andika-bold-letters.ttf"
        font.save(target)
        print(f"  ✓ {target.name}: {target.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
