import { create } from 'zustand'
import { GameState, StageResult } from '@/types'

interface GameStore {
  gameState: GameState | null
  startLesson: (lessonId: string) => void
  nextStage: () => void
  recordStageResult: (result: StageResult) => void
  addError: () => void
  endLesson: () => { stars: number; coins: number }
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
        totalErrors: 0,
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

  addError: () => {
    set((state) => {
      if (!state.gameState) return state
      return {
        gameState: {
          ...state.gameState,
          totalErrors: state.gameState.totalErrors + 1,
        },
      }
    })
  },

  endLesson: () => {
    const state = get().gameState
    if (!state) return { stars: 0, coins: 0 }

    // Calculate stars based on errors (from requirements.md §8.1)
    const errors = state.totalErrors
    const voiceCompleted = state.stageResults.some(
      (r) => r.stageId.includes('voice') && r.correct
    )

    let stars = 1 // Always give at least 1 star for completion
    if (errors <= 2 && voiceCompleted) {
      stars = 3
    } else if (errors <= 5) {
      stars = 2
    }

    // Calculate coins
    const correctCount = state.stageResults.filter((r) => r.correct).length
    const voiceSuccessCount = state.stageResults.filter(
      (r) => r.stageId.includes('voice') && r.correct
    ).length

    const coins = correctCount * 10 + voiceSuccessCount * 10

    return { stars, coins }
  },

  resetGame: () => {
    set({ gameState: null })
  },
}))
