#!/usr/bin/env python3
"""
S1 Marriage Theme Audio Generator
==================================

Generates all audio files for the S1 Marriage theme (story book "Marry Me",
units 1-4 revision) with edge-tts. The teacher voice en-US-EmmaNeural reads
words and questions; in the story Little Bear is the child voice
en-US-AnaNeural and Mama Bear is en-US-JennyNeural, as in the Social theme.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files (one per word, "teddy bear" is teddy-bear):
  word-{w}.mp3     the word ("Ring.") - flash cards, memory match
  where-{w}.mp3    the question of listen and find ("Where is the ring?", "Who is shouting?")
  story-{w}.mp3    the story line of the word's scene, also the answer options of "Say it"
  look-and-say.mp3
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "marriage"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER = ("en-US-EmmaNeural", "-10%")
TEACHER_WORD = ("en-US-EmmaNeural", "-20%")
VOICES = {
    "bear": ("en-US-AnaNeural", "-5%"),
    "mom": ("en-US-JennyNeural", "-10%"),
}

# Must match WORDS in src/data/lessons/marriage.ts: key -> (word, question, speaker, story line)
WORDS = {
    "love": ("love", "Which one is love?", "bear", "I love you, Teddy!"),
    "marry": ("marry", "Who is getting married?", "bear", "Teddy, will you marry me?"),
    "teddy-bear": ("teddy bear", "Where is the teddy bear?", "bear", "This is my teddy bear."),
    "shout": ("shout", "Who is shouting?", "bear", "Hooray! I shout, hooray!"),
    "voice": ("voice", "Which one is voice?", "mom", "Shh! Use a quiet voice."),
    "throw": ("throw", "Who is throwing?", "bear", "Throw the flowers! Hooray!"),
    "talk": ("talk", "Who is talking?", "bear", "I talk to Teddy. Hi, Teddy!"),
    "milk": ("milk", "Where is the milk?", "bear", "Let's drink milk! Cheers!"),
    "ring": ("ring", "Where is the ring?", "bear", "Here is a ring for you!"),
    "veil": ("veil", "Where is the veil?", "bear", "A pretty veil for Teddy!"),
}

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


async def synthesize(text, voice, filepath):
    name, rate = voice
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.mp3"
        await edge_tts.Communicate(text, name, rate=rate).save(str(raw))
        subprocess.run(
            ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(raw),
             "-af", FFMPEG_FILTER, "-ar", "24000", "-ac", "1",
             "-c:a", "libmp3lame", "-b:a", "48k", str(filepath)],
            check=True,
        )


def build_audio_files():
    files = {"look-and-say.mp3": ("Look and say.", TEACHER)}
    for key, (word, question, speaker, line) in WORDS.items():
        files[f"word-{key}.mp3"] = (f"{word[0].upper()}{word[1:]}.", TEACHER_WORD)
        files[f"where-{key}.mp3"] = (question, TEACHER)
        files[f"story-{key}.mp3"] = (line, VOICES[speaker])
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Marriage...")

    for filename, (text, voice) in audio_files.items():
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            print(f"  Skipping {filename} (already exists)")
            continue
        try:
            await synthesize(text, voice, filepath)
            print(f"  ✓ Generated {filename}")
        except Exception as e:
            print(f"  ✗ Error generating {filename}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
