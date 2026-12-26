#!/usr/bin/env python3
"""
Picture Book Audio Generator
============================

Reads every line of a picture book in src/data/books/{book}.json with edge-tts into
public/audio/books/{book}/{line id}.mp3, and writes when each word is spoken to
src/data/books/{book}-words.json so the reader can light up the word being read.
The narrator is en-US-EmmaNeural like the teacher voice of the themes; lines with a
"who" use that speaker's voice. A line with a "sound" is followed by that real
recording from tools/animal_calls.py, after the narrator has read the word.
A book with "numbers": n also gets number-1.mp3 to number-n.mp3, the narrator counting
"One." "Two." ... for the pages where the child taps things to count them.
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

Usage (from the project root):
    python3 tools/generate_book_audio.py night-time

Existing files are skipped; delete a file to regenerate it and its word times.
"""

import asyncio
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import edge_tts

from animal_calls import cut_call

ROOT = Path(__file__).resolve().parents[1]

# (voice, rate)
VOICES = {
    "narrator": ("en-US-EmmaNeural", "-10%"),
    "man": ("en-US-GuyNeural", "-5%"),
    "woman": ("en-US-JennyNeural", "-5%"),
    "girl": ("en-US-AnaNeural", "-5%"),
}
SAMPLE_RATE = 24000
NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
                "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"]
# Silence kept before the first word, and the delay added after trimming
LEAD = 0.05
DELAY = 0.03
SOUND_GAP = 0.25

# Trims the trailing silence edge-tts adds and evens out loudness across clips; the
# leading silence is cut at a known point instead so the word times stay valid
FFMPEG_FILTER = (
    "atrim=start={start:.3f},asetpts=PTS-STARTPTS,"
    "areverse,silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    f"adelay={int(DELAY * 1000)},apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)
MP3 = ["-c:a", "libmp3lame", "-b:a", "48k"]


def normalize(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def align(text, boundaries):
    """Matches the space-separated words of the line to edge-tts word boundaries."""
    spoken = [(start, end, normalize(word)) for start, end, word in boundaries if normalize(word)]
    times, j = [], 0
    for token in text.split():
        target = normalize(token)
        if not target:
            times.append(None)
            continue
        # One written word can be several boundaries, e.g. "flitter-flutter"
        acc, k = "", j
        while k < len(spoken) and len(acc) < len(target):
            acc += spoken[k][2]
            k += 1
        if acc != target:
            print(f"  ! cannot place {token!r} in {text!r}")
            times.append(None)
            continue
        times.append([round(spoken[j][0], 3), round(spoken[k - 1][1], 3)])
        j = k
    return times


async def speak(text, who, wav_path):
    """Writes the line to a WAV and returns its word boundaries in seconds within that WAV."""
    voice, rate = VOICES[who]
    boundaries = []
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.mp3"
        with raw.open("wb") as f:
            async for chunk in edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary").stream():
                if chunk["type"] == "audio":
                    f.write(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    start = chunk["offset"] / 1e7
                    boundaries.append((start, start + chunk["duration"] / 1e7, chunk["text"]))
        start = max(0.0, boundaries[0][0] - LEAD) if boundaries else 0.0
        subprocess.run(
            ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(raw),
             "-af", FFMPEG_FILTER.format(start=start), "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le", str(wav_path)],
            check=True,
        )
    return [(s - start + DELAY, e - start + DELAY, word) for s, e, word in boundaries]


async def generate(book_id):
    data_dir = ROOT / "src" / "data" / "books"
    book = json.loads((data_dir / f"{book_id}.json").read_text(encoding="utf-8"))
    output_dir = ROOT / "public" / "audio" / "books" / book_id
    output_dir.mkdir(parents=True, exist_ok=True)
    times_path = data_dir / f"{book_id}-words.json"
    times = json.loads(times_path.read_text(encoding="utf-8")) if times_path.exists() else {}

    lines = [
        line
        for page in book["pages"]
        for line in [*page["lines"], *(l for group in [*page["flaps"], *page.get("counts", [])] for l in group["lines"])]
    ]
    with tempfile.TemporaryDirectory() as tmp:
        for line in lines:
            filepath = output_dir / f"{line['id']}.mp3"
            if filepath.exists() and line["id"] in times:
                continue
            speech = Path(tmp) / "speech.wav"
            boundaries = await speak(line["en"], line.get("who", "narrator"), speech)
            inputs = ["-i", str(speech)]
            graph = "[0:a]anull"
            if line.get("sound"):
                call = Path(tmp) / "call.wav"
                cut_call(line["sound"], call, SAMPLE_RATE)
                inputs += ["-i", str(call)]
                graph = f"[0:a]apad=pad_dur={SOUND_GAP}[a0];[a0][1:a]concat=n=2:v=0:a=1"
            subprocess.run(
                ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", *inputs, "-filter_complex", graph,
                 "-ar", str(SAMPLE_RATE), "-ac", "1", *MP3, str(filepath)],
                check=True,
            )
            times[line["id"]] = align(line["en"], boundaries)
            print(f"  ✓ {filepath.name}")

    for n in range(1, book.get("numbers", 0) + 1):
        filepath = output_dir / f"number-{n}.mp3"
        if filepath.exists():
            continue
        with tempfile.TemporaryDirectory() as tmp:
            speech = Path(tmp) / "speech.wav"
            await speak(f"{NUMBER_WORDS[n].capitalize()}.", "narrator", speech)
            subprocess.run(["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(speech), *MP3, str(filepath)], check=True)
        print(f"  ✓ {filepath.name}")

    ids = {line["id"] for line in lines}
    times = {key: value for key, value in times.items() if key in ids}
    times_path.write_text(json.dumps(times, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"\nDone! {len(lines)} lines in {output_dir}, word times in {times_path.relative_to(ROOT)}")


if __name__ == "__main__":
    if len(sys.argv) != 2 or not (ROOT / "src" / "data" / "books" / f"{sys.argv[1]}.json").exists():
        sys.exit("Usage: python3 tools/generate_book_audio.py <book>, with src/data/books/<book>.json present")
    asyncio.run(generate(sys.argv[1]))
