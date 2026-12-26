import type { AdventureRecord } from './adventure'

// Core data types based on implementation-plan.md and requirements.md

export type LevelType = 'S1' | 'S2' | 'S3'

export type ThemeType =
  | 'Numbers'
  | 'Letters'
  | 'Colors'
  | 'Animals'
  | 'Farm'
  | 'Fruits'
  | 'Social'
  | 'Family'
  | 'Body'
  | 'Things'
  | 'Pet'
  | 'Habit'
  | 'Seasons'
  | 'Bingo'
  | 'Marriage'
  | 'House'
  | 'Market'
  | 'AnimalBand'
  | 'Hear'
  | 'Water'
  | 'PlayColors'
  | 'Picnic'
  | 'Pudding'
  | 'Delivery'
  | 'Sun'
  | 'Shapes'
  | 'Bell'
  | 'Christmas'
  | 'Phonics1'
  | 'Vehicles'

export type StageType = 
  | 'listen-tap'
  | 'multiple-choice'
  | 'drag-match'
  | 'voice-repeat'
  | 'animal-identification' // New: Show image, answer with audio sentences
  | 'flash-cards' // 认一认: tap each word card to hear it, no right or wrong
  | 'memory-match' // 翻一翻: flip two cards at a time to find pairs
  | 'story' // 看故事: animated scenes that link the target words into a story
  | 'photo-tap' // 全家福: tap each person in a picture to hear them, then a closing line
  | 'count-tap' // 数一数: tap the objects one by one and count aloud
  | 'find-all' // 找一找: tap every card that matches among look-alikes
  | 'paint' // 涂一涂: pick the right paint pot and the picture gets colored
  | 'tap-spot' // 点一点: tap the named spot on a big picture
  | 'blend' // 拼一拼: tap each letter to hear its sound, blend them into the word, then pick its picture
  | 'build-word' // 拼写: hear a word and fill its letter boxes from letter tiles
  | 'shopping-list' // 写清单: pick a few things you want onto your own shopping list, no right or wrong

// Bilingual text support
export interface BilingualText {
  en: string
  zh: string
}

// Helper type for optional bilingual - can be string (legacy) or bilingual object
export type TextContent = string | BilingualText

export interface LessonOption {
  id: string
  image?: string
  text?: string
  value: string
  correct: boolean
  audioUrl?: string
  hotspot?: { x: number; y: number; w: number; h: number } // For photo-tap and tap-spot: tap area in percent of promptImage
  pair?: { image: string; text?: string } // For memory-match: the second card shows this face instead of a copy
}

export interface Feedback {
  correct: {
    message: TextContent
    audioUrl?: string
    animation?: string
  }
  incorrect: {
    message: TextContent
    audioUrl?: string
    animation?: string
  }
}

export interface Hint {
  after: number // Show hint after N errors
  type: 'highlight' | 'audio' | 'text'
  content?: string
}

/** The phonics skills tracked separately in the practice record */
export type PhonicsSkill = 'sounds' | 'blending' | 'segmenting' | 'spelling'

/** A letter or letter group that makes one sound, as used by the phonics stages */
export interface Grapheme {
  text: string
  audioUrl: string // The pure sound, e.g. /s/ not "ess"
}

export interface StoryScene {
  id: string // Scene animation id, registered in src/components/story
  word: string // Target word of this scene
  text: BilingualText // Narration line; the English line contains the word
  audioUrl: string
  image?: string // Word card shown in the corner of the scene
}

export interface LessonStage {
  id: string
  type: StageType
  prompt?: TextContent
  promptAudio?: string
  promptImage?: string
  options?: LessonOption[]
  targetWords?: string[] // For voice-repeat stages
  feedback: Feedback
  hints?: Hint
  timeLimit?: number // Optional time limit in seconds
  required?: boolean // For voice-repeat, whether it's required or skippable
  scenes?: StoryScene[] // For story stages
  finale?: { text: BilingualText; audioUrl: string } // Closing line of photo-tap, count-tap, paint and shopping-list
  revealImage?: string // For paint: the colored picture shown after the right pot is picked
  listSize?: number // For shopping-list: how many things go on the list (default 3)
  listTitle?: BilingualText // For shopping-list: heading of the list, e.g. a wish list to Santa (default "My shopping list")
  rowOf?: number // For flash-cards: cards per row on wide screens (2, 3, 4 or 5, default 5), e.g. a letter and its three keywords
  labels?: 'hide' | 'quiet' // For listen-tap, find-all and memory-match: 'hide' drops the words under the pictures when they would give the answer away; 'quiet' shows them small and gray for the grown-up (find-all adds a button to hide them)
  graphemes?: Grapheme[] // For blend and build-word: the sounds of the word in order
  wordAudio?: string // For blend: the word read slowly then normally; for build-word: sounded out then read
  blanks?: number[] // For build-word: grapheme indexes to fill, the others are shown; defaults to all
  tiles?: Grapheme[] // For build-word: extra letter tiles besides the ones that fill the blanks
  mode?: 'guided' | 'independent' // For blend and build-word: guided models each step, independent lets the child try first (hints are recorded)
  skill?: PhonicsSkill // For phonics stages: which skill the practice record counts this stage under
  unseen?: boolean // For phonics stages: the word was never modeled, used by the end-of-unit check
}

export interface LessonReward {
  stars: number // 1-3
  coins: number
  stickers?: string[] // Sticker IDs to unlock
  badge?: string // Badge ID if earned
}

export interface LessonConfig {
  id: string // e.g., "s1-numbers-n1"
  level: LevelType
  theme: ThemeType
  title: TextContent
  description?: TextContent
  targetWords: string[]
  stages: LessonStage[]
  reward: LessonReward
  unit?: number | string // Unit in the theme's course material, e.g. 3 or '1-2' for a combined unit
  order: number // Order within theme
}

export interface UserProgress {
  lessonId: string
  completed: boolean
  stars: number // 1-3, best result so far
  coins: number
  errors: number // Mistakes in the latest run
  completedAt?: string // Store as ISO string
}

/** 一本绘本读到哪里 */
export interface BookProgress {
  page: number // Last page opened, 0 is the cover
  finished: boolean // Read to the end at least once
}

export interface UserProfile {
  id: string
  name: string
  avatar?: string
  level: LevelType
  totalStars: number
  totalCoins: number
  badges: string[]
  stickers: string[]
  lessons: Record<string, UserProgress> // lessonId -> progress
  practice?: PracticeRecord[] // Phonics practice per finished lesson, oldest first
  adventures?: AdventureRecord[]
  adventureCompleted?: string[]
  books?: Record<string, BookProgress> // bookId -> reading progress
  consecutiveDays: number
  lastActiveDate?: string // Store as ISO string for persistence
}

export interface GameState {
  currentLessonId: string | null
  currentStageIndex: number
  stageResults: StageResult[]
  startedAt: string // Store as ISO string
}

export interface StageResult {
  stageId: string
  mistakes: number // Wrong taps or drops before the stage was done
  hints: number // Help asked for before answering, such as hearing the whole word
  score: number | null // 0-1, null for stages with no wrong answer (see utils/scoring.ts)
}

/** One skill's results within a finished lesson */
export interface SkillTally {
  items: number
  independent: number // Right first time without any hint
  hints: number
}

export interface PracticeRecord {
  lessonId: string
  date: string // Local date, YYYY-MM-DD
  skills: Partial<Record<PhonicsSkill, SkillTally>>
  unseen?: SkillTally // Words that were never modeled
}

export interface BadgeConfig {
  id: string
  name: string
  description: string
  icon: string
  condition: {
    type: 'stars' | 'consecutive' | 'lessons' | 'theme'
    value: number
    theme?: ThemeType
  }
}

export interface StickerConfig {
  id: string
  name: string
  image: string
  theme: ThemeType
  rarity: 'common' | 'rare' | 'epic'
}
