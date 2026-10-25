/**
 * 动物主题的共用数据：十种动物、故事里每种动物的一句话、动物园全景图的布局。
 * 动物（ZooAnimals.tsx）、故事动画（zooScenes.tsx）、图片（tools/animals-cards.tsx）、
 * 音频（tools/generate_animals_audio.py）和关卡（src/data/lessons/animals.ts）都从这里取。
 */

export const ZOO_ANIMALS = ['elephant', 'monkey', 'giraffe', 'zebra', 'panda', 'hippo', 'leopard', 'turtle', 'hamster', 'goldfish'] as const
export type ZooAnimal = (typeof ZOO_ANIMALS)[number]

/** fact 是故事里 "I see a ..." 后面那句，英文要与 tools/generate_animals_audio.py 的 FACTS 一致 */
export const ANIMAL_INFO: Record<ZooAnimal, { zh: string; article: 'a' | 'an'; fact: { en: string; zh: string } }> = {
    elephant: { zh: '大象', article: 'an', fact: { en: "It's big!", zh: '它好大!' } },
    monkey: { zh: '猴子', article: 'a', fact: { en: 'It can climb!', zh: '它会爬树!' } },
    giraffe: { zh: '长颈鹿', article: 'a', fact: { en: "It's tall!", zh: '它好高!' } },
    zebra: { zh: '斑马', article: 'a', fact: { en: "It's black and white!", zh: '它是黑白条纹的!' } },
    panda: { zh: '熊猫', article: 'a', fact: { en: 'It eats bamboo!', zh: '它吃竹子!' } },
    hippo: { zh: '河马', article: 'a', fact: { en: 'It likes water!', zh: '它喜欢水!' } },
    leopard: { zh: '豹子', article: 'a', fact: { en: "It's fast!", zh: '它跑得好快!' } },
    turtle: { zh: '乌龟', article: 'a', fact: { en: "It's slow!", zh: '它爬得好慢!' } },
    hamster: { zh: '仓鼠', article: 'a', fact: { en: "It's small!", zh: '它好小!' } },
    goldfish: { zh: '金鱼', article: 'a', fact: { en: 'It can swim!', zh: '它会游泳!' } },
}

/** 每种动物占的范围（宽、高），原点在脚底中间，要与 ZooAnimals.tsx 的画法一致 */
export const ANIMAL_BOX: Record<ZooAnimal, [number, number]> = {
    elephant: [200, 170],
    monkey: [130, 150],
    giraffe: [140, 280],
    zebra: [190, 170],
    panda: [110, 155],
    hippo: [190, 115],
    leopard: [220, 115],
    turtle: [130, 72],
    hamster: [80, 72],
    // 金鱼在全景图里装在鱼缸里，按鱼缸算
    goldfish: [120, 120],
}

export const ZOO_WIDTH = 800
export const ZOO_HEIGHT = 450

/** 动物园全景图里每只动物的脚底位置和缩放，按绘制顺序：后排先画 */
export const ZOO_LAYOUT: Array<{ who: ZooAnimal; x: number; y: number; scale: number }> = [
    { who: 'giraffe', x: 90, y: 300, scale: 0.85 },
    { who: 'elephant', x: 250, y: 290, scale: 0.8 },
    { who: 'zebra', x: 450, y: 290, scale: 0.75 },
    { who: 'leopard', x: 660, y: 290, scale: 0.7 },
    { who: 'hippo', x: 150, y: 425, scale: 0.75 },
    { who: 'panda', x: 330, y: 432, scale: 0.75 },
    { who: 'monkey', x: 450, y: 432, scale: 0.72 },
    { who: 'turtle', x: 588, y: 430, scale: 0.8 },
    { who: 'hamster', x: 676, y: 430, scale: 0.85 },
    { who: 'goldfish', x: 752, y: 428, scale: 0.6 },
]

/** 全景图里某只动物的点击框，按图片宽高的百分比给出 */
export function zooHotspot({ who, x, y, scale }: (typeof ZOO_LAYOUT)[number]): { x: number; y: number; w: number; h: number } {
    const [w, h] = ANIMAL_BOX[who]
    return {
        x: ((x - (w * scale) / 2) / ZOO_WIDTH) * 100,
        y: ((y - h * scale) / ZOO_HEIGHT) * 100,
        w: ((w * scale) / ZOO_WIDTH) * 100,
        h: ((h * scale) / ZOO_HEIGHT) * 100,
    }
}
