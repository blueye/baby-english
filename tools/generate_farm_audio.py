#!/usr/bin/env python3
"""
Generate Farm Theme Audio Files
Focused script to generate only farm-related audio files
"""

import os
import json
from pathlib import Path

try:
    from gtts import gTTS
    GTTS_AVAILABLE = True
except ImportError:
    GTTS_AVAILABLE = False
    print("⚠️  gTTS not installed. Run: pip install gtts")
    exit(1)


def generate_audio(text, output_path):
    """Generate a single audio file"""
    try:
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        tts = gTTS(text=text, lang='en', slow=True, tld='com')
        tts.save(output_path)
        return True
    except Exception as e:
        print(f"❌ Error: {e}")
        return False


def main():
    print("🐄 Generating Farm Audio Files")
    print("=" * 60)
    
    base_path = Path(__file__).parent.parent / "public" / "audio" / "s1" / "farm"
    
    # Farm audio files configuration
    farm_audio = [
        ("prompt-cow.mp3", "Click on the cow"),
        ("prompt-pig.mp3", "Click on the pig"),
        ("prompt-sheep.mp3", "Click on the sheep"),
        ("which-pig.mp3", "Which one is the pig?"),
        ("prompt-horse.mp3", "Click on the horse"),
        ("prompt-chicken.mp3", "Click on the chicken"),
        ("prompt-duck.mp3", "Click on the duck"),
        ("which-chicken.mp3", "Which one is the chicken?"),
        ("find-duck.mp3", "Find the duck"),
        ("sound-moo.mp3", "Listen! Moo moo. What animal makes this sound?"),
        ("sound-oink.mp3", "Listen! Oink oink. What animal makes this sound?"),
        ("sound-baa.mp3", "Listen! Baa baa. What animal makes this sound?"),
        ("what-cow-say.mp3", "What does the cow say?"),
        ("what-pig-say.mp3", "What does the pig say?"),
        ("match-sounds-prompt.mp3", "Match the animals to their sounds"),
        ("whats-on-farm.mp3", "What's on the farm?"),
        ("drag-animals-prompt.mp3", "Drag the words to match the animals"),
        ("lesson1-voice-prompt.mp3", "Repeat after me: Cow, Pig, Sheep"),
        ("lesson2-voice-prompt.mp3", "Repeat after me: Horse, Chicken, Duck"),
        ("lesson3-voice-prompt.mp3", "Repeat the animal sounds: Moo, Oink, Baa"),
    ]
    
    success_count = 0
    total = len(farm_audio)
    
    for filename, text in farm_audio:
        output_path = base_path / filename
        print(f"\n🎵 Generating: {filename}")
        print(f"   Text: \"{text}\"")
        
        if generate_audio(text, str(output_path)):
            print(f"   ✅ Saved to: {output_path}")
            success_count += 1
        else:
            print(f"   ❌ Failed")
    
    print("\n" + "=" * 60)
    print(f"🎉 Complete! {success_count}/{total} files generated")
    print("=" * 60)
    
    if success_count == total:
        print("\n✅ All farm audio files generated successfully!")
        print(f"   Location: {base_path}")
    else:
        print(f"\n⚠️  {total - success_count} files failed to generate")


if __name__ == "__main__":
    main()
