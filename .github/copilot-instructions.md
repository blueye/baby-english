# Baby English - AI Coding Agent Instructions

## Project Overview
Baby English is an interactive English learning web app for 3-6 year old children, featuring a progressive S1-S3 curriculum with gamified lessons. The codebase prioritizes **child-friendly UX** (large touch targets, forgiving error handling, visual feedback) and **content configurability** (JSON-driven lessons with audio/visual assets).

## Architecture

### Current State
- **Prototypes only**: HTML/CSS/JS functional prototypes in `prototypes/` demonstrating core interactions
- **No React app yet**: Production codebase to be built with React 18+ + TypeScript + Vite

### Key Structural Principles
1. **Configuration-driven content**: Lessons defined in JSON schemas, not hardcoded
2. **Component-based interactions**: 4 core interaction types (listen-tap, multiple-choice, drag-match, voice-repeat)
3. **State-driven progression**: User progress (stars, coins, badges) stored locally (LocalStorage/IndexedDB)
4. **Asset management**: Separate audio/images/animations with consistent naming (e.g., `/audio/s1/numbers/n1-intro.mp3`)

### Document Hierarchy
```
docs/requirements.md        ← Product spec (UX rules, interaction flows)
docs/implementation-plan.md ← Technical architecture, data schemas
docs/s1-numbers-lesson1-script.md ← Full lesson implementation example
prototypes/                 ← Working HTML demos of key interactions
AI_INSTRUCTIONS.md          ← Coding patterns & quick reference
```

## Critical Development Patterns

### 1. Child-Friendly UX Requirements (Non-negotiable)
When implementing any UI component:
```javascript
// ✅ Correct: Large touch targets (≥56dp)
<button style={{ minHeight: '56px', padding: '16px 32px' }}>Start</button>

// ✅ Correct: Forgiving error handling (from requirements.md §7.1)
function handleIncorrectAnswer(attemptCount) {
  if (attemptCount === 1) {
    showFeedback('Try again!'); // Gentle first error
  } else if (attemptCount === 2) {
    highlightCorrectOption(); // Visual hint after 2 errors
  } else if (attemptCount >= 4) {
    autoPass(1); // Auto-pass with 1 star after 4 errors
  }
}

// ❌ Wrong: Harsh failure feedback
showError('WRONG!'); decrementLives();
```

**Key UX rules** (see `requirements.md` §9):
- Button size: ≥56dp minimum
- Animation duration: 300-600ms (never >1s)
- Border radius: ≥12px for all interactive elements
- Error feedback: Use gentle animations (shake), not red X icons
- Audio replay: Always provide 🔊 replay button on questions

### 2. Lesson Data Structure
All lessons follow this schema (from `implementation-plan.md` Appendix A):
```typescript
interface LessonConfig {
  id: string; // e.g., "s1-numbers-n1"
  level: 'S1' | 'S2' | 'S3';
  theme: string; // "Numbers", "Colors", etc.
  title: string;
  targetWords: string[]; // ["one", "two", "three"]
  stages: LessonStage[]; // Array of interaction stages
  reward: {
    stars: number;
    coins: number;
    stickers: string[];
  };
}

interface LessonStage {
  id: string;
  type: 'listen-tap' | 'multiple-choice' | 'drag-match' | 'voice-repeat';
  prompt?: string; // "Show me number two"
  promptAudio?: string; // "/audio/s1/numbers/n1-q1.mp3"
  options?: { id: string; image: string; value: string; correct: boolean }[];
  feedback: { correct: {...}, incorrect: {...} };
  hints?: { after: number; type: 'highlight' };
}
```

When creating new lessons:
1. Reference `docs/s1-numbers-lesson1-script.md` for complete example
2. Store configs in `/public/content/lessons/` as JSON
3. Ensure all audio/image paths match asset naming convention

### 3. Four Interaction Types (from `requirements.md` §7)
Each has specific implementation rules:

**Listen & Tap** (`listen-tap`):
- Play audio prompt → show 3-4 image options → validate selection
- Hit area: Use visual bounds + 20px padding for touch forgiveness
- See `prototypes/app.js` `selectOption()` for reference implementation

**Multiple Choice** (`multiple-choice`):
- Similar to listen-tap but options can be text+images
- For S1: Always include images, text is supplementary

**Drag & Match** (`drag-match`):
- Drag word cards to matching images
- Hit detection: Target image bounds + 12-20px expansion
- Feedback: Snap animation on correct, bounce-back on wrong
- Reference: `requirements.md` §7.3 for exact flow

**Voice Repeat** (`voice-repeat`):
- Optional/skippable - never blocks progression
- Use Web Speech API with lenient matching (keyword detection, not perfect match)
- Reward participation: Give base points even if ASR fails
- Handle permissions gracefully with fallback to non-voice mode

### 4. Star Scoring Algorithm
Implement in lesson completion flow (from `requirements.md` §8.1):
```javascript
function calculateStars(errors, completedVoice) {
  if (errors <= 2 && completedVoice) return 3;
  if (errors <= 5) return 2;
  return 1; // Always give 1 star for completion
}

function calculateCoins(correctCount, voiceSuccessCount, consecutiveStreak) {
  return correctCount * 10 
       + voiceSuccessCount * 10 
       + (consecutiveStreak >= 3 ? 10 : 0);
}
```

### 5. Asset Naming Convention
Follow strict naming for audio/images (from `implementation-plan.md`):
```
/assets/
  /audio/
    /s1/numbers/n1-intro.mp3      ← Lesson intro
    /s1/numbers/n1-stage1-q1.mp3  ← Stage 1, question 1
    /feedback/correct.mp3          ← Shared feedback sounds
  /images/
    /numbers/one.svg               ← Theme-based organization
    /colors/red.svg
  /animations/
    /lottie/sparkle.json           ← Reward animations
```

## Development Workflow

### Running Prototypes
```bash
cd prototypes
python3 -m http.server 8080
# Open http://localhost:8080
```
Use prototypes as reference for interaction timing, visual feedback, and state transitions.

### Creating New Components
1. **Read requirements first**: Check `requirements.md` for UX specifications
2. **Reference prototype**: See `prototypes/app.js` for working implementation
3. **Use data schema**: Follow `LessonStage` interface from `implementation-plan.md`
4. **Test with real content**: Use `s1-numbers-lesson1-script.md` as test data

### When Adding New Features
- **Interaction type?** → See `requirements.md` §7 for exact flow and error handling
- **Page/layout?** → Check `requirements.md` §5 for navigation structure
- **Reward mechanic?** → Reference `requirements.md` §8 for scoring formulas
- **Styling?** → Follow `requirements.md` §9 for child-friendly specs

## Common Pitfalls

❌ **Don't**: Use small buttons/touch targets (<56dp)  
✅ **Do**: Always verify `minHeight: '56px'` on interactive elements

❌ **Don't**: Block progression on voice tasks  
✅ **Do**: Make voice stages optional with clear skip option

❌ **Don't**: Show harsh error messages ("WRONG!", red X)  
✅ **Do**: Use gentle feedback ("Try again! 😊") with shake animation

❌ **Don't**: Implement animations >1s duration  
✅ **Do**: Keep all transitions 300-600ms (see `requirements.md` §9.2)

❌ **Don't**: Hardcode lesson content in components  
✅ **Do**: Load from JSON configs and pass as props

## Quick Reference

### S1 Curriculum (10 themes)
Numbers (4 lessons) → Colors (3) → Animals (3) → Farm (3) → Fruits (3) → Social (3) → Family (2) → Body (2) → Things (2) → Vehicles (2)

Priority: Numbers, Colors, Social are P0 (implement first)

### Tech Stack (when building React app)
- React 18+ with TypeScript
- State: Redux Toolkit or Zustand
- Styling: Tailwind CSS + Framer Motion
- Audio: Howler.js
- Build: Vite

### Key Metrics
- First screen interactive: <3s
- Stage transitions: <300ms
- Animation framerate: ≥30fps mobile
- Target completion: ≥40% finish S1

## Getting Started
1. Read `docs/requirements.md` §1-3 for product context
2. Study `prototypes/` to understand interaction feel
3. Review `docs/s1-numbers-lesson1-script.md` for complete lesson structure
4. Start with Numbers theme (highest priority, simplest content)
