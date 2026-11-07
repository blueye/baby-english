#!/usr/bin/env python3
"""
S1 "What Do You Hear?" Audio Generator
======================================

Generates the audio of the class song "What Do You Hear?". The teacher voice
en-US-EmmaNeural asks and Little Bear (en-US-AnaNeural) answers with edge-tts, as in the
Farm theme; the animal calls are cut from real recordings by tools/animal_calls.py.
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

The bare words and "Where is the dog?" of the other five animals come from the Pet,
Farm and Animals themes (see ANIMAL_INFO.source in src/components/story/hearThings.ts)
and are not generated here.

Files:
  word-rooster.mp3     "Rooster." - flash cards
  where-rooster.mp3    "Where is the rooster?" - listen and find
  call-{animal}.mp3    the recorded call - memory match
  hear-{animal}.mp3    "Listen, listen. What do you hear?", then the call - who is it, say it
  i-hear-{animal}.mp3  "I hear a dog." - sentence options of "Say it"
  game-{animal}.mp3    the call, "What do you hear?", a pause to guess, then "I hear a dog!" - home guessing game
  song-{animal}.mp3    one verse of the song

Each song verse is four lines that start at fixed times (SLOTS), so the animation in
src/components/story/whatDoYouHearScenes.tsx can shake the bush and open it exactly when
the line is heard. A line that is longer than its slot pushes the following lines back
and is reported as a warning; the slots and the animation timings then need to be moved
together.
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

from animal_calls import cut_call

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "hear"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER = ("en-US-EmmaNeural", "-10%", "+0Hz")
TEACHER_WORD = ("en-US-EmmaNeural", "-20%", "+0Hz")
BEAR = ("en-US-AnaNeural", "-5%", "+0Hz")
SAMPLE_RATE = 24000

# The number of calls of each animal should match ANIMAL_INFO.call in src/components/story/hearThings.ts
ANIMALS = ["dog", "cat", "duck", "rooster", "pig", "elephant"]
QUESTION = "Listen, listen. What do you hear?"

# Start time (seconds) of each line of a verse: the question, the call, "I hear a dog!", the call again.
# Must match SLOTS in src/components/story/hearThings.ts
SLOTS = [0.0, 2.9, 5.3, 7.1]
MIN_GAP = 0.15
# Silence between the lines of hear-*.mp3 and game-*.mp3, and the time to guess before the answer in game-*.mp3
PROMPT_GAP = 0.4
GUESS_GAP = 2.5


class After(float):
    """A slot that follows the previous line after this many seconds of silence, instead of a fixed start time."""


# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)

MP3 = ["-c:a", "libmp3lame", "-b:a", "48k"]
# Intermediate clips stay in WAV so the slot timing is not shifted by MP3 encoder delay
WAV = ["-c:a", "pcm_s16le"]


def to_mp3(src, filepath):
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(src), "-ar", str(SAMPLE_RATE), "-ac", "1", *MP3, str(filepath)],
        check=True,
    )


def article(animal):
    return "an" if animal[0] in "aeiou" else "a"


def duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        check=True, capture_output=True, text=True,
    )
    return float(out.stdout.strip())


async def synthesize(text, voice, filepath, codec_args):
    name, rate, pitch = voice
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.mp3"
        await edge_tts.Communicate(text, name, rate=rate, pitch=pitch).save(str(raw))
        subprocess.run(
            ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(raw),
             "-af", FFMPEG_FILTER, "-ar", str(SAMPLE_RATE), "-ac", "1", *codec_args, str(filepath)],
            check=True,
        )


def compose(name, clips, slots, filepath):
    """Joins the clips with silence so that each one starts at its slot."""
    pads = []
    end = 0.0
    for i, clip in enumerate(clips):
        slot = end + slots[i] if isinstance(slots[i], After) else slots[i]
        start = max(slot, end + MIN_GAP) if i else 0.0
        if start > slot + 1e-6:
            print(f"  ! {name}: line {i + 1} starts at {start:.2f}s instead of {slot:.2f}s")
        if i:
            pads[-1] += start - end
        end = start + duration(clip)
        pads.append(0.0)

    inputs = []
    chains = []
    for i, (clip, pad) in enumerate(zip(clips, pads)):
        inputs += ["-i", str(clip)]
        # apad without a length (or with a zero length) pads forever, so only clips that need silence get it
        samples = round(pad * SAMPLE_RATE)
        chains.append(f"[{i}:a]apad=pad_len={samples}[a{i}]" if samples > 0 else f"[{i}:a]anull[a{i}]")
    labels = "".join(f"[a{i}]" for i in range(len(clips)))
    graph = ";".join(chains) + f";{labels}concat=n={len(clips)}:v=0:a=1"
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", *inputs, "-filter_complex", graph,
         "-t", f"{end + 0.5:.2f}", "-ar", str(SAMPLE_RATE), "-ac", "1", *MP3, str(filepath)],
        check=True,
    )


def build_audio_files():
    files = {
        "word-rooster.mp3": ("Rooster.", TEACHER_WORD),
        "where-rooster.mp3": ("Where is the rooster?", TEACHER),
    }
    for animal in ANIMALS:
        files[f"i-hear-{animal}.mp3"] = (f"I hear {article(animal)} {animal}.", BEAR)
    return files


def build_mixes():
    """File name -> (lines, slots); a line is a (text, voice) to synthesize or the name of the animal whose call it is."""
    mixes = {}
    for animal in ANIMALS:
        answer = f"I hear {article(animal)} {animal}!"
        mixes[f"song-{animal}.mp3"] = ([(QUESTION, TEACHER), animal, (answer, BEAR), animal], SLOTS)
        mixes[f"hear-{animal}.mp3"] = ([(QUESTION, TEACHER), animal], [0.0, After(PROMPT_GAP)])
        mixes[f"game-{animal}.mp3"] = ([animal, ("What do you hear?", TEACHER), (answer, BEAR)], [0.0, After(PROMPT_GAP), After(GUESS_GAP)])
    return mixes


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 What Do You Hear?...")
    for filename, (text, voice) in audio_files.items():
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            print(f"  Skipping {filename} (already exists)")
            continue
        try:
            await synthesize(text, voice, filepath, MP3)
            print(f"  ✓ Generated {filename}")
        except Exception as e:
            print(f"  ✗ Error generating {filename}: {e}")

    mixes = build_mixes()
    print(f"Generating {len(ANIMALS)} calls and {len(mixes)} mixed files...")
    with tempfile.TemporaryDirectory() as tmp:
        clips = {}
        for animal in ANIMALS:
            clips[animal] = Path(tmp) / f"call-{animal}.wav"
            cut_call(animal, clips[animal], SAMPLE_RATE)
            filepath = OUTPUT_DIR / f"call-{animal}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue
            to_mp3(clips[animal], filepath)
            print(f"  ✓ Generated {filepath.name} ({duration(clips[animal]):.2f}s)")

        for filename, (lines, slots) in mixes.items():
            filepath = OUTPUT_DIR / filename
            if filepath.exists():
                print(f"  Skipping {filename} (already exists)")
                continue
            try:
                for line in lines:
                    if line not in clips:
                        clips[line] = Path(tmp) / f"clip-{len(clips)}.wav"
                        await synthesize(*line, clips[line], WAV)
                compose(filename, [clips[line] for line in lines], slots, filepath)
                print(f"  ✓ Generated {filename} ({duration(filepath):.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filename}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
