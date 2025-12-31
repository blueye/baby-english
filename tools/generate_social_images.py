#!/usr/bin/env python3
"""
S1 Social Theme Image Generator
================================

This script generates placeholder SVG images for the S1 Social theme.
"""

import os
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "social"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

IMAGES = {
    "hello.svg": {"color": "#4ADE80", "text": "👋 Hello", "emoji": "👋"},  # Green
    "goodbye.svg": {"color": "#F87171", "text": "👋 Goodbye", "emoji": "👋"},  # Red
    "please.svg": {"color": "#60A5FA", "text": "🙏 Please", "emoji": "🙏"},  # Blue
    "thank-you.svg": {
        "color": "#F472B6",  # Pink
        "text": "🎁 Thank You",
        "emoji": "🎁",
    },
    "sorry.svg": {"color": "#A78BFA", "text": "😔 Sorry", "emoji": "😔"},  # Purple
}


def create_svg(filename, config):
    svg_content = f"""<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="200" rx="20" fill="{config['color']}" />
  <text x="100" y="100" font-family="Arial, sans-serif" font-size="40" fill="white" text-anchor="middle" dominant-baseline="middle">
    {config['emoji']}
  </text>
  <text x="100" y="150" font-family="Arial, sans-serif" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle">
    {config['text'].split(' ')[1] if ' ' in config['text'] else config['text']}
  </text>
</svg>"""

    filepath = OUTPUT_DIR / filename
    with open(filepath, "w") as f:
        f.write(svg_content)
    print(f"Generated {filename}")


def generate_images():
    print(f"Generating {len(IMAGES)} images for S1 Social...")
    for filename, config in IMAGES.items():
        create_svg(filename, config)
    print("\nDone! Images saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    generate_images()
