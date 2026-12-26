import type { Point } from './Bear'

/**
 * 圣诞主题的共用数据：四样玩具、每样东西画出来的范围、"找一找"客厅图里每样东西的位置、小熊许愿的姿势。
 * 画（christmasArt.tsx）、故事（christmasScenes.tsx）、图片（tools/christmas-cards.tsx）和关卡（src/data/lessons/christmas.ts）都从这里取。
 */

export const TOYS = ['train', 'robot', 'teddy', 'rocket'] as const
export type Toy = (typeof TOYS)[number]
export type Spot = Toy | 'santa'

/** 小熊两手合在胸前，像在许愿 */
export const WISH_PAWS: { pawL: Point; pawR: Point } = { pawL: [-14, -98], pawR: [14, -98] }

/** 每样东西画出来的范围 [左, 上, 右, 下]，在它自己的坐标里 */
export const EXTENT: Record<Spot, [number, number, number, number]> = {
    train: [-176, -186, 196, 0],
    robot: [-52, -87, 52, 58],
    teddy: [-56, -152, 56, 0],
    rocket: [-84, -290, 84, 0],
    santa: [-84, -340, 90, 0],
}

export const ROOM_WIDTH = 800
export const ROOM_HEIGHT = 450

/** 客厅图里每样东西的原点和缩放，按绘制顺序排列：圣诞老人站在左边，玩具摆在圣诞树下 */
export const ROOM_LAYOUT: Array<{ who: Spot; x: number; y: number; scale: number }> = [
    { who: 'santa', x: 170, y: 400, scale: 0.8 },
    { who: 'rocket', x: 715, y: 392, scale: 0.42 },
    { who: 'teddy', x: 480, y: 398, scale: 0.85 },
    { who: 'robot', x: 610, y: 370, scale: 0.85 },
    { who: 'train', x: 330, y: 432, scale: 0.42 },
]

/** 客厅图里某样东西的点击框，按图片宽高的百分比给出，四周多留一点 */
export function roomHotspot({ who, x, y, scale }: (typeof ROOM_LAYOUT)[number]): { x: number; y: number; w: number; h: number } {
    const pad = 10
    const [left, top, right, bottom] = EXTENT[who].map((v) => v * scale)
    return {
        x: ((x + left - pad) / ROOM_WIDTH) * 100,
        y: ((y + top - pad) / ROOM_HEIGHT) * 100,
        w: ((right - left + pad * 2) / ROOM_WIDTH) * 100,
        h: ((bottom - top + pad * 2) / ROOM_HEIGHT) * 100,
    }
}
