#!/usr/bin/env python3
"""
S1 Animals Theme Audio Generator
=================================

Generates all audio files for the S1 Animals theme (story "At the Zoo") with
edge-tts, using the same voices as the Pet theme: the teacher voice
en-US-EmmaNeural for words and questions, and the child voice en-US-AnaNeural
for Little Bear.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files (one per animal unless noted):
  word-{a}.mp3       the word ("Elephant.") - flash cards, memory match
  where-{a}.mp3      "Where is the elephant?" - listen and find
  see-{a}.mp3        "I see an elephant. It's big!" - story scenes, zoo photo
  its-{a}.mp3        "It's an elephant." - answer options of "Say it"
  what-is-this.mp3, whose-shadow.mp3, love-zoo.mp3
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "animals"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"

# Must match ANIMAL_INFO in src/components/story/animalThings.ts: animal -> (article, fact)
ANIMALS = {
    "elephant": ("an", "It's big!"),
    "monkey": ("a", "It can climb!"),
    "giraffe": ("a", "It's tall!"),
    "zebra": ("a", "It's black and white!"),
    "panda": ("a", "It eats bamboo!"),
    "hippo": ("a", "It likes water!"),
    "leopard": ("a", "It's fast!"),
    "turtle": ("a", "It's slow!"),
    "hamster": ("a", "It's small!"),
    "goldfish": ("a", "It can swim!"),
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
        "what-is-this.mp3": ("What's this?", TEACHER_VOICE, QUESTION_RATE),
        "whose-shadow.mp3": ("Whose shadow is this?", TEACHER_VOICE, QUESTION_RATE),
        "love-zoo.mp3": ("I love the zoo!", BEAR_VOICE, BEAR_RATE),
    }
    for animal, (article, fact) in ANIMALS.items():
        files[f"word-{animal}.mp3"] = (f"{animal.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{animal}.mp3"] = (f"Where is the {animal}?", TEACHER_VOICE, QUESTION_RATE)
        files[f"see-{animal}.mp3"] = (f"I see {article} {animal}. {fact}", BEAR_VOICE, BEAR_RATE)
        files[f"its-{animal}.mp3"] = (f"It's {article} {animal}.", BEAR_VOICE, BEAR_RATE)
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Animals...")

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
