/**
 * Lesson scoring
 *
 * Every stage with a wrong answer is scored by how many mistakes the child made;
 * the lesson's stars come from the average score. Stages that only show or read
 * things, and guided stages that model the answer first, are not scored; a lesson
 * made only of them gives three stars.
 */

import { LessonStage, StageResult, StageType } from '@/types'

/** Stories, flash cards, photo tours, counting and shopping lists have no wrong answer; child speech recognition is too unreliable to score */
const UNSCORED: ReadonlySet<StageType> = new Set<StageType>(['story', 'flash-cards', 'photo-tap', 'count-tap', 'shopping-list', 'voice-repeat'])

/** Right first time 1, one mistake 0.5, two or more 0 */
const SCORE_BY_MISTAKES = [1, 0.5]

/**
 * Wrong flips are part of the memory game: a child with good memory still makes
 * about 0.8 per pair, a child flipping at random about 3 per pair.
 */
const MEMORY_FREE_PER_PAIR = 1.5
const MEMORY_HALF_PER_PAIR = 3

/** A stage answered after asking for help, such as hearing the whole word, scores at most this */
const HINTED_MAX = 0.5

const THREE_STARS = 0.9
const TWO_STARS = 0.6

const COINS_PER_STAGE = 10

function scoreByMistakes(stage: LessonStage, mistakes: number): number {
  if (stage.type === 'memory-match') {
    const pairs = stage.options?.length ?? 0
    if (mistakes <= pairs * MEMORY_FREE_PER_PAIR) return 1
    return mistakes <= pairs * MEMORY_HALF_PER_PAIR ? 0.5 : 0
  }
  return SCORE_BY_MISTAKES[mistakes] ?? 0
}

export function scoreStage(stage: LessonStage, mistakes: number, hints = 0): number | null {
  if (UNSCORED.has(stage.type) || stage.mode === 'guided') return null
  const score = scoreByMistakes(stage, mistakes)
  return hints > 0 ? Math.min(score, HINTED_MAX) : score
}

export interface LessonScore {
  stars: number
  coins: number
  mistakes: number
  hints: number
  /** Scored stages done without any mistake or hint */
  perfect: number
  scored: number
}

export function scoreLesson(results: StageResult[]): LessonScore {
  const scores = results.flatMap((result) => (result.score === null ? [] : [result.score]))
  const average = scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 1
  const stars = average >= THREE_STARS ? 3 : average >= TWO_STARS ? 2 : 1
  return {
    stars,
    coins: Math.round(results.reduce((sum, result) => sum + COINS_PER_STAGE * (result.score ?? 1), 0)),
    mistakes: results.reduce((sum, result) => sum + result.mistakes, 0),
    hints: results.reduce((sum, result) => sum + result.hints, 0),
    perfect: scores.filter((score) => score === 1).length,
    scored: scores.length,
  }
}
