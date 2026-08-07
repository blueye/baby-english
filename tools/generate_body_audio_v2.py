#!/usr/bin/env python3
"""
Generate audio files for Body lessons using edge-tts.
This script creates all necessary audio prompts for the Body theme lessons.
"""

import asyncio
import edge_tts
import os
from pathlib import Path

# Output directory
OUTPUT_DIR = Path("public/audio/s1/body")

# Audio files to generate
AUDIO_FILES = [
    # Lesson 1: Head, Eye, Ear
    ("whats-this-head.mp3", "Which body part is Head?"),
    ("whats-this-eye.mp3", "Which body part is Eye?"),
    ("whats-this-ear.mp3", "Which body part is Ear?"),
    
    # Lesson 2: Nose, Mouth, Neck
    ("whats-this-nose.mp3", "Which body part is Nose?"),
    ("whats-this-mouth.mp3", "Which body part is Mouth?"),
    ("whats-this-neck.mp3", "Which body part is Neck?"),
    
    # Lesson 3: Shoulder, Arm, Hand
    ("whats-this-shoulder.mp3", "Which body part is Shoulder?"),
    ("whats-this-arm.mp3", "Which body part is Arm?"),
    ("whats-this-hand.mp3", "Which body part is Hand?"),
    
    # Lesson 4: Knee, Foot, Toe
    ("whats-this-knee.mp3", "Which body part is Knee?"),
    ("whats-this-foot.mp3", "Which body part is Foot?"),
    ("whats-this-toe.mp3", "Which body part is Toe?"),
    
    # Voice repeat prompts
    ("prompt-say-nose.mp3", "Say: Nose"),
    ("prompt-say-hand.mp3", "Say: Hand"),
    ("prompt-say-foot.mp3", "Say: Foot"),
]

# Voice settings
VOICE = "en-US-AnaNeural"  # Child-friendly female voice
RATE = "-10%"  # Slightly slower for kids


async def generate_audio(filename: str, text: str):
    """Generate a single audio file."""
    output_path = OUTPUT_DIR / filename
    
    if output_path.exists():
        print(f"  ⏭️  Skipping (exists): {filename}")
        return
    
    print(f"  🎙️  Generating: {filename}")
    
    communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
    await communicate.save(str(output_path))
    
    print(f"  ✅  Created: {filename}")


async def main():
    """Generate all audio files."""
    print("🎵 Body Audio Generator")
    print("=" * 40)
    
    # Ensure output directory exists
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    
    print(f"\n📂 Output directory: {OUTPUT_DIR}")
    print(f"🔊 Voice: {VOICE}")
    print(f"⏱️  Rate: {RATE}")
    print(f"\n📝 Generating {len(AUDIO_FILES)} audio files...\n")
    
    for filename, text in AUDIO_FILES:
        await generate_audio(filename, text)
    
    print("\n" + "=" * 40)
    print("✨ Audio generation complete!")
    print(f"📁 Files saved to: {OUTPUT_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
