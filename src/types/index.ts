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
  | 'Vehicles'

export type StageType = 
  | 'listen-tap'
  | 'multiple-choice'
  | 'drag-match'
  | 'voice-repeat'
  | 'animal-identification' // New: Show image, answer with audio sentences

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
  order: number // Order within theme
}

export interface UserProgress {
  lessonId: string
  completed: boolean
  stars: number // 1-3
  coins: number
  attempts: number
  errors: number
  voiceCompleted: boolean
  completedAt?: string // Store as ISO string
  bestScore?: number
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
  consecutiveDays: number
  lastActiveDate?: string // Store as ISO string for persistence
}

export interface GameState {
  currentLessonId: string | null
  currentStageIndex: number
  stageResults: StageResult[]
  totalErrors: number
  startedAt: string // Store as ISO string
}

export interface StageResult {
  stageId: string
  correct: boolean
  attempts: number
  timeSpent: number // in seconds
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
