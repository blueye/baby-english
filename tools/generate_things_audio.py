#!/usr/bin/env python3
"""
S1 Things Theme Audio Generator
================================

This script generates all required audio files for the S1 Things theme lessons.
Uses Google Text-to-Speech (gTTS) with child-friendly voice settings.

Lessons:
- Lesson 1: Basketball, Football, Book
- Lesson 2: Toy, Chair, Table
"""

import os
from gtts import gTTS
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "things"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Audio configurations for each lesson
AUDIO_FILES = {
    # Lesson 1: Basketball, Football, Book
    "prompt-basketball.mp3": "Tap Basketball",
    "prompt-football.mp3": "Tap Football",
    "prompt-book.mp3": "Tap Book",
    "prompt-which-basketball.mp3": "Which one is Basketball?",
    "prompt-say-basketball.mp3": "Say with me: Basketball",
    # Lesson 2: Toy, Chair, Table
    "prompt-toy.mp3": "Tap Toy",
    "prompt-chair.mp3": "Tap Chair",
    "prompt-table.mp3": "Tap Table",
    "prompt-which-toy.mp3": "Which one is Toy?",
    "prompt-which-chair.mp3": "Which one is Chair?",
    "prompt-say-table.mp3": "Say with me: Table",
    # Shared
    "prompt-match.mp3": "Drag the word to the correct picture",
}


def generate_audio():
    print(f"Generating {len(AUDIO_FILES)} audio files for S1 Things...")

    for filename, text in AUDIO_FILES.items():
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            print(f"  Skipping {filename} (already exists)")
            continue

        print(f"  Generating {filename}...")
        try:
            # en-us is standard, slow=True makes it clearer for kids
            tts = gTTS(text=text, lang="en", tld="us", slow=True)
            tts.save(str(filepath))
            print(f"  ✓ Generated {filename}")
        except Exception as e:
            print(f"  ✗ Error generating {filename}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    generate_audio()
