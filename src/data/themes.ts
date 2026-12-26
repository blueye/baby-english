import { TranslationKey } from '@/stores/languageStore'
import { PhonicsSkill } from '@/types'

export interface ThemeInfo {
    /** 小写主题名，也是课程 id 的中间段：s1-{id}-{order} */
    id: string
    nameKey: TranslationKey
    icon: string
    lessons: number
    /** 自然拼读单元：每项技能主要在第几课练，拼读地图上"建议复习"指向这一课 */
    review?: Record<PhonicsSkill, number>
}

export const S1_THEMES: ThemeInfo[] = [
    { id: 'numbers', nameKey: 'theme.numbers', icon: '🔢', lessons: 7 },
    { id: 'letters', nameKey: 'theme.letters', icon: '🔤', lessons: 8 },
    { id: 'colors', nameKey: 'theme.colors', icon: '🎨', lessons: 7 },
    { id: 'animals', nameKey: 'theme.animals', icon: '🐘', lessons: 7 },
    { id: 'farm', nameKey: 'theme.farm', icon: '🚜', lessons: 7 },
    { id: 'fruits', nameKey: 'theme.fruits', icon: '🍎', lessons: 7 },
    { id: 'social', nameKey: 'theme.social', icon: '👋', lessons: 7 },
    { id: 'body', nameKey: 'theme.body', icon: '💪', lessons: 7 },
    { id: 'family', nameKey: 'theme.family', icon: '👨‍👩‍👧‍👦', lessons: 12 },
    { id: 'things', nameKey: 'theme.things', icon: '🎾', lessons: 7 },
    { id: 'pet', nameKey: 'theme.pet', icon: '🐶', lessons: 6 },
    { id: 'habit', nameKey: 'theme.habit', icon: '🚽', lessons: 4 },
    { id: 'seasons', nameKey: 'theme.seasons', icon: '⛄', lessons: 12 },
    { id: 'bingo', nameKey: 'theme.bingo', icon: '👏', lessons: 6 },
    { id: 'marriage', nameKey: 'theme.marriage', icon: '💍', lessons: 5 },
    { id: 'house', nameKey: 'theme.house', icon: '🏠', lessons: 7 },
    { id: 'market', nameKey: 'theme.market', icon: '🛒', lessons: 13 },
    { id: 'animalband', nameKey: 'theme.animalband', icon: '🥁', lessons: 7 },
    { id: 'hear', nameKey: 'theme.hear', icon: '👂', lessons: 7 },
    { id: 'water', nameKey: 'theme.water', icon: '🏊', lessons: 12 },
    { id: 'playcolors', nameKey: 'theme.playcolors', icon: '🦕', lessons: 13 },
    { id: 'picnic', nameKey: 'theme.picnic', icon: '🧺', lessons: 6 },
    { id: 'pudding', nameKey: 'theme.pudding', icon: '🍮', lessons: 6 },
    { id: 'delivery', nameKey: 'theme.delivery', icon: '🚌', lessons: 12 },
    { id: 'sun', nameKey: 'theme.sun', icon: '☀️', lessons: 6 },
    { id: 'shapes', nameKey: 'theme.shapes', icon: '🔷', lessons: 7 },
    { id: 'bell', nameKey: 'theme.bell', icon: '🔔', lessons: 7 },
    { id: 'christmas', nameKey: 'theme.christmas', icon: '🎅', lessons: 7 },
]

/** 自然拼读是单独的一条线（/phonics 页面）；课程设计见 docs/phonics-curriculum.md */
export const PHONICS_THEMES: ThemeInfo[] = [
    { id: 'phonics1', nameKey: 'theme.phonics1', icon: '🐜', lessons: 7, review: { sounds: 4, blending: 4, segmenting: 3, spelling: 5 } },
]

export interface PhonicsStage {
    nameKey: TranslationKey
    /** 每个单元学的音，按 docs/phonics-curriculum.md 第 4 节的总体进度 */
    units: string[]
}

/** 拼读页按阶段列出全部单元，第 n 个单元对应主题 phonics{n}，还没做的显示"即将推出" */
export const PHONICS_STAGES: PhonicsStage[] = [
    { nameKey: 'phonics.stage1', units: ['s a t p i n', 'm d g o c k ck', 'e u r h b f l', 'j v w x y z qu', 'a e i o u'] },
    { nameKey: 'phonics.stage2', units: ['sh ch th ng nk', 'wh -s -es'] },
    { nameKey: 'phonics.stage3', units: ['st sp bl fl cr dr', '-nd -nt -mp -st'] },
    { nameKey: 'phonics.stage4', units: ['a_e i_e o_e u_e', 'ee ea ai ay', 'oa ow igh oo', 'ar or er ir ur'] },
    { nameKey: 'phonics.stage5', units: ['ou ow oi oy aw'] },
]

export function getThemeById(id: string): ThemeInfo | undefined {
    return [...S1_THEMES, ...PHONICS_THEMES].find((theme) => theme.id === id)
}

/** 主题列表页的"返回"回到它所在的地图 */
export function mapPathOf(themeId: string): string {
    return PHONICS_THEMES.some((theme) => theme.id === themeId) ? '/phonics' : '/map'
}
