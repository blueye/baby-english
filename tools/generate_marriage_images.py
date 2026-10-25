#!/usr/bin/env python3
"""
S1 Marriage Theme Image Generator
==================================

Crops the word pictures of the Marriage unit (story book "Marry Me", units 1-4
revision) out of a photo of the textbook flashcard sheet, so the lesson shows
the exact pictures the child saw in class. The two train cards on the sheet
carry no word and are skipped.

Usage:
    python3 tools/generate_marriage_images.py <flashcard-photo.jpg>

The photo is the 3 x 4 flashcard sheet shot sideways (1206 x 1552, words
reading top to bottom). The crop boxes below are in the coordinates of the
photo after rotating it upright, and cover only the picture area of each card,
not the printed word, so the pictures can be used as answer options. The sheet
is slightly skewed, so the left edge moves right a little from row to row.
"""

import sys
from pathlib import Path

from PIL import Image

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "marriage"

EXPECTED_SIZE = (1552, 1206)

# (left, top, right, bottom) of each card's picture area in the upright photo
CROP_BOXES = {
    "love": (77, 32, 390, 286),
    "marry": (430, 31, 760, 286),
    "teddy-bear": (801, 34, 1130, 286),
    "voice": (1170, 36, 1495, 282),
    "shout": (80, 435, 393, 681),
    "talk": (434, 434, 761, 682),
    "throw": (802, 434, 1129, 681),
    "milk": (1169, 434, 1495, 680),
    "ring": (84, 827, 396, 1071),
    "veil": (436, 828, 762, 1073),
}

# Shrinks every box so the blue card frame and rounded corners stay out
INSET = 14


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)

    photo = Image.open(sys.argv[1]).rotate(90, expand=True).convert("RGB")
    if photo.size != EXPECTED_SIZE:
        sys.exit(f"Unexpected photo size {photo.size}, crop boxes assume {EXPECTED_SIZE}")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for word, (left, top, right, bottom) in CROP_BOXES.items():
        picture = photo.crop((left + INSET, top + INSET, right - INSET, bottom - INSET))
        picture.save(OUTPUT_DIR / f"{word}.jpg", quality=86, optimize=True)
        print(f"  ✓ {word}.jpg {picture.size}")

    print(f"\nDone! {len(CROP_BOXES)} images saved to {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
