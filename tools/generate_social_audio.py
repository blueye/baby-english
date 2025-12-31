#!/usr/bin/env python3
"""
S1 Social Theme Audio Generator
================================

This script generates all required audio files for the S1 Social theme lessons.
Uses Google Text-to-Speech (gTTS) with child-friendly voice settings.

Lessons:
- Lesson 1: Hello, Goodbye
- Lesson 2: Please, Thank you
- Lesson 3: Sorry
"""

import os
from gtts import gTTS
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "social"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Audio configurations for each lesson
AUDIO_FILES = {
    # Lesson 1: Hello, Goodbye
    "prompt-hello.mp3": "Click Hello",
    "prompt-goodbye.mp3": "Click Goodbye",
    "prompt-which-hello.mp3": "Which one is Hello?",
    "prompt-say-hello.mp3": "Say with me: Hello",
    # Lesson 2: Please, Thank you
    "prompt-please.mp3": "Click Please",
    "prompt-thank-you.mp3": "Click Thank you",
    "prompt-which-thank-you.mp3": "Which one is Thank you?",
    "prompt-say-thank-you.mp3": "Say with me: Thank you",
    # Lesson 3: Sorry
    "prompt-sorry.mp3": "Click Sorry",
    "prompt-which-sorry.mp3": "Which one is Sorry?",
    "prompt-say-sorry.mp3": "Say with me: Sorry",
    # Shared
    "prompt-match.mp3": "Drag the word to the correct picture",
}


def generate_audio():
    print(f"Generating {len(AUDIO_FILES)} audio files for S1 Social...")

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
