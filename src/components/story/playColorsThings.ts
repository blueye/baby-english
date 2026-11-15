import { ColorName } from './colorThings'

/**
 * 玩颜色主题（课本 Let's Play With Colors 单元）的共用数据：单词、重点句、恐龙各部位的颜色、故事台词。
 * 恐龙和画架（dinoArt.tsx）、故事动画（letsPlayWithColorsScenes.tsx）、图片（tools/playcolors-cards.tsx）、
 * 音频（tools/generate_playcolors_audio.py）和关卡（src/data/lessons/playcolors.ts）都从这里取。
 */

/** 颜色词沿用颜色主题的颜料图和读音 */
export const COLOR_WORDS = ['red', 'yellow', 'white', 'blue'] as const satisfies readonly ColorName[]
export type ColorWord = (typeof COLOR_WORDS)[number]

export const PART_WORDS = ['tail', 'wings', 'back'] as const
export type PartWord = (typeof PART_WORDS)[number]

export const PART_ZH: Record<PartWord, string> = { tail: '尾巴', wings: '翅膀', back: '后背' }

/** body 包括头、脖子和腿，故事里涂成蓝色，不是这一课的部位词 */
export type DinoPart = 'body' | PartWord
export type DinoColors = Record<DinoPart, ColorName>

/** 故事里画好的恐龙：蓝身子、红尾巴、黄翅膀，背上留着纸的白色 */
export const STORY_DINO: DinoColors = { body: 'blue', tail: 'red', wings: 'yellow', back: 'white' }
export const BLANK_DINO: DinoColors = { body: 'white', tail: 'white', wings: 'white', back: 'white' }

/** 各部位在恐龙坐标里的范围 [x0, y0, x1, y1]（见 dinoArt.tsx），用于刷颜色和"点一点"的点击区域 */
export const DINO_BOXES: Record<DinoPart, [number, number, number, number]> = {
    body: [-110, -252, 190, 0],
    tail: [-243, -140, -100, -56],
    wings: [-152, -300, 40, -166],
    back: [-106, -192, 86, -114],
}

/** 恐龙在 400 x 300 的卡片里的位置和大小（tools/playcolors-cards.tsx），关卡按它换算点击区域 */
export const DINO_IN_CARD = { x: 221, y: 272, s: 0.8 }

export const TAIL_LINE = 'The dinosaur has a tail.'
export const BACK_LINE = 'My back is white.'
export const WINGS_LINE = 'The wings are yellow.'

/** 说某个部位的颜色；背是恐龙自己说的，所以是 "My back is ..." */
export function colorLine(part: PartWord, color: ColorName): string {
    if (part === 'back') return `My back is ${color}.`
    return part === 'wings' ? `The wings are ${color}.` : `The tail is ${color}.`
}

export type Speaker = 'bear' | 'dino'

export interface StoryPage {
    id: string
    /** 本幕的目标词，台词里会高亮 */
    word: string
    /** 左上角的单词卡，public/images/playcolors/{card}.svg */
    card: string
    lines: Array<{ who: Speaker; en: string }>
    zh: string
}

/**
 * 故事 "Let's Play With Colors"：小熊在画架上给一只白色的恐龙涂颜色，身子涂蓝、尾巴涂红、翅膀涂黄，
 * 恐龙活了过来，从画纸上跳下来，说自己的背还是白的，最后扇着翅膀和小熊一起玩。
 * 每幕的台词按 tools/generate_playcolors_audio.py 的 SLOTS 依次开始，英文要与其中的 STORY 一致。
 */
export const STORY: StoryPage[] = [
    {
        id: 'blue',
        word: 'blue',
        card: 'dino-blue',
        lines: [
            { who: 'bear', en: "Let's play with colors!" },
            { who: 'bear', en: 'A blue dinosaur!' },
        ],
        zh: '我们来玩颜色吧! 一只蓝色的恐龙!',
    },
    {
        id: 'tail',
        word: 'tail',
        card: 'tail',
        lines: [
            { who: 'bear', en: TAIL_LINE },
            { who: 'bear', en: 'The tail is red!' },
        ],
        zh: '恐龙有一条尾巴。尾巴是红色的!',
    },
    {
        id: 'wings',
        word: 'wings',
        card: 'wings',
        lines: [
            { who: 'bear', en: 'The dinosaur has wings!' },
            { who: 'bear', en: WINGS_LINE },
        ],
        zh: '恐龙有翅膀! 翅膀是黄色的。',
    },
    {
        id: 'back',
        word: 'back',
        card: 'back',
        lines: [
            { who: 'dino', en: 'Hello, Little Bear!' },
            { who: 'dino', en: BACK_LINE },
        ],
        zh: '你好, 小熊! 我的背是白色的。',
    },
    {
        id: 'play',
        word: 'colors',
        card: 'dino',
        lines: [
            { who: 'bear', en: 'Red, yellow, blue and white!' },
            { who: 'dino', en: "Let's play with colors!" },
        ],
        zh: '红色、黄色、蓝色和白色! 我们来玩颜色吧!',
    },
]
