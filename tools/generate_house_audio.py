#!/usr/bin/env python3
"""
S1 House Theme Audio Generator
===============================

Generates the audio of the House theme (class song "Can You Find a Cat?") with
edge-tts, using the same voices as the Pet theme: the teacher voice
en-US-EmmaNeural asks the questions, and the child voice en-US-AnaNeural answers
as Little Bear.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

The bare animal words and "Where is the cat?" come from the Pet theme
(public/audio/s1/pet/word-*.mp3, where-*.mp3) and are not generated here.

Files:
  word-{room}.mp3          the bare room word - flash cards and memory match
  where-{room}.mp3         "Where is the kitchen?" - listen and pick the room
  find-{animal}.mp3        "Can you find a cat?" - listen and pick the animal
  {animal}-in-{room}.mp3   "The fish is in the kitchen." - found in the house, sentence options
  find-the-{animal}.mp3    "Can you find the cat?" - home hide-and-seek, the grown-up's question
  its-in-{room}.mp3        "It's in the bathroom!" - home hide-and-seek, the child's answer
  song-{animal}.mp3        one verse of the song: cat, dog, fish, bird
  song-all.mp3             the last scene of the song, all four found

Each song scene is a short dialogue. Every line starts at a fixed time (SLOTS), so the
animation in src/components/story/canYouFindACatScenes.tsx can show the animal and
its sound exactly when the line is heard. A line that is longer than its slot pushes
the following lines back and is reported as a warning; the slots and the animation
timings then need to be moved together.
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "house"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"
SAMPLE_RATE = 24000

ANIMALS = ["cat", "dog", "bird", "fish"]
ROOMS = ["bathroom", "kitchen", "bedroom"]

# Start time (seconds) of each line of a verse: "Can you find a cat?", "Where is the cat?",
# "The cat is in the bedroom!", "Meow!". Must match T in src/components/story/canYouFindACatScenes.tsx
SLOTS = [0.0, 1.8, 3.3, 5.4]
# The last scene: "Can you find them all?", "Yes, I can!", "Cat, dog, fish and bird!"
FINALE_SLOTS = [0.0, 1.6, 3.3]
MIN_GAP = 0.15

# Must match VERSES and FINALE_LINES in src/components/story/houseThings.ts
VERSES = {
    "cat": ("bedroom", "Meow!"),
    "dog": ("bathroom", "Woof, woof!"),
    "fish": ("kitchen", "Blub, blub!"),
    "bird": ("bedroom", "Tweet, tweet!"),
}
FINALE = ["Can you find them all?", "Yes, I can!", "Cat, dog, fish and bird!"]

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


def verse_lines(animal):
    room, sound = VERSES[animal]
    return [f"Can you find a {animal}?", f"Where is the {animal}?", f"The {animal} is in the {room}!", sound]


def duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        check=True, capture_output=True, text=True,
    )
    return float(out.stdout.strip())


async def synthesize(text, voice, rate, filepath, codec_args):
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.mp3"
        await edge_tts.Communicate(text, voice, rate=rate).save(str(raw))
        subprocess.run(
            ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(raw),
             "-af", FFMPEG_FILTER, "-ar", str(SAMPLE_RATE), "-ac", "1", *codec_args, str(filepath)],
            check=True,
        )


MP3 = ["-c:a", "libmp3lame", "-b:a", "48k"]
# Intermediate song clips stay in WAV so the slot timing is not shifted by MP3 encoder delay
WAV = ["-c:a", "pcm_s16le"]


def compose(name, clips, slots, filepath):
    """Joins the clips with silence so that each one starts at its slot."""
    pads = []
    end = 0.0
    for i, clip in enumerate(clips):
        start = max(slots[i], end + MIN_GAP) if i else 0.0
        if start > slots[i] + 1e-6:
            print(f"  ! {name}: line {i + 1} starts at {start:.2f}s instead of {slots[i]:.2f}s")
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
    files = {}
    for room in ROOMS:
        files[f"word-{room}.mp3"] = (f"{room.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{room}.mp3"] = (f"Where is the {room}?", TEACHER_VOICE, QUESTION_RATE)
        files[f"its-in-{room}.mp3"] = (f"It's in the {room}!", BEAR_VOICE, BEAR_RATE)
    for animal in ANIMALS:
        files[f"find-{animal}.mp3"] = (f"Can you find a {animal}?", TEACHER_VOICE, QUESTION_RATE)
        files[f"find-the-{animal}.mp3"] = (f"Can you find the {animal}?", TEACHER_VOICE, QUESTION_RATE)
        for room in ROOMS:
            files[f"{animal}-in-{room}.mp3"] = (f"The {animal} is in the {room}.", BEAR_VOICE, BEAR_RATE)
    return files


def build_song():
    """Scene name -> (lines, slots); the first line is the teacher's, the rest are Little Bear's."""
    song = {animal: (verse_lines(animal), SLOTS) for animal in VERSES}
    song["all"] = (FINALE, FINALE_SLOTS)
    return song


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 House...")
    for filename, (text, voice, rate) in audio_files.items():
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            print(f"  Skipping {filename} (already exists)")
            continue
        try:
            await synthesize(text, voice, rate, filepath, MP3)
            print(f"  ✓ Generated {filename}")
        except Exception as e:
            print(f"  ✗ Error generating {filename}: {e}")

    song = build_song()
    print(f"Generating {len(song)} song files...")
    with tempfile.TemporaryDirectory() as tmp:
        clips = {}
        for name, (lines, slots) in song.items():
            filepath = OUTPUT_DIR / f"song-{name}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue
            try:
                for i, text in enumerate(lines):
                    if text not in clips:
                        voice, rate = (TEACHER_VOICE, QUESTION_RATE) if i == 0 else (BEAR_VOICE, BEAR_RATE)
                        clips[text] = Path(tmp) / f"clip-{len(clips)}.wav"
                        await synthesize(text, voice, rate, clips[text], WAV)
                compose(name, [clips[text] for text in lines], slots, filepath)
                print(f"  ✓ Generated {filepath.name} ({duration(filepath):.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
