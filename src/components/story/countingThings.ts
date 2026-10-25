/**
 * 数字主题的共用数据：每个数配的东西、数数的节拍、数字火车的题目。
 * 故事动画（countingScenes.tsx）、图片（tools/numbers-cards.tsx）、
 * 音频（tools/generate_numbers_audio.py）和关卡（src/data/lessons/numbers.ts）都从这里取，保证彼此对得上。
 */

export const NUMBER_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'] as const

export type CountKind = 'sun' | 'bird' | 'balloon' | 'flower' | 'fish' | 'apple' | 'star' | 'butterfly' | 'duck' | 'cookie'

/** 有几种颜色的东西，单张图片按序号轮流取色：obj-{kind}-{i % variants}.svg */
export const KIND_VARIANTS: Record<CountKind, number> = {
    sun: 1,
    bird: 1,
    balloon: 5,
    flower: 4,
    fish: 1,
    apple: 1,
    star: 1,
    butterfly: 4,
    duck: 1,
    cookie: 1,
}

/** 故事里第 n 幕数的东西（下标 n - 1），英文要与 tools/generate_numbers_audio.py 的 THINGS 一致；measure 是中文量词 */
export const STORY_THINGS: Array<{ kind: CountKind; en: string; zh: string; measure: string }> = [
    { kind: 'sun', en: 'sun', zh: '太阳', measure: '个' },
    { kind: 'bird', en: 'birds', zh: '小鸟', measure: '只' },
    { kind: 'balloon', en: 'balloons', zh: '气球', measure: '个' },
    { kind: 'flower', en: 'flowers', zh: '花', measure: '朵' },
    { kind: 'fish', en: 'fish', zh: '小鱼', measure: '条' },
    { kind: 'apple', en: 'apples', zh: '苹果', measure: '个' },
    { kind: 'star', en: 'stars', zh: '星星', measure: '颗' },
    { kind: 'butterfly', en: 'butterflies', zh: '蝴蝶', measure: '只' },
    { kind: 'duck', en: 'ducks', zh: '小鸭子', measure: '只' },
    { kind: 'cookie', en: 'cookies', zh: '饼干', measure: '块' },
]

/**
 * 数数的节拍（秒），与 tools/generate_numbers_audio.py 的 COUNT_START、BEAT 一致：
 * 第 k 个数在 COUNT_START + (k - 1) * BEAT 读出，同时第 k 个东西弹出来；
 * 数完后再过一拍说总数（"Three balloons!"）。
 */
export const COUNT_START = 0.6
export const BEAT = 0.8
export const countAt = (k: number) => COUNT_START + (k - 1) * BEAT
export const totalAt = (n: number) => countAt(n + 1)

/** 数字火车：连续四节车厢，其中一节是问号。[第一节的数, 问号所在的车厢序号] */
export const TRAIN_ROUNDS: Array<[number, number]> = [
    [1, 2],
    [4, 1],
    [6, 3],
    [2, 0],
    [5, 2],
    [7, 3],
]
