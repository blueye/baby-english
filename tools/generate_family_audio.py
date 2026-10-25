#!/usr/bin/env python3
"""
S1 Family Theme Audio Generator
================================

Generates all audio files for the S1 Family theme (story book "My Family",
key sentences "This is my dad." / "I love my family.") with edge-tts, using the
same voices as the Pet theme: the teacher voice en-US-EmmaNeural for words and
questions, and the child voice en-US-AnaNeural for the lines the child in the
story says.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files:
  word-{w}.mp3      the bare word (9 members + "family") - flash cards and memory match
  where-{w}.mp3     "Where is my dad?" - listen and find
  this-is-{w}.mp3   "This is my dad." - story scenes, sentence options, family photo (members + "me")
  story-family.mp3  last story scene: "This is my family. I love my family!"
  love-family.mp3   "I love my family." - sentence option, end of the family photo
  look-and-say.mp3, who-is-it.mp3
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "family"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
CHILD_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
CHILD_RATE = "-5%"

MEMBERS = ["dad", "mom", "brother", "sister", "baby", "grandpa", "grandma", "uncle", "aunt"]

# Must match MEMBERS in src/data/lessons/family.ts
SENTENCES = {
    "dad": "This is my dad.",
    "mom": "This is my mom.",
    "brother": "This is my brother.",
    "sister": "This is my sister.",
    "baby": "This is my baby sister.",
    "grandpa": "This is my grandpa.",
    "grandma": "This is my grandma.",
    "uncle": "This is my uncle.",
    "aunt": "This is my aunt.",
    "me": "This is me!",
}
QUESTIONS = {member: f"Where is my {member}?" for member in MEMBERS}
QUESTIONS["baby"] = "Where is the baby?"
QUESTIONS["family"] = "Where is my family?"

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
        "look-and-say.mp3": ("Look and say.", TEACHER_VOICE, QUESTION_RATE),
        "who-is-it.mp3": ("Who is it?", TEACHER_VOICE, QUESTION_RATE),
        "story-family.mp3": ("This is my family. I love my family!", CHILD_VOICE, CHILD_RATE),
        "love-family.mp3": ("I love my family.", CHILD_VOICE, CHILD_RATE),
    }
    for word in MEMBERS + ["family"]:
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{word}.mp3"] = (QUESTIONS[word], TEACHER_VOICE, QUESTION_RATE)
    for who, sentence in SENTENCES.items():
        files[f"this-is-{who}.mp3"] = (sentence, CHILD_VOICE, CHILD_RATE)
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Family...")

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
