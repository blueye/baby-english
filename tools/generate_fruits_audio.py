#!/usr/bin/env python3
"""
S1 Fruits Theme Audio Generator
================================

Generates the audio of the S1 Fruits lessons with edge-tts, using the same
voices as the Pet theme: the teacher voice en-US-EmmaNeural for words and
questions, and the child voice en-US-AnaNeural for Little Bear.
The class song "Are You Hungry?" (lesson 1) comes from generate_fruits_song_audio.py.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files (one per fruit unless noted):
  word-{f}.mp3     the word ("Apple.") - flash cards, memory match, find-all taps
  where-{f}.mp3    "Where is the apple?" - listen and find
  like-{f}.mp3     "I like apples." - answer options of "Say it", fruit stall
  find-{f}.mp3     "Find all the apples!" - find-all prompt
  what-like.mp3, yummy.mp3
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "fruits"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"

# Must match FRUIT_INFO in src/components/story/fruitThings.ts: fruit -> plural
FRUITS = {
    "apple": "apples", "banana": "bananas", "orange": "oranges", "grape": "grapes",
    "watermelon": "watermelon", "strawberry": "strawberries", "pear": "pears", "peach": "peaches",
    "mango": "mangoes", "kiwi": "kiwis", "blueberry": "blueberries", "melon": "melon",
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
    files = {
        "what-like.mp3": ("What do you like?", TEACHER_VOICE, QUESTION_RATE),
        "yummy.mp3": ("Yummy!", BEAR_VOICE, BEAR_RATE),
    }
    for fruit, plural in FRUITS.items():
        files[f"word-{fruit}.mp3"] = (f"{fruit.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{fruit}.mp3"] = (f"Where is the {fruit}?", TEACHER_VOICE, QUESTION_RATE)
        files[f"like-{fruit}.mp3"] = (f"I like {plural}.", BEAR_VOICE, BEAR_RATE)
        files[f"find-{fruit}.mp3"] = (f"Find all the {plural}!", TEACHER_VOICE, QUESTION_RATE)
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Fruits...")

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
