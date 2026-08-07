#!/usr/bin/env python3
"""
S1 Things Theme Image Generator
================================

This script generates SVG images for the S1 Things theme.
Images include: basketball, football, book, toy, chair, table
"""

import os
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "things"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def create_basketball_svg():
    """Create a basketball SVG"""
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="basketballGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FF8C00"/>
      <stop offset="100%" style="stop-color:#FF6600"/>
    </linearGradient>
  </defs>
  <!-- Background circle -->
  <circle cx="100" cy="100" r="90" fill="url(#basketballGrad)" stroke="#CC5500" stroke-width="3"/>
  <!-- Basketball lines -->
  <path d="M 100 10 Q 100 100, 100 190" stroke="#333" stroke-width="3" fill="none"/>
  <path d="M 10 100 Q 100 100, 190 100" stroke="#333" stroke-width="3" fill="none"/>
  <path d="M 25 50 Q 70 100, 25 150" stroke="#333" stroke-width="3" fill="none"/>
  <path d="M 175 50 Q 130 100, 175 150" stroke="#333" stroke-width="3" fill="none"/>
</svg>"""


def create_football_svg():
    """Create a football/soccer ball SVG"""
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="footballGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FFFFFF"/>
      <stop offset="100%" style="stop-color:#E8E8E8"/>
    </linearGradient>
  </defs>
  <!-- Background circle -->
  <circle cx="100" cy="100" r="90" fill="url(#footballGrad)" stroke="#333" stroke-width="2"/>
  <!-- Pentagon patterns -->
  <polygon points="100,50 130,70 120,100 80,100 70,70" fill="#333"/>
  <polygon points="50,85 60,115 40,135 25,115 35,90" fill="#333"/>
  <polygon points="150,85 165,115 160,135 140,115 140,90" fill="#333"/>
  <polygon points="70,140 85,165 100,155 115,165 130,140" fill="#333"/>
</svg>"""


def create_book_svg():
    """Create a book SVG"""
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bookCover" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#3B82F6"/>
      <stop offset="100%" style="stop-color:#2563EB"/>
    </linearGradient>
  </defs>
  <!-- Book cover back -->
  <rect x="30" y="35" width="140" height="130" rx="5" fill="#1E40AF"/>
  <!-- Book pages -->
  <rect x="40" y="40" width="125" height="120" rx="3" fill="#FEF3C7"/>
  <line x1="50" y1="60" x2="150" y2="60" stroke="#D4A373" stroke-width="2"/>
  <line x1="50" y1="80" x2="150" y2="80" stroke="#D4A373" stroke-width="2"/>
  <line x1="50" y1="100" x2="150" y2="100" stroke="#D4A373" stroke-width="2"/>
  <line x1="50" y1="120" x2="130" y2="120" stroke="#D4A373" stroke-width="2"/>
  <line x1="50" y1="140" x2="120" y2="140" stroke="#D4A373" stroke-width="2"/>
  <!-- Book cover front -->
  <rect x="35" y="30" width="130" height="130" rx="5" fill="url(#bookCover)"/>
  <!-- Book spine -->
  <rect x="35" y="30" width="15" height="130" fill="#1E3A8A"/>
  <!-- Book title decoration -->
  <rect x="60" y="50" width="90" height="10" rx="2" fill="#FCD34D"/>
  <rect x="70" y="70" width="70" height="6" rx="2" fill="#FBBF24"/>
  <circle cx="100" cy="110" r="25" fill="#FBBF24" opacity="0.3"/>
  <text x="100" y="118" font-family="Arial" font-size="24" fill="white" text-anchor="middle">📖</text>
</svg>"""


def create_toy_svg():
    """Create a toy (teddy bear) SVG"""
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bearGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#D4A574"/>
      <stop offset="100%" style="stop-color:#B8956C"/>
    </linearGradient>
  </defs>
  <!-- Ears -->
  <circle cx="55" cy="50" r="25" fill="url(#bearGrad)" stroke="#8B6914" stroke-width="2"/>
  <circle cx="55" cy="50" r="12" fill="#E8C9A0"/>
  <circle cx="145" cy="50" r="25" fill="url(#bearGrad)" stroke="#8B6914" stroke-width="2"/>
  <circle cx="145" cy="50" r="12" fill="#E8C9A0"/>
  <!-- Head -->
  <circle cx="100" cy="85" r="55" fill="url(#bearGrad)" stroke="#8B6914" stroke-width="2"/>
  <!-- Muzzle -->
  <ellipse cx="100" cy="100" rx="25" ry="20" fill="#E8C9A0"/>
  <!-- Eyes -->
  <circle cx="80" cy="75" r="8" fill="#333"/>
  <circle cx="82" cy="73" r="3" fill="white"/>
  <circle cx="120" cy="75" r="8" fill="#333"/>
  <circle cx="122" cy="73" r="3" fill="white"/>
  <!-- Nose -->
  <ellipse cx="100" cy="92" rx="8" ry="6" fill="#333"/>
  <!-- Mouth -->
  <path d="M 92 105 Q 100 115, 108 105" stroke="#333" stroke-width="2" fill="none"/>
  <!-- Body -->
  <ellipse cx="100" cy="160" rx="45" ry="35" fill="url(#bearGrad)" stroke="#8B6914" stroke-width="2"/>
  <!-- Tummy -->
  <ellipse cx="100" cy="160" rx="25" ry="20" fill="#E8C9A0"/>
  <!-- Bow -->
  <circle cx="100" cy="130" r="8" fill="#EF4444"/>
  <path d="M 80 130 Q 90 125, 92 130 Q 90 135, 80 130" fill="#EF4444"/>
  <path d="M 120 130 Q 110 125, 108 130 Q 110 135, 120 130" fill="#EF4444"/>
</svg>"""


def create_chair_svg():
    """Create a chair SVG"""
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="chairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8B4513"/>
      <stop offset="100%" style="stop-color:#654321"/>
    </linearGradient>
    <linearGradient id="seatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#EF4444"/>
      <stop offset="100%" style="stop-color:#DC2626"/>
    </linearGradient>
  </defs>
  <!-- Back legs -->
  <rect x="45" y="50" width="12" height="140" rx="3" fill="url(#chairGrad)"/>
  <rect x="143" y="50" width="12" height="140" rx="3" fill="url(#chairGrad)"/>
  <!-- Backrest -->
  <rect x="40" y="20" width="120" height="90" rx="8" fill="url(#chairGrad)"/>
  <rect x="50" y="30" width="100" height="70" rx="5" fill="url(#seatGrad)"/>
  <!-- Seat -->
  <rect x="35" y="105" width="130" height="25" rx="5" fill="url(#chairGrad)"/>
  <rect x="40" y="107" width="120" height="18" rx="4" fill="url(#seatGrad)"/>
  <!-- Front legs -->
  <rect x="45" y="125" width="12" height="65" rx="3" fill="url(#chairGrad)"/>
  <rect x="143" y="125" width="12" height="65" rx="3" fill="url(#chairGrad)"/>
</svg>"""


def create_table_svg():
    """Create a table SVG"""
    return """<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="tableTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#D4A574"/>
      <stop offset="100%" style="stop-color:#B8956C"/>
    </linearGradient>
    <linearGradient id="tableLegGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#8B4513"/>
      <stop offset="100%" style="stop-color:#654321"/>
    </linearGradient>
  </defs>
  <!-- Table top (3D perspective) -->
  <polygon points="20,80 100,60 180,80 100,100" fill="url(#tableTopGrad)" stroke="#6B4423" stroke-width="2"/>
  <!-- Table top edge -->
  <polygon points="20,80 20,90 100,110 100,100" fill="#A0785C" stroke="#6B4423" stroke-width="1"/>
  <polygon points="180,80 180,90 100,110 100,100" fill="#C4A882" stroke="#6B4423" stroke-width="1"/>
  <!-- Table legs -->
  <rect x="30" y="85" width="12" height="100" rx="2" fill="url(#tableLegGrad)"/>
  <rect x="158" y="85" width="12" height="100" rx="2" fill="url(#tableLegGrad)"/>
  <!-- Back legs (partially visible) -->
  <rect x="60" y="65" width="10" height="90" rx="2" fill="#8B6914" opacity="0.7"/>
  <rect x="130" y="65" width="10" height="90" rx="2" fill="#8B6914" opacity="0.7"/>
  <!-- Decorative items on table -->
  <ellipse cx="80" cy="75" rx="15" ry="8" fill="#60A5FA" opacity="0.6"/>
  <ellipse cx="120" cy="78" rx="12" ry="6" fill="#34D399" opacity="0.6"/>
</svg>"""


IMAGES = {
    "basketball.svg": create_basketball_svg,
    "football.svg": create_football_svg,
    "book.svg": create_book_svg,
    "toy.svg": create_toy_svg,
    "chair.svg": create_chair_svg,
    "table.svg": create_table_svg,
}


def generate_images():
    print(f"Generating {len(IMAGES)} images for S1 Things...")
    for filename, create_func in IMAGES.items():
        filepath = OUTPUT_DIR / filename
        svg_content = create_func()
        with open(filepath, "w") as f:
            f.write(svg_content)
        print(f"  ✓ Generated {filename}")
    print(f"\nDone! Images saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    generate_images()
