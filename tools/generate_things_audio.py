#!/usr/bin/env python3
"""
S1 Things Theme Audio Generator
================================

Generates all audio files for the S1 Things theme (story "My Things") with
edge-tts, using the same voices as the Pet theme: the teacher voice
en-US-EmmaNeural for words and questions, and the child voice en-US-AnaNeural
for Little Bear.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files (one per thing unless noted):
  word-{t}.mp3     the word ("Book.") - flash cards, memory match, room game answers
  where-{t}.mp3    "Where is the book?" - listen and find, room game
  my-{t}.mp3       Little Bear's line in the story ("This is my book. I like to read!")
  its-{t}.mp3      "It's a book." - answer options of "Say it"
  what-is-this.mp3
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "things"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"

# Must match THING_INFO in src/components/story/thingsThings.ts
LINES = {
    "basketball": "This is my basketball. Bounce, bounce!",
    "football": "This is my football. Kick!",
    "book": "This is my book. I like to read!",
    "toy": "This is my toy. I love my teddy!",
    "chair": "This is my chair. I sit on it.",
    "table": "This is my table. Yummy cookies!",
    "bag": "This is my bag. Let's go!",
    "pencil": "This is my pencil. I can draw!",
    "cup": "This is my cup. Drink, drink!",
    "hat": "This is my hat. I look cool!",
}

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


async def synthesize(text, voice, rate, filepath):
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.mp3"
        await edge_tts.Communicate(text, voice, rate=rate).save(str(raw))
        subprocess.run(
            ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(raw),
             "-af", FFMPEG_FILTER, "-ar", "24000", "-ac", "1",
             "-c:a", "libmp3lame", "-b:a", "48k", str(filepath)],
            check=True,
        )


def build_audio_files():
    files = {"what-is-this.mp3": ("What's this?", TEACHER_VOICE, QUESTION_RATE)}
    for thing, line in LINES.items():
        files[f"word-{thing}.mp3"] = (f"{thing.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{thing}.mp3"] = (f"Where is the {thing}?", TEACHER_VOICE, QUESTION_RATE)
        files[f"my-{thing}.mp3"] = (line, BEAR_VOICE, BEAR_RATE)
        files[f"its-{thing}.mp3"] = (f"It's a {thing}.", BEAR_VOICE, BEAR_RATE)
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Things...")

    for filename, (text, voice, rate) in audio_files.items():
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            print(f"  Skipping {filename} (already exists)")
            continue
        try:
            await synthesize(text, voice, rate, filepath)
            print(f"  ✓ Generated {filename}")
        except Exception as e:
            print(f"  ✗ Error generating {filename}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
