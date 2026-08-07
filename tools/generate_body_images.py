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

# Common styles
SKIN_COLOR = "#F5CBA7"
SKIN_SHADOW = "#E0A677" 
OUTLINE = "#4A4A4A"
HIGHLIGHT = "#FFD700" # Gold for arrows/circles

SVG_TEMPLATES = {
    "head.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="2" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.2"/>
    </filter>
  </defs>
  <!-- Hair Back -->
  <path d="M50 80 Q100 20 150 80 L160 140 Q100 160 40 140 Z" fill="#5D4037" />
  <!-- Ears -->
  <circle cx="45" cy="110" r="12" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="3"/>
  <circle cx="155" cy="110" r="12" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="3"/>
  <!-- Face Shape -->
  <path d="M50 70 Q100 70 150 70 Q160 100 160 120 Q160 170 100 180 Q40 170 40 120 Q40 100 50 70 Z" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="3"/>
  <!-- Hair Bangs -->
  <path d="M40 80 C40 40 80 40 100 50 C120 40 160 40 160 80 C140 60 120 70 100 70 C80 70 60 60 40 80" fill="#5D4037" />
  <!-- Eyes -->
  <g transform="translate(0, 5)">
      <ellipse cx="75" cy="110" rx="10" ry="12" fill="white" stroke="{OUTLINE}" stroke-width="2"/>
      <circle cx="75" cy="110" r="5" fill="#333"/>
      <ellipse cx="125" cy="110" rx="10" ry="12" fill="white" stroke="{OUTLINE}" stroke-width="2"/>
      <circle cx="125" cy="110" r="5" fill="#333"/>
  </g>
  <!-- Nose -->
  <path d="M100 125 Q95 135 105 135" fill="none" stroke="{SKIN_SHADOW}" stroke-width="3" stroke-linecap="round"/>
  <!-- Mouth -->
  <path d="M85 150 Q100 160 115 150" fill="none" stroke="#D32F2F" stroke-width="3" stroke-linecap="round"/>
</svg>''',

    "eye.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <path d="M30 100 Q100 40 170 100 Q100 160 30 100 Z" fill="white" stroke="{OUTLINE}" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="100" cy="100" r="35" fill="#64B5F6" />
  <circle cx="100" cy="100" r="15" fill="#212121" />
  <circle cx="110" cy="90" r="8" fill="white" opacity="0.8"/>
  <!-- Eyelashes -->
  <path d="M40 80 L30 60 M70 60 L65 40 M100 55 L100 35 M130 60 L135 40 M160 80 L170 60" stroke="{OUTLINE}" stroke-width="4" stroke-linecap="round"/>
</svg>''',

    "ear.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <path d="M70 40 Q40 40 40 100 Q40 150 70 170 Q100 180 120 160 L120 50 Q100 30 70 40" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="5"/>
  <path d="M70 70 Q60 80 60 100 Q60 120 70 130 M70 70 C90 70 90 90 80 110" fill="none" stroke="{SKIN_SHADOW}" stroke-width="4" stroke-linecap="round"/>
</svg>''',

    "nose.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <path d="M80 50 Q70 100 60 130 Q60 160 100 160 Q140 160 140 130 Q130 100 120 50" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="4"/>
  <path d="M80 135 C80 135 90 145 100 145 C110 145 120 135 120 135" fill="none" stroke="{SKIN_SHADOW}" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="85" cy="135" rx="8" ry="6" fill="{SKIN_SHADOW}" opacity="0.4"/>
  <ellipse cx="115" cy="135" rx="8" ry="6" fill="{SKIN_SHADOW}" opacity="0.4"/>
</svg>''',

    "mouth.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <path d="M40 100 Q100 50 160 100 Q100 100 40 100 Z" fill="#E57373" stroke="{OUTLINE}" stroke-width="3"/> 
  <path d="M40 100 Q100 160 160 100 Q100 130 40 100 Z" fill="#EF5350" stroke="{OUTLINE}" stroke-width="3"/>
  <path d="M50 100 Q100 120 150 100" fill="none" stroke="white" stroke-width="4" opacity="0.3"/>
</svg>''',

    "neck.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <!-- Shoulders -->
  <path d="M20 160 Q50 140 80 140 L120 140 Q150 140 180 160 L180 200 L20 200 Z" fill="#90CAF9" stroke="{OUTLINE}" stroke-width="3"/>
  <!-- Neck -->
  <path d="M80 140 L80 90 Q100 90 120 90 L120 140" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="4"/>
  <!-- Head Chin -->
  <path d="M50 40 Q100 130 150 40" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="3" opacity="0.5"/>
  <!-- Highlight Arrow -->
  <path d="M150 115 L130 115 M140 105 L130 115 L140 125" stroke="{HIGHLIGHT}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>''',

    "shoulder.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <!-- Body -->
  <path d="M50 140 Q100 140 150 140 L160 180 L40 180 Z" fill="#E1F5FE" stroke="{OUTLINE}" stroke-width="2"/>
  <!-- Neck -->
  <path d="M85 140 L85 110 L115 110 L115 140" fill="#FFE0B2" stroke="{OUTLINE}" stroke-width="2"/>
  <!-- Shoulder focus -->
  <circle cx="150" cy="140" r="25" fill="none" stroke="{HIGHLIGHT}" stroke-width="5" stroke-dasharray="8 4"/>
  <path d="M20 160 Q40 140 70 140" fill="none" stroke="#B0BEC5" stroke-width="3"/> <!-- Left shoulder ghost -->
  <path d="M130 140 Q160 140 180 160" fill="none" stroke="{SKIN_COLOR}" stroke-width="12" stroke-linecap="round"/>
  <!-- Arrow -->
  <path d="M150 90 L150 120 M140 110 L150 120 L160 110" stroke="#FF5722" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>''',

    "arm.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <!-- Sleeve -->
  <path d="M40 60 L80 40 L100 80 L60 100" fill="#64B5F6" stroke="{OUTLINE}" stroke-width="3"/>
  <!-- Arm -->
  <path d="M60 100 C60 100 50 150 70 160 C90 170 140 120 160 100 L170 110 L180 90 L160 80 C140 60 100 80 100 80" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="4"/>
  <!-- Hand details -->
  <circle cx="175" cy="95" r="10" fill="{SKIN_COLOR}"/>
</svg>''',

    "hand.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <g transform="translate(40, 40) scale(0.6)">
    <!-- Palm -->
    <rect x="50" y="80" width="100" height="100" rx="20" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="5"/>
    <!-- Fingers -->
    <path d="M50 90 L50 40 Q62 20 74 40 L74 80" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="5"/>
    <path d="M76 80 L76 20 Q88 0 100 20 L100 80" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="5"/>
    <path d="M102 80 L102 25 Q114 5 126 25 L126 80" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="5"/>
    <path d="M128 80 L128 45 Q140 25 152 45 L152 90" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="5"/>
    <!-- Thumb -->
    <path d="M150 130 L190 100 Q200 110 180 140 L150 150" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="5"/>
  </g>
</svg>''',

    "leg.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <!-- Shorts -->
  <path d="M60 20 L140 20 L130 80 L70 80 Z" fill="#4DB6AC" stroke="{OUTLINE}" stroke-width="3"/>
  <!-- Leg -->
  <path d="M75 80 L80 160 L70 180 L130 180 L120 160 L125 80" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="4"/>
  <!-- Knee detail -->
  <path d="M90 120 Q100 125 110 120" fill="none" stroke="{SKIN_SHADOW}" stroke-width="2"/>
  <!-- Foot/Shoe -->
  <path d="M70 180 L70 190 Q70 200 90 200 L140 200 Q150 190 140 180 L130 180" fill="#FF7043" stroke="{OUTLINE}" stroke-width="3"/>
</svg>''',

    "knee.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <!-- Thigh -->
  <path d="M50 40 L100 100 L140 80 L80 20" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="4"/>
  <!-- Shin -->
  <path d="M100 100 L100 180 L140 180 L140 100" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="4"/>
  <!-- Knee cap -->
  <circle cx="120" cy="100" r="15" fill="none" stroke="{SKIN_SHADOW}" stroke-width="2"/>
  <!-- Highlight -->
  <circle cx="120" cy="100" r="25" fill="none" stroke="{HIGHLIGHT}" stroke-width="4" stroke-dasharray="5,5"/>
  <path d="M160 80 L145 95 L155 105" stroke="{HIGHLIGHT}" stroke-width="4" fill="none"/>
</svg>''',

    "foot.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <path d="M60 50 L80 120 Q80 150 60 160 L140 160 Q160 160 160 140 Q160 120 140 120 L100 110 L90 50" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="4"/>
  <!-- Ankle bone -->
  <circle cx="90" cy="130" r="8" fill="none" stroke="{SKIN_SHADOW}" stroke-width="2"/>
</svg>''',

    "toe.svg": f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <!-- Foot Shape (Top Down) -->
  <path d="M80 180 L80 100 Q80 80 60 60 L110 50 Q140 60 140 100 L140 180" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="4"/>
  <!-- Big Toe -->
  <ellipse cx="90" cy="55" rx="15" ry="20" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="3"/>
  <path d="M85 50 Q90 45 95 50" fill="none" stroke="{SKIN_SHADOW}" stroke-width="1"/>
  <!-- Other Toes -->
  <circle cx="115" cy="58" r="10" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="3"/>
  <circle cx="130" cy="65" r="8" fill="{SKIN_COLOR}" stroke="{OUTLINE}" stroke-width="3"/>
  <!-- Highlight Circle -->
  <circle cx="90" cy="55" r="30" fill="none" stroke="{HIGHLIGHT}" stroke-width="4" stroke-dasharray="5 5"/>
</svg>'''
}

def create_svg(filename, content):
    filepath = OUTPUT_DIR / filename
    with open(filepath, "w") as f:
        f.write(content)
    print(f"Generated {filename}")

def generate_images():
    print(f"Generating {len(SVG_TEMPLATES)} images for S1 Body...")
    for filename, content in SVG_TEMPLATES.items():
        create_svg(filename, content)
    print("\nDone! Images saved to:")
    print(str(OUTPUT_DIR))

if __name__ == "__main__":
    generate_images()
