#!/usr/bin/env python3
"""
S1 Habit Theme Audio Generator
===============================

Generates all audio files for the S1 Habit theme (story book "Go to the Toilet").

Files per word (10 each):
  word-{w}.mp3   the bare word, read slowly - flash cards and memory match
  where-{w}.mp3  "Where is the toilet?" / "Who is reading?" - listen and pick the picture
  story-{w}.mp3  the little bear's line in the story scene for that word

Unlike the other themes this uses edge-tts instead of gTTS: words and questions
use en-US-EmmaNeural so the lesson sounds the same as the standalone review page
made for this unit, and the story is voiced by the child voice en-US-AnaNeural
because the lines are spoken by the little bear.
Requires `pip install edge-tts` and ffmpeg on PATH.
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "habit"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
STORY_RATE = "-5%"

THINGS = ["toilet", "potty", "poo", "slippers", "mirror"]
ACTIONS = ["playing", "drawing", "driving", "reading", "smiling"]

# Must match the English lines of STORY in src/data/lessons/habit.ts
STORY_LINES = {
    "playing": "I'm playing!",
    "drawing": "I'm drawing.",
    "reading": "I'm reading.",
    "driving": "I'm driving! Beep beep!",
    "poo": "Oh! I need to poo!",
    "slippers": "Put on my slippers.",
    "toilet": "Go to the toilet!",
    "potty": "Sit on the potty. Plop!",
    "mirror": "Wash my hands. Look in the mirror!",
    "smiling": "I'm smiling! Good habit!",
}

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


def where_prompt(word):
    if word in ACTIONS:
        return f"Who is {word}?"
    if word == "slippers":
        return "Where are the slippers?"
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


async def generate_audio():
    audio_files = {}
    for word in THINGS + ACTIONS:
        audio_files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        audio_files[f"where-{word}.mp3"] = (where_prompt(word), TEACHER_VOICE, QUESTION_RATE)
        audio_files[f"story-{word}.mp3"] = (STORY_LINES[word], BEAR_VOICE, STORY_RATE)
    print(f"Generating {len(audio_files)} audio files for S1 Habit...")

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
