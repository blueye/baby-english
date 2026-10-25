#!/usr/bin/env python3
"""
S1 Social Theme Audio Generator
================================

Generates all audio files for the S1 Social theme (story "Little Bear's Day")
with edge-tts. The teacher voice en-US-EmmaNeural reads words and questions;
in the story Little Bear is the child voice en-US-AnaNeural, Puppy is the same
voice pitched up, and Mama Bear is en-US-JennyNeural.
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

Files (one per expression unless noted):
  word-{id}.mp3      the expression read by the teacher ("Thank you.") - flash cards, memory match
  find-{id}.mp3      "Which one is thank you?" - listen and find
  bear-{id}.mp3      Little Bear saying it ("Thank you!") - answer options
  story-{id}.mp3     one story scene, the dialogue mixed on SLOTS
  reply-{id}.mp3     reply game prompt: Puppy or Mama Bear says a line, then "What do you say?"
  what-do-you-say.mp3

The story lines start at fixed times (SLOTS) shared with
src/components/story/socialThings.ts, so each speech bubble pops up when its
line is heard.
"""

import asyncio
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "social"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER = ("en-US-EmmaNeural", "-10%", "+0Hz")
VOICES = {
    "bear": ("en-US-AnaNeural", "-5%", "+0Hz"),
    "puppy": ("en-US-AnaNeural", "+0%", "+30Hz"),
    "mom": ("en-US-JennyNeural", "-10%", "+0Hz"),
}
WORD_RATE = "-20%"
SAMPLE_RATE = 24000

# Must match EXPRESSIONS in src/components/story/socialThings.ts: id -> (word, Little Bear's short line)
EXPRESSIONS = {
    "good-morning": ("good morning", "Good morning!"),
    "hello": ("hello", "Hello!"),
    "please": ("please", "Please!"),
    "thank-you": ("thank you", "Thank you!"),
    "youre-welcome": ("you're welcome", "You're welcome!"),
    "sorry": ("sorry", "Sorry!"),
    "thats-ok": ("that's OK", "That's OK!"),
    "goodbye": ("goodbye", "Goodbye!"),
    "good-night": ("good night", "Good night!"),
}

# Must match DIALOGUES in src/components/story/socialThings.ts
DIALOGUES = {
    "good-morning": [("bear", "Good morning, Mom!"), ("mom", "Good morning, Little Bear!")],
    "hello": [("puppy", "Hello, Little Bear!"), ("bear", "Hello, Puppy!")],
    "please": [("bear", "A cookie, please!"), ("mom", "Here you are!")],
    "thank-you": [("bear", "Thank you, Mom!")],
    "youre-welcome": [("mom", "You're welcome!")],
    "sorry": [("bear", "Oops! Sorry, Puppy!")],
    "thats-ok": [("puppy", "That's OK!")],
    "goodbye": [("puppy", "Goodbye, Little Bear!"), ("bear", "Goodbye, Puppy!")],
    "good-night": [("bear", "Good night, Mom!"), ("mom", "Good night, Little Bear!")],
}

# Must match REPLY_ROUNDS in src/components/story/socialThings.ts: id -> (speaker, line)
REPLIES = {
    "hello": ("puppy", "Hello!"),
    "thank-you": ("puppy", "Thank you!"),
    "good-morning": ("mom", "Good morning!"),
    "sorry": ("puppy", "Sorry!"),
    "goodbye": ("puppy", "Goodbye!"),
    "good-night": ("mom", "Good night!"),
}

# Must match LINE_SLOTS in src/components/story/socialThings.ts
SLOTS = [0.3, 2.2]
MIN_GAP = 0.15
REPLY_GAP = 0.45

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


async def synthesize_wav(text, voice, wav_path):
    name, rate, pitch = voice
    raw = wav_path.with_suffix(".raw.mp3")
    await edge_tts.Communicate(text, name, rate=rate, pitch=pitch).save(str(raw))
    # Clips stay in WAV until they are mixed, so the slot timing is not shifted by MP3 encoder delay
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(raw),
         "-af", FFMPEG_FILTER, "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le", str(wav_path)],
        check=True,
    )


def to_mp3(src, filepath):
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(src),
         "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "48k", str(filepath)],
        check=True,
    )


def read_wav(path):
    with wave.open(str(path)) as f:
        return np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16).astype(np.float32) / 32768


def write_wav(path, samples):
    with wave.open(str(path), "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(SAMPLE_RATE)
        f.writeframes((np.clip(samples, -1, 1) * 32767).astype(np.int16).tobytes())


def mix(parts, filepath, tmp):
    end = max(start + len(audio) / SAMPLE_RATE for start, audio in parts)
    samples = np.zeros(int((end + 0.4) * SAMPLE_RATE))
    for start, audio in parts:
        i = int(round(start * SAMPLE_RATE))
        samples[i:i + len(audio)] += audio
    wav = Path(tmp) / f"{filepath.stem}.wav"
    write_wav(wav, samples)
    to_mp3(wav, filepath)
    return end + 0.4


async def clip(text, voice, tmp, cache):
    key = (text, voice)
    if key not in cache:
        cache[key] = Path(tmp) / f"clip-{len(cache)}.wav"
        await synthesize_wav(text, voice, cache[key])
    return read_wav(cache[key])


async def build_story(expression, tmp, cache, filepath):
    parts = []
    end = 0.0
    for slot, (who, text) in zip(SLOTS, DIALOGUES[expression]):
        audio = await clip(text, VOICES[who], tmp, cache)
        start = max(slot, end + MIN_GAP)
        if start > slot + 1e-6:
            print(f"  ! story-{expression}: '{text}' starts at {start:.2f}s instead of {slot:.2f}s")
        parts.append((start, audio))
        end = start + len(audio) / SAMPLE_RATE
    return mix(parts, filepath, tmp)


async def build_reply(expression, tmp, cache, filepath):
    who, text = REPLIES[expression]
    line = await clip(text, VOICES[who], tmp, cache)
    question = await clip("What do you say?", TEACHER, tmp, cache)
    return mix([(0.0, line), (len(line) / SAMPLE_RATE + REPLY_GAP, question)], filepath, tmp)


async def generate_audio():
    singles = {"what-do-you-say.mp3": ("What do you say?", TEACHER)}
    for expression, (word, short) in EXPRESSIONS.items():
        singles[f"word-{expression}.mp3"] = (f"{word[0].upper()}{word[1:]}.", (TEACHER[0], WORD_RATE, TEACHER[2]))
        singles[f"find-{expression}.mp3"] = (f"Which one is {word}?", TEACHER)
        singles[f"bear-{expression}.mp3"] = (short, VOICES["bear"])
    total = len(singles) + len(DIALOGUES) + len(REPLIES)
    print(f"Generating {total} audio files for S1 Social...")

    with tempfile.TemporaryDirectory() as tmp:
        cache = {}
        for filename, (text, voice) in singles.items():
            filepath = OUTPUT_DIR / filename
            if filepath.exists():
                print(f"  Skipping {filename} (already exists)")
                continue
            try:
                wav = Path(tmp) / f"{filepath.stem}.wav"
                await synthesize_wav(text, voice, wav)
                to_mp3(wav, filepath)
                print(f"  ✓ Generated {filename}")
            except Exception as e:
                print(f"  ✗ Error generating {filename}: {e}")

        for prefix, ids, build in [("story", DIALOGUES, build_story), ("reply", REPLIES, build_reply)]:
            for expression in ids:
                filepath = OUTPUT_DIR / f"{prefix}-{expression}.mp3"
                if filepath.exists():
                    print(f"  Skipping {filepath.name} (already exists)")
                    continue
                try:
                    length = await build(expression, tmp, cache, filepath)
                    print(f"  ✓ Generated {filepath.name} ({length:.2f}s)")
                except Exception as e:
                    print(f"  ✗ Error generating {filepath.name}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
