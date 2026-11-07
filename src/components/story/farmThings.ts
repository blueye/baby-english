/**
 * 农场主题的共用数据：八种动物和它们的叫声、故事每幕的节拍、农场全景图的布局。
 * 动物（FarmAnimals.tsx）、故事动画（farmScenes.tsx）、图片（tools/farm-cards.tsx）、
 * 音频（tools/generate_farm_audio.py）和关卡（src/data/lessons/farm.ts）都从这里取。
 */

export const FARM_ANIMALS = ['cow', 'pig', 'sheep', 'horse', 'chicken', 'duck', 'goat', 'dog'] as const
export type FarmAnimal = (typeof FARM_ANIMALS)[number]

/** sound 是叫声的词（"The cow says moo."），要与 tools/generate_farm_audio.py 的 ANIMALS 一致；call 是气泡里写的叫声，叫几声要和 tools/animal_calls.py 里的录音对上 */
export const FARM_INFO: Record<FarmAnimal, { zh: string; sound: string; call: string; zhCall: string }> = {
    cow: { zh: '奶牛', sound: 'moo', call: 'Moo!', zhCall: '哞哞' },
    pig: { zh: '小猪', sound: 'oink', call: 'Oink! Oink!', zhCall: '哼哼' },
    sheep: { zh: '绵羊', sound: 'baa', call: 'Baa! Baa!', zhCall: '咩咩' },
    horse: { zh: '马', sound: 'neigh', call: 'Neigh!', zhCall: '咴儿咴儿' },
    chicken: { zh: '母鸡', sound: 'cluck', call: 'Cluck! Cluck!', zhCall: '咯咯' },
    duck: { zh: '鸭子', sound: 'quack', call: 'Quack! Quack!', zhCall: '嘎嘎' },
    goat: { zh: '山羊', sound: 'maa', call: 'Maa! Maa!', zhCall: '咩咩' },
    dog: { zh: '小狗', sound: 'woof', call: 'Woof! Woof!', zhCall: '汪汪' },
}

/**
 * 故事每幕三句开始的时间（秒），与 tools/generate_farm_audio.py 的 SLOTS 一致：
 * 小熊说 "Look! A cow!"，动物叫 "Moo! Moo!"（叫声气泡此时弹出），小熊说 "The cow says moo!"。
 */
export const FARM_SLOTS = [0.3, 2.6, 5.3]

/** 每种动物占的范围（宽、高），原点在脚底中间，要与 FarmAnimals.tsx 的画法一致 */
export const FARM_BOX: Record<FarmAnimal, [number, number]> = {
    cow: [200, 150],
    pig: [170, 100],
    sheep: [160, 120],
    horse: [190, 190],
    chicken: [90, 100],
    duck: [100, 80],
    goat: [160, 150],
    dog: [130, 150],
}

export const FARM_WIDTH = 800
export const FARM_HEIGHT = 450

/** 农场全景图里每只动物的脚底位置和缩放，按绘制顺序：后排先画 */
export const FARM_LAYOUT: Array<{ who: FarmAnimal; x: number; y: number; scale: number }> = [
    { who: 'horse', x: 110, y: 318, scale: 0.8 },
    { who: 'cow', x: 300, y: 318, scale: 0.8 },
    { who: 'sheep', x: 500, y: 318, scale: 0.8 },
    { who: 'goat', x: 680, y: 318, scale: 0.78 },
    { who: 'pig', x: 140, y: 430, scale: 0.85 },
    { who: 'dog', x: 330, y: 432, scale: 0.75 },
    { who: 'chicken', x: 480, y: 430, scale: 0.95 },
    { who: 'duck', x: 650, y: 425, scale: 0.95 },
]

/** 全景图里某只动物的点击框，按图片宽高的百分比给出 */
export function farmHotspot({ who, x, y, scale }: (typeof FARM_LAYOUT)[number]): { x: number; y: number; w: number; h: number } {
    const [w, h] = FARM_BOX[who]
    return {
        x: ((x - (w * scale) / 2) / FARM_WIDTH) * 100,
        y: ((y - h * scale) / FARM_HEIGHT) * 100,
        w: ((w * scale) / FARM_WIDTH) * 100,
        h: ((h * scale) / FARM_HEIGHT) * 100,
    }
}
