import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { BookProgress, PracticeRecord, UserProfile, UserProgress } from '@/types'
import { getNewlyEarnedBadges } from '@/data/rewards'
import { AdventureRecord } from '@/types/adventure'

interface UserStore {
  profile: UserProfile | null
  initializeUser: (name: string) => void
  updateProgress: (progress: UserProgress) => void
  recordPractice: (record: PracticeRecord) => void
  recordAdventure: (record: AdventureRecord) => void
  recordBook: (bookId: string, page: number, finished: boolean) => void
  addCoins: (amount: number) => void
  addStars: (amount: number) => void
  addBadge: (badgeId: string) => void
  addSticker: (stickerId: string) => void
  updateConsecutiveDays: () => void
  checkAndAwardBadges: () => void
  resetProgress: () => void
}

/** Enough for months of daily lessons; older entries no longer change a skill's status */
const PRACTICE_KEPT = 400

const createDefaultProfile = (name: string): UserProfile => ({
  id: `user_${Date.now()}`,
  name,
  level: 'S1',
  totalStars: 0,
  totalCoins: 0,
  badges: [],
  stickers: [],
  lessons: {},
  adventures: [],
  adventureCompleted: [],
  consecutiveDays: 1,
  lastActiveDate: new Date().toISOString(),
})

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      profile: null,

      initializeUser: (name: string) => {
        set({ profile: createDefaultProfile(name) })
      },

      updateProgress: (progress: UserProgress) => {
        set((state) => {
          if (!state.profile) return state

          // A replay keeps the best stars and adds only the stars above the previous best
          const previousStars = state.profile.lessons[progress.lessonId]?.stars ?? 0
          const bestStars = Math.max(previousStars, progress.stars)

          return {
            profile: {
              ...state.profile,
              lessons: {
                ...state.profile.lessons,
                [progress.lessonId]: { ...progress, stars: bestStars },
              },
              totalStars: state.profile.totalStars + bestStars - previousStars,
              totalCoins: state.profile.totalCoins + progress.coins,
            },
          }
        })
      },

      recordPractice: (record: PracticeRecord) => {
        set((state) => {
          if (!state.profile) return state
          return {
            profile: {
              ...state.profile,
              practice: [...(state.profile.practice ?? []), record].slice(-PRACTICE_KEPT),
            },
          }
        })
      },

      recordAdventure: (record: AdventureRecord) => {
        set((state) => {
          if (!state.profile) return state
          return {
            profile: {
              ...state.profile,
              adventures: [...(state.profile.adventures ?? []), record].slice(-160),
              adventureCompleted: [...new Set([...(state.profile.adventureCompleted ?? []), ...(state.profile.adventures ?? []).filter(item => item.mode === 'lesson').map(item => item.lessonId), ...(record.mode === 'lesson' ? [record.lessonId] : [])])],
            },
          }
        })
      },

      recordBook: (bookId: string, page: number, finished: boolean) => {
        set((state) => {
          if (!state.profile) return state
          const previous: BookProgress | undefined = state.profile.books?.[bookId]
          return {
            profile: {
              ...state.profile,
              books: {
                ...state.profile.books,
                [bookId]: { page, finished: finished || (previous?.finished ?? false) },
              },
            },
          }
        })
      },

      addCoins: (amount: number) => {
        set((state) => {
          if (!state.profile) return state
          return {
            profile: {
              ...state.profile,
              totalCoins: state.profile.totalCoins + amount,
            },
          }
        })
      },

      addStars: (amount: number) => {
        set((state) => {
          if (!state.profile) return state
          return {
            profile: {
              ...state.profile,
              totalStars: state.profile.totalStars + amount,
            },
          }
        })
      },

      addBadge: (badgeId: string) => {
        set((state) => {
          if (!state.profile || state.profile.badges.includes(badgeId)) return state
          return {
            profile: {
              ...state.profile,
              badges: [...state.profile.badges, badgeId],
            },
          }
        })
      },

      addSticker: (stickerId: string) => {
        set((state) => {
          if (!state.profile || state.profile.stickers.includes(stickerId)) return state
          return {
            profile: {
              ...state.profile,
              stickers: [...state.profile.stickers, stickerId],
            },
          }
        })
      },

      updateConsecutiveDays: () => {
        set((state) => {
          if (!state.profile) return state

          const today = new Date()
          const lastActive = state.profile.lastActiveDate
            ? new Date(state.profile.lastActiveDate)
            : null

          if (!lastActive) {
            return {
              profile: {
                ...state.profile,
                consecutiveDays: 1,
                lastActiveDate: today.toISOString(),
              },
            }
          }

          const daysDiff = Math.floor(
            (today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24)
          )

          let newConsecutiveDays = state.profile.consecutiveDays

          if (daysDiff === 1) {
            // Consecutive day
            newConsecutiveDays += 1
          } else if (daysDiff > 1) {
            // Streak broken
            newConsecutiveDays = 1
          }
          // daysDiff === 0 means same day, no change

          return {
            profile: {
              ...state.profile,
              consecutiveDays: newConsecutiveDays,
              lastActiveDate: today.toISOString(),
            },
          }
        })
      },

      checkAndAwardBadges: () => {
        set((state) => {
          if (!state.profile) return state

          const newlyEarnedBadges = getNewlyEarnedBadges(
            state.profile.badges,
            {
              totalStars: state.profile.totalStars,
              consecutiveDays: state.profile.consecutiveDays,
              lessons: state.profile.lessons,
            }
          )

          if (newlyEarnedBadges.length === 0) return state

          return {
            profile: {
              ...state.profile,
              badges: [
                ...state.profile.badges,
                ...newlyEarnedBadges.map(b => b.id),
              ],
            },
          }
        })
      },

      resetProgress: () => {
        set((state) => {
          if (!state.profile) return state
          return {
            profile: {
              ...state.profile,
              totalStars: 0,
              totalCoins: 0,
              badges: [],
              stickers: [],
              lessons: {},
              practice: [],
              adventures: [],
              adventureCompleted: [],
              books: {},
              consecutiveDays: 1,
              lastActiveDate: new Date().toISOString(),
            },
          }
        })
      },
    }),
    {
      name: 'baby-english-user',
    }
  )
)
