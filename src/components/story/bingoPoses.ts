import React from 'react'
import Bear from './Bear'

export const BINGO_LETTERS = ['B', 'I', 'N', 'G', 'O'] as const

export type ActionId = 'clap' | 'jump' | 'head' | 'legs' | 'tummy'

/** 每个动作拍到的那一刻小熊的姿势，单词卡直接用，儿歌动画在这个姿势上加动作 */
export const ACTION_POSES: Record<ActionId, React.ComponentProps<typeof Bear>> = {
    clap: { eyes: 'happy', mouth: 'big', pawL: [-15, -100], pawR: [15, -100], elbowBulge: 1.8 },
    jump: { eyes: 'happy', mouth: 'big', armL: 150, armR: 150 },
    head: { eyes: 'happy', mouth: 'open', pawL: [-24, -226], pawR: [24, -226] },
    legs: { sitting: true, mouth: 'open', pawL: [-36, -46], pawR: [36, -46] },
    tummy: { eyes: 'happy', mouth: 'smile', pawL: [-20, -70], pawR: [20, -70] },
}
