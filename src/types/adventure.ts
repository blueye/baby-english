import { BilingualText } from './index'

export interface AdventureSpeech {
  text: BilingualText
  audioUrl: string
}

export interface AdventureWord {
  id: string
  name: BilingualText
  image: string
  speech: AdventureSpeech
}

export type AdventureRoutine = { word: AdventureWord; speech: AdventureSpeech }[]

export type AdventureScene = 'picnic' | 'sharing' | 'move' | 'welcome' | 'oops' | 'workshop' | 'room' | 'pets' | 'weather' | 'wardrobe' | 'daily' | 'kitchen'
export type AdventureObservation = 'independent' | 'supported' | 'participated' | 'unobserved' | 'later'
export type AdventureSkill = 'listening' | 'understanding' | 'speaking' | 'transfer'
export type AdventureDifficulty = 1 | 2 | 3

interface StepBase {
  id: string
  title: BilingualText
  instruction: BilingualText
  cue: AdventureSpeech
  scene: AdventureScene
}

export interface AdventureStoryStep extends StepBase {
  kind: 'story'
  frames: { speech: AdventureSpeech; scene: AdventureScene; image?: string; item?: AdventureWord }[]
}

export interface AdventureDiscoverStep extends StepBase {
  kind: 'discover'
  words: AdventureWord[]
  review?: boolean
}

export interface AdventureListenStep extends StepBase {
  kind: 'listen'
  options: AdventureWord[]
  target: string
  success: AdventureSpeech
  skill?: 'listening' | 'understanding'
}

export interface AdventureChooseStep extends StepBase {
  kind: 'choose'
  options: { word: AdventureWord; reply: AdventureSpeech }[]
}

export interface AdventureTogetherStep extends StepBase {
  kind: 'act' | 'speak' | 'transfer'
  model: AdventureSpeech
  image?: string
  modelImage?: string
  parentTip: BilingualText
  materials?: BilingualText
  choiceFrom?: string
  sequenceFrom?: string
  outfitFrom?: string
  mealFrom?: string
}

export interface AdventureServeStep extends StepBase {
  kind: 'serve'
  options: AdventureWord[]
  requests?: AdventurePackStep['requests']
  replies: Record<string, AdventureSpeech>
  guest?: 'bear' | 'puppy' | 'cat'
  initial?: string[]
  guided?: boolean
}

export interface AdventureDressStep extends StepBase {
  kind: 'dress'
  options: AdventureWord[]
  target?: string[]
  initial?: string[]
  guided?: boolean
}

export interface AdventurePackStep extends StepBase {
  kind: 'pack'
  options: AdventureWord[]
  requests: { word: AdventureWord; count: number }[]
  initial?: string[]
  guided?: boolean
}

export interface AdventureSortStep extends StepBase {
  kind: 'sort'
  groups: { id: string; name: BilingualText; image: string; speech: AdventureSpeech }[]
  items: { id: string; word: AdventureWord; group: string }[]
  guided?: boolean
}

export interface AdventureSequenceStep extends StepBase {
  kind: 'sequence'
  mode: 'story' | 'actions' | 'create'
  options: AdventureWord[]
  order: string[]
  commands?: Record<string, AdventureSpeech>
  guided?: boolean
}

export interface AdventurePaintStep extends StepBase {
  kind: 'paint'
  object: 'balloon' | 'car' | 'flower'
  colors: { word: AdventureWord; hex: string; reply: AdventureSpeech }[]
  target?: string
  guided?: boolean
}

export interface AdventureSearchStep extends StepBase {
  kind: 'search'
  spots: { word: AdventureWord; x: number; y: number; width: number; height: number }[]
  targets: string[]
  guided?: boolean
}

export interface AdventureMissingStep extends StepBase {
  kind: 'missing'
  options: AdventureWord[]
  missing: string
  guided?: boolean
}

export type AdventureNewGameStep = AdventurePaintStep | AdventureSearchStep | AdventureMissingStep
export type AdventureGameStep = AdventurePackStep | AdventureSortStep | AdventureSequenceStep
export type AdventureStep = AdventureStoryStep | AdventureDiscoverStep | AdventureListenStep | AdventureChooseStep | AdventureTogetherStep | AdventureGameStep
  | AdventureNewGameStep | AdventureDressStep | AdventureServeStep

export interface AdventureLesson {
  id: string
  title: BilingualText
  goal: BilingualText
  duration: BilingualText
  difficulty: AdventureDifficulty
  steps: AdventureStep[]
}

export interface AdventureTheme {
  id: string
  title: BilingualText
  question: BilingualText
  description: BilingualText
  words: string[]
  icon: string
  color: string
  scene: AdventureScene
  difficulty: AdventureDifficulty
  challenge: BilingualText
  lessons: AdventureLesson[]
}

export interface AdventureResponse {
  stepId: string
  kind: AdventureStep['kind']
  skill?: AdventureSkill
  observation: AdventureObservation
  mistakes?: number
  modeled?: boolean
  selected?: string
  sequence?: string[]
  outfit?: string[]
  meal?: string[]
}

export interface AdventureRecord {
  lessonId: string
  themeId: string
  completedAt: string
  mode: 'lesson' | 'review'
  responses: AdventureResponse[]
}
