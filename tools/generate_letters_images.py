#!/usr/bin/env python3
"""
S1 Letters Theme Image Generator
=================================

Generates SVG assets for the S1 Letters theme:
- 52 letter cards (upper-a.svg .. upper-z.svg, lower-a.svg .. lower-z.svg)
- 26 paired letter cards (pair-a.svg .. pair-z.svg) for tap-to-listen
- 7 example-word images for letters with no reusable asset in other themes

Design notes:
- Uppercase and lowercase cards of the same letter never share a background
  colour, otherwise the case-matching exercises could be solved by colour alone.
- Both cases are drawn at the same font-size so lowercase renders physically
  smaller, which reinforces the "big letter / small letter" distinction.
- Letters are outlines of Andika Bold (tools/letter-glyphs.json, made by
  tools/generate_letter_glyphs.py), not SVG text: an <img> falls back to system
  fonts, and some of them draw a t without its curved foot. Andika has the
  single-story 'a' and 'g' children see in picture books.
"""

import json
import string
from pathlib import Path

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "letters"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

GLYPHS = json.loads((Path(__file__).parent / "letter-glyphs.json").read_text())
GLYPH_COLOR = "#333F50"
FONT_SIZE = 130

# (fill, stroke) pairs
PALETTE = [
    ("#FFD9A0", "#E8A85C"),
    ("#FFF3A3", "#DFC94F"),
    ("#B8E9C0", "#6FBF85"),
    ("#A8DEF0", "#5FAFCC"),
    ("#C9C2F5", "#8E82D8"),
    ("#FBC1D8", "#DE85AE"),
    ("#FFC9A8", "#E0906A"),
    ("#C6E8B0", "#88C169"),
]

# 3 is coprime with the palette length, so upper/lower never land on the same colour
LOWER_COLOR_OFFSET = 3


def glyph_svg(char: str, cx: float, cy: float, size: float, color: str, *, baseline: bool = False) -> str:
    """Center the outline at (cx, cy), or place it on the baseline at cy."""
    glyph = GLYPHS["glyphs"][char]
    scale = size / GLYPHS["unitsPerEm"]
    x_min, y_min, x_max, y_max = glyph["box"]
    x = cx - (x_min + x_max) / 2 * scale
    y = cy if baseline else cy - (y_min + y_max) / 2 * scale
    return f'<path transform="translate({x:.1f} {y:.1f}) scale({scale:.4f})" d="{glyph["d"]}" fill="{color}"/>'


def letter_card_svg(letter: str, upper: bool) -> str:
    index = string.ascii_lowercase.index(letter)
    palette_index = index if upper else (index + LOWER_COLOR_OFFSET)
    fill, stroke = PALETTE[palette_index % len(PALETTE)]
    glyph = letter.upper() if upper else letter

    return f"""<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="8" width="184" height="184" rx="36" fill="{fill}" stroke="{stroke}" stroke-width="6"/>
  {glyph_svg(glyph, 100, 100, FONT_SIZE, GLYPH_COLOR)}
</svg>"""


def paired_letter_card_svg(letter: str) -> str:
    fill, stroke = PALETTE[string.ascii_lowercase.index(letter) % len(PALETTE)]
    chars = (letter.upper(), letter)
    boxes = [GLYPHS["glyphs"][char]["box"] for char in chars]
    widths = [x_max - x_min for x_min, _, x_max, _ in boxes]
    canvas_width = 320
    side_margin = 24
    gap = 24
    available_width = canvas_width - 2 * side_margin - gap
    # Fit wide pairs such as W/w while preserving both glyphs' relative size.
    scale = min(184 / GLYPHS["unitsPerEm"], available_width / sum(widths))
    font_size = scale * GLYPHS["unitsPerEm"]
    left = (canvas_width - sum(widths) * scale - gap) / 2
    outlines = []
    for char, width in zip(chars, widths):
        ink_width = width * scale
        outlines.append(glyph_svg(char, left + ink_width / 2, 166, font_size, GLYPH_COLOR, baseline=True))
        left += ink_width + gap
    letters = "\n  ".join(outlines)

    return f"""<svg width="320" height="240" viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="8" width="304" height="224" rx="36" fill="{fill}" stroke="{stroke}" stroke-width="6"/>
  {letters}
</svg>"""


def ice_cream_svg() -> str:
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <polygon points="100,190 68,105 132,105" fill="#E0A458" stroke="#B67F3A" stroke-width="4"/>
  <line x1="80" y1="120" x2="112" y2="150" stroke="#B67F3A" stroke-width="3"/>
  <line x1="98" y1="118" x2="122" y2="140" stroke="#B67F3A" stroke-width="3"/>
  <circle cx="78" cy="90" r="30" fill="#FBC1D8" stroke="#DE85AE" stroke-width="4"/>
  <circle cx="122" cy="90" r="30" fill="#B8E9C0" stroke="#6FBF85" stroke-width="4"/>
  <circle cx="100" cy="58" r="30" fill="#FFF3A3" stroke="#DFC94F" stroke-width="4"/>
  <circle cx="100" cy="26" r="9" fill="#E4574D" stroke="#B93E36" stroke-width="3"/>
</svg>"""


def juice_svg() -> str:
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M 62 55 L 138 55 L 126 180 L 74 180 Z" fill="#FFE9C7" stroke="#C9A473" stroke-width="5"/>
  <path d="M 68 95 L 132 95 L 126 180 L 74 180 Z" fill="#FF9F1C" stroke="#E07B12" stroke-width="4"/>
  <rect x="112" y="18" width="12" height="70" rx="6" transform="rotate(14 118 53)" fill="#E4574D" stroke="#B93E36" stroke-width="3"/>
  <ellipse cx="100" cy="55" rx="38" ry="9" fill="#FFF6E5" stroke="#C9A473" stroke-width="4"/>
</svg>"""


def queen_svg() -> str:
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M 40 150 L 28 60 L 70 95 L 100 40 L 130 95 L 172 60 L 160 150 Z"
        fill="#FFD54A" stroke="#D6A61E" stroke-width="5" stroke-linejoin="round"/>
  <rect x="40" y="150" width="120" height="24" rx="8" fill="#FFC107" stroke="#D6A61E" stroke-width="5"/>
  <circle cx="28" cy="58" r="10" fill="#E4574D" stroke="#B93E36" stroke-width="3"/>
  <circle cx="100" cy="38" r="10" fill="#5FAFCC" stroke="#3C8AA6" stroke-width="3"/>
  <circle cx="172" cy="58" r="10" fill="#6FBF85" stroke="#4E9463" stroke-width="3"/>
  <circle cx="70" cy="162" r="8" fill="#E4574D"/>
  <circle cx="100" cy="162" r="8" fill="#5FAFCC"/>
  <circle cx="130" cy="162" r="8" fill="#6FBF85"/>
</svg>"""


def umbrella_svg() -> str:
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M 18 108 A 82 82 0 0 1 182 108 Z" fill="#E4574D" stroke="#B93E36" stroke-width="5"/>
  <path d="M 18 108 Q 44 88 70 108 Q 96 88 100 108 Z" fill="#FFF3A3" stroke="#B93E36" stroke-width="4"/>
  <path d="M 100 108 Q 122 88 148 108 Q 170 88 182 108 Z" fill="#5FAFCC" stroke="#B93E36" stroke-width="4"/>
  <line x1="100" y1="108" x2="100" y2="160" stroke="#8B5E3C" stroke-width="8" stroke-linecap="round"/>
  <path d="M 100 160 Q 100 182 78 182 Q 62 182 62 168" fill="none" stroke="#8B5E3C" stroke-width="8" stroke-linecap="round"/>
</svg>"""


def van_svg() -> str:
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M 16 148 L 16 92 L 108 92 L 108 62 L 156 62 L 184 108 L 184 148 Z"
        fill="#5FAFCC" stroke="#3C8AA6" stroke-width="5" stroke-linejoin="round"/>
  <rect x="30" y="72" width="60" height="0" fill="none"/>
  <rect x="118" y="74" width="34" height="26" rx="5" fill="#DFF3FB" stroke="#3C8AA6" stroke-width="4"/>
  <rect x="34" y="104" width="52" height="26" rx="5" fill="#DFF3FB" stroke="#3C8AA6" stroke-width="4"/>
  <circle cx="58" cy="152" r="22" fill="#3A3F47" stroke="#22262B" stroke-width="4"/>
  <circle cx="58" cy="152" r="9" fill="#C9CFD6"/>
  <circle cx="146" cy="152" r="22" fill="#3A3F47" stroke="#22262B" stroke-width="4"/>
  <circle cx="146" cy="152" r="9" fill="#C9CFD6"/>
</svg>"""


def xylophone_svg() -> str:
    bars = [
        ("#E4574D", 30, 150),
        ("#FF9F1C", 48, 138),
        ("#FFD54A", 66, 126),
        ("#6FBF85", 84, 114),
        ("#5FAFCC", 102, 102),
        ("#8E82D8", 120, 90),
    ]
    rects = "\n  ".join(
        f'<rect x="{(200 - width) / 2:.0f}" y="{y}" width="{width}" height="14" rx="7" '
        f'fill="{color}" stroke="#33383F" stroke-width="3"/>'
        for color, y, width in bars
    )
    return f"""<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  {rects}
  <line x1="150" y1="24" x2="168" y2="66" stroke="#8B5E3C" stroke-width="6" stroke-linecap="round"/>
  <circle cx="148" cy="20" r="10" fill="#8B5E3C"/>
  <line x1="176" y1="30" x2="186" y2="74" stroke="#8B5E3C" stroke-width="6" stroke-linecap="round"/>
  <circle cx="174" cy="26" r="10" fill="#8B5E3C"/>
</svg>"""


def zebra_svg() -> str:
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="zebraBody">
      <ellipse cx="98" cy="106" rx="62" ry="40"/>
    </clipPath>
  </defs>
  <rect x="44" y="140" width="14" height="42" rx="7" fill="#F7F7F7" stroke="#33383F" stroke-width="4"/>
  <rect x="74" y="140" width="14" height="42" rx="7" fill="#F7F7F7" stroke="#33383F" stroke-width="4"/>
  <rect x="112" y="140" width="14" height="42" rx="7" fill="#F7F7F7" stroke="#33383F" stroke-width="4"/>
  <rect x="142" y="140" width="14" height="42" rx="7" fill="#F7F7F7" stroke="#33383F" stroke-width="4"/>
  <ellipse cx="98" cy="106" rx="62" ry="40" fill="#F7F7F7" stroke="#33383F" stroke-width="5"/>
  <g clip-path="url(#zebraBody)" fill="#33383F">
    <rect x="56" y="60" width="12" height="96" transform="rotate(-8 62 108)"/>
    <rect x="82" y="60" width="12" height="96" transform="rotate(-8 88 108)"/>
    <rect x="108" y="60" width="12" height="96" transform="rotate(-8 114 108)"/>
    <rect x="134" y="60" width="12" height="96" transform="rotate(-8 140 108)"/>
  </g>
  <path d="M 158 96 Q 178 92 176 70" fill="none" stroke="#33383F" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="48" cy="62" rx="26" ry="22" fill="#F7F7F7" stroke="#33383F" stroke-width="5"/>
  <path d="M 30 46 L 26 24 L 44 38 Z" fill="#F7F7F7" stroke="#33383F" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 60 42 L 66 22 L 74 42 Z" fill="#33383F"/>
  <ellipse cx="30" cy="72" rx="12" ry="9" fill="#C9CFD6" stroke="#33383F" stroke-width="3"/>
  <circle cx="52" cy="56" r="5" fill="#33383F"/>
</svg>"""


WORD_IMAGES = {
    "word-ice-cream.svg": ice_cream_svg,
    "word-juice.svg": juice_svg,
    "word-queen.svg": queen_svg,
    "word-umbrella.svg": umbrella_svg,
    "word-van.svg": van_svg,
    "word-xylophone.svg": xylophone_svg,
    "word-zebra.svg": zebra_svg,
}


def main():
    written = 0

    for letter in string.ascii_lowercase:
        for upper in (True, False):
            name = f"{'upper' if upper else 'lower'}-{letter}.svg"
            (OUTPUT_DIR / name).write_text(letter_card_svg(letter, upper), encoding="utf-8")
            written += 1
        (OUTPUT_DIR / f"pair-{letter}.svg").write_text(paired_letter_card_svg(letter), encoding="utf-8")
        written += 1

    for name, builder in WORD_IMAGES.items():
        (OUTPUT_DIR / name).write_text(builder(), encoding="utf-8")
        written += 1

    print(f"Generated {written} SVG files in {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
