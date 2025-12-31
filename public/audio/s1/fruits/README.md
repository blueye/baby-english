# S1 Fruits Theme Audio Files

This directory contains all audio files for the **S1 Fruits** theme lessons.

## 📋 Overview

- **Total Lessons**: 4
- **Total Fruits**: 12
- **Total Audio Files**: ~36

## 🍎 Lesson Breakdown

### Lesson 1: Basic Fruits
**Fruits**: apple, banana, orange

**Audio Files**:
- `prompt-apple.mp3` - "Click on apple"
- `prompt-banana.mp3` - "Click on banana"
- `prompt-orange.mp3` - "Click on orange"
- `question-banana.mp3` - "Which one is a banana?"
- `word-apple.mp3` - "Apple"
- `word-banana.mp3` - "Banana"
- `word-orange.mp3` - "Orange"

### Lesson 2: Berry & Melon
**Fruits**: grape, watermelon, strawberry

**Audio Files**:
- `prompt-grape.mp3` - "Click on grape"
- `prompt-watermelon.mp3` - "Click on watermelon"
- `prompt-strawberry.mp3` - "Click on strawberry"
- `question-watermelon.mp3` - "Which one is big and green?"
- `word-grape.mp3` - "Grape"
- `word-watermelon.mp3` - "Watermelon"
- `word-strawberry.mp3` - "Strawberry"

### Lesson 3: Tropical Fruits
**Fruits**: pear, peach, mango

**Audio Files**:
- `prompt-pear.mp3` - "Click on pear"
- `prompt-peach.mp3` - "Click on peach"
- `prompt-mango.mp3` - "Click on mango"
- `question-mango.mp3` - "Which one is sweet and orange?"
- `word-pear.mp3` - "Pear"
- `word-peach.mp3` - "Peach"
- `word-mango.mp3` - "Mango"

### Lesson 4: Exotic Fruits
**Fruits**: lemon, pineapple, cherry

**Audio Files**:
- `prompt-lemon.mp3` - "Click on lemon"
- `prompt-pineapple.mp3` - "Click on pineapple"
- `prompt-cherry.mp3` - "Click on cherry"
- `question-lemon.mp3` - "Which one is yellow and sour?"
- `word-lemon.mp3` - "Lemon"
- `word-pineapple.mp3` - "Pineapple"
- `word-cherry.mp3` - "Cherry"

## 🎵 Audio Generation

### Automatic Generation (gTTS)

Use the provided Python script to generate all audio files:

```bash
cd tools
python3 generate_fruits_audio.py
```

**Requirements**:
```bash
pip install gtts
```

### Manual Recording (Recommended)

For higher quality, record professional audio with:
- **Voice**: Native English speaker (child-friendly tone)
- **Format**: MP3, 128kbps
- **Duration**: 1-3 seconds per prompt
- **Tone**: Clear, encouraging, slow-paced

## 📝 Naming Convention

- `prompt-{fruit}.mp3` - Instruction prompts
- `question-{context}.mp3` - Review questions
- `word-{fruit}.mp3` - Individual word pronunciation

## ✅ Quality Checklist

- [ ] All 12 fruits have prompt audio
- [ ] All 4 lessons have question audio
- [ ] Word pronunciation files exist
- [ ] Audio is clear and child-friendly
- [ ] Volume levels are consistent
- [ ] No background noise

## 🔗 Related Files

- **Lessons**: `/src/data/lessons.ts` (s1FruitsLesson1-4)
- **Images**: `/public/images/fruits/` (SVG files needed)
- **Generator**: `/tools/generate_fruits_audio.py`

## 📊 Status

- [x] Lesson structure created
- [ ] Audio files generated
- [ ] Images created
- [ ] Quality review completed

---

**Last Updated**: 2025-12-31
