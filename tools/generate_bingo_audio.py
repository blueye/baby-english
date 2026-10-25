#!/usr/bin/env python3
"""
S1 Bingo Theme Audio Generator
===============================

Generates all audio files for the S1 Bingo theme (class song "Bingo" with
actions) with edge-tts, using the same voices as the Pet theme: the teacher
voice en-US-EmmaNeural for words and commands, and the child voice
en-US-AnaNeural for the lines Little Bear says.
Requires `pip install -U edge-tts`, numpy and ffmpeg on PATH.

Files:
  word-{a}.mp3    the action word ("Clap.", "Pat your head.") - flash cards and memory match
  do-{a}.mp3      the command ("Clap your hands!") - listen and find, "Do It"
  say-{a}.mp3     the key sentence said by Little Bear - answer options of the sentence stage
  look-and-say.mp3
  song-{s}.mp3    one scene of the song: bingo (first verse), then one verse per action

Each song scene is chanted on a fixed timeline: an opening line, the five
letters B-I-N-G-O on the beats, then "And Bingo was his name-o!". Verse n
replaces the first n letters with the sound of that verse's action, the way
the class does the action instead of singing the letter. The animation in
src/components/story/bingoScenes.tsx uses the same timeline (TIMELINES), so
the letters light up and Little Bear moves exactly on the beat. A line that is
longer than its slot pushes the following lines back and is reported as a
warning; the timeline and the animation then need to be moved together.
"""

import asyncio
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "bingo"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

TEACHER_VOICE = "en-US-EmmaNeural"
BEAR_VOICE = "en-US-AnaNeural"
WORD_RATE = "-20%"
QUESTION_RATE = "-10%"
BEAR_RATE = "-5%"
SAMPLE_RATE = 24000

# Must match ACTIONS in src/data/lessons/bingo.ts
ACTIONS = {
    "clap": ("Clap.", "Clap your hands!"),
    "jump": ("Jump.", "Jump up and down!"),
    "head": ("Pat your head.", "Pat your head!"),
    "legs": ("Pat your legs.", "Pat your legs!"),
    "tummy": ("Pat your tummy.", "Pat your tummy!"),
}
VERSES = list(ACTIONS)

LETTERS = ["B", "I", "N", "G", "O"]
FIRST_LINE = "There was a farmer had a dog, and Bingo was his name-o!"
LAST_LINE = "And Bingo was his name-o!"

# Start time (seconds) of the first letter and gap between letters; the last line comes one beat after "O".
# Must match TIMELINES in src/components/story/bingoScenes.tsx
BEAT = 0.7
TIMELINES = {
    "first": {"letters": 4.3, "last": 4.3 + 5 * BEAT},
    "verse": {"letters": 1.8, "last": 1.8 + 5 * BEAT},
}
MIN_GAP = 0.1

# Trims the leading/trailing silence edge-tts adds and evens out loudness across clips
FFMPEG_FILTER = (
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "silenceremove=start_periods=1:start_threshold=-55dB,areverse,"
    "adelay=30,apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5"
)


def to_mp3(src, filepath):
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(src),
         "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "48k", str(filepath)],
        check=True,
    )


async def synthesize_wav(text, voice, rate, wav_path):
    raw = wav_path.with_suffix(".raw.mp3")
    await edge_tts.Communicate(text, voice, rate=rate).save(str(raw))
    # Clips stay in WAV until the scene is mixed, so the slot timing is not shifted by MP3 encoder delay
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(raw),
         "-af", FFMPEG_FILTER, "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le", str(wav_path)],
        check=True,
    )


def read_wav(path):
    with wave.open(str(path)) as f:
        return np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16).astype(np.float32) / 32768


def write_wav(path, samples):
    with wave.open(str(path), "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(SAMPLE_RATE)
        f.writeframes((np.clip(samples, -1, 1) * 32767).astype(np.int16).tobytes())


# ===== Action sounds, synthesized so they stay short and sit exactly on the beat =====

def _time(seconds):
    return np.arange(int(seconds * SAMPLE_RATE)) / SAMPLE_RATE


def _noise(n, seed):
    return np.random.default_rng(seed).uniform(-1, 1, n)


def _smooth(x, width):
    """Moving average as a cheap low-pass filter."""
    return np.convolve(x, np.ones(width) / width, mode="same")


def sound_clap():
    t = _time(0.18)
    noise = _noise(len(t), 1)
    bright = noise - _smooth(noise, 6)
    # Two bursts a few milliseconds apart, the way two palms rarely meet all at once
    env = np.exp(-t * 45) + 0.6 * np.exp(-np.clip(t - 0.012, 0, None) * 60) * (t > 0.012)
    return bright * env


def sound_jump():
    t = _time(0.42)
    freq = 220 + 900 * (t / t[-1]) ** 1.5 + 18 * np.sin(2 * np.pi * 28 * t)
    phase = 2 * np.pi * np.cumsum(freq) / SAMPLE_RATE
    return np.sin(phase) * np.minimum(1, t * 60) * np.exp(-t * 4.5)


def sound_head():
    t = _time(0.14)
    tok = np.sin(2 * np.pi * 780 * t) * np.exp(-t * 55)
    return tok + 0.4 * _smooth(_noise(len(t), 2), 3) * np.exp(-t * 90)


def sound_legs():
    t = _time(0.16)
    slap = _smooth(_noise(len(t), 3), 5) * np.exp(-t * 50)
    return slap + 0.5 * np.sin(2 * np.pi * 240 * t) * np.exp(-t * 40)


def sound_tummy():
    t = _time(0.3)
    freq = 150 * np.exp(-t * 3) + 70
    phase = 2 * np.pi * np.cumsum(freq) / SAMPLE_RATE
    return np.sin(phase) * np.minimum(1, t * 400) * np.exp(-t * 11)


ACTION_SOUNDS = {
    "clap": sound_clap,
    "jump": sound_jump,
    "head": sound_head,
    "legs": sound_legs,
    "tummy": sound_tummy,
}


def normalize(samples, peak):
    return samples * (peak / max(1e-6, np.abs(samples).max()))


# ===== Song scenes =====

def song_plan(scene):
    """Returns (timeline, opening line, letter cue per beat) for one scene."""
    if scene == "bingo":
        return TIMELINES["first"], FIRST_LINE, list(LETTERS)
    replaced = VERSES.index(scene) + 1
    return TIMELINES["verse"], ACTIONS[scene][1], [scene] * replaced + LETTERS[replaced:]


async def build_song(scene, clips, tmp, filepath):
    timeline, opening, beats = song_plan(scene)
    events = [(0.0, opening, "speech")]
    for i, cue in enumerate(beats):
        events.append((timeline["letters"] + i * BEAT, cue, "sound" if cue in ACTION_SOUNDS else "speech"))
    events.append((timeline["last"], LAST_LINE, "speech"))

    parts = []
    end = 0.0
    for slot, cue, kind in events:
        if kind == "sound":
            audio = normalize(ACTION_SOUNDS[cue](), 0.9)
        else:
            if cue not in clips:
                voice, rate = (TEACHER_VOICE, QUESTION_RATE) if cue in (a[1] for a in ACTIONS.values()) else (BEAR_VOICE, BEAR_RATE)
                clips[cue] = Path(tmp) / f"clip-{len(clips)}.wav"
                await synthesize_wav(f"{cue}!" if cue in LETTERS else cue, voice, rate, clips[cue])
            audio = read_wav(clips[cue])
        start = max(slot, end + MIN_GAP) if parts else slot
        if start > slot + 1e-6:
            print(f"  ! {scene}: '{cue}' starts at {start:.2f}s instead of {slot:.2f}s")
        parts.append((start, audio))
        end = start + len(audio) / SAMPLE_RATE

    mix = np.zeros(int((end + 0.5) * SAMPLE_RATE))
    for start, audio in parts:
        i = int(round(start * SAMPLE_RATE))
        mix[i:i + len(audio)] += audio
    wav = Path(tmp) / f"song-{scene}.wav"
    write_wav(wav, mix)
    to_mp3(wav, filepath)
    return end + 0.5


def build_clip_files():
    files = {"look-and-say.mp3": ("Look and say.", TEACHER_VOICE, QUESTION_RATE)}
    for action, (word, command) in ACTIONS.items():
        files[f"word-{action}.mp3"] = (word, TEACHER_VOICE, WORD_RATE)
        files[f"do-{action}.mp3"] = (command, TEACHER_VOICE, QUESTION_RATE)
        files[f"say-{action}.mp3"] = (command.replace("!", "."), BEAR_VOICE, BEAR_RATE)
    return files


async def generate_audio():
    clip_files = build_clip_files()
    songs = ["bingo"] + VERSES
    print(f"Generating {len(clip_files) + len(songs)} audio files for S1 Bingo...")

    with tempfile.TemporaryDirectory() as tmp:
        for filename, (text, voice, rate) in clip_files.items():
            filepath = OUTPUT_DIR / filename
            if filepath.exists():
                print(f"  Skipping {filename} (already exists)")
                continue
            try:
                wav = Path(tmp) / f"{filepath.stem}.wav"
                await synthesize_wav(text, voice, rate, wav)
                to_mp3(wav, filepath)
                print(f"  ✓ Generated {filename}")
            except Exception as e:
                print(f"  ✗ Error generating {filename}: {e}")

        clips = {}
        for scene in songs:
            filepath = OUTPUT_DIR / f"song-{scene}.mp3"
            if filepath.exists():
                print(f"  Skipping {filepath.name} (already exists)")
                continue
            try:
                length = await build_song(scene, clips, tmp, filepath)
                print(f"  ✓ Generated {filepath.name} ({length:.2f}s)")
            except Exception as e:
                print(f"  ✗ Error generating {filepath.name}: {e}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
