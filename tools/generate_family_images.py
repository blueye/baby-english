#!/usr/bin/env python3
"""
S1 Family Theme Image Generator
================================

This script generates cartoon-style SVG images for the S1 Family theme.
Uses friendly, child-appropriate character illustrations.
"""

import os
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "images" / "family"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# SVG templates for each family member
IMAGES = {
    "mom.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <!-- Mom illustration - friendly woman with warm colors -->
  <defs>
    <radialGradient id="skinGradient" cx="50%" cy="40%">
      <stop offset="0%" style="stop-color:#ffe4c4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#f5d0b0;stop-opacity:1" />
    </radialGradient>
    <linearGradient id="hairGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#5c4033;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#3d2817;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="dressGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#f472b6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#db2777;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Shadow -->
  <ellipse cx="100" cy="190" rx="40" ry="8" fill="#000" opacity="0.1"/>
  
  <!-- Body/Dress -->
  <path d="M 60 130 Q 55 160 60 185 L 140 185 Q 145 160 140 130 Q 120 115 100 115 Q 80 115 60 130" fill="url(#dressGradient)"/>
  
  <!-- Neck -->
  <rect x="90" y="95" width="20" height="25" fill="url(#skinGradient)"/>
  
  <!-- Head -->
  <ellipse cx="100" cy="65" rx="38" ry="42" fill="url(#skinGradient)"/>
  
  <!-- Hair - long wavy -->
  <path d="M 62 55 Q 55 30 70 20 Q 100 5 130 20 Q 145 30 138 55 L 145 90 Q 150 120 140 140 L 138 100 Q 140 70 138 55" fill="url(#hairGradient)"/>
  <path d="M 62 55 L 55 90 Q 50 120 60 140 L 62 100 Q 60 70 62 55" fill="url(#hairGradient)"/>
  <ellipse cx="100" cy="25" rx="35" ry="18" fill="url(#hairGradient)"/>
  
  <!-- Bangs -->
  <path d="M 65 45 Q 75 35 85 42 Q 95 32 105 40 Q 115 32 125 42 Q 135 35 140 50 Q 130 55 120 50 Q 110 58 100 52 Q 90 58 80 50 Q 70 55 65 45" fill="url(#hairGradient)"/>
  
  <!-- Eyes -->
  <ellipse cx="82" cy="65" rx="8" ry="10" fill="#fff"/>
  <ellipse cx="118" cy="65" rx="8" ry="10" fill="#fff"/>
  <circle cx="84" cy="67" r="5" fill="#4a3728"/>
  <circle cx="120" cy="67" r="5" fill="#4a3728"/>
  <circle cx="85" cy="65" r="2" fill="#fff"/>
  <circle cx="121" cy="65" r="2" fill="#fff"/>
  
  <!-- Eyebrows -->
  <path d="M 73 55 Q 82 52 90 55" stroke="#5c4033" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M 110 55 Q 118 52 127 55" stroke="#5c4033" stroke-width="2" fill="none" stroke-linecap="round"/>
  
  <!-- Eyelashes -->
  <path d="M 74 60 L 72 58" stroke="#3d2817" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M 90 60 L 92 58" stroke="#3d2817" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M 110 60 L 108 58" stroke="#3d2817" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M 126 60 L 128 58" stroke="#3d2817" stroke-width="1.5" stroke-linecap="round"/>
  
  <!-- Nose -->
  <path d="M 100 70 Q 97 78 100 82 Q 103 78 100 70" fill="#e8c4a8" stroke="#ddb896" stroke-width="0.5"/>
  
  <!-- Smile -->
  <path d="M 85 88 Q 100 100 115 88" stroke="#c0392b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  
  <!-- Blush -->
  <ellipse cx="70" cy="80" rx="8" ry="5" fill="#ffb6c1" opacity="0.5"/>
  <ellipse cx="130" cy="80" rx="8" ry="5" fill="#ffb6c1" opacity="0.5"/>
  
  <!-- Arms -->
  <ellipse cx="55" cy="145" rx="12" ry="25" fill="url(#skinGradient)"/>
  <ellipse cx="145" cy="145" rx="12" ry="25" fill="url(#skinGradient)"/>
  
  <!-- Hands -->
  <circle cx="55" cy="168" r="10" fill="url(#skinGradient)"/>
  <circle cx="145" cy="168" r="10" fill="url(#skinGradient)"/>
</svg>""",
    "dad.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <!-- Dad illustration - friendly man with warm colors -->
  <defs>
    <radialGradient id="skinGradientD" cx="50%" cy="40%">
      <stop offset="0%" style="stop-color:#ffe4c4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#dfc4a4;stop-opacity:1" />
    </radialGradient>
    <linearGradient id="hairGradientD" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#3d2817;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2a1a0f;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="shirtGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#60a5fa;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2563eb;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Shadow -->
  <ellipse cx="100" cy="190" rx="42" ry="8" fill="#000" opacity="0.1"/>
  
  <!-- Body/Shirt -->
  <path d="M 58 125 Q 50 155 55 185 L 145 185 Q 150 155 142 125 Q 120 110 100 110 Q 80 110 58 125" fill="url(#shirtGradient)"/>
  
  <!-- Collar -->
  <path d="M 85 115 L 100 135 L 115 115" stroke="#fff" stroke-width="3" fill="none"/>
  
  <!-- Neck -->
  <rect x="88" y="92" width="24" height="25" fill="url(#skinGradientD)"/>
  
  <!-- Head -->
  <ellipse cx="100" cy="60" rx="40" ry="45" fill="url(#skinGradientD)"/>
  
  <!-- Hair - short neat -->
  <path d="M 60 50 Q 55 25 75 15 Q 100 5 125 15 Q 145 25 140 50 Q 135 35 100 30 Q 65 35 60 50" fill="url(#hairGradientD)"/>
  <ellipse cx="100" cy="22" rx="32" ry="15" fill="url(#hairGradientD)"/>
  
  <!-- Ears -->
  <ellipse cx="58" cy="60" rx="8" ry="12" fill="url(#skinGradientD)"/>
  <ellipse cx="142" cy="60" rx="8" ry="12" fill="url(#skinGradientD)"/>
  
  <!-- Eyes -->
  <ellipse cx="82" cy="58" rx="9" ry="11" fill="#fff"/>
  <ellipse cx="118" cy="58" rx="9" ry="11" fill="#fff"/>
  <circle cx="84" cy="60" r="6" fill="#4a3728"/>
  <circle cx="120" cy="60" r="6" fill="#4a3728"/>
  <circle cx="86" cy="58" r="2.5" fill="#fff"/>
  <circle cx="122" cy="58" r="2.5" fill="#fff"/>
  
  <!-- Eyebrows (thicker) -->
  <path d="M 72 48 Q 82 44 92 48" stroke="#3d2817" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M 108 48 Q 118 44 128 48" stroke="#3d2817" stroke-width="3" fill="none" stroke-linecap="round"/>
  
  <!-- Nose -->
  <path d="M 100 62 Q 95 72 100 78 Q 105 72 100 62" fill="#dfc4a4" stroke="#d4b494" stroke-width="0.5"/>
  
  <!-- Smile -->
  <path d="M 82 88 Q 100 102 118 88" stroke="#c0392b" stroke-width="3" fill="none" stroke-linecap="round"/>
  
  <!-- Arms -->
  <ellipse cx="50" cy="145" rx="14" ry="28" fill="url(#shirtGradient)"/>
  <ellipse cx="150" cy="145" rx="14" ry="28" fill="url(#shirtGradient)"/>
  
  <!-- Hands -->
  <circle cx="50" cy="170" r="12" fill="url(#skinGradientD)"/>
  <circle cx="150" cy="170" r="12" fill="url(#skinGradientD)"/>
</svg>""",
    "brother.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <!-- Brother illustration - young boy -->
  <defs>
    <radialGradient id="skinGradientB" cx="50%" cy="40%">
      <stop offset="0%" style="stop-color:#ffe4c4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#f5d0b0;stop-opacity:1" />
    </radialGradient>
    <linearGradient id="hairGradientB" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#4a3728;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2a1a0f;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="tshirtGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#4ade80;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#22c55e;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Shadow -->
  <ellipse cx="100" cy="190" rx="35" ry="7" fill="#000" opacity="0.1"/>
  
  <!-- Body/T-shirt -->
  <path d="M 65 125 Q 58 155 62 185 L 138 185 Q 142 155 135 125 Q 118 112 100 112 Q 82 112 65 125" fill="url(#tshirtGradient)"/>
  
  <!-- Neck -->
  <rect x="90" y="95" width="20" height="22" fill="url(#skinGradientB)"/>
  
  <!-- Head (rounder, more childlike) -->
  <ellipse cx="100" cy="62" rx="38" ry="42" fill="url(#skinGradientB)"/>
  
  <!-- Hair - messy boy hair -->
  <path d="M 62 50 Q 55 25 75 18 Q 100 8 125 18 Q 145 25 138 50" fill="url(#hairGradientB)"/>
  <ellipse cx="100" cy="25" rx="35" ry="18" fill="url(#hairGradientB)"/>
  <!-- Messy spikes -->
  <path d="M 70 30 L 65 15 L 80 28" fill="url(#hairGradientB)"/>
  <path d="M 90 25 L 88 8 L 100 22" fill="url(#hairGradientB)"/>
  <path d="M 110 22 L 115 5 L 120 25" fill="url(#hairGradientB)"/>
  <path d="M 128 28 L 140 12 L 135 35" fill="url(#hairGradientB)"/>
  
  <!-- Ears -->
  <ellipse cx="60" cy="62" rx="7" ry="10" fill="url(#skinGradientB)"/>
  <ellipse cx="140" cy="62" rx="7" ry="10" fill="url(#skinGradientB)"/>
  
  <!-- Eyes (bigger, more expressive) -->
  <ellipse cx="82" cy="60" rx="10" ry="12" fill="#fff"/>
  <ellipse cx="118" cy="60" rx="10" ry="12" fill="#fff"/>
  <circle cx="84" cy="62" r="6" fill="#4a3728"/>
  <circle cx="120" cy="62" r="6" fill="#4a3728"/>
  <circle cx="86" cy="59" r="3" fill="#fff"/>
  <circle cx="122" cy="59" r="3" fill="#fff"/>
  
  <!-- Eyebrows -->
  <path d="M 72 50 Q 82 47 92 50" stroke="#4a3728" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M 108 50 Q 118 47 128 50" stroke="#4a3728" stroke-width="2" fill="none" stroke-linecap="round"/>
  
  <!-- Nose -->
  <ellipse cx="100" cy="72" rx="4" ry="5" fill="#e8c4a8"/>
  
  <!-- Big smile -->
  <path d="M 82 85 Q 100 100 118 85" stroke="#c0392b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  
  <!-- Freckles -->
  <circle cx="75" cy="75" r="2" fill="#daa520" opacity="0.4"/>
  <circle cx="80" cy="78" r="1.5" fill="#daa520" opacity="0.4"/>
  <circle cx="120" cy="78" r="1.5" fill="#daa520" opacity="0.4"/>
  <circle cx="125" cy="75" r="2" fill="#daa520" opacity="0.4"/>
  
  <!-- Arms -->
  <ellipse cx="58" cy="148" rx="12" ry="22" fill="url(#tshirtGradient)"/>
  <ellipse cx="142" cy="148" rx="12" ry="22" fill="url(#tshirtGradient)"/>
  
  <!-- Hands -->
  <circle cx="58" cy="168" r="10" fill="url(#skinGradientB)"/>
  <circle cx="142" cy="168" r="10" fill="url(#skinGradientB)"/>
</svg>""",
    "sister.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <!-- Sister illustration - young girl with pigtails -->
  <defs>
    <radialGradient id="skinGradientS" cx="50%" cy="40%">
      <stop offset="0%" style="stop-color:#ffe4c4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#f5d0b0;stop-opacity:1" />
    </radialGradient>
    <linearGradient id="hairGradientS" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#5c4033;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#3d2817;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="dressGradientS" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#fb923c;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#ea580c;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Shadow -->
  <ellipse cx="100" cy="190" rx="35" ry="7" fill="#000" opacity="0.1"/>
  
  <!-- Body/Dress -->
  <path d="M 65 120 Q 55 150 60 185 L 140 185 Q 145 150 135 120 Q 118 108 100 108 Q 82 108 65 120" fill="url(#dressGradientS)"/>
  
  <!-- Dress pattern -->
  <circle cx="80" cy="150" r="4" fill="#fff" opacity="0.3"/>
  <circle cx="100" cy="165" r="4" fill="#fff" opacity="0.3"/>
  <circle cx="120" cy="145" r="4" fill="#fff" opacity="0.3"/>
  
  <!-- Neck -->
  <rect x="90" y="92" width="20" height="20" fill="url(#skinGradientS)"/>
  
  <!-- Pigtails (drawn first) -->
  <ellipse cx="45" cy="55" rx="18" ry="25" fill="url(#hairGradientS)"/>
  <ellipse cx="155" cy="55" rx="18" ry="25" fill="url(#hairGradientS)"/>
  
  <!-- Hair ties -->
  <ellipse cx="55" cy="40" rx="6" ry="4" fill="#f472b6"/>
  <ellipse cx="145" cy="40" rx="6" ry="4" fill="#f472b6"/>
  
  <!-- Head -->
  <ellipse cx="100" cy="60" rx="36" ry="40" fill="url(#skinGradientS)"/>
  
  <!-- Hair covering top and sides of head -->
  <ellipse cx="100" cy="35" rx="38" ry="28" fill="url(#hairGradientS)"/>
  
  <!-- Bangs (wavy style covering forehead) -->
  <path d="M 62 40 Q 68 32 75 38 Q 82 32 89 38 Q 96 32 103 38 Q 110 32 117 38 Q 124 32 131 38 Q 137 32 138 42 L 138 50 Q 130 48 120 50 Q 110 46 100 50 Q 90 46 80 50 Q 70 48 62 50 Z" fill="url(#hairGradientS)"/>
  
  <!-- Eyes (big, cute) -->
  <ellipse cx="82" cy="58" rx="10" ry="12" fill="#fff"/>
  <ellipse cx="118" cy="58" rx="10" ry="12" fill="#fff"/>
  <circle cx="84" cy="60" r="6" fill="#4a3728"/>
  <circle cx="120" cy="60" r="6" fill="#4a3728"/>
  <circle cx="86" cy="57" r="3" fill="#fff"/>
  <circle cx="122" cy="57" r="3" fill="#fff"/>
  
  <!-- Eyelashes -->
  <path d="M 72 53 L 70 50" stroke="#3d2817" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M 76 51 L 75 48" stroke="#3d2817" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M 124 51 L 125 48" stroke="#3d2817" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M 128 53 L 130 50" stroke="#3d2817" stroke-width="1.5" stroke-linecap="round"/>
  
  <!-- Eyebrows -->
  <path d="M 72 48 Q 82 45 92 48" stroke="#5c4033" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M 108 48 Q 118 45 128 48" stroke="#5c4033" stroke-width="2" fill="none" stroke-linecap="round"/>
  
  <!-- Nose -->
  <ellipse cx="100" cy="70" rx="3" ry="4" fill="#e8c4a8"/>
  
  <!-- Smile -->
  <path d="M 85 82 Q 100 95 115 82" stroke="#c0392b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  
  <!-- Blush -->
  <ellipse cx="68" cy="72" rx="8" ry="5" fill="#ffb6c1" opacity="0.5"/>
  <ellipse cx="132" cy="72" rx="8" ry="5" fill="#ffb6c1" opacity="0.5"/>
  
  <!-- Arms -->
  <ellipse cx="55" cy="145" rx="11" ry="22" fill="url(#dressGradientS)"/>
  <ellipse cx="145" cy="145" rx="11" ry="22" fill="url(#dressGradientS)"/>
  
  <!-- Hands -->
  <circle cx="55" cy="165" r="9" fill="url(#skinGradientS)"/>
  <circle cx="145" cy="165" r="9" fill="url(#skinGradientS)"/>
</svg>""",
    "grandpa.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <!-- Grandpa illustration - friendly elderly man -->
  <defs>
    <radialGradient id="skinGradientGP" cx="50%" cy="40%">
      <stop offset="0%" style="stop-color:#ffe4c4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#e8c4a8;stop-opacity:1" />
    </radialGradient>
    <linearGradient id="sweaterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#a78bfa;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#7c3aed;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Shadow -->
  <ellipse cx="100" cy="190" rx="40" ry="8" fill="#000" opacity="0.1"/>
  
  <!-- Body/Sweater -->
  <path d="M 55 125 Q 48 155 52 185 L 148 185 Q 152 155 145 125 Q 122 110 100 110 Q 78 110 55 125" fill="url(#sweaterGradient)"/>
  
  <!-- Sweater pattern (argyle hint) -->
  <path d="M 80 140 L 90 155 L 100 140 L 110 155 L 120 140" stroke="#fff" stroke-width="2" fill="none" opacity="0.3"/>
  
  <!-- Neck -->
  <rect x="88" y="92" width="24" height="22" fill="url(#skinGradientGP)"/>
  
  <!-- Head -->
  <ellipse cx="100" cy="58" rx="42" ry="46" fill="url(#skinGradientGP)"/>
  
  <!-- Bald head with side hair -->
  <ellipse cx="100" cy="35" rx="35" ry="25" fill="url(#skinGradientGP)"/>
  <path d="M 58 55 Q 50 50 52 70 Q 55 85 60 75 Q 58 65 58 55" fill="#c0c0c0"/>
  <path d="M 142 55 Q 150 50 148 70 Q 145 85 140 75 Q 142 65 142 55" fill="#c0c0c0"/>
  
  <!-- Ears -->
  <ellipse cx="56" cy="60" rx="9" ry="14" fill="url(#skinGradientGP)"/>
  <ellipse cx="144" cy="60" rx="9" ry="14" fill="url(#skinGradientGP)"/>
  
  <!-- Glasses -->
  <circle cx="80" cy="58" r="16" stroke="#8b7355" stroke-width="3" fill="none"/>
  <circle cx="120" cy="58" r="16" stroke="#8b7355" stroke-width="3" fill="none"/>
  <line x1="96" y1="58" x2="104" y2="58" stroke="#8b7355" stroke-width="3"/>
  <line x1="64" y1="55" x2="56" y2="52" stroke="#8b7355" stroke-width="2"/>
  <line x1="136" y1="55" x2="144" y2="52" stroke="#8b7355" stroke-width="2"/>
  
  <!-- Eyes behind glasses -->
  <ellipse cx="80" cy="58" rx="6" ry="7" fill="#fff"/>
  <ellipse cx="120" cy="58" rx="6" ry="7" fill="#fff"/>
  <circle cx="81" cy="59" r="4" fill="#5c4033"/>
  <circle cx="121" cy="59" r="4" fill="#5c4033"/>
  <circle cx="82" cy="57" r="1.5" fill="#fff"/>
  <circle cx="122" cy="57" r="1.5" fill="#fff"/>
  
  <!-- Eyebrows (bushy) -->
  <path d="M 68 45 Q 80 40 92 46" stroke="#a0a0a0" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M 108 46 Q 120 40 132 45" stroke="#a0a0a0" stroke-width="4" fill="none" stroke-linecap="round"/>
  
  <!-- Nose -->
  <path d="M 100 62 Q 93 75 100 82 Q 107 75 100 62" fill="#e0b898"/>
  
  <!-- Mustache -->
  <path d="M 80 85 Q 90 92 100 88 Q 110 92 120 85" fill="#a0a0a0"/>
  
  <!-- Smile -->
  <path d="M 85 95 Q 100 105 115 95" stroke="#c0392b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  
  <!-- Wrinkles (subtle) -->
  <path d="M 65 48 Q 68 52 65 56" stroke="#d4b494" stroke-width="1" fill="none" opacity="0.5"/>
  <path d="M 135 48 Q 132 52 135 56" stroke="#d4b494" stroke-width="1" fill="none" opacity="0.5"/>
  
  <!-- Arms -->
  <ellipse cx="48" cy="148" rx="14" ry="26" fill="url(#sweaterGradient)"/>
  <ellipse cx="152" cy="148" rx="14" ry="26" fill="url(#sweaterGradient)"/>
  
  <!-- Hands -->
  <circle cx="48" cy="172" r="11" fill="url(#skinGradientGP)"/>
  <circle cx="152" cy="172" r="11" fill="url(#skinGradientGP)"/>
</svg>""",
    "grandma.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <!-- Grandma illustration - friendly elderly woman -->
  <defs>
    <radialGradient id="skinGradientGM" cx="50%" cy="40%">
      <stop offset="0%" style="stop-color:#ffe4c4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#e8c4a8;stop-opacity:1" />
    </radialGradient>
    <linearGradient id="cardiganGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#fbbf24;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#d97706;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Shadow -->
  <ellipse cx="100" cy="190" rx="38" ry="8" fill="#000" opacity="0.1"/>
  
  <!-- Body/Cardigan -->
  <path d="M 58 125 Q 50 155 55 185 L 145 185 Q 150 155 142 125 Q 122 110 100 110 Q 78 110 58 125" fill="url(#cardiganGradient)"/>
  
  <!-- Cardigan buttons -->
  <circle cx="100" cy="140" r="4" fill="#8b4513"/>
  <circle cx="100" cy="160" r="4" fill="#8b4513"/>
  
  <!-- Blouse collar -->
  <ellipse cx="100" cy="118" rx="15" ry="8" fill="#fff"/>
  
  <!-- Neck -->
  <rect x="88" y="92" width="24" height="22" fill="url(#skinGradientGM)"/>
  
  <!-- Head -->
  <ellipse cx="100" cy="58" rx="40" ry="44" fill="url(#skinGradientGM)"/>
  
  <!-- Hair - gray curly -->
  <ellipse cx="100" cy="35" rx="42" ry="30" fill="#d0d0d0"/>
  <!-- Curls -->
  <circle cx="62" cy="40" r="12" fill="#c0c0c0"/>
  <circle cx="80" cy="28" r="11" fill="#c8c8c8"/>
  <circle cx="100" cy="22" r="12" fill="#d0d0d0"/>
  <circle cx="120" cy="28" r="11" fill="#c8c8c8"/>
  <circle cx="138" cy="40" r="12" fill="#c0c0c0"/>
  <circle cx="55" cy="55" r="10" fill="#c0c0c0"/>
  <circle cx="145" cy="55" r="10" fill="#c0c0c0"/>
  
  <!-- Ears -->
  <ellipse cx="58" cy="60" rx="8" ry="12" fill="url(#skinGradientGM)"/>
  <ellipse cx="142" cy="60" rx="8" ry="12" fill="url(#skinGradientGM)"/>
  
  <!-- Earrings -->
  <circle cx="58" cy="72" r="4" fill="#ffd700"/>
  <circle cx="142" cy="72" r="4" fill="#ffd700"/>
  
  <!-- Glasses (cat-eye style) -->
  <path d="M 65 55 Q 65 48 75 48 L 90 48 Q 96 48 96 55 L 96 65 Q 96 72 90 72 L 75 72 Q 65 72 65 65 Z" stroke="#8b4513" stroke-width="2.5" fill="none"/>
  <path d="M 104 55 Q 104 48 110 48 L 125 48 Q 135 48 135 55 L 135 65 Q 135 72 125 72 L 110 72 Q 104 72 104 65 Z" stroke="#8b4513" stroke-width="2.5" fill="none"/>
  <line x1="96" y1="58" x2="104" y2="58" stroke="#8b4513" stroke-width="2.5"/>
  
  <!-- Eyes behind glasses -->
  <ellipse cx="80" cy="60" rx="6" ry="7" fill="#fff"/>
  <ellipse cx="120" cy="60" rx="6" ry="7" fill="#fff"/>
  <circle cx="81" cy="61" r="4" fill="#5c4033"/>
  <circle cx="121" cy="61" r="4" fill="#5c4033"/>
  <circle cx="82" cy="59" r="1.5" fill="#fff"/>
  <circle cx="122" cy="59" r="1.5" fill="#fff"/>
  
  <!-- Eyebrows -->
  <path d="M 70 46 Q 80 43 90 46" stroke="#a0a0a0" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M 110 46 Q 120 43 130 46" stroke="#a0a0a0" stroke-width="2" fill="none" stroke-linecap="round"/>
  
  <!-- Nose -->
  <path d="M 100 65 Q 95 75 100 80 Q 105 75 100 65" fill="#e0b898"/>
  
  <!-- Warm smile -->
  <path d="M 82 88 Q 100 100 118 88" stroke="#c0392b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  
  <!-- Blush -->
  <ellipse cx="68" cy="78" rx="8" ry="5" fill="#ffb6c1" opacity="0.4"/>
  <ellipse cx="132" cy="78" rx="8" ry="5" fill="#ffb6c1" opacity="0.4"/>
  
  <!-- Wrinkles (subtle, kind) -->
  <path d="M 70 85 Q 72 88 70 91" stroke="#d4b494" stroke-width="0.8" fill="none" opacity="0.4"/>
  <path d="M 130 85 Q 128 88 130 91" stroke="#d4b494" stroke-width="0.8" fill="none" opacity="0.4"/>
  
  <!-- Arms -->
  <ellipse cx="52" cy="148" rx="13" ry="25" fill="url(#cardiganGradient)"/>
  <ellipse cx="148" cy="148" rx="13" ry="25" fill="url(#cardiganGradient)"/>
  
  <!-- Hands -->
  <circle cx="52" cy="170" r="10" fill="url(#skinGradientGM)"/>
  <circle cx="148" cy="170" r="10" fill="url(#skinGradientGM)"/>
</svg>""",
}


def generate_images():
    print(f"Generating {len(IMAGES)} images for S1 Family...")
    for filename, svg_content in IMAGES.items():
        filepath = OUTPUT_DIR / filename
        with open(filepath, "w") as f:
            f.write(svg_content)
        print(f"  Generated {filename}")
    print("\nDone! Images saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    generate_images()
