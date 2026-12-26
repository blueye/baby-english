import { animalsLessons } from './lessons/animals'
import { animalBandLessons } from './lessons/animalband'
import { bingoLessons } from './lessons/bingo'
import { bodyLessons } from './lessons/body'
import { colorsLessons } from './lessons/colors'
import { deliveryLessons } from './lessons/delivery'
import { familyLessons } from './lessons/family'
import { farmLessons } from './lessons/farm'
import { fruitsLessons } from './lessons/fruits'
import { habitLessons } from './lessons/habit'
import { hearLessons } from './lessons/hear'
import { houseLessons } from './lessons/house'
import { lettersLessons } from './lessons/letters'
import { marketLessons } from './lessons/market'
import { marriageLessons } from './lessons/marriage'
import { numbersLessons } from './lessons/numbers'
import { petLessons } from './lessons/pet'
import { phonics1Lessons } from './lessons/phonics1'
import { picnicLessons } from './lessons/picnic'
import { sunLessons } from './lessons/sun'
import { shapesLessons } from './lessons/shapes'
import { bellLessons } from './lessons/bell'
import { christmasLessons } from './lessons/christmas'
import { puddingLessons } from './lessons/pudding'
import { playColorsLessons } from './lessons/playcolors'
import { seasonsLessons } from './lessons/seasons'
import { socialLessons } from './lessons/social'
import { thingsLessons } from './lessons/things'
import { waterLessons } from './lessons/water'
import { LessonConfig } from '@/types'

const LESSON_LIST: LessonConfig[] = [
  ...numbersLessons,
  ...lettersLessons,
  ...colorsLessons,
  ...animalsLessons,
  ...farmLessons,
  ...fruitsLessons,
  ...socialLessons,
  ...bodyLessons,
  ...familyLessons,
  ...thingsLessons,
  ...petLessons,
  ...habitLessons,
  ...seasonsLessons,
  ...bingoLessons,
  ...marriageLessons,
  ...houseLessons,
  ...marketLessons,
  ...animalBandLessons,
  ...hearLessons,
  ...waterLessons,
  ...playColorsLessons,
  ...picnicLessons,
  ...puddingLessons,
  ...deliveryLessons,
  ...sunLessons,
  ...shapesLessons,
  ...bellLessons,
  ...christmasLessons,
  ...phonics1Lessons,
]

const LESSONS: Record<string, LessonConfig> = LESSON_LIST.reduce((acc, lesson) => {
  acc[lesson.id] = lesson
  return acc
}, {} as Record<string, LessonConfig>)

export function getLessonById(id: string): LessonConfig | null {
  console.log('[Lessons] getLessonById called with:', id)
  const lesson = LESSONS[id] || null
  console.log('[Lessons] Found lesson:', lesson ? lesson.id : 'NOT FOUND')
  console.log('[Lessons] Available lesson IDs:', Object.keys(LESSONS))
  return lesson
}

export function getAllLessons(): LessonConfig[] {
  return LESSON_LIST
}

export function getLessonsByTheme(theme: string): LessonConfig[] {
  console.log('[Lessons] Filtering by theme:', theme)
  const filtered = LESSON_LIST
    .filter(lesson => lesson.theme.toLowerCase() === theme.toLowerCase())
    .sort((a, b) => a.order - b.order)
  console.log('[Lessons] Filtered lessons:', filtered.map(l => ({ id: l.id, order: l.order, title: l.title })))
  return filtered
}

export const ALL_LESSONS = LESSON_LIST
