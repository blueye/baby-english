#!/usr/bin/env python3
"""
S1 Market Theme Audio Generator
================================

Generates the audio of the Market theme (textbook unit "Go to the Market", Unit 1)
with edge-tts, using the same voices as the Social theme: the teacher voice
en-US-EmmaNeural reads words and questions, Little Bear is the child voice
en-US-AnaNeural and Mama Bear is en-US-JennyNeural.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files:
  word-{w}.mp3        the bare word: bag, list, market - flash cards and memory match
  where-{w}.mp3       "Where is the bag?" - listen and pick the picture
  this-is-{w}.mp3     "This is a bag." - key sentence, said by Little Bear
  big-bag.mp3         "I can see a big bag." - key sentence, said by Little Bear
  go.mp3              "Let's go to the market." - key sentence, said by Little Bear
  what-is-this.mp3    "What's this?" - question of the sentence stage
  what-can-you-see.mp3  "What can you see?" - question of the sentence stage
  story-{page}.mp3    one page of the story: list, bag, big-bag, go, market, shop

Each story page is a short dialogue. The second line starts at a fixed time (SLOTS),
so the animation in src/components/story/goToTheMarketScenes.tsx can act it out
exactly when it is heard. A line that is longer than its slot pushes the next line
back and is reported as a warning; the slots and the animation timings then need to
be moved together.
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "market"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER = ("en-US-EmmaNeural", "-10%")
VOICES = {
    "bear": ("en-US-AnaNeural", "-5%"),
    "mom": ("en-US-JennyNeural", "-10%"),
}
WORD_RATE = "-20%"
SAMPLE_RATE = 24000

WORDS = ["bag", "list", "market"]

# Start time (seconds) of the second line of each page. Must match T in src/components/story/goToTheMarketScenes.tsx
SLOTS = {
    "list": 1.9,
    "bag": 1.2,
    "big-bag": 0.8,
    "go": 1.8,
    "market": 1.5,
    "shop": 1.7,
}
MIN_GAP = 0.15

# Must match STORY in src/components/story/marketThings.ts
STORY = {
    "list": [("bear", "What's this, Mama?"), ("mom", "This is a list.")],
    "bag": [("bear", "What's this?"), ("mom", "This is a bag.")],
    "big-bag": [("bear", "Look!"), ("bear", "I can see a big bag!")],
    "go": [("bear", "Let's go to the market!"), ("mom", "OK!")],
    "market": [("mom", "This is a market."), ("bear", "Wow!")],
    "shop": [("mom", "Apples and bananas."), ("bear", "In my big bag!")],
}

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)

MP3 = ["-c:a", "libmp3lame", "-b:a", "48k"]
# Intermediate story clips stay in WAV so the slot timing is not shifted by MP3 encoder delay
WAV = ["-c:a", "pcm_s16le"]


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


def compose(name, first, second, slot, filepath):
    """Joins the two lines with silence so that the second one starts at its slot."""
    start = max(slot, duration(first) + MIN_GAP)
    if start > slot + 1e-6:
        print(f"  ! {name}: line 2 starts at {start:.2f}s instead of {slot:.2f}s")
    pad = round((start - duration(first)) * SAMPLE_RATE)
    end = start + duration(second)
    graph = f"[0:a]apad=pad_len={pad}[a0];[a0][1:a]concat=n=2:v=0:a=1"
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(first), "-i", str(second),
         "-filter_complex", graph, "-t", f"{end + 0.5:.2f}", "-ar", str(SAMPLE_RATE), "-ac", "1", *MP3, str(filepath)],
        check=True,
    )


def build_audio_files():
    bear = VOICES["bear"]
    files = {
        "big-bag.mp3": ("I can see a big bag.", *bear),
        "go.mp3": ("Let's go to the market.", *bear),
        "what-is-this.mp3": ("What's this?", *TEACHER),
        "what-can-you-see.mp3": ("What can you see?", *TEACHER),
    }
    for word in WORDS:
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER[0], WORD_RATE)
        files[f"where-{word}.mp3"] = (f"Where is the {word}?", *TEACHER)
        files[f"this-is-{word}.mp3"] = (f"This is a {word}.", *bear)
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Market...")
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

    print(f"Generating {len(STORY)} story files...")
    with tempfile.TemporaryDirectory() as tmp:
        for name, lines in STORY.items():
            filepath = OUTPUT_DIR / f"story-{name}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue
            try:
                clips = []
                for i, (who, text) in enumerate(lines):
                    clip = Path(tmp) / f"{name}-{i}.wav"
                    await synthesize(text, *VOICES[who], clip, WAV)
                    clips.append(clip)
                compose(name, *clips, SLOTS[name], filepath)
                print(f"  ✓ Generated {filepath.name} ({duration(filepath):.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
