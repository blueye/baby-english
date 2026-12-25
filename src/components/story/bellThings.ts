import React from 'react'
import bell from '@/data/bell.json'
import Bear, { Point } from './Bear'

/**
 * 儿歌 Jingle Jingle Little Bell 的摇铃节奏和小熊的动作，bellArt.tsx、bellScenes.tsx 和 tools/bell-cards.tsx 共用。
 */

export interface Ring {
    /** 第一下铃声的时间（秒） */
    begin: number
    every: number
    count: number
    /** 从头到尾一直摇，用于卡片 */
    loop?: boolean
}

export type RingName = keyof typeof bell.rings

/** 摇几下、每下隔多久来自 bell.json 的 rings，和音频里每一下铃声对齐 */
export function ringOf(name: RingName, begin: number): Ring {
    return { begin, ...bell.rings[name] }
}

export type Action = 'fast' | 'slow' | 'high' | 'low' | 'here' | 'there'

type BearLook = Pick<React.ComponentProps<typeof Bear>, 'eyes' | 'mouth' | 'armL' | 'elbowBulge'>

/** 每个动作的右手掌位置（小熊坐标）、摇动幅度（手左右摆 reach，铃铛甩 swing 度）和表情 */
export const ACTIONS: Record<Action, { paw: Point; reach?: number; swing?: number; bear: BearLook }> = {
    fast: { paw: [98, -150], reach: 7, swing: 14, bear: { eyes: 'happy', mouth: 'big', armL: 40 } },
    slow: { paw: [98, -150], reach: 34, swing: 32, bear: { eyes: 'happy', mouth: 'smile', armL: 15 } },
    // 伸直的手臂少弯一点，不然像象鼻子
    high: { paw: [92, -280], bear: { eyes: 'open', mouth: 'big', armL: 60, elbowBulge: 0.12 } },
    low: { paw: [104, -72], bear: { eyes: 'down', mouth: 'o', armL: 25, elbowBulge: 0.15 } },
    // 在身边的腰旁边摇，比 low 高，和它分得开
    here: { paw: [100, -128], bear: { eyes: 'down', mouth: 'smile', armL: 15 } },
    // 伸到身体另一边：手臂从肚子前面横过去，不挡住脸
    there: { paw: [-112, -95], bear: { eyes: 'open', mouth: 'big', armL: 30 } },
}

/** 平常提着铃铛的手 */
export const REST_PAW: Point = [80, -100]
