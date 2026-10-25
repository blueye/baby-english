#!/usr/bin/env python3
"""
S1 Seasons Theme Image Generator
=================================

Crops the word pictures of the Seasons unit (story book "It's Fun") out of a
photo of the textbook flashcard sheet, so the lesson shows the exact pictures
the child saw in class. The two train cards on the sheet carry no word and are
skipped.

Usage:
    python3 tools/generate_seasons_images.py <flashcard-photo.jpg>

The photo is the 3 x 4 flashcard sheet shot sideways (1206 x 1542, words
reading top to bottom). The crop boxes below are in the coordinates of the
photo after rotating it upright, and cover only the picture area of each card,
not the printed word, so the pictures can be used as answer options. The left
column is cut off by the photo edge, so its boxes start at the edge.
"""

import sys
from pathlib import Path

from PIL import Image

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "seasons"

EXPECTED_SIZE = (1542, 1206)

# (left, top, right, bottom) of each card's picture area in the upright photo
CROP_BOXES = {
    "spring": (36, 3, 321, 268),
    "flowers": (356, 3, 704, 268),
    "summer": (742, 3, 1100, 268),
    "stream": (1137, 3, 1493, 268),
    "fish": (36, 416, 321, 677),
    "fall": (356, 416, 704, 677),
    "leaves": (742, 416, 1100, 677),
    "winter": (1137, 416, 1493, 677),
    "snow": (36, 826, 321, 1089),
    "crying": (356, 826, 704, 1089),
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
