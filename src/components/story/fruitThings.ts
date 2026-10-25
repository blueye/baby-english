/**
 * 水果主题的共用数据：十二种水果、"水果店"图里每种水果的位置。
 * 图片（tools/fruits-cards.tsx）、音频（tools/generate_fruits_audio.py）和关卡（src/data/lessons/fruits.ts）都从这里取。
 * 水果单张图沿用 public/images/fruits/ 里原有的 200 x 200 图片。
 */

export const FRUITS = ['apple', 'banana', 'orange', 'grape', 'watermelon', 'strawberry', 'pear', 'peach', 'mango', 'kiwi', 'blueberry', 'melon'] as const
export type Fruit = (typeof FRUITS)[number]

/** plural 用在 "I like apples."，英文要与 tools/generate_fruits_audio.py 的 FRUITS 一致 */
export const FRUIT_INFO: Record<Fruit, { zh: string; plural: string }> = {
    apple: { zh: '苹果', plural: 'apples' },
    banana: { zh: '香蕉', plural: 'bananas' },
    orange: { zh: '橙子', plural: 'oranges' },
    grape: { zh: '葡萄', plural: 'grapes' },
    watermelon: { zh: '西瓜', plural: 'watermelon' },
    strawberry: { zh: '草莓', plural: 'strawberries' },
    pear: { zh: '梨', plural: 'pears' },
    peach: { zh: '桃子', plural: 'peaches' },
    mango: { zh: '芒果', plural: 'mangoes' },
    kiwi: { zh: '猕猴桃', plural: 'kiwis' },
    blueberry: { zh: '蓝莓', plural: 'blueberries' },
    melon: { zh: '甜瓜', plural: 'melon' },
}

export const STALL_WIDTH = 800
export const STALL_HEIGHT = 450
/** 水果店里每个水果画成 FRUIT_SIZE 见方 */
export const FRUIT_SIZE = 92

/** 水果店两层货架，每层六种，按 FRUITS 的顺序摆放；给出每个水果的中心 */
export const STALL_LAYOUT: Array<{ who: Fruit; x: number; y: number }> = FRUITS.map((who, i) => ({
    who,
    x: 130 + (i % 6) * 108,
    y: i < 6 ? 214 : 338,
}))

/** 水果店里某个水果的点击框，按图片宽高的百分比给出 */
export function stallHotspot({ x, y }: { x: number; y: number }): { x: number; y: number; w: number; h: number } {
    const half = FRUIT_SIZE / 2
    return {
        x: ((x - half) / STALL_WIDTH) * 100,
        y: ((y - half) / STALL_HEIGHT) * 100,
        w: (FRUIT_SIZE / STALL_WIDTH) * 100,
        h: (FRUIT_SIZE / STALL_HEIGHT) * 100,
    }
}
