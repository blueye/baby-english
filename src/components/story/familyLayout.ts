/**
 * 家人主题的人物布局数据，全家福图片（tools/family-cards.tsx）、故事和儿歌的最后一幕、
 * "全家福"和"打招呼"关卡的点击区域（src/data/lessons/family.ts）共用，保证图上的人和点击区域对得上。
 */

export type FamilyMember = 'dad' | 'mom' | 'brother' | 'sister' | 'baby' | 'grandpa' | 'grandma' | 'uncle' | 'aunt'
/** cousin 只在儿歌 The People in My Family 里出现，me 是讲故事的小主人公 */
export type FamilyPerson = FamilyMember | 'cousin' | 'me'

/** 每个人物占的范围和头部中心的高度，原点在脚底中间，要与 src/components/story/Family.tsx 的画法一致 */
export const FIGURE_BOX: Record<FamilyPerson, { width: number; height: number; head: number }> = {
    dad: { width: 116, height: 298, head: 250 },
    mom: { width: 132, height: 302, head: 252 },
    brother: { width: 90, height: 214, head: 162 },
    sister: { width: 124, height: 200, head: 158 },
    baby: { width: 104, height: 152, head: 100 },
    grandpa: { width: 124, height: 284, head: 240 },
    grandma: { width: 112, height: 304, head: 238 },
    uncle: { width: 116, height: 308, head: 250 },
    aunt: { width: 120, height: 302, head: 252 },
    cousin: { width: 112, height: 226, head: 160 },
    me: { width: 90, height: 218, head: 160 },
}

export const PHOTO_WIDTH = 800
export const PHOTO_HEIGHT = 450

export interface PhotoSpot {
    who: FamilyPerson
    /** 脚底中心 */
    x: number
    y: number
    scale: number
    /** 后排被前排挡住下半身，点击区域只取上半身 */
    row: 'back' | 'front'
}

/** 全家福里每个人的位置，按绘制顺序排列：后排大人先画，前排小孩盖在前面 */
export const PHOTO_LAYOUT: PhotoSpot[] = [
    { who: 'grandpa', x: 100, y: 334, scale: 0.78, row: 'back' },
    { who: 'grandma', x: 214, y: 334, scale: 0.78, row: 'back' },
    { who: 'dad', x: 336, y: 334, scale: 0.78, row: 'back' },
    { who: 'mom', x: 458, y: 334, scale: 0.78, row: 'back' },
    { who: 'aunt', x: 582, y: 334, scale: 0.78, row: 'back' },
    { who: 'uncle', x: 702, y: 334, scale: 0.78, row: 'back' },
    { who: 'brother', x: 236, y: 436, scale: 0.86, row: 'front' },
    { who: 'me', x: 356, y: 436, scale: 0.86, row: 'front' },
    { who: 'sister', x: 476, y: 436, scale: 0.86, row: 'front' },
    { who: 'baby', x: 596, y: 436, scale: 0.86, row: 'front' },
]

/** 儿歌的全家福：没有小宝宝，表姐站在她妈妈（阿姨）前面 */
export const SONG_PHOTO_LAYOUT: PhotoSpot[] = PHOTO_LAYOUT.map((spot) => (spot.who === 'baby' ? { ...spot, who: 'cousin' } : spot))

/** 点击区域，按图片宽高的百分比给出 */
export function photoHotspot({ who, x, y, scale, row }: PhotoSpot): { x: number; y: number; w: number; h: number } {
    const { width, height } = FIGURE_BOX[who]
    const w = width * scale
    const h = height * scale * (row === 'back' ? 0.6 : 1)
    const top = y - height * scale
    return {
        x: ((x - w / 2) / PHOTO_WIDTH) * 100,
        y: (top / PHOTO_HEIGHT) * 100,
        w: (w / PHOTO_WIDTH) * 100,
        h: (h / PHOTO_HEIGHT) * 100,
    }
}
