/**
 * 身体主题的共用数据：十二个部位、每个部位在小朋友身上的位置、儿歌的节拍。
 * 小朋友（BodyKid.tsx）、儿歌动画（bodyScenes.tsx）、图片（tools/body-cards.tsx）、
 * 音频（tools/generate_body_audio.py）和关卡（src/data/lessons/body.ts）都从这里取。
 */

export const BODY_PARTS = ['head', 'eye', 'ear', 'nose', 'mouth', 'shoulder', 'arm', 'hand', 'knee', 'leg', 'foot', 'toe'] as const
export type BodyPart = (typeof BODY_PARTS)[number]

/** plural 用在 "How many eyes?" 和 "Touch your eyes!"；count 是人有几个 */
export const PART_INFO: Record<BodyPart, { zh: string; plural: string; count: number }> = {
    head: { zh: '头', plural: 'head', count: 1 },
    eye: { zh: '眼睛', plural: 'eyes', count: 2 },
    ear: { zh: '耳朵', plural: 'ears', count: 2 },
    nose: { zh: '鼻子', plural: 'nose', count: 1 },
    mouth: { zh: '嘴巴', plural: 'mouth', count: 1 },
    shoulder: { zh: '肩膀', plural: 'shoulders', count: 2 },
    arm: { zh: '手臂', plural: 'arms', count: 2 },
    hand: { zh: '手', plural: 'hands', count: 2 },
    knee: { zh: '膝盖', plural: 'knees', count: 2 },
    leg: { zh: '腿', plural: 'legs', count: 2 },
    foot: { zh: '脚', plural: 'feet', count: 2 },
    toe: { zh: '脚趾', plural: 'toes', count: 10 },
}

export type Point = [number, number]

/** 小朋友蹲下时上半身下移的距离 */
export const SQUAT_DROP = 64

/**
 * 小朋友站好时各部位的圆形区域 [x, y, 半径]，坐标同 BodyKid（原点在两脚中间的地面上）。
 * 成对的部位列出两边；单词卡只圈画面右边那一个（小朋友的左边），"点一点"两边都算对。
 * 区域之间互不重叠，点击时不会点到别的部位。
 */
export const PART_SPOTS: Record<BodyPart, Array<[number, number, number]>> = {
    head: [[0, -346, 26]],
    eye: [
        [-20, -306, 13],
        [20, -306, 13],
    ],
    ear: [
        [-56, -302, 15],
        [56, -302, 15],
    ],
    nose: [[0, -290, 10]],
    mouth: [[0, -270, 11]],
    shoulder: [
        [-52, -226, 17],
        [52, -226, 17],
    ],
    arm: [
        [-60, -186, 16],
        [60, -186, 16],
    ],
    hand: [
        [-66, -136, 18],
        [66, -136, 18],
    ],
    knee: [
        [-20, -64, 13],
        [20, -64, 13],
    ],
    leg: [
        [-20, -94, 12],
        [20, -94, 12],
    ],
    foot: [
        [-34, -13, 14],
        [34, -13, 14],
    ],
    toe: [
        [-14, -3, 7],
        [14, -3, 7],
    ],
}

/**
 * 儿歌每句的词和它在第几拍，与 tools/generate_body_audio.py 的 SONG_START、SONG_BEAT、LINES 一致。
 * 部位词落在整拍上；"and" 是下一个词的弱起，放在下一拍前 0.33 拍。
 */
export const SONG_START = 0.4
export const SONG_BEAT = 1.0

export interface SongToken {
    word: string
    beat: number
    /** 唱到这个词时小朋友摸的部位；"and" 没有 */
    part?: BodyPart
}

const HEAD_SHOULDERS: SongToken[] = [
    { word: 'Head', beat: 0, part: 'head' },
    { word: 'shoulders', beat: 1, part: 'shoulder' },
    { word: 'knees', beat: 2, part: 'knee' },
    { word: 'and', beat: 2.67 },
    { word: 'toes', beat: 3, part: 'toe' },
    { word: 'knees', beat: 4, part: 'knee' },
    { word: 'and', beat: 4.67 },
    { word: 'toes', beat: 5, part: 'toe' },
]

/** 四幕：头肩膝脚趾、眼耳嘴鼻、手臂腿手脚、再唱一遍头肩膝脚趾 */
export const SONG_LINES: SongToken[][] = [
    HEAD_SHOULDERS,
    [
        { word: 'Eyes', beat: 0, part: 'eye' },
        { word: 'and', beat: 0.67 },
        { word: 'ears', beat: 1, part: 'ear' },
        { word: 'and', beat: 1.67 },
        { word: 'mouth', beat: 2, part: 'mouth' },
        { word: 'and', beat: 2.67 },
        { word: 'nose', beat: 3, part: 'nose' },
    ],
    [
        { word: 'Arms', beat: 0, part: 'arm' },
        { word: 'and', beat: 0.67 },
        { word: 'legs', beat: 1, part: 'leg' },
        { word: 'and', beat: 1.67 },
        { word: 'hands', beat: 2, part: 'hand' },
        { word: 'and', beat: 2.67 },
        { word: 'feet', beat: 3, part: 'foot' },
    ],
    HEAD_SHOULDERS,
]

export const tokenAt = (token: SongToken) => SONG_START + token.beat * SONG_BEAT

/** "点一点"的全身图（竖图）里小朋友的位置，tools/body-cards.tsx 画图、关卡算点击区域都用它 */
export const MAP = { width: 320, height: 440, x: 160, y: 425, scale: 1.08 }

/** 部位区域在全身图里的点击框，按图片宽高的百分比给出；只放大一点，五官之间才不会重叠 */
export function mapHotspot([sx, sy, r]: [number, number, number]): { x: number; y: number; w: number; h: number } {
    const size = (r + 2) * 2 * MAP.scale
    const cx = MAP.x + sx * MAP.scale
    const cy = MAP.y + sy * MAP.scale
    return {
        x: ((cx - size / 2) / MAP.width) * 100,
        y: ((cy - size / 2) / MAP.height) * 100,
        w: (size / MAP.width) * 100,
        h: (size / MAP.height) * 100,
    }
}
