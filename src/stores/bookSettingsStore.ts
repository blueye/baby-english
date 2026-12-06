import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** 绘本朗读的倍速，读音是正常语速生成的，播放时由浏览器变速 */
export const READING_RATES = [1, 0.9, 0.75]

interface BookSettingsStore {
    rate: number
    /** 关掉后进页、翻开折页都不自动读，点哪句读哪句 */
    autoRead: boolean
    setRate: (rate: number) => void
    setAutoRead: (autoRead: boolean) => void
}

export const useBookSettings = create<BookSettingsStore>()(
    persist(
        (set) => ({
            rate: 1,
            autoRead: true,
            setRate: (rate) => set({ rate }),
            setAutoRead: (autoRead) => set({ autoRead }),
        }),
        { name: 'baby-english-book-settings' }
    )
)
