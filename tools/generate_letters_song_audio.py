#!/usr/bin/env python3
"""
S1 Letters Song Audio Generator
================================

Generates the audio of the "ABC Song" (Letters lesson "Sing ABC") with edge-tts,
in Little Bear's voice (en-US-AnaNeural, the child voice of the Pet theme).
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

Files:
  abc-{1..4}.mp3  one line of the song: the letters chanted on the beats
  abc-5.mp3       "Now I know my ABCs. Next time won't you sing with me?"

The letters are mixed on a fixed timeline (LETTER_START, LETTER_BEAT) shared with
src/components/story/abcSong.ts, so each letter tile pops up exactly when the
letter is heard. A letter that is longer than its beat pushes the next one back
and is reported as a warning; the timeline then needs to be changed in both places.
"""

import asyncio
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "letters"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

BEAR_VOICE = "en-US-AnaNeural"
BEAR_RATE = "-5%"
SAMPLE_RATE = 24000

# Must match ABC_LINES, LETTER_START and LETTER_BEAT in src/components/story/abcSong.ts
ABC_LINES = ["abcdefg", "hijklmnop", "qrstuv", "wxyz"]
LETTER_START = 0.5
LETTER_BEAT = 0.6
MIN_GAP = 0.05
LAST_LINE = "Now I know my ABCs. Next time won't you sing with me?"

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.06,loudnorm=I=-16:TP=-1.5"
)


async def synthesize_wav(text, wav_path):
    raw = wav_path.with_suffix(".raw.mp3")
    await edge_tts.Communicate(text, BEAR_VOICE, rate=BEAR_RATE).save(str(raw))
    # Clips stay in WAV until the line is mixed, so the beat timing is not shifted by MP3 encoder delay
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


async def build_line(number, letters, clips, tmp, filepath):
    parts = []
    end = 0.0
    for k, letter in enumerate(letters):
        if letter not in clips:
            clips[letter] = Path(tmp) / f"letter-{letter}.wav"
            await synthesize_wav(f"{letter.upper()}!", clips[letter])
        audio = read_wav(clips[letter])
        slot = LETTER_START + k * LETTER_BEAT
        start = max(slot, end + MIN_GAP)
        if start > slot + 1e-6:
            print(f"  ! abc-{number}: {letter.upper()} starts at {start:.2f}s instead of {slot:.2f}s")
        parts.append((start, audio))
        end = start + len(audio) / SAMPLE_RATE

    mix = np.zeros(int((end + 0.4) * SAMPLE_RATE))
    for start, audio in parts:
        i = int(round(start * SAMPLE_RATE))
        mix[i:i + len(audio)] += audio
    wav = Path(tmp) / f"abc-{number}.wav"
    write_wav(wav, mix)
    to_mp3(wav, filepath)
    return end + 0.4


async def generate_audio():
    print(f"Generating {len(ABC_LINES) + 1} song files for S1 Letters...")
    with tempfile.TemporaryDirectory() as tmp:
        clips = {}
        for number, letters in enumerate(ABC_LINES, start=1):
            filepath = OUTPUT_DIR / f"abc-{number}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue
            try:
                length = await build_line(number, letters, clips, tmp, filepath)
                print(f"  ✓ Generated {filepath.name} ({length:.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

        filepath = OUTPUT_DIR / f"abc-{len(ABC_LINES) + 1}.mp3"
        if filepath.exists():
            print(f"  Skipping {filepath.name} (already exists)")
        else:
            wav = Path(tmp) / "last.wav"
            await synthesize_wav(LAST_LINE, wav)
            to_mp3(wav, filepath)
            print(f"  ✓ Generated {filepath.name}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
