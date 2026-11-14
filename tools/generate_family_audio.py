#!/usr/bin/env python3
"""
S1 Family Theme Audio Generator
================================

Generates all audio files for the S1 Family theme (story book "My Family",
key sentences "This is my dad." / "I love my family.", and the class song
"The People in My Family") with edge-tts, using the same voices as the Pet theme:
the teacher voice en-US-EmmaNeural for words and questions, and the child voice
en-US-AnaNeural for the lines the child in the story and the song says.
Requires `pip install -U edge-tts` and ffmpeg on PATH.

Files:
  word-{w}.mp3      the bare word (9 members + "family", and mommy, daddy, cousin of the song) - flash cards and memory match
  where-{w}.mp3     "Where is my dad?" - listen and find
  this-is-{w}.mp3   "This is my dad." - story scenes, sentence options, family photo (members + "me", and mommy, daddy, cousin)
  story-family.mp3  last story scene: "This is my family. I love my family!"
  love-family.mp3   "I love my family." - sentence option, end of the family photo
  say-hello.mp3     "Say hello to the people in my family!" - sentence option, end of the song's family photo
  song-{w}.mp3      one scene of the song "The People in My Family"
  like-{a}.mp3      "What does your mommy like to do?", a pause to answer, then "My mommy likes to read!" - home activity
  look-and-say.mp3, who-is-it.mp3

A song scene that ends with the chorus has its chorus start at a fixed time (SLOTS),
so the animation in src/components/story/peopleInMyFamilyScenes.tsx can make everyone
wave exactly when it is heard. A line that is longer than its slot pushes the chorus
back and is reported as a warning; the slots and CHORUS_AT in
src/components/story/familySong.ts then need to be moved together.
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "family"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
CHILD_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
CHILD_RATE = "-5%"
TEACHER = (TEACHER_VOICE, QUESTION_RATE)
CHILD = (CHILD_VOICE, CHILD_RATE)
SAMPLE_RATE = 24000

MEMBERS = ["dad", "mom", "brother", "sister", "baby", "grandpa", "grandma", "uncle", "aunt"]

# Must match MEMBERS in src/data/lessons/family.ts
SENTENCES = {
    "dad": "This is my dad.",
    "mom": "This is my mom.",
    "brother": "This is my brother.",
    "sister": "This is my sister.",
    "baby": "This is my baby sister.",
    "grandpa": "This is my grandpa.",
    "grandma": "This is my grandma.",
    "uncle": "This is my uncle.",
    "aunt": "This is my aunt.",
    "me": "This is me!",
}
QUESTIONS = {member: f"Where is my {member}?" for member in MEMBERS}
QUESTIONS["baby"] = "Where is the baby?"
QUESTIONS["family"] = "Where is my family?"

# Must match src/components/story/familySong.ts
SONG_WORDS = ["mommy", "daddy", "sister", "brother", "uncle", "aunt", "grandma", "grandpa", "cousin"]
# Words of the song that are not members of the story book
NEW_SONG_WORDS = ["mommy", "daddy", "cousin"]
CHORUS = "Say hello to the people in my family!"
SONG = {word: [f"This is my {word}.", CHORUS] if i % 2 else [f"This is my {word}."] for i, word in enumerate(SONG_WORDS)}
SONG["family"] = ["Hello, hello, hello!", CHORUS]
# Start time (seconds) of the chorus. Must match CHORUS_AT in src/components/story/familySong.ts
SLOTS = {"pair": 1.9, "family": 2.6}
MIN_GAP = 0.15
LIKES = {"read": "mommy", "cook": "daddy", "sing": "grandma", "play": "cousin"}
# Time to answer before the model answer in like-*.mp3
ANSWER_GAP = 2.5

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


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
    files = {
        "look-and-say.mp3": ("Look and say.", TEACHER_VOICE, QUESTION_RATE),
        "who-is-it.mp3": ("Who is it?", TEACHER_VOICE, QUESTION_RATE),
        "story-family.mp3": ("This is my family. I love my family!", CHILD_VOICE, CHILD_RATE),
        "love-family.mp3": ("I love my family.", CHILD_VOICE, CHILD_RATE),
        "say-hello.mp3": (CHORUS, *CHILD),
    }
    for word in MEMBERS + ["family"]:
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{word}.mp3"] = (QUESTIONS[word], TEACHER_VOICE, QUESTION_RATE)
    for who, sentence in SENTENCES.items():
        files[f"this-is-{who}.mp3"] = (sentence, CHILD_VOICE, CHILD_RATE)
    for word in NEW_SONG_WORDS:
        files[f"word-{word}.mp3"] = (f"{word.capitalize()}.", TEACHER_VOICE, WORD_RATE)
        files[f"where-{word}.mp3"] = (f"Where is my {word}?", *TEACHER)
        files[f"this-is-{word}.mp3"] = (f"This is my {word}.", *CHILD)
    for name, lines in SONG.items():
        if len(lines) == 1:
            files[f"song-{name}.mp3"] = (lines[0], *CHILD)
    return files


def build_dialogues():
    """File name -> (first line, second line, start of the second line); a line is (text, voice, rate)."""
    dialogues = {}
    for name, lines in SONG.items():
        if len(lines) == 2:
            first, second = [(text, *CHILD) for text in lines]
            dialogues[f"song-{name}.mp3"] = (first, second, SLOTS["family" if name == "family" else "pair"])
    for activity, word in LIKES.items():
        question = (f"What does your {word} like to do?", *TEACHER)
        answer = (f"My {word} likes to {activity}!", *CHILD)
        dialogues[f"like-{activity}.mp3"] = (question, answer, None)
    return dialogues


async def generate_audio():
    audio_files = build_audio_files()
    print(f"Generating {len(audio_files)} audio files for S1 Family...")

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
