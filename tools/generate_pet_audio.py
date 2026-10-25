#!/usr/bin/env python3
"""
S1 Pet Theme Audio Generator
=============================

Generates all audio files for the S1 Pet theme (class song "I Have a Pet") with
edge-tts, using the same voices as the Habit theme: the teacher voice
en-US-EmmaNeural for words and questions, and the child voice en-US-AnaNeural
for the lines Little Bear says.
Requires `pip install edge-tts` and ffmpeg on PATH.

Files:
  word-{w}.mp3    the bare word (7, including "pet") - flash cards and memory match
  where-{a}.mp3   "Where is the dog?" - listen and pick the picture (6 animals)
  what-is-it.mp3  "What is it?" - question of the sentence stage
  it-is-{a}.mp3   "It is a dog." - key sentence, answer options of the sentence stage
  song-{w}.mp3    Little Bear's song line for each scene, also used by "My Pet"
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "pet"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"

ANIMALS = ["dog", "cat", "bird", "fish", "lion", "mouse"]

# Must match the English lines of SONG in src/data/lessons/pet.ts
SONG_LINES = {
    "pet": "I have a pet!",
    "dog": "I have a pet. It is a dog! Woof, woof!",
    "cat": "I have a pet. It is a cat! Meow!",
    "bird": "I have a pet. It is a bird! Tweet, tweet!",
    "fish": "I have a pet. It is a fish! Blub, blub!",
    "lion": "I have a pet. It is a lion! Roar!",
    "mouse": "I have a pet. It is a mouse! Squeak, squeak!",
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
    files = {"what-is-it.mp3": ("What is it?", TEACHER_VOICE, QUESTION_RATE)}
    for word in ["pet"] + ANIMALS:
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"song-{word}.mp3"] = (SONG_LINES[word], BEAR_VOICE, BEAR_RATE)
    for animal in ANIMALS:
        files[f"where-{animal}.mp3"] = (f"Where is the {animal}?", TEACHER_VOICE, QUESTION_RATE)
        files[f"it-is-{animal}.mp3"] = (f"It is a {animal}.", BEAR_VOICE, BEAR_RATE)
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Pet...")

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
