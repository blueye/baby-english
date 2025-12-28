# S1 Animals Audio Files

## Required Audio Files

### Animal Introduction Audios
- `hamster-intro.mp3` - "Hamster" (单词发音)
- `turtle-intro.mp3` - "Turtle" (单词发音)
- `goldfish-intro.mp3` - "Goldfish" (单词发音)

### Question Prompts
- `what-is-this-animal.mp3` - "What's this animal?" (问题语音)
- `find-the-hamster.mp3` - "Find the hamster" (找出仓鼠)
- `find-the-turtle.mp3` - "Find the turtle" (找出乌龟)
- `find-the-goldfish.mp3` - "Find the goldfish" (找出金鱼)

### Answer Options (New interaction type: Full sentence answers)
- `its-a-hamster.mp3` - "It's a hamster." (完整句子回答)
- `its-a-turtle.mp3` - "It's a turtle." (完整句子回答)
- `its-a-goldfish.mp3` - "It's a goldfish." (完整句子回答)

### Lesson Stage Prompts
- `lesson1-intro.mp3` - Lesson 1 introduction
- `lesson1-stage1.mp3` - Stage 1 prompt
- `lesson1-stage2.mp3` - Stage 2 prompt
- `lesson2-intro.mp3` - Lesson 2 introduction
- `lesson3-intro.mp3` - Lesson 3 introduction

## Audio Generation Notes

These audio files should be generated using:
1. Text-to-Speech (TTS) with child-friendly voice
2. Clear pronunciation at moderate speed
3. Warm, encouraging tone
4. Format: MP3, 128kbps, mono
5. No background music for word/sentence audios

See `/tools/generate_audio.py` for batch generation script.

## New Interaction Type: Animal Identification

This interaction type differs from standard "listen-tap":
- Question: "What's this animal?" + shows animal image
- Options: 3 audio buttons with full sentences ("It's a hamster", "It's a turtle", "It's a goldfish")
- Child taps to hear each option and selects the correct one
- Encourages sentence-level comprehension vs. single-word recognition
