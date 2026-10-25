#!/usr/bin/env python3
"""
S1 Colors Theme Audio Generator
================================

Generates all audio files for the S1 Colors theme with edge-tts, using the same
voices as the Pet theme: the teacher voice en-US-EmmaNeural for words and
questions, and the child voice en-US-AnaNeural for Little Bear.
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

Files (one per color unless noted):
  word-{c}.mp3     the color word ("Red.") - flash cards, find-all taps, memory match
  which-{c}.mp3    "Which one is red?" - listen and find
  its-{c}.mp3      "It's red." - answer options of "What color is it?"
  line-{c}.mp3     "It's red! A red apple!" - end of "Paint it"
  paint-{c}.mp3    "Paint the apple red!" - prompt of "Paint it"
  find-{c}.mp3     "Find all the red things!" - prompt of the find-all game
  story-{c}.mp3    one story scene: the teacher asks, Little Bear answers with line-{c}
  what-color.mp3   "What color is it?"

The story scene is mixed on a fixed timeline (SLOTS) shared with
src/components/story/colorThings.ts, so Little Bear answers right after the
colour has been brushed on.
"""

import asyncio
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "colors"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"
SAMPLE_RATE = 24000

COLORS = ["red", "orange", "yellow", "green", "blue", "purple", "pink", "brown", "black", "white"]

# Must match COLOR_THINGS in src/components/story/colorThings.ts
THINGS = {
    "red": "apple", "orange": "carrot", "yellow": "duck", "green": "frog", "blue": "bird",
    "purple": "grapes", "pink": "pig", "brown": "teddy bear", "black": "cat", "white": "snowman",
}

# Start of the question and of Little Bear's answer; the answer must match ANSWER_AT in colorThings.ts
SLOTS = [0.2, 2.1]
MIN_GAP = 0.15

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


# Must match answerLine in src/data/lessons/colors.ts
def answer_line(color):
    thing = THINGS[color]
    # "grapes" is plural and takes no article
    noun = f"{color} {thing}" if thing == "grapes" else f"a {color} {thing}"
    return f"It's {color}! {noun[0].upper()}{noun[1:]}!"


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


def build_clip_files():
    files = {"what-color.mp3": ("What color is it?", TEACHER_VOICE, QUESTION_RATE)}
    for color in COLORS:
        thing = THINGS[color]
        files[f"word-{color}.mp3"] = (f"{color.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"which-{color}.mp3"] = (f"Which one is {color}?", TEACHER_VOICE, QUESTION_RATE)
        files[f"its-{color}.mp3"] = (f"It's {color}.", BEAR_VOICE, BEAR_RATE)
        files[f"line-{color}.mp3"] = (answer_line(color), BEAR_VOICE, BEAR_RATE)
        files[f"paint-{color}.mp3"] = (f"Paint the {thing} {color}!", TEACHER_VOICE, QUESTION_RATE)
        files[f"find-{color}.mp3"] = (f"Find all the {color} things!", TEACHER_VOICE, QUESTION_RATE)
    return files


def compose_story(color, wavs, tmp, filepath):
    parts = []
    end = 0.0
    for slot, name in zip(SLOTS, ["what-color", f"line-{color}"]):
        audio = read_wav(wavs[name])
        start = max(slot, end + MIN_GAP)
        if start > slot + 1e-6:
            print(f"  ! story-{color}: {name} starts at {start:.2f}s instead of {slot:.2f}s")
        parts.append((start, audio))
        end = start + len(audio) / SAMPLE_RATE

    mix = np.zeros(int((end + 0.4) * SAMPLE_RATE))
    for start, audio in parts:
        i = int(round(start * SAMPLE_RATE))
        mix[i:i + len(audio)] += audio
    wav = Path(tmp) / f"story-{color}.wav"
    write_wav(wav, mix)
    to_mp3(wav, filepath)
    return end + 0.4


async def generate_audio():
    clip_files = build_clip_files()
    print(f"Generating {len(clip_files) + len(COLORS)} audio files for S1 Colors...")

    with tempfile.TemporaryDirectory() as tmp:
        wavs = {}
        for filename, (text, voice, rate) in clip_files.items():
            name = filename[:-4]
            wavs[name] = Path(tmp) / f"{name}.wav"
            filepath = OUTPUT_DIR / filename
            # Stories are mixed from the question and the answer WAVs, so those are synthesized even when their mp3 exists
            needed_for_story = name == "what-color" or name.startswith("line-")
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

        for color in COLORS:
            filepath = OUTPUT_DIR / f"story-{color}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue
            try:
                length = compose_story(color, wavs, tmp, filepath)
                print(f"  ✓ Generated {filepath.name} ({length:.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
