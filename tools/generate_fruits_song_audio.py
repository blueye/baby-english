#!/usr/bin/env python3
"""
S1 Fruits Song Audio Generator
===============================

Generates the audio of the class song "Are You Hungry?" (Fruits lesson 5) with
edge-tts, using the same voices as the Habit theme: the teacher voice
en-US-EmmaNeural asks "Are you hungry?", and the child voice en-US-AnaNeural
answers as Little Bear.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files:
  song-{w}.mp3  one scene of the song: hungry (opening), apple, banana, watermelon, grapes

Each scene is a short dialogue. Every line starts at a fixed time (SLOTS), so the
animation in src/components/story/areYouHungryScenes.tsx can pop the speech
bubbles and play "eating" exactly when the line is heard. A line that is longer
than its slot pushes the following lines back and is reported as a warning;
the slots and the animation timings then need to be moved together.
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "fruits"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"
SAMPLE_RATE = 24000

# Start time (seconds) of each line: question, answer, "I like ...", "Yummy!".
# Must match T in src/components/story/areYouHungryScenes.tsx
SLOTS = [0.0, 1.5, 3.0, 4.6]
MIN_GAP = 0.15

QUESTION = "Are you hungry?"

# Must match the English lines of SONG in src/data/lessons/fruits.ts
SONG = {
    "hungry": [QUESTION, "Yes, I am!"],
    "apple": [QUESTION, "Yes, I am.", "I like apples.", "Yummy!"],
    "banana": [QUESTION, "Yes, I am.", "I like bananas.", "Yummy!"],
    "watermelon": [QUESTION, "Yes, I am.", "I like watermelon.", "Yummy!"],
    "grapes": [QUESTION, "Yes, I am.", "I like grapes.", "Yummy!"],
}

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


def duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        check=True, capture_output=True, text=True,
    )
    return float(out.stdout.strip())


async def synthesize(text, voice, rate, wav_path):
    raw = wav_path.with_suffix(".raw.mp3")
    await edge_tts.Communicate(text, voice, rate=rate).save(str(raw))
    # Intermediate clips stay in WAV so the slot timing is not shifted by MP3 encoder delay
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(raw),
         "-af", FFMPEG_FILTER, "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le", str(wav_path)],
        check=True,
    )


def compose(name, clips, filepath):
    """Joins the clips with silence so that each one starts at its slot."""
    pads = []
    end = 0.0
    for i, clip in enumerate(clips):
        start = max(SLOTS[i], end + MIN_GAP) if i else 0.0
        if start > SLOTS[i] + 1e-6:
            print(f"  ! {name}: line {i + 1} starts at {start:.2f}s instead of {SLOTS[i]:.2f}s")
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
         "-t", f"{end + 0.5:.2f}", "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "48k", str(filepath)],
        check=True,
    )


async def generate_audio():
    print(f"Generating {len(SONG)} song files for S1 Fruits...")
    with tempfile.TemporaryDirectory() as tmp:
        clips = {}
        for name, lines in SONG.items():
            filepath = OUTPUT_DIR / f"song-{name}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue

            try:
                for i, text in enumerate(lines):
                    if text not in clips:
                        voice, rate = (TEACHER_VOICE, QUESTION_RATE) if i == 0 else (BEAR_VOICE, BEAR_RATE)
                        clips[text] = Path(tmp) / f"clip-{len(clips)}.wav"
                        await synthesize(text, voice, rate, clips[text])
                compose(name, [clips[text] for text in lines], filepath)
                print(f"  ✓ Generated {filepath.name} ({duration(filepath):.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
