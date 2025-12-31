#!/usr/bin/env python3
"""
S1 Fruits Theme Audio Generator
================================

This script generates all required audio files for the S1 Fruits theme lessons.
Uses Google Text-to-Speech (gTTS) with child-friendly voice settings.

Lessons:
- Lesson 1: apple, banana, orange
- Lesson 2: grape, watermelon, strawberry
- Lesson 3: pear, peach, mango
- Lesson 4: lemon, pineapple, cherry

Total: 12 fruits × ~3 audio files each = ~36 audio files
"""

import os
from gtts import gTTS
from pathlib import Path

# Output directory
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "fruits"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Audio configurations for each lesson
AUDIO_FILES = {
    # Lesson 1: apple, banana, orange
    "prompt-apple.mp3": "Click on apple",
    "prompt-banana.mp3": "Click on banana",
    "prompt-orange.mp3": "Click on orange",
    "question-banana.mp3": "Which one is a banana?",
    # Lesson 2: grape, watermelon, strawberry
    "prompt-grape.mp3": "Click on grape",
    "prompt-watermelon.mp3": "Click on watermelon",
    "prompt-strawberry.mp3": "Click on strawberry",
    "question-watermelon.mp3": "Which one is big and green?",
    # Lesson 3: pear, peach, mango
    "prompt-pear.mp3": "Click on pear",
    "prompt-peach.mp3": "Click on peach",
    "prompt-mango.mp3": "Click on mango",
    "question-mango.mp3": "Which one is sweet and orange?",
    # Lesson 4: lemon, pineapple, cherry
    "prompt-lemon.mp3": "Click on lemon",
    "prompt-pineapple.mp3": "Click on pineapple",
    "prompt-cherry.mp3": "Click on cherry",
    "question-lemon.mp3": "Which one is yellow and sour?",
    # Word pronunciation (for future use)
    "word-apple.mp3": "Apple",
    "word-banana.mp3": "Banana",
    "word-orange.mp3": "Orange",
    "word-grape.mp3": "Grape",
    "word-watermelon.mp3": "Watermelon",
    "word-strawberry.mp3": "Strawberry",
    "word-pear.mp3": "Pear",
    "word-peach.mp3": "Peach",
    "word-mango.mp3": "Mango",
    "word-lemon.mp3": "Lemon",
    "word-pineapple.mp3": "Pineapple",
    "word-cherry.mp3": "Cherry",
}


def generate_audio(text: str, filename: str, slow: bool = False):
    """Generate audio file using gTTS"""
    output_path = OUTPUT_DIR / filename

    # Skip if file already exists
    if output_path.exists():
        print(f"⏭️  Skipping {filename} (already exists)")
        return

    try:
        # Generate audio with child-friendly settings
        tts = gTTS(text=text, lang="en", slow=slow, tld="com")
        tts.save(str(output_path))
        print(f"✅ Generated: {filename}")
    except Exception as e:
        print(f"❌ Error generating {filename}: {e}")


def main():
    """Generate all fruits theme audio files"""
    print("🍎 Generating S1 Fruits Theme Audio Files")
    print(f"📁 Output directory: {OUTPUT_DIR}")
    print(f"📊 Total files to generate: {len(AUDIO_FILES)}")
    print("-" * 50)

    # Generate each audio file
    for filename, text in AUDIO_FILES.items():
        # Use slower speed for word pronunciations
        is_word = filename.startswith("word-")
        generate_audio(text, filename, slow=is_word)

    print("-" * 50)
    print("✨ Audio generation complete!")
    print(f"📂 Files saved to: {OUTPUT_DIR}")
    print("\n💡 Next steps:")
    print("   1. Review generated audio files")
    print("   2. Replace with professional recordings if needed")
    print("   3. Add corresponding SVG images to /public/images/fruits/")


if __name__ == "__main__":
    # Check if gTTS is installed
    try:
        from gtts import gTTS
    except ImportError:
        print("❌ Error: gTTS not installed")
        print("📦 Install with: pip install gtts")
        exit(1)

    main()
