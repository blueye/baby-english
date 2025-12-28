#!/usr/bin/env python3
"""
Baby English Audio Generator
使用 gTTS (Google Text-to-Speech) 生成课程音频文件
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
    print(
        "   Alternatively, use the browser-based generator: tools/audio-generator.html\n"
    )


def load_config():
    """Load audio configuration from JSON"""
    config_path = Path(__file__).parent / "audio-config.json"
    with open(config_path, "r", encoding="utf-8") as f:
        return json.load(f)


def generate_audio_file(text, output_path, lang="en", slow=True):
    """Generate a single audio file using gTTS

    Args:
        text: Text to convert to speech
        output_path: Output file path
        lang: Language code (default: 'en')
        slow: Use slower speech rate for children (default: True)
    """
    if not GTTS_AVAILABLE:
        print(f"❌ Cannot generate {output_path} - gTTS not installed")
        return False

    try:
        # Create directory if it doesn't exist
        os.makedirs(os.path.dirname(output_path), exist_ok=True)

        # Generate TTS with slower speech for children
        # gTTS slow=True reduces speed by ~25%, perfect for learning
        # tld='com' uses Google's US English, more natural female voice
        tts = gTTS(text=text, lang=lang, slow=slow, tld="com")
        tts.save(output_path)

        print(f"✅ Generated: {output_path}")
        return True
    except Exception as e:
        print(f"❌ Failed to generate {output_path}: {e}")
        return False


def generate_category(category_name, audio_items, base_path):
    """Generate all audio files for a category"""
    print(f"\n{'='*60}")
    print(f"📂 Generating {category_name.upper()} audio files...")
    print(f"{'='*60}\n")

    success_count = 0
    total_count = len(audio_items)

    # Always use slow speech for children's learning
    slow_speech = True  # Slower speech is better for young learners

    for item in audio_items:
        # Construct output path
        output_path = os.path.join(base_path, item["path"].lstrip("/"))

        # Generate audio
        if generate_audio_file(item["text"], output_path, lang="en", slow=slow_speech):
            success_count += 1

    print(
        f"\n✨ {category_name.upper()}: {success_count}/{total_count} files generated"
    )
    return success_count, total_count


def main():
    """Main execution"""
    print("🎵 Baby English Audio Generator")
    print("=" * 60)

    if not GTTS_AVAILABLE:
        print("\n⚠️  GTTS library is not installed.")
        print("   Install it with: pip install gtts")
        print("\n   Or use the browser-based generator:")
        print("   Open: tools/audio-generator.html in your browser\n")
        return

    # Load configuration
    try:
        config = load_config()
    except FileNotFoundError:
        print("❌ Error: audio-config.json not found")
        return
    except json.JSONDecodeError:
        print("❌ Error: Invalid JSON in audio-config.json")
        return

    # Get base path (project root/public)
    base_path = Path(__file__).parent.parent / "public"

    # Generate audio files by category
    total_success = 0
    total_files = 0

    for category_name, audio_items in config["audioFiles"].items():
        success, total = generate_category(category_name, audio_items, base_path)
        total_success += success
        total_files += total

    # Summary
    print("\n" + "=" * 60)
    print(f"🎉 GENERATION COMPLETE!")
    print(f"   Total: {total_success}/{total_files} files generated")
    print("=" * 60)

    if total_success < total_files:
        print("\n⚠️  Some files failed to generate. Check the errors above.")

    print("\n📝 Next steps:")
    print("   1. Check the generated files in public/audio/")
    print("   2. Test audio playback in the app")
    print("   3. Adjust TTS settings if needed (edit audio-config.json)")


def generate_single(text, filename):
    """Generate a single audio file (utility function)"""
    base_path = Path(__file__).parent.parent / "public" / "audio"
    output_path = base_path / filename

    print(f"🎵 Generating: {filename}")
    if generate_audio_file(text, str(output_path)):
        print(f"✅ Saved to: {output_path}")
    else:
        print(f"❌ Failed to generate {filename}")


if __name__ == "__main__":
    import sys

    # Check for command line arguments
    if len(sys.argv) > 1:
        if sys.argv[1] == "--help" or sys.argv[1] == "-h":
            print("Usage:")
            print("  python generate_audio.py              - Generate all audio files")
            print("  python generate_audio.py 'text' file  - Generate single file")
            print("\nExamples:")
            print("  python generate_audio.py")
            print("  python generate_audio.py 'Hello world' test.mp3")
        elif len(sys.argv) == 3:
            # Generate single file
            text = sys.argv[1]
            filename = sys.argv[2]
            generate_single(text, filename)
        else:
            print("Invalid arguments. Use --help for usage.")
    else:
        # Generate all files
        main()
