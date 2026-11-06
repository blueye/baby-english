#!/usr/bin/env python3
"""Generate the English prompts for Little Bear's life island from the course transcript."""

import argparse
import asyncio
import json
import subprocess
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
TEXT = ROOT / 'src/data/adventureSpeech.json'
EXPANSION_TEXT = ROOT / 'src/data/adventureExpansionSpeech.json'
OUTPUT = ROOT / 'public/audio/adventure'


async def main(force):
    lines = json.loads(TEXT.read_text())
    expansion = json.loads(EXPANSION_TEXT.read_text())
    if lines.keys() & expansion.keys():
        raise ValueError('Adventure speech IDs must be unique across transcript files')
    lines.update(expansion)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    transcript_file = OUTPUT / 'transcripts.json'
    previous = json.loads(transcript_file.read_text()) if transcript_file.exists() else {}
    semaphore = asyncio.Semaphore(3)

    async def generate(key, text):
        target = OUTPUT / f'{key}.mp3'
        if not force and target.exists() and target.stat().st_size and previous.get(key) == text['en']:
            return
        async with semaphore:
            for attempt in range(3):
                try:
                    with tempfile.TemporaryDirectory(prefix='adventure-voice-') as directory:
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
    transcript_file.write_text(json.dumps({key: text['en'] for key, text in lines.items()}, ensure_ascii=False, indent=2) + '\n')
    print(f'All {len(lines)} prompts ready.', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--force', action='store_true')
    asyncio.run(main(parser.parse_args().force))
