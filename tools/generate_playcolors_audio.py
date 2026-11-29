#!/usr/bin/env python3
"""
S1 PlayColors Theme Audio Generator
===================================

Generates the audio of the PlayColors theme (textbook unit "Let's Play With Colors",
Units 1-2) with edge-tts. The teacher voice en-US-EmmaNeural reads words, questions and
instructions, Little Bear is the child voice en-US-AnaNeural as in the other themes, and
the dinosaur is en-US-BrianNeural raised a little so the two speakers are easy to tell apart.
The color words reuse /audio/s1/colors/word-*.mp3.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files:
  word-{part}.mp3       the bare word: tail, wings, back - flash cards and memory match
  where-{part}.mp3      "Where is the tail?" / "Where are the wings?" - tap the spot on the dinosaur
  has-tail.mp3          "The dinosaur has a tail." - key sentence, said by Little Bear
  {part}-{color}.mp3    "The tail is red." / "The wings are yellow." by Little Bear,
                        "My back is white." by the dinosaur; back-white and wings-yellow are key sentences
  what-have.mp3 / what-color-tail.mp3 / what-color-wings.mp3 / what-dino-say.mp3  questions of the say stages
  paint-{part}-{color}.mp3  "Paint the tail red!" / "Paint the dinosaur blue!" - paint stage
  blue-dino.mp3         "A blue dinosaur!" - closing line after painting the body
  story-{page}.mp3      one page of the story: blue, tail, wings, back, play

Each story page is a short dialogue. The second line starts at a fixed time (SLOTS), so
the animation in src/components/story/letsPlayWithColorsScenes.tsx can paint and act it
out exactly when it is heard. A line that is longer than its slot pushes the next line
back and is reported as a warning; the slots and the animation timings then need to be
moved together.
"""

import asyncio
import json
import subprocess
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT / "public" / "audio" / "s1" / "playcolors"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# (voice, rate, pitch)
TEACHER = ("en-US-EmmaNeural", "-10%", "+0Hz")
TEACHER_WORD = ("en-US-EmmaNeural", "-20%", "+0Hz")
VOICES = {
    "bear": ("en-US-AnaNeural", "-5%", "+0Hz"),
    "dino": ("en-US-BrianNeural", "-10%", "+10Hz"),
}
SAMPLE_RATE = 24000

PARTS = ["tail", "wings", "back"]
COLORS = ["red", "yellow", "blue", "white"]

# Must match PAINT_ROUNDS in src/data/lessons/playcolors.ts
PAINTS = [("body", "blue"), ("tail", "red"), ("wings", "yellow"), ("back", "red"), ("wings", "blue"), ("tail", "yellow")]

# Start time (seconds) of the second line of each page. Must match T in src/components/story/letsPlayWithColorsScenes.tsx
SLOTS = {
    "blue": 2.9,
    "tail": 3.0,
    "wings": 3.1,
    "back": 2.2,
    "play": 2.8,
}
MIN_GAP = 0.15

# Must match STORY in src/components/story/playColorsThings.ts
STORY = {
    "blue": [("bear", "Let's play with colors!"), ("bear", "A blue dinosaur!")],
    "tail": [("bear", "The dinosaur has a tail."), ("bear", "The tail is red!")],
    "wings": [("bear", "The dinosaur has wings!"), ("bear", "The wings are yellow.")],
    "back": [("dino", "Hello, Little Bear!"), ("dino", "My back is white.")],
    "play": [("bear", "Red, yellow, blue and white!"), ("dino", "Let's play with colors!")],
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


def color_line(part, color):
    """Must match colorLine in src/components/story/playColorsThings.ts"""
    if part == "back":
        return f"My back is {color}."
    return f"The wings are {color}." if part == "wings" else f"The tail is {color}."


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
    bear, dino = VOICES["bear"], VOICES["dino"]
    files = {
        "has-tail.mp3": ("The dinosaur has a tail.", bear),
        "what-have.mp3": ("What does the dinosaur have?", TEACHER),
        "what-color-tail.mp3": ("What color is the tail?", TEACHER),
        "what-color-wings.mp3": ("What color are the wings?", TEACHER),
        "what-dino-say.mp3": ("What does the dinosaur say?", TEACHER),
        "blue-dino.mp3": ("A blue dinosaur!", bear),
    }
    for part in PARTS:
        files[f"word-{part}.mp3"] = (f"{part.capitalize()}.", TEACHER_WORD)
        verb = "are" if part == "wings" else "is"
        files[f"where-{part}.mp3"] = (f"Where {verb} the {part}?", TEACHER)
        for color in COLORS:
            files[f"{part}-{color}.mp3"] = (color_line(part, color), dino if part == "back" else bear)
    for part, color in PAINTS:
        thing = "dinosaur" if part == "body" else part
        files[f"paint-{part}-{color}.mp3"] = (f"Paint the {thing} {color}!", TEACHER)
    return files


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 PlayColors...")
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

    print(f"Generating {len(STORY)} story pages...")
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
                    await synthesize(text, VOICES[who], clip, WAV)
                    clips.append(clip)
                compose(filepath.name, *clips, SLOTS[name], filepath)
                print(f"  ✓ Generated {filepath.name} (line 1 {duration(clips[0]):.2f}s, total {duration(filepath):.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

    await generate_unit4()

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


async def generate_unit4():
    unit = json.loads((ROOT / "src" / "data" / "playColorsUnit4.json").read_text(encoding="utf-8"))
    grass, dress, star = unit["scenes"]
    bear = VOICES["bear"]
    files = {
        "sentence-grass": (grass["answer"]["en"], TEACHER),
        "sentence-dress": (unit["dressSentence"], TEACHER),
    }
    words = [scene["noun"] for scene in unit["scenes"]]
    words.extend(entry["id"] for entry in unit["home"] if "wordAudio" not in entry)
    for word in words:
        files[f"word-{word}"] = (word.capitalize() + ".", TEACHER_WORD)

    questions = [
        dict(id=dress["word"], cue=dress["cue"], answer=dress["answer"], alternatives=unit["dressAlternatives"]),
        dict(id=star["word"], cue=unit["starQuestion"], answer=star["answer"], alternatives=unit["starAlternatives"]),
        *unit["home"],
    ]
    for question in questions:
        key = question["id"]
        files[f"question-{key}"] = (question["cue"]["en"], TEACHER)
        sentences = [question["answer"]["en"], *question["alternatives"]]
        for index, sentence in enumerate(sentences, 1):
            files[f"answer-{key}-{index}"] = (sentence, TEACHER)

    def output(name):
        return OUTPUT_DIR / f"unit4-{name}.mp3"

    for name, (text, voice) in files.items():
        dest = output(name)
        if not dest.exists():
            await synthesize(text, voice, dest, MP3)
            print(f"  ✓ Generated {dest.name}")

    dialogues = [
        (f"story-{scene['word']}", scene["cue"]["en"], scene["answer"]["en"], scene["answerAt"])
        for scene in unit["scenes"]
    ] + [
        (f"home-{entry['id']}", entry["cue"]["en"], entry["answer"]["en"], None)
        for entry in unit["home"]
    ]
    with tempfile.TemporaryDirectory() as tmp:
        first = Path(tmp) / "cue.wav"
        second = Path(tmp) / "answer.wav"
        for name, cue, answer, slot in dialogues:
            dest = output(name)
            if not dest.exists():
                await synthesize(cue, TEACHER, first, WAV)
                await synthesize(answer, bear, second, WAV)
                reply_at = duration(first) + unit["homePause"] if slot is None else slot
                compose(dest.name, first, second, reply_at, dest)
                print(f"  ✓ Generated {dest.name} (total {duration(dest):.2f}s)")


if __name__ == "__main__":
    asyncio.run(generate_audio())
