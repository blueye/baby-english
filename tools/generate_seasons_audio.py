#!/usr/bin/env python3
"""
S1 Seasons Theme Audio Generator
=================================

Generates all audio files for the S1 Seasons theme (story book "It's Fun") with
edge-tts, using the same voices as the Habit theme: the teacher voice
en-US-EmmaNeural for words and questions, and the child voice en-US-AnaNeural
for the lines Little Bear says.
Requires `pip install edge-tts` and ffmpeg on PATH.

Files:
  word-{w}.mp3      the bare word, read slowly (10) - flash cards and memory match
  where-{w}.mp3     "Which one is spring?" / "Who is crying?" - listen and pick the picture (10)
  story-{w}.mp3     Little Bear's line in the story scene for that word (10)
  look-and-say.mp3  question of the sentence stage
  say-{k}.mp3       "It's spring." / "Leaves are falling." - answer options of the sentence stage
                    and sentence cards of the Unit 3 home activity (8)

The Seasons Song unit (lines from src/data/seasonsSong.json):
  word-sun.mp3, where-sun.mp3   the one new word of the song
  song-chorus.mp3 / song-end.mp3  "Winter and spring, summer and fall." scenes of the song
  song-{s}.mp3      "In the spring I love the flowers." then, at featureAt, "In spring, the flowers bloom." (4)
  love-{s}.mp3 / feature-{s}.mp3  the two lines on their own - sentence options and flip match (8)
  action-{s}.mp3    "Spring! Let's smell the flowers. Mmm!" - home activity, act out the season (4)
  ask-{s}.mp3       "What season is it?", a pause to answer, then "It's spring!" - home activity (4)
"""

import asyncio
import json
import subprocess
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).parent.parent
OUTPUT_DIR = ROOT / "public" / "audio" / "s1" / "seasons"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"

SEASONS = ["spring", "summer", "fall", "winter"]
WORDS = ["spring", "flowers", "summer", "stream", "fish", "fall", "leaves", "winter", "snow", "crying"]

# Must match the English lines of STORY in src/data/lessons/seasons.ts
STORY_LINES = {
    "spring": "It's spring!",
    "flowers": "I like flowers!",
    "summer": "It's summer. It's hot!",
    "stream": "Look! A stream. Splash, splash!",
    "fish": "Fish! I see fish!",
    "fall": "It is fall.",
    "leaves": "I can see red leaves. Leaves are falling.",
    "winter": "It's winter. It's snowing.",
    "snow": "I like colorful snow.",
    "crying": "Oh, my! I am crying.",
}

# Must match SENTENCES in src/data/lessons/seasons.ts
SENTENCES = {
    "spring": "It's spring.",
    "summer": "It's summer.",
    "fall": "It is fall.",
    "red-leaves": "I can see red leaves.",
    "falling": "Leaves are falling.",
    "winter": "It's winter.",
    "snow": "It's snowing.",
    "crying": "I am crying.",
}

SONG = json.loads((ROOT / "src" / "data" / "seasonsSong.json").read_text(encoding="utf-8"))

TEACHER = (TEACHER_VOICE, QUESTION_RATE)
BEAR = (BEAR_VOICE, BEAR_RATE)
SAMPLE_RATE = 24000
MIN_GAP = 0.15
# Time to answer before the model answer in ask-*.mp3
ANSWER_GAP = 2.5

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


def where_prompt(word):
    if word in SEASONS:
        return f"Which one is {word}?"
    if word == "crying":
        return "Who is crying?"
    if word in ("flowers", "fish", "leaves"):
        return f"Where are the {word}?"
    return f"Where is the {word}?"


MP3 = ["-c:a", "libmp3lame", "-b:a", "48k"]
# Intermediate clips stay in WAV so the slot timing is not shifted by MP3 encoder delay
WAV = ["-c:a", "pcm_s16le"]


def duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        check=True, capture_output=True, text=True,
    )
    return float(out.stdout.strip())


async def synthesize(text, voice, rate, filepath, codec_args=MP3):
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
    files = {"look-and-say.mp3": ("Look and say.", TEACHER_VOICE, QUESTION_RATE)}
    for word in WORDS:
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{word}.mp3"] = (where_prompt(word), TEACHER_VOICE, QUESTION_RATE)
        files[f"story-{word}.mp3"] = (STORY_LINES[word], BEAR_VOICE, BEAR_RATE)
    for key, sentence in SENTENCES.items():
        files[f"say-{key}.mp3"] = (sentence, BEAR_VOICE, BEAR_RATE)

    files["word-sun.mp3"] = ("Sun.", TEACHER_VOICE, WORD_RATE)
    files["where-sun.mp3"] = (where_prompt("sun"), *TEACHER)
    files["song-chorus.mp3"] = (SONG["chorus"]["en"], *BEAR)
    files["song-end.mp3"] = (SONG["ending"]["en"], *BEAR)
    for season, info in SONG["seasons"].items():
        files[f"love-{season}.mp3"] = (info["love"]["en"], *BEAR)
        files[f"feature-{season}.mp3"] = (info["feature"]["en"], *BEAR)
        files[f"action-{season}.mp3"] = (info["action"]["en"], *TEACHER)
    return files


def build_dialogues():
    """File name -> (first line, second line, start of the second line); a line is (text, voice, rate)."""
    dialogues = {}
    for season, info in SONG["seasons"].items():
        love = (info["love"]["en"], *BEAR)
        feature = (info["feature"]["en"], *BEAR)
        dialogues[f"song-{season}.mp3"] = (love, feature, SONG["featureAt"])
        dialogues[f"ask-{season}.mp3"] = (("What season is it?", *TEACHER), (f"It's {season}!", *BEAR), None)
    return dialogues


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Seasons...")

    for filename, (text, voice, rate) in audio_files.items():
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            print(f"  Skipping {filename} (already exists)")
            continue

        try:
            await synthesize(text, voice, rate, filepath)
            print(f"  ✓ Generated {filename}")
        except Exception as e:
            print(f"  ✗ Error generating {filename}: {e}")

    dialogues = build_dialogues()
    print(f"Generating {len(dialogues)} two-line files...")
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
