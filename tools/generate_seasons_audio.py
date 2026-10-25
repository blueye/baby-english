#!/usr/bin/env python3
"""
S1 Seasons Theme Audio Generator
=================================

Generates all audio files for the S1 Seasons theme (story book "It's Fun") with
edge-tts, using the same voices as the Habit theme: the teacher voice
en-US-EmmaNeural for words and questions, and the child voice en-US-AnaNeural
for the lines Little Bear says.
Requires `pip install edge-tts` and ffmpeg on PATH.

Files:
  word-{w}.mp3      the bare word, read slowly (10) - flash cards and memory match
  where-{w}.mp3     "Which one is spring?" / "Who is crying?" - listen and pick the picture (10)
  story-{w}.mp3     Little Bear's line in the story scene for that word (10)
  look-and-say.mp3  question of the sentence stage
  say-{k}.mp3       "It's spring." / "I am crying." - answer options of the sentence stage (6)
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "seasons"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"

SEASONS = ["spring", "summer", "fall", "winter"]
WORDS = ["spring", "flowers", "summer", "stream", "fish", "fall", "leaves", "winter", "snow", "crying"]

# Must match the English lines of STORY in src/data/lessons/seasons.ts
STORY_LINES = {
    "spring": "It's spring!",
    "flowers": "I like flowers!",
    "summer": "It's summer. It's hot!",
    "stream": "Look! A stream. Splash, splash!",
    "fish": "Fish! I see fish!",
    "fall": "It's fall!",
    "leaves": "Leaves, leaves, falling down!",
    "winter": "It's winter. It's snowing.",
    "snow": "I like colorful snow.",
    "crying": "Oh, my! I am crying.",
}

# Must match SENTENCES in src/data/lessons/seasons.ts
SENTENCES = {
    "spring": "It's spring.",
    "summer": "It's summer.",
    "fall": "It's fall.",
    "winter": "It's winter.",
    "snow": "It's snowing.",
    "crying": "I am crying.",
}

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


def where_prompt(word):
    if word in SEASONS:
        return f"Which one is {word}?"
    if word == "crying":
        return "Who is crying?"
    if word in ("flowers", "fish", "leaves"):
        return f"Where are the {word}?"
    return f"Where is the {word}?"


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
    files = {"look-and-say.mp3": ("Look and say.", TEACHER_VOICE, QUESTION_RATE)}
    for word in WORDS:
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{word}.mp3"] = (where_prompt(word), TEACHER_VOICE, QUESTION_RATE)
        files[f"story-{word}.mp3"] = (STORY_LINES[word], BEAR_VOICE, BEAR_RATE)
    for key, sentence in SENTENCES.items():
        files[f"say-{key}.mp3"] = (sentence, BEAR_VOICE, BEAR_RATE)
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Seasons...")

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
