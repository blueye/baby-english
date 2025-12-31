#!/usr/bin/env python3
"""
S1 Body Theme Image Generator
================================

This script generates placeholder SVG images for the S1 Body theme.
"""

import os
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "body"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

IMAGES = {
    "head.svg": {
        "color": "#FCA5A5", # Red-300
        "text": "Head",
        "emoji": "👦"
    },
    "hand.svg": {
        "color": "#FDBA74", # Orange-300
        "text": "Hand",
        "emoji": "✋"
    },
    "foot.svg": {
        "color": "#FCD34D", # Yellow-300
        "text": "Foot",
        "emoji": "🦶"
    },
    "eye.svg": {
        "color": "#86EFAC", # Green-300
        "text": "Eye",
        "emoji": "👁️"
    },
    "ear.svg": {
        "color": "#93C5FD", # Blue-300
        "text": "Ear",
        "emoji": "👂"
    },
    "mouth.svg": {
        "color": "#F9A8D4", # Pink-300
        "text": "Mouth",
        "emoji": "👄"
    },
    "arm.svg": {
        "color": "#C4B5FD", # Purple-300
        "text": "Arm",
        "emoji": "💪"
    },
    "shoulder.svg": {
        "color": "#A5B4FC", # Indigo-300
        "text": "Shoulder",
        "emoji": "🤷"
    },
    "leg.svg": {
        "color": "#6EE7B7", # Emerald-300
        "text": "Leg",
        "emoji": "🦵"
    }
}

def create_svg(filename, config):
    svg_content = f'''<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="200" rx="20" fill="{config['color']}" />
  <text x="100" y="100" font-family="Arial, sans-serif" font-size="80" fill="white" text-anchor="middle" dominant-baseline="middle">
    {config['emoji']}
  </text>
  <text x="100" y="160" font-family="Arial, sans-serif" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">
    {config['text']}
  </text>
</svg>'''
    
    filepath = OUTPUT_DIR / filename
    with open(filepath, "w") as f:
        f.write(svg_content)
    print(f"Generated {filename}")

def generate_images():
    print(f"Generating {len(IMAGES)} images for S1 Body...")
    for filename, config in IMAGES.items():
        create_svg(filename, config)
    print("\nDone! Images saved to:")
    print(str(OUTPUT_DIR))

if __name__ == "__main__":
    generate_images()
