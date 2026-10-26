import { create } from 'zustand'
import { GameState, StageResult } from '@/types'
import { LessonScore, scoreLesson } from '@/utils/scoring'

interface GameStore {
  gameState: GameState | null
  startLesson: (lessonId: string) => void
  nextStage: () => void
  recordStageResult: (result: StageResult) => void
  endLesson: () => LessonScore
  resetGame: () => void
}

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: null,

  startLesson: (lessonId: string) => {
    set({
      gameState: {
        currentLessonId: lessonId,
        currentStageIndex: 0,
        stageResults: [],
        startedAt: new Date().toISOString(),
      },
    })
  },

  nextStage: () => {
    set((state) => {
      if (!state.gameState) return state
      return {
        gameState: {
          ...state.gameState,
          currentStageIndex: state.gameState.currentStageIndex + 1,
        },
      }
    })
  },

  recordStageResult: (result: StageResult) => {
    set((state) => {
      if (!state.gameState) return state
      return {
        gameState: {
          ...state.gameState,
          stageResults: [...state.gameState.stageResults, result],
        },
      }
    })
  },

  endLesson: () => scoreLesson(get().gameState?.stageResults ?? []),

  resetGame: () => {
    set({ gameState: null })
  },
}))
