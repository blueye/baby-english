#!/usr/bin/env python3
"""
S1 Habit Theme Image Generator
===============================

Crops the word pictures of the Habit unit (story book "Go to the Toilet")
out of a photo of the textbook flashcard sheet, so the lesson shows the exact
pictures the child saw in class.

The one exception is smiling: its textbook card is a smiling poo, too easy to
confuse with poo, so smiling.svg is the laughing little bear from the story
animation (drawn with src/components/story/Bear.tsx) instead of a crop.

Usage:
    python3 tools/generate_habit_images.py <flashcard-photo.jpg>

The photo is the 3 x 4 flashcard sheet shot sideways (1206 x 1552, words
reading top to bottom). The crop boxes below are in the coordinates of the
photo after rotating it upright, and cover only the picture area of each card,
not the printed word, so the pictures can be used as answer options.
"""

import sys
from pathlib import Path

from PIL import Image

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "habit"

EXPECTED_SIZE = (1552, 1206)

# (left, top, right, bottom) of each card's picture area in the upright photo
CROP_BOXES = {
    "playing": (97, 5, 370, 272),
    "poo": (410, 10, 755, 272),
    "toilet": (795, 10, 1138, 272),
    "drawing": (1178, 10, 1518, 270),
    "slippers": (95, 425, 375, 680),
    "driving": (412, 428, 755, 680),
    "mirror": (797, 428, 1138, 685),
    "reading": (1178, 425, 1518, 680),
    "potty": (90, 830, 378, 1085),
}

# Shrinks every box so the blue card frame and rounded corners stay out
INSET = 14

# Static render of the story bear: happy eyes, big smile, both arms up
SMILING_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><rect width="400" height="300" fill="#FFFFFF"></rect><circle cx="200" cy="150" r="118" fill="#FFF1B8"></circle><g transform="translate(200 335) scale(1.12)"><g><g><ellipse cx="-26" cy="-24" rx="22" ry="24" fill="#6B3F20"></ellipse><ellipse cx="26" cy="-24" rx="22" ry="24" fill="#6B3F20"></ellipse><ellipse cx="-28" cy="-5" rx="24" ry="9" fill="#55311A"></ellipse><ellipse cx="28" cy="-5" rx="24" ry="9" fill="#55311A"></ellipse></g><g><ellipse cx="0" cy="-80" rx="56" ry="60" fill="#7B4A28"></ellipse><ellipse cx="0" cy="-74" rx="36" ry="40" fill="#9A6539"></ellipse></g><g><g transform="rotate(140 -46 -118)"><ellipse cx="-46" cy="-88" rx="15" ry="34" fill="#6B3F20"></ellipse></g><g transform="rotate(-140 46 -118)"><ellipse cx="46" cy="-88" rx="15" ry="34" fill="#6B3F20"></ellipse></g><g><circle cx="-40" cy="-213" r="18" fill="#7B4A28"></circle><circle cx="40" cy="-213" r="18" fill="#7B4A28"></circle><circle cx="-40" cy="-211" r="10" fill="#B8895C"></circle><circle cx="40" cy="-211" r="10" fill="#B8895C"></circle><circle cx="0" cy="-170" r="54" fill="#7B4A28"></circle><ellipse cx="-34" cy="-154" rx="8" ry="5" fill="#E58A7A" opacity="0.35"></ellipse><ellipse cx="34" cy="-154" rx="8" ry="5" fill="#E58A7A" opacity="0.35"></ellipse><path d="M -27 -176 Q -20 -185 -13 -176 M 13 -176 Q 20 -185 27 -176" stroke="#2A1A12" stroke-width="3.5" stroke-linecap="round" fill="none"></path><ellipse cx="0" cy="-150" rx="26" ry="20" fill="#D3AA79"></ellipse><ellipse cx="0" cy="-160" rx="9.5" ry="6.5" fill="#2A1A12"></ellipse><ellipse cx="-3" cy="-162" rx="3" ry="1.5" fill="#FFFFFF" opacity="0.4"></ellipse><g><path d="M -16 -147 Q 0 -118 16 -147 Z" fill="#7A2E22"></path><ellipse cx="0" cy="-133" rx="7" ry="4" fill="#E07A6A"></ellipse></g></g></g></g></g><path transform="translate(62 70) scale(1.1)" d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16 Z" fill="#FFC94A"></path><path transform="translate(338 64) scale(0.9)" d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16 Z" fill="#FFC94A"></path><path transform="translate(350 206) scale(1.2)" d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16 Z" fill="#FFC94A"></path><path transform="translate(48 214) scale(0.8)" d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16 Z" fill="#FFC94A"></path></svg>"""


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

    (OUTPUT_DIR / "smiling.svg").write_text(SMILING_SVG)
    print("  ✓ smiling.svg (story bear)")

    print(f"\nDone! {len(CROP_BOXES) + 1} images saved to {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
