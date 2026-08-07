#!/usr/bin/env python3
"""
S1 Letters Theme Audio Generator
=================================

Generates all audio files for the S1 Letters theme using gTTS.

Every prompt spells the letter inside a carrying phrase ("the letter A") rather
than as a bare character: gTTS reads an isolated "A"/"I"/"O" as the English word
rather than the letter name, which would teach the wrong sound.

Files per letter (26 each):
  name-{x}.mp3    letter name, used as the audio of an answer option
  tap-{x}.mp3     "Tap the letter A"          - listen and pick the letter
  big-{x}.mp3     "Find the big letter A"     - uppercase / lowercase discrimination
  little-{x}.mp3  "Find the small letter A"
  isfor-{x}.mp3   "A is for apple"            - initial-sound exercise
"""

import string
from pathlib import Path

from gtts import gTTS

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "letters"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

NAME_TEMPLATE = "Letter {L}"
TAP_TEMPLATE = "Tap the letter {L}"
BIG_TEMPLATE = "Find the big letter {L}"
LITTLE_TEMPLATE = "Find the small letter {L}"
IS_FOR_TEMPLATE = "{L} is for {word}"

EXAMPLE_WORDS = {
    "a": "apple", "b": "banana", "c": "cow", "d": "duck", "e": "elephant",
    "f": "foot", "g": "grape", "h": "hand", "i": "ice cream", "j": "juice",
    "k": "kiwi", "l": "lemon", "m": "monkey", "n": "nose", "o": "orange",
    "p": "pig", "q": "queen", "r": "red", "s": "sheep", "t": "turtle",
    "u": "umbrella", "v": "van", "w": "watermelon", "x": "xylophone",
    "y": "yellow", "z": "zebra",
}

# Letters practised in each lesson, mirrors src/data/lessons/letters.ts
LESSON_LETTERS = {
    1: "abcde",
    2: "fghij",
    3: "klmno",
    4: "pqrst",
    5: "uvwxyz",
    6: "bdpqmn",  # review lesson drills the confusable pairs
}

SHARED_FILES = {
    "find-big.mp3": "Find the big letter",
    "find-small.mp3": "Find the small letter",
    "which-sound.mp3": "Which one is this letter?",
    "which-letter.mp3": "Which letter does it start with?",
}


def build_file_map() -> dict:
    files = dict(SHARED_FILES)

    for letter in string.ascii_lowercase:
        upper = letter.upper()
        files[f"name-{letter}.mp3"] = NAME_TEMPLATE.format(L=upper)
        files[f"tap-{letter}.mp3"] = TAP_TEMPLATE.format(L=upper)
        files[f"big-{letter}.mp3"] = BIG_TEMPLATE.format(L=upper)
        files[f"little-{letter}.mp3"] = LITTLE_TEMPLATE.format(L=upper)
        files[f"isfor-{letter}.mp3"] = IS_FOR_TEMPLATE.format(
            L=upper, word=EXAMPLE_WORDS[letter]
        )

    for lesson, letters in LESSON_LETTERS.items():
        spelled = ", ".join(letter.upper() for letter in letters)
        files[f"say-{lesson}.mp3"] = f"Say with me: {spelled}"

    return files


def main():
    files = build_file_map()
    print(f"Generating {len(files)} audio files for S1 Letters...")

    generated = 0
    skipped = 0
    for filename, text in sorted(files.items()):
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            skipped += 1
            continue

        try:
            tts = gTTS(text=text, lang="en", tld="us", slow=True)
            tts.save(str(filepath))
            generated += 1
        except Exception as e:
            print(f"  x Error generating {filename}: {e}")

    print(f"Done. Generated {generated}, skipped {skipped} existing.")
    print(f"Output: {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
