#!/usr/bin/env python3
"""Generate Animal Band word, sentence and story clips from the shared transcript."""

import asyncio
import json
import subprocess
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'public/audio/s1/animalband'


async def main():
    lines = json.loads((ROOT / 'src/data/animalBandSpeech.json').read_text())
    OUTPUT.mkdir(parents=True, exist_ok=True)
    transcript = OUTPUT / 'transcripts.json'
    previous = json.loads(transcript.read_text()) if transcript.exists() else {}
    semaphore = asyncio.Semaphore(3)

    async def generate(key, text):
        target = OUTPUT / f'{key}.mp3'
        if target.exists() and target.stat().st_size and previous.get(key) == text['en']:
            return
        async with semaphore:
            for attempt in range(3):
                try:
                    with tempfile.TemporaryDirectory(prefix='animal-band-voice-') as directory:
                        raw = Path(directory) / 'speech.mp3'
                        await asyncio.wait_for(edge_tts.Communicate(text['en'], 'en-US-EmmaNeural', rate='-15%').save(str(raw)), timeout=40)
                        normalized = Path(directory) / 'normalized.mp3'
                        subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5,adelay=100,apad=pad_dur=0.12', '-ar', '24000', '-ac', '1', '-b:a', '64k', str(normalized)], check=True, timeout=20)
                        target.write_bytes(normalized.read_bytes())
                    print(f'Generated {key}', flush=True)
                    return
                except Exception:
                    if attempt == 2:
                        raise
                    await asyncio.sleep(1 + attempt)

    await asyncio.gather(*(generate(key, text) for key, text in lines.items()))
    transcript.write_text(json.dumps({key: text['en'] for key, text in lines.items()}, ensure_ascii=False, indent=2) + '\n')
    print(f'All {len(lines)} Animal Band clips ready.', flush=True)


if __name__ == '__main__':
    asyncio.run(main())
