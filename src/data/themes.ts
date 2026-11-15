import { TranslationKey } from '@/stores/languageStore'
import { PhonicsSkill } from '@/types'

export interface ThemeInfo {
    /** 小写主题名，也是课程 id 的中间段：s1-{id}-{order} */
    id: string
    nameKey: TranslationKey
    icon: string
    lessons: number
    /** 不受地图解锁顺序限制 */
    alwaysUnlocked?: boolean
    /** 自然拼读单元：每项技能主要在第几课练，拼读地图上"建议复习"指向这一课 */
    review?: Record<PhonicsSkill, number>
}

export const S1_THEMES: ThemeInfo[] = [
    { id: 'numbers', nameKey: 'theme.numbers', icon: '🔢', lessons: 7 },
    { id: 'letters', nameKey: 'theme.letters', icon: '🔤', lessons: 8 },
    { id: 'colors', nameKey: 'theme.colors', icon: '🎨', lessons: 7 },
    { id: 'animals', nameKey: 'theme.animals', icon: '🐘', lessons: 7 },
    { id: 'farm', nameKey: 'theme.farm', icon: '🚜', lessons: 7 },
    // 第一课是与课堂同步的儿歌，要随时能进，不等前面的主题学完
    { id: 'fruits', nameKey: 'theme.fruits', icon: '🍎', lessons: 7, alwaysUnlocked: true },
    { id: 'social', nameKey: 'theme.social', icon: '👋', lessons: 7 },
    { id: 'body', nameKey: 'theme.body', icon: '💪', lessons: 7 },
    // 已改为与课堂同步的单元（故事书 My Family），要随时能复习
    { id: 'family', nameKey: 'theme.family', icon: '👨‍👩‍👧‍👦', lessons: 12, alwaysUnlocked: true },
    { id: 'things', nameKey: 'theme.things', icon: '🎾', lessons: 7 },
    // 以下是与课堂同步的单元，要随时能复习，不等前面的主题学完
    { id: 'pet', nameKey: 'theme.pet', icon: '🐶', lessons: 6, alwaysUnlocked: true },
    { id: 'habit', nameKey: 'theme.habit', icon: '🚽', lessons: 4, alwaysUnlocked: true },
    { id: 'seasons', nameKey: 'theme.seasons', icon: '⛄', lessons: 5, alwaysUnlocked: true },
    { id: 'bingo', nameKey: 'theme.bingo', icon: '👏', lessons: 6, alwaysUnlocked: true },
    { id: 'marriage', nameKey: 'theme.marriage', icon: '💍', lessons: 5, alwaysUnlocked: true },
    { id: 'house', nameKey: 'theme.house', icon: '🏠', lessons: 7, alwaysUnlocked: true },
    { id: 'market', nameKey: 'theme.market', icon: '🛒', lessons: 13, alwaysUnlocked: true },
    { id: 'animalband', nameKey: 'theme.animalband', icon: '🥁', lessons: 7, alwaysUnlocked: true },
    { id: 'hear', nameKey: 'theme.hear', icon: '👂', lessons: 7, alwaysUnlocked: true },
    { id: 'water', nameKey: 'theme.water', icon: '🏊', lessons: 7, alwaysUnlocked: true },
    { id: 'playcolors', nameKey: 'theme.playcolors', icon: '🦕', lessons: 8, alwaysUnlocked: true },
]

/** 自然拼读是单独的一条线（/phonics 页面），按单元顺序解锁，第一单元随时可进；课程设计见 docs/phonics-curriculum.md */
export const PHONICS_THEMES: ThemeInfo[] = [
    { id: 'phonics1', nameKey: 'theme.phonics1', icon: '🐜', lessons: 7, alwaysUnlocked: true, review: { sounds: 4, blending: 4, segmenting: 3, spelling: 5 } },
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
