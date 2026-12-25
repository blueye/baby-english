"""
Bell rings for the Jingle Jingle Little Bell theme, built from single shakes of a real
sleigh bell recording (tools/animal-sounds, source and license in its README), used by
tools/generate_theme_audio.py. A ring is `count` shakes `every` seconds apart, as in
"rings" of src/data/bell.json, so the story animation can swing the bell on each shake.
Requires numpy and ffmpeg on PATH.
"""

import subprocess
import wave

import numpy as np

from animal_calls import CALL_PEAK, CALL_RMS, SOURCES_DIR

RECORDING = SOURCES_DIR / "sleigh-bells-0.5-7.3s.flac"

# (start, end) in seconds of clean single shakes in the recording, from 10 ms before the
# attack to where the jingle has died away or the next shake begins. The first three ring
# out fully, so a slow ring of up to three shakes never cuts a tail short.
SHAKES = [(0.055, 0.64), (1.845, 2.44), (6.06, 6.65), (2.465, 2.9), (3.95, 4.18), (3.345, 3.7)]


def _load(sample_rate):
    out = subprocess.run(
        ["ffmpeg", "-nostdin", "-loglevel", "error", "-i", str(RECORDING), "-af", "highpass=f=80",
         "-ac", "1", "-ar", str(sample_rate), "-f", "s16le", "-"],
        check=True, capture_output=True,
    ).stdout
    return np.frombuffer(out, dtype=np.int16).astype(np.float32) / 32768


def _shake(recording, start, end, sample_rate):
    """One shake at a common loudness, with a short fade at both ends so it starts and stops without a click."""
    samples = recording[int(start * sample_rate):int(end * sample_rate)].copy()
    fade_in, fade_out = int(0.005 * sample_rate), int(0.08 * sample_rate)
    samples[:fade_in] *= np.linspace(0, 1, fade_in)
    samples[-fade_out:] *= np.linspace(1, 0, fade_out)
    return samples / np.sqrt(np.mean(samples ** 2))


def ring(count, every, wav_path, sample_rate):
    """Lays the shakes `every` seconds apart, letting each ring on under the next, at the loudness of the speech."""
    recording = _load(sample_rate)
    shakes = [_shake(recording, start, end, sample_rate) for start, end in SHAKES]
    starts = [round(i * every * sample_rate) for i in range(count)]
    samples = np.zeros(starts[-1] + max(len(shake) for shake in shakes))
    for i, start in enumerate(starts):
        shake = shakes[i % len(shakes)]
        samples[start:start + len(shake)] += shake
    samples = np.trim_zeros(samples, "b")
    # 10 ms frames within 30 dB of the loudest one count as sounding, as in animal_calls.cut_call
    frame = sample_rate // 100
    frames = samples[: len(samples) // frame * frame].reshape(-1, frame)
    rms = np.sqrt(np.mean(frames ** 2, axis=1))
    sounding = rms[rms > rms.max() * 0.03]
    gain = min(10 ** (CALL_RMS / 20) / np.sqrt(np.mean(sounding ** 2)), 10 ** (CALL_PEAK / 20) / np.abs(samples).max())
    samples = np.concatenate([np.zeros(int(0.01 * sample_rate)), samples * gain, np.zeros(int(0.05 * sample_rate))])
    with wave.open(str(wav_path), "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(sample_rate)
        f.writeframes((np.clip(samples, -1, 1) * 32767).astype(np.int16).tobytes())
