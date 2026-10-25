#!/usr/bin/env python3
"""
S1 Farm Theme Audio Generator
==============================

Generates all audio files for the S1 Farm theme (story "On the Farm") with
edge-tts. The teacher voice en-US-EmmaNeural reads words and questions, Little
Bear is the child voice en-US-AnaNeural, and each animal call is a voice with
its own pitch (a deep "Moo!", a high "Cluck!").
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

Files (one per animal):
  word-{a}.mp3       the word ("Cow.") - flash cards, memory match, farm game answers
  where-{a}.mp3      "Where is the cow?" - listen and find, farm game
  call-{a}.mp3       the animal call ("Moo! Moo!")
  says-{a}.mp3       "The cow says moo." - answer options of "Say it"
  what-says-{a}.mp3  "What does the cow say?" - prompt of "Say it"
  who-{a}.mp3        the call, then "Who says moo?" - prompt of "Who says it?"
  story-{a}.mp3      one story scene mixed on SLOTS: "Look! A cow!", the call, "The cow says moo!"

The story lines start at fixed times (SLOTS) shared with
src/components/story/farmThings.ts, so the call bubble pops up with the call.
"""

import asyncio
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "farm"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER = ("en-US-EmmaNeural", "-10%", "+0Hz")
TEACHER_WORD = ("en-US-EmmaNeural", "-20%", "+0Hz")
BEAR = ("en-US-AnaNeural", "-5%", "+0Hz")
SAMPLE_RATE = 24000

# Must match FARM_INFO in src/components/story/farmThings.ts: animal -> (sound, call, voice of the call)
ANIMALS = {
    "cow": ("moo", "Moo! Moo!", ("en-US-GuyNeural", "-10%", "-20Hz")),
    "pig": ("oink", "Oink! Oink!", ("en-US-AnaNeural", "-5%", "-10Hz")),
    "sheep": ("baa", "Baa! Baa!", ("en-US-AnaNeural", "-10%", "+10Hz")),
    "horse": ("neigh", "Neigh!", ("en-US-GuyNeural", "-10%", "+10Hz")),
    "chicken": ("cluck", "Cluck! Cluck!", ("en-US-AnaNeural", "+10%", "+30Hz")),
    "duck": ("quack", "Quack! Quack!", ("en-US-AnaNeural", "+0%", "+20Hz")),
    "goat": ("maa", "Maa! Maa!", ("en-US-AnaNeural", "-10%", "+15Hz")),
    "dog": ("woof", "Woof! Woof!", ("en-US-GuyNeural", "+0%", "+0Hz")),
}

# Must match FARM_SLOTS in src/components/story/farmThings.ts
SLOTS = [0.3, 2.6, 5.3]
MIN_GAP = 0.15
WHO_GAP = 0.4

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


def on_slots(name, clips):
    parts = []
    end = 0.0
    for slot, audio in zip(SLOTS, clips):
        start = max(slot, end + MIN_GAP)
        if start > slot + 1e-6:
            print(f"  ! {name}: line starts at {start:.2f}s instead of {slot:.2f}s")
        parts.append((start, audio))
        end = start + len(audio) / SAMPLE_RATE
    return parts


async def generate_audio():
    print(f"Generating {len(ANIMALS) * 7} audio files for S1 Farm...")
    with tempfile.TemporaryDirectory() as tmp:
        async def clip(name, text, voice, save=True):
            wav = Path(tmp) / f"{name}.wav"
            await synthesize_wav(text, voice, wav)
            filepath = OUTPUT_DIR / f"{name}.mp3"
            if save and not filepath.exists():
                to_mp3(wav, filepath)
                print(f"  ✓ Generated {filepath.name}")
            return read_wav(wav)

        for animal, (sound, call, voice) in ANIMALS.items():
            try:
                await clip(f"word-{animal}", f"{animal.capitalize()}.", TEACHER_WORD)
                await clip(f"where-{animal}", f"Where is the {animal}?", TEACHER)
                await clip(f"what-says-{animal}", f"What does the {animal} say?", TEACHER)
                call_audio = await clip(f"call-{animal}", call, voice)
                says_audio = await clip(f"says-{animal}", f"The {animal} says {sound}.", BEAR)
                look_audio = await clip(f"look-{animal}", f"Look! A {animal}!", BEAR, save=False)
                who_audio = await clip(f"who-says-{animal}", f"Who says {sound}?", TEACHER, save=False)

                story = OUTPUT_DIR / f"story-{animal}.mp3"
                if not story.exists():
                    length = mix(on_slots(story.stem, [look_audio, call_audio, says_audio]), story, tmp)
                    print(f"  ✓ Generated {story.name} ({length:.2f}s)")
                who = OUTPUT_DIR / f"who-{animal}.mp3"
                if not who.exists():
                    mix([(0.0, call_audio), (len(call_audio) / SAMPLE_RATE + WHO_GAP, who_audio)], who, tmp)
                    print(f"  ✓ Generated {who.name}")
            except Exception as e:
                print(f"  ✗ Error generating files for {animal}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
