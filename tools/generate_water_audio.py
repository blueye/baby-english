#!/usr/bin/env python3
"""
S1 Water Theme Audio Generator
==============================

Generates the audio of the Water theme ("Playing in the Water", Units 1 and 3)
with edge-tts, using the same voices as the Market theme: the teacher voice
en-US-EmmaNeural reads words and questions, Little Bear is the child voice
en-US-AnaNeural and Mama Bear is en-US-JennyNeural.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files:
  word-{w}.mp3          the bare word for flash cards and memory match
  where-pool.mp3        "Where is the pool?" - listen and pick the picture
  it-is-pool.mp3        "It is a pool." - key sentence, said by Little Bear
  i-can-swim.mp3        "I can swim." - key sentence, said by Little Bear
  fish-can-swim.mp3     "Fish can swim." - key sentence, said by Little Bear
  what-is-this.mp3 / what-does-bear-say.mp3 / what-can-fish-do.mp3  questions of the sentence stage
  can-{animal}.mp3      "Can a duck swim?" - question of the "Who can swim?" stage
  {animal}-can.mp3      "A duck can swim." - answer option, said by Little Bear
  {animal}-cant.mp3     "A duck can't swim." - answer option, said by Little Bear
  ask-{animal}.mp3      "Can a lion swim?", a pause to answer, then "Yes! A lion can swim." - home question game
  story-{page}.mp3      one page of either unit's story
  cue-{page}.mp3 / answer-{page}.mp3 / other-{page}.mp3  Unit 3 prompts and answer choices
  home-{page}.mp3      Unit 3 cue, pause to speak, and model answer

Each story page is a short dialogue. The second line starts at a fixed time (SLOTS),
so the animation in src/components/story/playingInTheWaterScenes.tsx can act it out
exactly when it is heard. A line that is longer than its slot pushes the next line
back and is reported as a warning; the slots and the animation timings then need to
be moved together.
"""

import asyncio
import json
import subprocess
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "public" / "audio" / "s1" / "water"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
UNIT3 = json.loads((ROOT / "src" / "data" / "waterUnit3.json").read_text(encoding="utf-8"))

TEACHER = ("en-US-EmmaNeural", "-10%")
VOICES = {
    "bear": ("en-US-AnaNeural", "-5%"),
    "mom": ("en-US-JennyNeural", "-10%"),
}
WORD_RATE = "-20%"
SAMPLE_RATE = 24000

WORDS = ["pool", "swim", *UNIT3["words"]]

# Must match SWIMMERS in src/components/story/waterThings.ts
SWIMMERS = {
    "fish": True,
    "duck": True,
    "dog": True,
    "lion": True,
    "elephant": True,
    "chicken": False,
    "giraffe": False,
}

# Start time (seconds) of the second line of each page. Must match T in src/components/story/playingInTheWaterScenes.tsx
SLOTS = {
    "fish": 3.0,
    "pool": 1.9,
    "swim": 1.3,
    "too": 1.6,
}
MIN_GAP = 0.15
# Time to answer before the model answer in ask-*.mp3 and home-*.mp3
ANSWER_GAP = 2.5

# Must match STORY in src/components/story/waterThings.ts
STORY = {
    "fish": [("bear", "Look, Mama! A fish!"), ("mom", "Fish can swim.")],
    "pool": [("bear", "What's this, Mama?"), ("mom", "It is a pool.")],
    "swim": [("bear", "I can swim!"), ("mom", "Wow! Good job!")],
    "too": [("bear", "Fish can swim."), ("bear", "I can swim, too!")],
}

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)

MP3 = ["-c:a", "libmp3lame", "-b:a", "48k"]
# Intermediate clips stay in WAV so the slot timing is not shifted by MP3 encoder delay
WAV = ["-c:a", "pcm_s16le"]


def article(animal):
    return "an" if animal[0] in "aeiou" else "a"


def can_line(animal, can):
    verb = "can" if can else "can't"
    return f"{article(animal).capitalize()} {animal} {verb} swim."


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
        "where-pool.mp3": ("Where is the pool?", *TEACHER),
        "it-is-pool.mp3": ("It is a pool.", *bear),
        "i-can-swim.mp3": ("I can swim.", *bear),
        "fish-can-swim.mp3": ("Fish can swim.", *bear),
        "what-is-this.mp3": ("What's this?", *TEACHER),
        "what-does-bear-say.mp3": ("What does Little Bear say?", *TEACHER),
        "what-can-fish-do.mp3": ("What can fish do?", *TEACHER),
    }
    for word in WORDS:
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER[0], WORD_RATE)
    for name, scene in UNIT3["scenes"].items():
        files[f"cue-{name}.mp3"] = (scene["cue"]["en"], *bear)
        files[f"answer-{name}.mp3"] = (scene["answer"]["en"], *VOICES["mom"])
        files[f"other-{name}.mp3"] = (scene["other"]["en"], *VOICES["mom"])
    for animal in SWIMMERS:
        files[f"can-{animal}.mp3"] = (f"Can {article(animal)} {animal} swim?", *TEACHER)
        files[f"{animal}-can.mp3"] = (can_line(animal, True), *bear)
        files[f"{animal}-cant.mp3"] = (can_line(animal, False), *bear)
    return files


def build_dialogues():
    """File name -> (first line, second line, start of the second line); a line is (text, voice, rate)."""
    dialogues = {}
    for name, lines in STORY.items():
        first, second = [(text, *VOICES[who]) for who, text in lines]
        dialogues[f"story-{name}.mp3"] = (first, second, SLOTS[name])
    for name, scene in UNIT3["scenes"].items():
        cue = (scene["cue"]["en"], *VOICES["bear"])
        answer = (scene["answer"]["en"], *VOICES["mom"])
        dialogues[f"story-{name}.mp3"] = (cue, answer, scene["answerAt"])
        dialogues[f"home-{name}.mp3"] = (cue, answer, None)
    for animal, can in SWIMMERS.items():
        question = (f"Can {article(animal)} {animal} swim?", *TEACHER)
        answer = (f"{'Yes' if can else 'No'}! {can_line(animal, can)}", *VOICES["bear"])
        dialogues[f"ask-{animal}.mp3"] = (question, answer, None)
    return dialogues


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Water...")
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

    dialogues = build_dialogues()
    print(f"Generating {len(dialogues)} dialogue files...")
    with tempfile.TemporaryDirectory() as tmp:
        for filename, (first, second, slot) in dialogues.items():
            filepath = OUTPUT_DIR / filename
            if filepath.exists():
                print(f"  Skipping {filename} (already exists)")
                continue
            try:
                clips = []
                for i, (text, voice, rate) in enumerate([first, second]):
                    clip = Path(tmp) / f"{filepath.stem}-{i}.wav"
                    await synthesize(text, voice, rate, clip, WAV)
                    clips.append(clip)
                # The question game has no animation to follow, only a fixed pause to answer in
                start = slot if slot is not None else duration(clips[0]) + ANSWER_GAP
                compose(filename, *clips, start, filepath)
                print(f"  ✓ Generated {filename} ({duration(filepath):.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filename}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
