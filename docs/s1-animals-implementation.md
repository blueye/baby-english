# S1 Animals Theme - Implementation Documentation

## Overview
The S1 Animals theme introduces 3 pet animals with a progressive learning structure across 3 lessons. This theme also introduces a **new interaction type**: `animal-identification`.

## Animals Covered
1. **Hamster** (仓鼠) - Small furry pet
2. **Turtle** (乌龟) - Slow-moving reptile  
3. **Goldfish** (金鱼) - Common pet fish

## Lesson Structure

### Lesson 1: Introduction (s1-animals-1)
**Target Words**: hamster, turtle, goldfish  
**Stages**: 6 stages  
**Reward**: 30 coins, 3 stars, sticker-animals-1

1. **Stage 1-2**: Listen-Tap - Basic word recognition
   - Find the hamster
   - Find the turtle

2. **Stage 3-5**: Animal Identification (NEW) - Sentence comprehension
   - Shows animal image + "What's this animal?"
   - Audio options: "It's a hamster", "It's a turtle", "It's a goldfish"
   - Children tap to hear and select correct sentence

3. **Stage 6**: Voice Repeat (optional)
   - Practice pronunciation of all three animals

### Lesson 2: Review and Practice (s1-animals-2)
**Stages**: 3 stages  
**Reward**: 30 coins, sticker-animals-2

1. **Stage 1-2**: Animal Identification - Mixed practice
   - Random animal images with sentence answers

2. **Stage 3**: Drag-Match
   - Match animal words to images

### Lesson 3: Advanced Practice (s1-animals-3)
**Stages**: 3 stages  
**Reward**: 35 coins, sticker-animals-complete

1. **Stage 1**: Multiple Choice
   - "Which is turtle?"

2. **Stage 2**: Animal Identification
   - Final comprehension check

3. **Stage 3**: Voice Repeat (optional)
   - Full sentence practice

## New Interaction Type: Animal Identification

### Type Definition
```typescript
type StageType = 'animal-identification'
```

### Characteristics
- **Visual**: Shows single animal image prominently
- **Question**: "What's this animal?" (audio + text)
- **Answer Format**: Full sentences with audio
  - Each option is an audio button with text label
  - Example: "It's a hamster" (audio + text display)
- **Interaction**: 
  - Child can tap any audio button to preview
  - Selects by tapping the correct answer
  - Forgiving error handling (hints after 2 attempts)

### Differences from Listen-Tap
| Feature | Listen-Tap | Animal-Identification |
|---------|-----------|---------------------|
| Visual | Multiple images shown | Single image shown |
| Question | Audio prompt for word | Visual question "What's this?" |
| Answer | Tap image | Tap audio sentence |
| Language | Single word | Full sentence |
| Preview | No audio preview | Can play all options |

### Component Location
`/src/components/interactions/AnimalIdentification.tsx`

### UX Implementation
- **Button Size**: ≥56dp (meeting requirements.md §9.1)
- **Animation**: 300-600ms transitions
- **Border Radius**: 16px (child-friendly)
- **Error Handling**: 
  - 2 errors → highlight correct answer
  - 4 errors → auto-pass with 1 star
- **Audio Feedback**: Play correct/incorrect sounds
- **Visual Feedback**: 
  - Green background for correct
  - Red background + shake animation for incorrect
  - Yellow pulse for hint

## Assets Required

### Images
✅ Created:
- `/public/images/animals/hamster.svg`
- `/public/images/animals/turtle.svg`
- `/public/images/animals/goldfish.svg`

### Audio Files
⏳ To be generated (see `/public/audio/s1/animals/README.md`):

**Word Pronunciation**:
- hamster-intro.mp3
- turtle-intro.mp3
- goldfish-intro.mp3

**Question Prompts**:
- what-is-this-animal.mp3 - "What's this animal?"
- find-the-hamster.mp3 - "Find the hamster"
- find-the-turtle.mp3 - "Find the turtle"
- find-the-goldfish.mp3 - "Find the goldfish"

**Sentence Answers** (New):
- its-a-hamster.mp3 - "It's a hamster."
- its-a-turtle.mp3 - "It's a turtle."
- its-a-goldfish.mp3 - "It's a goldfish."

**Lesson Stage Prompts**:
- lesson1-intro.mp3
- lesson2-drag-prompt.mp3
- lesson3-voice-prompt.mp3
- which-is-turtle.mp3

## Extensibility

### Adding New Animals
To add more animals (e.g., rabbit, cat, dog):

1. **Create Image**: Add SVG to `/public/images/animals/`
   ```
   /public/images/animals/rabbit.svg
   ```

2. **Generate Audio**: Add audio files
   ```
   /public/audio/s1/animals/rabbit-intro.mp3
   /public/audio/s1/animals/its-a-rabbit.mp3
   /public/audio/s1/animals/find-the-rabbit.mp3
   ```

3. **Update Lesson Config**: Modify `/src/data/lessons.ts`
   ```typescript
   targetWords: ['hamster', 'turtle', 'goldfish', 'rabbit']
   ```

4. **Add Stages**: Create new stages with the animal
   ```typescript
   {
     id: 'stage-new',
     type: 'animal-identification',
     promptImage: '/images/animals/rabbit.svg',
     options: [
       { text: "It's a rabbit", audioUrl: '...', correct: true },
       // ... other options
     ]
   }
   ```

### Audio Generation
Use the audio generation tool:
```bash
cd tools
python3 generate_audio.py --config audio-config.json --theme animals
```

## Integration with Existing System

### Data Files Modified
- ✅ `/src/types/index.ts` - Added `animal-identification` type
- ✅ `/src/data/lessons.ts` - Added 3 animal lessons
- ✅ `/src/pages/LessonPage.tsx` - Added AnimalIdentification rendering

### Components Created
- ✅ `/src/components/interactions/AnimalIdentification.tsx`

### Assets Created
- ✅ Images: hamster.svg, turtle.svg, goldfish.svg
- ⏳ Audio: See README in `/public/audio/s1/animals/`

## Testing Checklist

- [ ] Load s1-animals-1 lesson from map
- [ ] Stage 1-2: Listen-tap works with animal images
- [ ] Stage 3-5: Animal identification shows image + audio options
- [ ] Audio preview works when tapping audio buttons
- [ ] Correct answer shows green, plays success sound
- [ ] Incorrect answer shakes, plays try-again sound
- [ ] Hint appears after 2 errors (yellow highlight)
- [ ] Auto-pass after 4 errors
- [ ] Stage transitions smoothly
- [ ] Voice stage is skippable
- [ ] Final reward modal shows correct stars/coins
- [ ] Progress saves to user store
- [ ] Animals appear in learning map

## Educational Rationale

### Why Full Sentences?
- **S1 animals** is P1 priority (after Numbers, Colors, Social)
- At this stage, children are ready for **sentence-level comprehension**
- Hearing "It's a ___" pattern:
  - Introduces sentence structure naturally
  - Models proper English grammar
  - Encourages fuller language production
  - More engaging than repetitive single words

### Progression Path
1. **Numbers/Colors** (P0): Single word recognition
2. **Animals** (P1): Sentence comprehension ("It's a ___")
3. **Social** (P0): Conversational phrases ("Hello", "Thank you")
4. **Later themes**: More complex sentences

This creates a natural learning curve from words → sentences → conversations.

## Future Enhancements

1. **Animation**: Add animal movement animations
2. **Sound Effects**: Add animal sounds (meow, bark, etc.)
3. **More Animals**: Expand to 6-9 animals (rabbit, cat, dog, bird, fish, lizard)
4. **Lesson 4**: Advanced sentence patterns ("I have a ___", "I like ___")
5. **Mini-games**: Animal matching game, pet care simulation

---

**Status**: ✅ Core implementation complete  
**Next Steps**: Generate audio files, test all interactions  
**Last Updated**: 2025-12-28
