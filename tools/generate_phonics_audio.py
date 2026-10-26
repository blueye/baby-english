#!/usr/bin/env python3
"""
S1 Phonics Unit 1 Audio Generator
=================================

Generates the audio of phonics unit 1 (s a t p i n) with edge-tts, teacher voice
en-US-EmmaNeural as in the other themes. Requires `pip install -U edge-tts`,
numpy, scipy and ffmpeg on PATH.

edge-tts cannot say a letter sound on its own ("Sss" comes out as "ess ess ess"),
so each sound is cut from a word the voice reads slowly: /s/ is the hiss before
the vowel of "sun", /ae/ the vowel of "pat", /n/ the hum after the vowel of "tin".
The cut points come from the signal (voicing, high-frequency share, nasal murmur)
and every cut is checked against the acoustics expected of that sound before any
file is written, so a change in the TTS output fails loudly instead of teaching a
wrong sound.

Files (in public/audio/s1/phonics1):
  sound-{s}.mp3         the pure sound; s, n and the vowels are held a little longer
  chant-{s}.mp3         "S says /s/, /s/, sun!" on CHANT_AT, for the sound animations
  key-{word}.mp3        "/s/, /s/, sun" for the keyword cards
  which-letter-{s}.mp3  "/s/, /s/. Which letter makes this sound?"
  first-sound-{s}.mp3   "/s/, /s/. What starts with this sound?"
  find-all-{s}.mp3      "/s/, /s/. Find all the pictures that start with this sound!"
  word-{w}.mp3          "Pin."
  blend-{w}.mp3         the word read slowly, then normally, played when the child blends
  robot-{w}.mp3         "p - i - n. What is it?" robot talk
  built-{w}.mp3         "p - i - n, pin!" after spelling the word
  spell-{w}.mp3         "Pin! Make the word pin."
  middle-{w}.mp3        "Pin! What is the middle sound?"
  meet-{w}.mp3          "Pin. This is a pin." to learn what the word means before blending it
  which-word-{w}.mp3    "Which word is tip?" for the unit check, also for words never modeled
  tricky-a.mp3          "A tin. A pan. A pin." the tricky word a, said /ə/
  a-{w}.mp3             "A tin."
  story-{n}.mp3         the story "Nat and Pip"; story-4 places three "Tap!" on TAP_AT
  prompt-*.mp3          fixed instructions
"""

import asyncio
import subprocess
import tempfile
from pathlib import Path

import edge_tts
import numpy as np
from scipy.linalg import solve_toeplitz
from scipy.signal import butter, lfilter, sosfilt

OUTPUT_DIR = Path(__file__).parent.parent / "public" / "audio" / "s1" / "phonics1"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

SR = 24000
TEACHER = ("en-US-EmmaNeural", "-10%")
TEACHER_WORD = ("en-US-EmmaNeural", "-20%")
SLOW_WORD = ("en-US-EmmaNeural", "-55%")
# The slower the carrier word, the longer and steadier the sound cut from it
CARRIER = ("en-US-EmmaNeural", "-45%")

# Must match CHANT_AT and TAP_AT in src/components/story/phonicsThings.ts
CHANT_AT = {"name": 0.3, "sounds": [1.3, 2.2], "word": 3.1}
TAP_AT = [0.4, 1.2, 2.0]

# sound -> (source, which part of it is the sound, held length in seconds or None to keep it short, extra treatment)
# The source is a word the carrier voice reads slowly, a (word, voice) pair, or a recording in tools/phonics-sources.
# /p/ and /n/ were picked by ear from a set of candidates (voices, source words, treatments):
#   p: Ava's /p/ was the clearest of the TTS voices and of the human recordings.
#   n: cut from a human recording, Lingua Libre's "pin" by Grendelkhan (CC0, see tools/phonics-sources/README.md);
#      the TTS /n/ at the end of a phrase fades into a tail.
# Treatments:
#   puff:   TTS aspiration of /p/ is only ~55 ms and weak; lengthen the breath after the burst and play
#           it louder, so it is heard as the whispered "p(h)" a teacher makes. The breath comes from "pot":
#           after a back vowel it stays low and diffuse like a lip sound, while the breath of "pan" peaks
#           near 2 kHz and is heard as t or k. The low end is kept, it is part of what marks a /p/
#   bright: a nasal murmur has almost all its energy below 300 Hz, which phone and laptop speakers
#           barely play; lift the weak upper harmonics so the hum is audible
SOURCES_DIR = Path(__file__).parent / "phonics-sources"
SOUNDS = {
    "s": ("sun", "onset", 0.5, None),
    "a": ("pat", "vowel", 0.28, None),
    "t": ("tub", "onset", None, None),
    "p": (("pot", "en-US-AvaNeural"), "onset", None, "puff"),
    "i": ("pit", "vowel", 0.26, None),
    "n": (SOURCES_DIR / "grendelkhan-pin.wav", "coda", 0.45, "bright"),
}

# Files that start with a letter sound get this much silence first: some phones, Bluetooth
# speakers and browsers drop the start of playback, which is all of a /p/ or /t/
LEAD_SECONDS = 0.2

PUFF_SECONDS = 0.1
BURST_SECONDS = 0.012

# Letter names spelled out: a bare "A says" can come out as "uh says"
NAMES = {"s": "Ess", "a": "Ay", "t": "Tee", "p": "Pee", "i": "Eye", "n": "En"}

# Expected acoustics of each cut: voiced share, spectral centroid (Hz), duration (ms),
# first two formants (Hz, vowels only) and the 500-3000 Hz share (nasal murmur has almost none)
CHECKS = {
    "s": {"voiced": (0, 0.1), "centroid": (5000, 12000), "ms": (120, 400)},
    "t": {"voiced": (0, 0.2), "centroid": (3000, 12000), "ms": (40, 140)},
    "p": {"voiced": (0, 0.3), "centroid": (400, 3500), "ms": (30, 130)},
    "a": {"voiced": (0.9, 1), "f1": (750, 1050), "f2": (1700, 2300), "ms": (100, 300)},
    "i": {"voiced": (0.9, 1), "f1": (380, 600), "f2": (2000, 2700), "ms": (80, 300)},
    "n": {"mid": (0, 0.1), "centroid": (0, 600), "ms": (120, 400)},
}

# Must match SOUNDS in src/components/story/phonicsThings.ts: the first keyword is the one in the chant
KEYWORDS = {
    "s": ["sun", "sock", "six"],
    "a": ["ant", "apple", "alligator"],
    "t": ["tap", "turtle", "table"],
    "p": ["pig", "panda", "pencil"],
    "i": ["igloo", "insect", "ink"],
    "n": ["nest", "nose", "net"],
}

# Must match WORDS in src/components/story/phonicsThings.ts: word -> the line that shows what it means
WORDS = {
    "ant": "Ant. This is an ant.",
    "pan": "Pan. This is a pan.",
    "pin": "Pin. This is a pin.",
    "tin": "Tin. This is a tin.",
    "tap": "Tap. Tap, tap, tap the drum!",
    "nap": "Nap. Take a nap.",
    "sit": "Sit. Sit down.",
    "sip": "Sip. Sip, sip, sip.",
    "pat": "Pat. Pat the dog.",
    "pit": "Pit. This is a pit.",
}

# Must match UNSEEN_WORDS in src/components/story/phonicsThings.ts
UNSEEN_WORDS = ["tip", "nip", "tan", "sap"]

# Must match TRICKY_A in src/components/story/phonicsThings.ts
TRICKY_PHRASES = ["tin", "pan", "pin"]

# Must match STORY in src/components/story/phonicsThings.ts; None is the "Tap! Tap! Tap!" scene
STORY = ["Nat sat.", "Nat sat in a tin.", "Pip sat in a pan.", None, "Pat, pat, pat.", "Nap, Nat! Nap, Pip!"]

PROMPTS = {
    "prompt-blend": "Tap each letter. Then blend the sounds!",
    "prompt-blend-try": "Read the word. Then find the picture!",
    "prompt-which-picture": "Which picture is it?",
}

GAP = 0.35  # between the sounds of a sounded-out word


# ===== Synthesis and file IO =====

_cache = {}


async def synthesize(text, voice):
    """TTS to a float array at SR, without the silence edge-tts puts around it."""
    if (text, voice) in _cache:
        return _cache[(text, voice)]
    name, rate = voice
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.mp3"
        await edge_tts.Communicate(text, name, rate=rate).save(str(raw))
        pcm = subprocess.run(
            ["ffmpeg", "-nostdin", "-loglevel", "error", "-i", str(raw), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"],
            check=True, capture_output=True,
        ).stdout
    x = trim(np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768)
    _cache[(text, voice)] = x
    return x


def trim(x, floor_db=-45):
    rms, *_ = features(x)
    idx = np.where(rms > rms.max() + floor_db)[0]
    return x[max(0, idx[0] * HOP - int(0.01 * SR)): idx[-1] * HOP + WIN + int(0.02 * SR)]


def stretch(x, seconds):
    """Lengthen without changing pitch (ffmpeg atempo, which accepts 0.5-2 per stage)."""
    tempo = len(x) / SR / seconds
    stages = []
    while tempo < 0.5:
        stages.append(0.5)
        tempo /= 0.5
    stages.append(tempo)
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / "in.raw"
        src.write_bytes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
        pcm = subprocess.run(
            ["ffmpeg", "-nostdin", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", str(src),
             "-af", ",".join(f"atempo={s:.4f}" for s in stages), "-f", "s16le", "-"],
            check=True, capture_output=True,
        ).stdout
    return np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768


def write_mp3(x, filepath):
    x = np.concatenate([np.zeros(int(0.03 * SR)), x, np.zeros(int(0.08 * SR))])
    peak = np.abs(x).max()
    if peak > 0.89:
        x = x * 0.89 / peak
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / "in.raw"
        src.write_bytes((x * 32767).astype(np.int16).tobytes())
        subprocess.run(
            ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", str(src),
             "-c:a", "libmp3lame", "-b:a", "48k", str(filepath)],
            check=True,
        )


# ===== Signal features =====

WIN = int(0.025 * SR)
HOP = int(0.005 * SR)
LOW_PASS = butter(6, 900, "low", fs=SR, output="sos")


def frames(x):
    n = max(0, 1 + (len(x) - WIN) // HOP)
    return np.stack([x[i * HOP: i * HOP + WIN] for i in range(n)])


def features(x):
    """Per 5 ms frame: rms (dB), voicing (autocorrelation peak of the low band), share above 3 kHz, share 500-3000 Hz."""
    f = frames(x)
    low = frames(sosfilt(LOW_PASS, x))
    rms = 20 * np.log10(np.sqrt((f ** 2).mean(1)) + 1e-9)
    voicing = []
    for frame in low:
        frame = frame - frame.mean()
        ac = np.correlate(frame, frame, "full")[len(frame) - 1:]
        voicing.append(ac[SR // 400: SR // 70].max() / ac[0] if ac[0] > 1e-9 else 0)
    spec = np.abs(np.fft.rfft(f * np.hanning(WIN), axis=1)) ** 2
    freqs = np.fft.rfftfreq(WIN, 1 / SR)
    total = spec.sum(1) + 1e-12
    high = spec[:, freqs > 3000].sum(1) / total
    mid = spec[:, (freqs > 500) & (freqs < 3000)].sum(1) / total
    return rms, np.array(voicing), high, mid


def voiced_mask(rms, voicing, high):
    # Low-passed frication also looks periodic, so a voiced frame must have little energy above 3 kHz
    return (voicing > 0.6) & (rms > rms.max() - 25) & (high < 0.3)


def cut(word, part):
    rms, voicing, high, mid = features(word)
    voiced = voiced_mask(rms, voicing, high)
    active = np.where(rms > rms.max() - 35)[0]
    if part == "onset":
        # From the first sound to the voicing of the vowel
        start, end = active[0], int(np.argmax(voiced))
        return word[start * HOP: end * HOP]
    runs = np.split(np.where(voiced)[0], np.where(np.diff(np.where(voiced)[0]) > 1)[0] + 1)
    vowel = max(runs, key=len)
    if part == "vowel":
        # Skip the transitions into and out of the neighbouring consonants
        return word[vowel[0] * HOP + int(0.032 * SR): vowel[-1] * HOP - int(0.035 * SR)]
    # coda: the nasal murmur after the vowel, where the 500-3000 Hz share drops
    k = vowel[0]
    while k < active[-1] and not (mid[k: k + 3] < 0.08).all():
        k += 1
    return word[k * HOP + int(0.025 * SR): active[-1] * HOP]


def formants(x, order=12):
    x = lfilter([1, -0.63], 1, x) * np.hamming(len(x))
    x, sr = x[::2], SR // 2
    r = np.correlate(x, x, "full")[len(x) - 1:][: order + 1]
    roots = np.roots(np.r_[1, solve_toeplitz(r[:-1], -r[1:])])
    roots = roots[np.imag(roots) > 0]
    found = sorted((np.angle(z) * sr / (2 * np.pi), -np.log(np.abs(z)) * sr / np.pi) for z in roots)
    return [f for f, bandwidth in found if 150 < f < 4500 and bandwidth < 400]


def measure(x):
    rms, voicing, high, mid = features(x)
    spec = np.abs(np.fft.rfft(x * np.hanning(len(x)))) ** 2
    freqs = np.fft.rfftfreq(len(x), 1 / SR)
    found = formants(x[len(x) // 3: 2 * len(x) // 3])
    return {
        "ms": len(x) / SR * 1000,
        "voiced": float(((voicing > 0.6) & (high < 0.3)).mean()),
        "centroid": float((spec * freqs).sum() / spec.sum()),
        "mid": float(mid[rms > rms.max() - 20].mean()),
        "f1": found[0] if found else 0,
        "f2": found[1] if len(found) > 1 else 0,
    }


def check(sound, x):
    values = measure(x)
    shown = ", ".join(f"{k} {values[k]:.2f}" if k in ("voiced", "mid") else f"{k} {values[k]:.0f}" for k in CHECKS[sound])
    for key, (low, high) in CHECKS[sound].items():
        if not low <= values[key] <= high:
            raise SystemExit(f"/{sound}/ cut from {source_name(sound)} looks wrong: {key} {values[key]:.2f} not in [{low}, {high}] ({shown})")
    print(f"  /{sound}/ from {source_name(sound)}: {shown}")


def source_name(sound):
    source = SOUNDS[sound][0]
    if isinstance(source, Path):
        return source.name
    return f"'{source[0]}' ({source[1]})" if isinstance(source, tuple) else f"'{source}'"


# ===== Building clips =====

def fade(x, fade_in=0.012, fade_out=0.03):
    x = x.copy()
    a, b = min(int(fade_in * SR), len(x) // 3), min(int(fade_out * SR), len(x) // 3)
    x[:a] *= np.linspace(0, 1, a)
    x[len(x) - b:] *= np.linspace(1, 0, b)
    return x


def level(x, rms_db=-20.0):
    """Scale so the loud part of the clip sits at rms_db, like loudnorm does for the other themes."""
    rms, *_ = features(x)
    loud = rms[rms > rms.max() - 20]
    current = 10 * np.log10(np.mean(10 ** (loud / 10)))
    x = x * 10 ** ((rms_db - current) / 20)
    peak = np.abs(x).max()
    return x * 0.89 / peak if peak > 0.89 else x


def silence(seconds):
    return np.zeros(int(seconds * SR), dtype=np.float32)


def join(*parts):
    return np.concatenate([p if isinstance(p, np.ndarray) else silence(p) for p in parts])


def place(items, name):
    """Lay clips on a timeline: items are (start seconds, clip); fails if a clip runs into the next."""
    items = sorted(items, key=lambda item: item[0])
    for (start, clip), (next_start, _) in zip(items, items[1:]):
        if start + len(clip) / SR > next_start - 0.05:
            raise SystemExit(f"{name}: clip at {start}s lasts {len(clip) / SR:.2f}s and runs into the one at {next_start}s")
    end = items[-1][0] + len(items[-1][1]) / SR
    out = np.zeros(int(end * SR) + 1, dtype=np.float32)
    for start, clip in items:
        i = int(start * SR)
        out[i: i + len(clip)] += clip
    return out


async def speech(text, voice=TEACHER):
    return level(await synthesize(text, voice))


def high_pass(x, hz):
    return sosfilt(butter(4, hz, "high", fs=SR, output="sos"), x)


def puff(x):
    """Keep the burst, then stretch the breath after it by overlap-adding random 20 ms windows, fading out."""
    split = int(BURST_SECONDS * SR)
    burst, breath = x[:split], x[split:]
    window = int(0.02 * SR)
    hann = np.hanning(window)
    rng = np.random.default_rng(1)
    length = int((PUFF_SECONDS - BURST_SECONDS) * SR)
    out = np.zeros(length + window)
    for start in range(0, length, window // 2):
        source = rng.integers(0, max(1, len(breath) - window))
        out[start: start + window] += breath[source: source + window] * hann
    return np.concatenate([burst, out[:length] * np.linspace(1, 0.15, length)]).astype(np.float32)


def bright(x):
    """About +9 dB above 700 Hz, and nothing below 90 Hz."""
    return high_pass(x + 1.8 * high_pass(x, 700), 90).astype(np.float32)


# Stops are short, so they sit a little quieter than the held sounds next to them would allow
LEVELS = {"held": -20, "short": -22, "puff": -18}


def load_recording(path):
    pcm = subprocess.run(
        ["ffmpeg", "-nostdin", "-loglevel", "error", "-i", str(path), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"],
        check=True, capture_output=True,
    ).stdout
    return trim(np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768)


async def load_source(source):
    if isinstance(source, Path):
        return load_recording(source)
    if isinstance(source, tuple):
        word, voice = source
        return await synthesize(word, (voice, CARRIER[1]))
    return await synthesize(source, CARRIER)


async def make_sounds():
    print("Cutting the letter sounds:")
    sounds = {}
    for sound, (source, part, held, treatment) in SOUNDS.items():
        x = cut(await load_source(source), part)
        check(sound, x)
        if held:
            x = stretch(x, held)
        if treatment == "puff":
            x = puff(x)
        elif treatment == "bright":
            x = bright(x)
        short = part == "onset" and not held
        sounds[sound] = level(fade(x, 0.003 if short else 0.012), LEVELS["puff" if treatment == "puff" else "short" if short else "held"])
    return sounds


async def build_files(sounds):
    def sounded(word):
        parts = []
        for letter in word:
            parts += [sounds[letter], GAP]
        return parts[:-1]

    files = {}
    for sound in SOUNDS:
        twice = (LEAD_SECONDS, sounds[sound], 0.35, sounds[sound])
        files[f"sound-{sound}.mp3"] = join(LEAD_SECONDS, sounds[sound])
        name = await speech(f"{NAMES[sound]} says")
        keyword = await speech(f"{KEYWORDS[sound][0]}!", TEACHER_WORD)
        files[f"chant-{sound}.mp3"] = place(
            [(CHANT_AT["name"], name), (CHANT_AT["sounds"][0], sounds[sound]), (CHANT_AT["sounds"][1], sounds[sound]), (CHANT_AT["word"], keyword)],
            f"chant-{sound}",
        )
        for word in KEYWORDS[sound]:
            files[f"key-{word}.mp3"] = join(*twice, 0.4, await speech(word, TEACHER_WORD))
        files[f"which-letter-{sound}.mp3"] = join(*twice, 0.6, await speech("Which letter makes this sound?"))
        files[f"first-sound-{sound}.mp3"] = join(*twice, 0.6, await speech("What starts with this sound?"))
        files[f"find-all-{sound}.mp3"] = join(*twice, 0.6, await speech("Find all the pictures that start with this sound!"))

    for word in [*WORDS, *UNSEEN_WORDS]:
        spoken = await speech(f"{word.capitalize()}.", TEACHER_WORD)
        files[f"word-{word}.mp3"] = spoken
        files[f"blend-{word}.mp3"] = join(await speech(word, SLOW_WORD), 0.5, spoken)
        files[f"robot-{word}.mp3"] = join(LEAD_SECONDS, *sounded(word), 0.7, await speech("What is it?"))
        files[f"built-{word}.mp3"] = join(LEAD_SECONDS, *sounded(word), 0.5, await speech(f"{word.capitalize()}!", TEACHER_WORD))
        files[f"spell-{word}.mp3"] = await speech(f"{word.capitalize()}! Make the word {word}.")
        files[f"middle-{word}.mp3"] = await speech(f"{word.capitalize()}! What is the middle sound?")
        files[f"which-word-{word}.mp3"] = await speech(f"Which word is {word}?")
    for word, line in WORDS.items():
        files[f"meet-{word}.mp3"] = await speech(line)

    files["tricky-a.mp3"] = await speech(" ".join(f"A {word}." for word in TRICKY_PHRASES))
    for word in TRICKY_PHRASES:
        files[f"a-{word}.mp3"] = await speech(f"A {word}.")

    for n, line in enumerate(STORY, 1):
        if line is None:
            tap = await speech("Tap!")
            files[f"story-{n}.mp3"] = place([(at, tap) for at in TAP_AT], f"story-{n}")
        else:
            files[f"story-{n}.mp3"] = await speech(line)

    for name, text in PROMPTS.items():
        files[f"{name}.mp3"] = await speech(text)
    return files


async def generate_audio():
    sounds = await make_sounds()
    files = await build_files(sounds)
    print(f"\nWriting {len(files)} audio files for S1 Phonics unit 1...")
    for filename, x in files.items():
        filepath = OUTPUT_DIR / filename
        if filepath.exists():
            print(f"  Skipping {filename} (already exists)")
            continue
        write_mp3(x, filepath)
        print(f"  ✓ Generated {filename}")

    print("\nDone! Audio files saved to:")
    print(str(OUTPUT_DIR))


if __name__ == "__main__":
    asyncio.run(generate_audio())
