#!/usr/bin/env python3
"""
S1 Family Theme Audio Generator
================================

This script generates all required audio files for the S1 Family theme lessons.
Uses Google Text-to-Speech (gTTS) with child-friendly voice settings.

Lessons:
- Lesson 1: Mom, Dad, Brother, Sister
- Lesson 2: Grandpa, Grandma
"""

import os
from gtts import gTTS
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "family"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Audio configurations for each lesson
AUDIO_FILES = {
    # Lesson 1: Mom, Dad, Brother, Sister
    "prompt-mom.mp3": "Click Mom",
    "prompt-dad.mp3": "Click Dad",
    "prompt-brother.mp3": "Click Brother",
    "prompt-which-sister.mp3": "Which one is Sister?",
    "prompt-match.mp3": "Drag the word to the correct picture",
    "prompt-say-mom.mp3": "Say with me: Mom",
    "prompt-say-dad.mp3": "Say with me: Dad",
    # Lesson 2: Grandpa, Grandma
    "prompt-grandpa.mp3": "Click Grandpa",
    "prompt-grandma.mp3": "Click Grandma",
    "prompt-which-grandpa.mp3": "Which one is Grandpa?",
    "prompt-which-grandma.mp3": "Which one is Grandma?",
    "prompt-match-2.mp3": "Drag the word to the correct picture",
    "prompt-say-grandpa.mp3": "Say with me: Grandpa",
    "prompt-say-grandma.mp3": "Say with me: Grandma",
}


def generate_audio():
    print(f"Generating {len(AUDIO_FILES)} audio files for S1 Family...")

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
        except Exception as e:
            print(f"  Error generating {filename}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    generate_audio()
