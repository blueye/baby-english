/**
 * 颜色主题的共用数据：十种颜色、每种颜色在故事里画的东西、画画的节拍、"找一找"用的东西。
 * 故事动画（paintScenes.tsx）、图片（tools/colors-cards.tsx）、音频（tools/generate_colors_audio.py）
 * 和关卡（src/data/lessons/colors.ts）都从这里取。
 */

export const COLORS = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'brown', 'black', 'white'] as const
export type ColorName = (typeof COLORS)[number]

/** fill 是颜色本身，dark 用来画同色系的阴影和描边 */
export const COLOR_HEX: Record<ColorName, { fill: string; dark: string; zh: string }> = {
    red: { fill: '#E53935', dark: '#B71C1C', zh: '红色' },
    orange: { fill: '#FB8C00', dark: '#E65100', zh: '橙色' },
    yellow: { fill: '#FDD835', dark: '#F9A825', zh: '黄色' },
    green: { fill: '#43A047', dark: '#2E7D32', zh: '绿色' },
    blue: { fill: '#1E88E5', dark: '#1565C0', zh: '蓝色' },
    purple: { fill: '#8E24AA', dark: '#6A1B9A', zh: '紫色' },
    pink: { fill: '#F48FB1', dark: '#D81B60', zh: '粉色' },
    brown: { fill: '#8D6E63', dark: '#5D4037', zh: '棕色' },
    black: { fill: '#2B2B2B', dark: '#000000', zh: '黑色' },
    white: { fill: '#FFFFFF', dark: '#BDBDBD', zh: '白色' },
}

export type PaintKind = 'apple' | 'carrot' | 'duck' | 'frog' | 'bird' | 'grapes' | 'pig' | 'teddy' | 'cat' | 'snowman'

/** 故事里每种颜色画的东西，英文要与 tools/generate_colors_audio.py 的 THINGS 一致 */
export const COLOR_THINGS: Record<ColorName, { kind: PaintKind; en: string; zh: string }> = {
    red: { kind: 'apple', en: 'apple', zh: '苹果' },
    orange: { kind: 'carrot', en: 'carrot', zh: '胡萝卜' },
    yellow: { kind: 'duck', en: 'duck', zh: '小鸭子' },
    green: { kind: 'frog', en: 'frog', zh: '青蛙' },
    blue: { kind: 'bird', en: 'bird', zh: '小鸟' },
    purple: { kind: 'grapes', en: 'grapes', zh: '葡萄' },
    pink: { kind: 'pig', en: 'pig', zh: '小猪' },
    brown: { kind: 'teddy', en: 'teddy bear', zh: '泰迪熊' },
    black: { kind: 'cat', en: 'cat', zh: '小猫' },
    white: { kind: 'snowman', en: 'snowman', zh: '雪人' },
}

/**
 * 故事每幕的节拍（秒），与 tools/generate_colors_audio.py 的 SLOTS 一致：
 * 老师在开头问 "What color is it?"，小熊边问边画，ANSWER_AT 时说 "It's red! A red apple!"。
 */
export const PAINT_START = 0.5
export const PAINT_DUR = 1.4
export const ANSWER_AT = 2.1

/** "找一找"里可以是任何颜色的东西 */
export type ItemKind = 'balloon' | 'car' | 'flower' | 'crayon'
export const ITEM_KINDS: ItemKind[] = ['balloon', 'car', 'flower', 'crayon']
