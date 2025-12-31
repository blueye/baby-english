#!/usr/bin/env python3
"""
S1 Body Theme Audio Generator
================================

This script generates all required audio files for the S1 Body theme lessons.
Uses Google Text-to-Speech (gTTS) with child-friendly voice settings.

Lessons:
- Lesson 1: Head, Hand, Foot
- Lesson 2: Eye, Ear, Mouth
- Lesson 3: Arm, Shoulder, Leg
"""

import os
from gtts import gTTS
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "body"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Audio configurations for each lesson
AUDIO_FILES = {
    # Lesson 1: Head, Hand, Foot
    "prompt-head.mp3": "Click on Head",
    "prompt-hand.mp3": "Click on Hand",
    "prompt-foot.mp3": "Click on Foot",
    "prompt-which-foot.mp3": "Which one is Foot?",
    "prompt-say-head.mp3": "Say with me: Head",
    
    # Lesson 2: Eye, Ear, Mouth
    "prompt-eye.mp3": "Click on Eye",
    "prompt-ear.mp3": "Click on Ear",
    "prompt-mouth.mp3": "Click on Mouth",
    "prompt-which-mouth.mp3": "Which one is Mouth?",
    "prompt-say-mouth.mp3": "Say with me: Mouth",
    
    # Lesson 3: Arm, Shoulder, Leg
    "prompt-arm.mp3": "Click on Arm",
    "prompt-shoulder.mp3": "Click on Shoulder",
    "prompt-leg.mp3": "Click on Leg",
    "prompt-which-leg.mp3": "Which one is Leg?",
    "prompt-say-leg.mp3": "Say with me: Leg",
    
    # Shared
    "prompt-match.mp3": "Drag the word to the correct picture",
}

def generate_audio():
    print(f"Generating {len(AUDIO_FILES)} audio files for S1 Body...")
    
    for filename, text in AUDIO_FILES.items():
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            print(f"  Skipping {filename} (already exists)")
            continue
            
        print(f"  Generating {filename}...")
        try:
            # en-us is standard, slow=True makes it clearer for kids
            tts = gTTS(text=text, lang='en', tld='us', slow=True)
            tts.save(str(filepath))
        except Exception as e:
            print(f"  Error generating {filename}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))

if __name__ == "__main__":
    generate_audio()
