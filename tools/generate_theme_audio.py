#!/usr/bin/env python3
"""
Theme Audio Generator (picnic, pudding, delivery, sun, shapes)
==============================================================

Generates the audio of a theme from its content file src/data/{theme}.json with
edge-tts, using the same voices as the Water and Market themes: the teacher voice
en-US-EmmaNeural reads words and questions, Little Bear is the child voice
en-US-AnaNeural, Mama Bear is en-US-JennyNeural, the lion in Happy Delivery is
en-US-GuyNeural and the sun in Good Morning, Sun is en-US-AriaNeural. Requires
`pip install -U edge-tts` and ffmpeg on PATH.

Usage (from the project root):
    python3 tools/generate_theme_audio.py picnic

Existing files are skipped; delete a file to regenerate it.

A story page is two lines; the second one starts at the page's answerAt so the
animation can act it out on time. If the first line runs longer than that, the
second one is pushed back and a warning is printed: raise answerAt in the JSON.
home-*.mp3 leave a pause after the question for the child to answer first.
"""

import asyncio
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]

# (voice, rate)
VOICES = {
    "teacher": ("en-US-EmmaNeural", "-10%"),
    "word": ("en-US-EmmaNeural", "-20%"),
    "bear": ("en-US-AnaNeural", "-5%"),
    "mom": ("en-US-JennyNeural", "-10%"),
    "lion": ("en-US-GuyNeural", "-5%"),
    "sun": ("en-US-AriaNeural", "-10%"),
}
SAMPLE_RATE = 24000
MIN_GAP = 0.15

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)
MP3 = ["-c:a", "libmp3lame", "-b:a", "48k"]
# Intermediate clips stay in WAV so the slot timing is not shifted by MP3 encoder delay
WAV = ["-c:a", "pcm_s16le"]


def word_text(word):
    return word[0].upper() + word[1:] + "."


def line(entry):
    return (entry["en"], entry["who"])


def picnic(data):
    """Names must match src/data/lessons/picnic.ts."""
    files = {f"word-{word}": (word_text(word), "word") for word in [*data["words"], "sunny", "milk", "picnic"]}
    files["question-weather"] = (data["weather"]["question"]["en"], "teacher")
    files["question-do"] = (data["doQuestion"]["en"], "teacher")
    files["other-rainy"] = (data["weather"]["options"][1]["en"], "mom")
    dialogues = {}
    for scene in data["scenes"]:
        files[f"line-{scene['id']}"] = line(scene["answer"])
        dialogues[f"story-{scene['id']}"] = (line(scene["cue"]), line(scene["answer"]), scene["answerAt"])
    for entry in data["home"]:
        dialogues[f"home-{entry['id']}"] = ((data["doQuestion"]["en"], "teacher"), (entry["en"], "bear"), None)
    return files, dialogues


def slug(name):
    return name.replace(" ", "-")


def pudding(data):
    """Names must match src/data/lessons/pudding.ts."""
    files = {"yes": (data["yes"]["en"], "bear"), "no": (data["no"]["en"], "bear")}
    dialogues = {}
    for pair in data["pairs"]:
        for food in [*pair["foods"], pair["combo"]]:
            likes = food != pair["combo"]
            question = f"Do you like {food}?"
            files[f"word-{slug(food)}"] = (word_text(food), "word")
            files[f"ask-{slug(food)}"] = (question, "teacher")
            answer = data["yes" if likes else "no"]["en"]
            at = data["answerAt"]["food" if likes else "combo"]
            dialogues[f"story-{slug(food)}"] = ((question, "mom"), (answer, "bear"), at)
    return files, dialogues


def delivery(data):
    """Names must match src/data/lessons/delivery.ts."""
    units = [data, data["unit3"]]
    files = {f"word-{word}": (word_text(word), "word") for unit in units for word in unit["words"]}
    files["question-say"] = (data["sayQuestion"]["en"], "teacher")
    dialogues = {}
    for scene in [scene for unit in units for scene in unit["scenes"]]:
        files[f"line-{scene['id']}"] = line(scene["answer"])
        dialogues[f"story-{scene['id']}"] = (line(scene["cue"]), line(scene["answer"]), scene["answerAt"])
    return files, dialogues


def sun(data):
    """Names must match src/data/lessons/sun.ts; the counting clips come from the Numbers theme."""
    files = {f"word-{word}": (word_text(word), "word") for word in [*data["words"], "morning", "moon"]}
    for sentence in data["sentences"]:
        files[f"line-{sentence['id']}"] = (sentence["en"], "bear")
    for entry in data["find"]:
        files[f"question-where-{entry['id']}"] = (entry["en"], "teacher")
    files["question-count"] = (data["count"]["en"], "teacher")
    files["question-how-many"] = (data["howMany"]["question"]["en"], "teacher")
    for option in data["howMany"]["options"]:
        if option["n"] != 5:
            files[f"clouds-{option['n']}"] = (option["en"], "bear")
    files["question-greet"] = (data["greet"]["question"]["en"], "teacher")
    files["other-night"] = (data["greet"]["night"]["en"], "bear")
    dialogues = {}
    for scene in data["scenes"]:
        dialogues[f"story-{scene['id']}"] = (line(scene["cue"]), line(scene["answer"]), scene["answerAt"])
    for entry in data["home"]:
        dialogues[f"home-{entry['id']}"] = ((data["homeQuestion"]["en"], "teacher"), (entry["en"], "bear"), None)
    return files, dialogues


def shapes(data):
    """Names must match src/data/lessons/shapes.ts."""
    files = {f"word-{word}": (word_text(word), "word") for word in data["words"]}
    for word in data["words"]:
        files[f"question-find-{word}"] = (f"Can you find a {word}?", "teacher")
        files[f"question-make-{word}"] = (f"Can you make a {word}?", "teacher")
    for scene in data["scenes"]:
        files[f"line-{scene['id']}"] = line(scene["cue"])
    for entry in data["objects"]:
        files[f"line-{entry['id']}"] = (entry["en"], "bear")
    dialogues = {}
    for scene in data["scenes"]:
        dialogues[f"story-{scene['id']}"] = (line(scene["cue"]), line(scene["answer"]), scene["answerAt"])
    for entry in data["make"]:
        dialogues[f"make-{entry['shape']}"] = ((f"Can you make a {entry['shape']}?", "teacher"), (entry["en"], "bear"), None)
    for entry in data["objects"]:
        dialogues[f"home-{entry['id']}"] = ((f"Can you find a {entry['shape']}?", "teacher"), (entry["en"], "bear"), None)
    return files, dialogues


THEMES = {"picnic": picnic, "pudding": pudding, "delivery": delivery, "sun": sun, "shapes": shapes}


def duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        check=True, capture_output=True, text=True,
    )
    return float(out.stdout.strip())


async def synthesize(text, who, filepath, codec_args):
    voice, rate = VOICES[who]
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


async def generate(theme):
    data = json.loads((ROOT / "src" / "data" / f"{theme}.json").read_text(encoding="utf-8"))
    output_dir = ROOT / "public" / "audio" / "s1" / theme
    output_dir.mkdir(parents=True, exist_ok=True)
    files, dialogues = THEMES[theme](data)

    for name, (text, who) in files.items():
        filepath = output_dir / f"{name}.mp3"
        if not filepath.exists():
            await synthesize(text, who, filepath, MP3)
            print(f"  ✓ {filepath.name}")

    home_pause = data.get("homePause", 3)
    with tempfile.TemporaryDirectory() as tmp:
        for name, (first, second, slot) in dialogues.items():
            filepath = output_dir / f"{name}.mp3"
            if filepath.exists():
                continue
            clips = []
            for i, (text, who) in enumerate([first, second]):
                clip = Path(tmp) / f"{name}-{i}.wav"
                await synthesize(text, who, clip, WAV)
                clips.append(clip)
            start = slot if slot is not None else duration(clips[0]) + home_pause
            compose(name, *clips, start, filepath)
            print(f"  ✓ {filepath.name} ({duration(filepath):.2f}s)")

    print(f"\nDone! {len(files) + len(dialogues)} files in {output_dir}")


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in THEMES:
        sys.exit(f"Usage: python3 tools/generate_theme_audio.py {{{','.join(THEMES)}}}")
    asyncio.run(generate(sys.argv[1]))
