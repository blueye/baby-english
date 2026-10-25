import { TranslationKey } from '@/stores/languageStore'

export interface ThemeInfo {
    /** 小写主题名，也是课程 id 的中间段：s1-{id}-{order} */
    id: string
    nameKey: TranslationKey
    icon: string
    lessons: number
    /** 不受地图解锁顺序限制 */
    alwaysUnlocked?: boolean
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
    { id: 'family', nameKey: 'theme.family', icon: '👨‍👩‍👧‍👦', lessons: 6, alwaysUnlocked: true },
    { id: 'things', nameKey: 'theme.things', icon: '🎾', lessons: 7 },
    // 以下是与课堂同步的单元，要随时能复习，不等前面的主题学完
    { id: 'pet', nameKey: 'theme.pet', icon: '🐶', lessons: 6, alwaysUnlocked: true },
    { id: 'habit', nameKey: 'theme.habit', icon: '🚽', lessons: 4, alwaysUnlocked: true },
    { id: 'seasons', nameKey: 'theme.seasons', icon: '⛄', lessons: 5, alwaysUnlocked: true },
    { id: 'bingo', nameKey: 'theme.bingo', icon: '👏', lessons: 6, alwaysUnlocked: true },
    { id: 'marriage', nameKey: 'theme.marriage', icon: '💍', lessons: 5, alwaysUnlocked: true },
]

export function getThemeById(id: string): ThemeInfo | undefined {
    return S1_THEMES.find((theme) => theme.id === id)
}
