/**
 * 物品主题的共用数据：十样东西、"找一找"房间图里每样东西的位置。
 * 物品（thingsObjects.tsx）、故事动画（thingsScenes.tsx）、图片（tools/things-cards.tsx）、
 * 音频（tools/generate_things_audio.py）和关卡（src/data/lessons/things.ts）都从这里取。
 */

export const THINGS = ['basketball', 'football', 'book', 'toy', 'chair', 'table', 'bag', 'pencil', 'cup', 'hat'] as const
export type Thing = (typeof THINGS)[number]

/** 故事里小熊用这样东西时说的话，英文要与 tools/generate_things_audio.py 的 LINES 一致 */
export const THING_INFO: Record<Thing, { zh: string; line: { en: string; zh: string } }> = {
    basketball: { zh: '篮球', line: { en: 'This is my basketball. Bounce, bounce!', zh: '这是我的篮球。拍一拍!' } },
    football: { zh: '足球', line: { en: 'This is my football. Kick!', zh: '这是我的足球。踢!' } },
    book: { zh: '书', line: { en: 'This is my book. I like to read!', zh: '这是我的书。我喜欢看书!' } },
    toy: { zh: '玩具', line: { en: 'This is my toy. I love my teddy!', zh: '这是我的玩具。我爱我的小熊玩偶!' } },
    chair: { zh: '椅子', line: { en: 'This is my chair. I sit on it.', zh: '这是我的椅子。我坐在上面。' } },
    table: { zh: '桌子', line: { en: 'This is my table. Yummy cookies!', zh: '这是我的桌子。有好吃的饼干!' } },
    bag: { zh: '书包', line: { en: 'This is my bag. Let\'s go!', zh: '这是我的书包。出发!' } },
    pencil: { zh: '铅笔', line: { en: 'This is my pencil. I can draw!', zh: '这是我的铅笔。我会画画!' } },
    cup: { zh: '杯子', line: { en: 'This is my cup. Drink, drink!', zh: '这是我的杯子。喝一口!' } },
    hat: { zh: '帽子', line: { en: 'This is my hat. I look cool!', zh: '这是我的帽子。我好酷!' } },
}

export const ROOM_WIDTH = 800
export const ROOM_HEIGHT = 450

/**
 * 房间图里每样东西的中心、缩放和点击框的半宽半高，按绘制顺序排列。
 * 东西的图形原点都在中心（见 thingsObjects.tsx），点击框直接围住画出来的东西。
 */
export const ROOM_LAYOUT: Array<{ who: Thing; x: number; y: number; scale: number; half: [number, number] }> = [
    { who: 'hat', x: 640, y: 120, scale: 0.8, half: [44, 30] },
    { who: 'toy', x: 140, y: 150, scale: 0.85, half: [42, 46] },
    { who: 'table', x: 420, y: 352, scale: 1.0, half: [96, 50] },
    { who: 'chair', x: 240, y: 340, scale: 1.0, half: [52, 70] },
    { who: 'book', x: 380, y: 280, scale: 0.6, half: [32, 22] },
    { who: 'cup', x: 460, y: 274, scale: 0.6, half: [24, 26] },
    { who: 'pencil', x: 520, y: 290, scale: 0.6, half: [30, 14] },
    { who: 'bag', x: 640, y: 380, scale: 0.9, half: [44, 48] },
    { who: 'basketball', x: 90, y: 400, scale: 0.75, half: [34, 34] },
    { who: 'football', x: 740, y: 410, scale: 0.65, half: [30, 30] },
]

/** 房间图里某样东西的点击框，按图片宽高的百分比给出 */
export function roomHotspot({ x, y, half: [hw, hh] }: (typeof ROOM_LAYOUT)[number]): { x: number; y: number; w: number; h: number } {
    return {
        x: ((x - hw) / ROOM_WIDTH) * 100,
        y: ((y - hh) / ROOM_HEIGHT) * 100,
        w: ((hw * 2) / ROOM_WIDTH) * 100,
        h: ((hh * 2) / ROOM_HEIGHT) * 100,
    }
}
