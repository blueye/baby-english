"""
Animal calls cut from real recordings, shared by tools/generate_farm_audio.py,
tools/generate_hear_audio.py and tools/generate_book_audio.py. A TTS voice reading "Woof! Woof!" does not sound like a
dog, so the calls come from the recordings in tools/animal-sounds (sources and licenses
in its README). Requires numpy and ffmpeg on PATH.
"""

import subprocess
import wave
from pathlib import Path

import numpy as np

SOURCES_DIR = Path(__file__).parent / "animal-sounds"

# animal -> segments (recording in tools/animal-sounds, start, end in seconds), joined with CALL_GAP.
# The number of calls should match the bubble text: FARM_INFO.call in src/components/story/farmThings.ts
# and ANIMAL_INFO.call in src/components/story/hearThings.ts
CALLS = {
    "dog": [("barking-of-a-dog.ogg", 1.05, 2.35)],
    "cat": [("felis-silvestris-catus-meows.ogg", 0.5, 1.42), ("felis-silvestris-catus-meows.ogg", 6.98, 7.98)],
    "duck": [("mallard-xc62258.ogg", 1.12, 1.98)],
    "rooster": [("rooster-crowing.ogg", 0.95, 2.62)],
    "pig": [("mudchute-pig-1.ogg", 0.06, 0.36), ("mudchute-pig-2.ogg", 0.0, 0.35)],
    "elephant": [("elephant-sound-effect-7-11s.flac", 1.12, 3.1)],
    "cow": [("single-cow-moo.ogg", 1.1, 2.55)],
    "sheep": [("sheep-bleating.ogg", 0.52, 1.62), ("sheep-bleating.ogg", 5.62, 6.6)],
    "horse": [("stallion-whinny-pone-0118468-s001.oga", 0.22, 1.7)],
    "chicken": [("hen-announcing-egg.ogg", 0.3, 1.15)],
    "goat": [("herd-of-goats-bleating-2.5-5.5s.flac", 0.53, 0.92), ("herd-of-goats-bleating-2.5-5.5s.flac", 1.88, 2.5)],
    # Sounds of the picture book Night Time (src/data/books/night-time.json)
    "owl": [("strix-aluco-male.oga", 0.2, 1.7), ("strix-aluco-male.oga", 5.5, 7.7)],
    "frog": [("single-frog-croak.oga", 0.03, 0.48), ("single-frog-croak.oga", 1.22, 1.72)],
    "frogs": [("rana-temporaria-croaking-3-7s.flac", 0.0, 4.0)],
    "birds": [("house-sparrows-chirping.ogg", 1.55, 3.6), ("house-sparrows-chirping.ogg", 5.75, 7.0)],
    "leaves": [("rustling-leaves-5-9s.flac", 0.5, 3.0)],
    # The Zoo
    "munch": [("panda-eating-bamboo-13.5-16.1s.flac", 0.0, 2.6)],
    "splash": [("water-splash-24.7-26.3s.flac", 0.0, 1.6)],
    "monkey": [("woolly-monkey-0.7-2.0s.flac", 0.0, 1.3)],
    "parrot": [("scarlet-macaw-6.8-12.2s.flac", 4.3, 5.4)],
    "parrot-pair": [("scarlet-macaw-6.8-12.2s.flac", 0.0, 0.61), ("scarlet-macaw-6.8-12.2s.flac", 1.04, 1.6)],
    "nut-crack": [("cracking-peanuts-2.6-3.5s.flac", 0.0, 0.75)],
}
CALL_GAP = 0.2
# Loudness of the calls, about that of the speech clips: RMS of the sounding part, and a peak limit (dBFS)
CALL_RMS = -18.0
CALL_PEAK = -3.0


def cut_call(animal, wav_path, sample_rate):
    """Cuts the call out of its recording, fades the edges and brings it to the loudness of the speech."""
    parts = []
    for name, start, end in CALLS[animal]:
        out = subprocess.run(
            ["ffmpeg", "-nostdin", "-loglevel", "error", "-i", str(SOURCES_DIR / name), "-ss", str(start), "-to", str(end),
             "-af", "highpass=f=80,afade=t=in:d=0.01,areverse,afade=t=in:d=0.12,areverse",
             "-ac", "1", "-ar", str(sample_rate), "-f", "s16le", "-"],
            check=True, capture_output=True,
        ).stdout
        parts += [np.frombuffer(out, dtype=np.int16).astype(np.float32) / 32768, np.zeros(int(CALL_GAP * sample_rate))]
    samples = np.concatenate(parts[:-1])
    # 10 ms frames within 30 dB of the loudest one count as sounding
    frame = sample_rate // 100
    frames = samples[: len(samples) // frame * frame].reshape(-1, frame)
    rms = np.sqrt(np.mean(frames ** 2, axis=1))
    sounding = rms[rms > rms.max() * 0.03]
    gain = min(10 ** (CALL_RMS / 20) / np.sqrt(np.mean(sounding ** 2)), 10 ** (CALL_PEAK / 20) / np.abs(samples).max())
    samples = np.concatenate([np.zeros(int(0.03 * sample_rate)), samples * gain, np.zeros(int(0.08 * sample_rate))])
    with wave.open(str(wav_path), "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(sample_rate)
        f.writeframes((np.clip(samples, -1, 1) * 32767).astype(np.int16).tobytes())
