#!/usr/bin/env python3
"""
S1 Numbers Theme Audio Generator
=================================

Generates all audio files for the S1 Numbers theme with edge-tts, using the
same voices as the Pet theme: the teacher voice en-US-EmmaNeural for words and
questions, and the child voice en-US-AnaNeural for Little Bear counting.
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

Files:
  word-{w}.mp3        the number word ("One.") - flash cards, answer options, memory match
  where-{w}.mp3       "Where is number seven?" - listen and find
  count-{n}.mp3       Little Bear counting ("Three!") - one per tap in "Count it"
  total-{n}.mp3       "Three balloons!" - end of a story scene and of "Count it"
  story-{n}.mp3       one story scene: counts n on the beats, then says the total
  lets-count-{k}.mp3  "Let's count the balloons!" - prompt of "Count it"
  how-many.mp3, missing.mp3

The story scene is mixed on a fixed timeline (COUNT_START, BEAT) shared with
src/components/story/countingThings.ts, so each object pops up exactly when its
number is heard. A clip that is longer than its slot pushes the next one back
and is reported as a warning; the timeline then needs to be changed in both places.
"""

import asyncio
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "numbers"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"
SAMPLE_RATE = 24000

WORDS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"]

# Must match STORY_THINGS in src/components/story/countingThings.ts
THINGS = {
    "sun": "sun", "bird": "birds", "balloon": "balloons", "flower": "flowers", "fish": "fish",
    "apple": "apples", "star": "stars", "butterfly": "butterflies", "duck": "ducks", "cookie": "cookies",
}
STORY_KINDS = list(THINGS)

# Must match COUNT_START and BEAT in src/components/story/countingThings.ts
COUNT_START = 0.6
BEAT = 0.8
MIN_GAP = 0.08

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


async def synthesize_wav(text, voice, rate, wav_path):
    raw = wav_path.with_suffix(".raw.mp3")
    await edge_tts.Communicate(text, voice, rate=rate).save(str(raw))
    # Clips stay in WAV until the scene is mixed, so the slot timing is not shifted by MP3 encoder delay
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


def total_line(n):
    return f"{WORDS[n - 1].capitalize()} {THINGS[STORY_KINDS[n - 1]]}!"


def build_clip_files():
    files = {
        "how-many.mp3": ("How many apples?", TEACHER_VOICE, QUESTION_RATE),
        "missing.mp3": ("Which number is missing?", TEACHER_VOICE, QUESTION_RATE),
    }
    for n, word in enumerate(WORDS, start=1):
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{word}.mp3"] = (f"Where is number {word}?", TEACHER_VOICE, QUESTION_RATE)
        files[f"count-{n}.mp3"] = (f"{word.capitalize()}!", BEAR_VOICE, BEAR_RATE)
        files[f"total-{n}.mp3"] = (total_line(n), BEAR_VOICE, BEAR_RATE)
    for kind, plural in THINGS.items():
        if kind != "sun":
            files[f"lets-count-{kind}.mp3"] = (f"Let's count the {plural}!", TEACHER_VOICE, QUESTION_RATE)
    return files


def compose_story(n, wavs, tmp, filepath):
    events = [(COUNT_START + (k - 1) * BEAT, f"count-{k}") for k in range(1, n + 1)]
    events.append((COUNT_START + n * BEAT, f"total-{n}"))

    parts = []
    end = 0.0
    for slot, name in events:
        audio = read_wav(wavs[name])
        start = max(slot, end + MIN_GAP)
        if start > slot + 1e-6:
            print(f"  ! story-{n}: {name} starts at {start:.2f}s instead of {slot:.2f}s")
        parts.append((start, audio))
        end = start + len(audio) / SAMPLE_RATE

    mix = np.zeros(int((end + 0.4) * SAMPLE_RATE))
    for start, audio in parts:
        i = int(round(start * SAMPLE_RATE))
        mix[i:i + len(audio)] += audio
    wav = Path(tmp) / f"story-{n}.wav"
    write_wav(wav, mix)
    to_mp3(wav, filepath)
    return end + 0.4


async def generate_audio():
    clip_files = build_clip_files()
    print(f"Generating {len(clip_files) + len(WORDS)} audio files for S1 Numbers...")

    with tempfile.TemporaryDirectory() as tmp:
        wavs = {}
        for filename, (text, voice, rate) in clip_files.items():
            name = filename[:-4]
            wavs[name] = Path(tmp) / f"{name}.wav"
            filepath = OUTPUT_DIR / filename
            # Stories are mixed from the count/total WAVs, so those are synthesized even when their mp3 exists
            needed_for_story = name.startswith(("count-", "total-"))
            if filepath.exists() and not needed_for_story:
                print(f"  Skipping {filename} (already exists)")
                continue
            try:
                await synthesize_wav(text, voice, rate, wavs[name])
                if not filepath.exists():
                    to_mp3(wavs[name], filepath)
                    print(f"  ✓ Generated {filename}")
            except Exception as e:
                print(f"  ✗ Error generating {filename}: {e}")

        for n in range(1, len(WORDS) + 1):
            filepath = OUTPUT_DIR / f"story-{n}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue
            try:
                length = compose_story(n, wavs, tmp, filepath)
                print(f"  ✓ Generated {filepath.name} ({length:.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
