#!/usr/bin/env python3
"""
S1 Body Theme Audio Generator
==============================

Generates all audio files for the S1 Body theme with edge-tts, using the same
voices as the Pet theme: the teacher voice en-US-EmmaNeural for words and
commands, and the child voice en-US-AnaNeural for the child in the pictures.
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

Files (one per body part unless noted):
  word-{p}.mp3        the word ("Nose.") - flash cards, memory match, tap-the-spot answers
  touch-{p}.mp3       "Touch your nose!" - tap-the-spot prompt, "Touch it" lesson
  this-is-{p}.mp3     "This is my nose." - answer options of "Say it"
  how-many-{p}.mp3    "How many eyes?" - for the parts in COUNTED
  what-is-this.mp3
  song-{n}.mp3        the n-th scene of "Head, Shoulders, Knees and Toes"

The song is chanted word by word on fixed beats (SONG_START, SONG_BEAT, LINES)
shared with src/components/story/bodyThings.ts, so the child in the animation
touches each part when its word is heard.
"""

import asyncio
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "body"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
CHILD_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
CHILD_RATE = "-5%"
SAMPLE_RATE = 24000

# Must match BODY_PARTS and PART_INFO in src/components/story/bodyThings.ts: part -> plural
PARTS = {
    "head": "head", "eye": "eyes", "ear": "ears", "nose": "nose", "mouth": "mouth",
    "shoulder": "shoulders", "arm": "arms", "hand": "hands", "knee": "knees",
    "leg": "legs", "foot": "feet", "toe": "toes",
}
COUNTED = ["eye", "ear", "nose", "mouth", "hand", "toe"]

# Must match SONG_START, SONG_BEAT and SONG_LINES in src/components/story/bodyThings.ts.
# The body parts fall on the beats; "and" is a pickup 0.33 beat before the next word.
SONG_START = 0.4
SONG_BEAT = 1.0
HEAD_SHOULDERS = [("Head", 0), ("shoulders", 1), ("knees", 2), ("and", 2.67), ("toes", 3), ("knees", 4), ("and", 4.67), ("toes", 5)]
LINES = [
    HEAD_SHOULDERS,
    [("Eyes", 0), ("and", 0.67), ("ears", 1), ("and", 1.67), ("mouth", 2), ("and", 2.67), ("nose", 3)],
    [("Arms", 0), ("and", 0.67), ("legs", 1), ("and", 1.67), ("hands", 2), ("and", 2.67), ("feet", 3)],
    HEAD_SHOULDERS,
]
MIN_GAP = 0.03

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=20,apad=pad_dur=0.04,loudnorm=I=-16:TP=-1.5"
)


async def synthesize_wav(text, voice, rate, wav_path):
    raw = wav_path.with_suffix(".raw.mp3")
    await edge_tts.Communicate(text, voice, rate=rate).save(str(raw))
    # Clips stay in WAV until they are mixed, so the beat timing is not shifted by MP3 encoder delay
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


async def build_song(number, tokens, clips, tmp, filepath):
    parts = []
    end = 0.0
    for word, beat in tokens:
        key = word.lower()
        if key not in clips:
            clips[key] = Path(tmp) / f"song-{key}.wav"
            # "and" is said quickly so it fits before the next beat
            await synthesize_wav(word, CHILD_VOICE, "+30%" if key == "and" else "+0%", clips[key])
        audio = read_wav(clips[key])
        slot = SONG_START + beat * SONG_BEAT
        start = max(slot, end + MIN_GAP)
        if start > slot + 1e-6:
            print(f"  ! song-{number}: '{word}' starts at {start:.2f}s instead of {slot:.2f}s")
        parts.append((start, audio))
        end = start + len(audio) / SAMPLE_RATE

    mix = np.zeros(int((end + 0.5) * SAMPLE_RATE))
    for start, audio in parts:
        i = int(round(start * SAMPLE_RATE))
        mix[i:i + len(audio)] += audio
    wav = Path(tmp) / f"song-{number}.wav"
    write_wav(wav, mix)
    to_mp3(wav, filepath)
    return end + 0.5


def build_clip_files():
    files = {"what-is-this.mp3": ("What's this?", TEACHER_VOICE, QUESTION_RATE)}
    for part, plural in PARTS.items():
        files[f"word-{part}.mp3"] = (f"{part.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"touch-{part}.mp3"] = (f"Touch your {plural}!", TEACHER_VOICE, QUESTION_RATE)
        files[f"this-is-{part}.mp3"] = (f"This is my {part}.", CHILD_VOICE, CHILD_RATE)
    for part in COUNTED:
        files[f"how-many-{part}.mp3"] = (f"How many {PARTS[part]}?", TEACHER_VOICE, QUESTION_RATE)
    return files


async def generate_audio():
    clip_files = build_clip_files()
    print(f"Generating {len(clip_files) + len(LINES)} audio files for S1 Body...")

    with tempfile.TemporaryDirectory() as tmp:
        for filename, (text, voice, rate) in clip_files.items():
            filepath = OUTPUT_DIR / filename
            if filepath.exists():
                print(f"  Skipping {filename} (already exists)")
                continue
            try:
                wav = Path(tmp) / f"{filepath.stem}.wav"
                await synthesize_wav(text, voice, rate, wav)
                to_mp3(wav, filepath)
                print(f"  ✓ Generated {filename}")
            except Exception as e:
                print(f"  ✗ Error generating {filename}: {e}")

        clips = {}
        for number, tokens in enumerate(LINES, start=1):
            filepath = OUTPUT_DIR / f"song-{number}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue
            try:
                length = await build_song(number, tokens, clips, tmp, filepath)
                print(f"  ✓ Generated {filepath.name} ({length:.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
