#!/usr/bin/env python3
"""
S1 Body Theme Sticker Generator
================================

This script generates placeholder SVG stickers for the S1 Body theme.
"""

import os
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "stickers"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

STICKERS = {
    "head.svg": {
        "color": "#FCA5A5", # Red-300
        "text": "👦",
        "label": "Head"
    },
    "mouth.svg": {
        "color": "#F9A8D4", # Pink-300
        "text": "👄",
        "label": "Mouth"
    },
    "leg.svg": {
        "color": "#6EE7B7", # Emerald-300
        "text": "🦵",
        "label": "Leg"
    }
}

def create_sticker_svg(filename, config):
    svg_content = f'''<svg width="150" height="150" viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="75" cy="75" r="70" fill="{config['color']}" stroke="white" stroke-width="5" />
  <text x="75" y="70" font-family="Arial, sans-serif" font-size="60" fill="white" text-anchor="middle" dominant-baseline="middle">
    {config['text']}
  </text>
  <text x="75" y="110" font-family="Arial, sans-serif" font-size="20" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">
    {config['label']}
  </text>
</svg>'''
    
    filepath = OUTPUT_DIR / filename
    with open(filepath, "w") as f:
        f.write(svg_content)
    print(f"Generated {filename}")

def generate_stickers():
    print(f"Generating {len(STICKERS)} stickers for S1 Body...")
    for filename, config in STICKERS.items():
        create_sticker_svg(filename, config)
    print("\nDone! Stickers saved to:")
    print(str(OUTPUT_DIR))

if __name__ == "__main__":
    generate_stickers()
