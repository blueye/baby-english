import song from '../../data/seasonsSong.json'

/**
 * 四季主题的共用数据。儿歌 The Seasons Song 的台词和时间点在 src/data/seasonsSong.json，
 * 儿歌动画（seasonsSongScenes.tsx）、图片（tools/seasons-cards.tsx）、音频（tools/generate_seasons_audio.py）
 * 和关卡（src/data/lessons/seasons.ts）都从那里取。
 */

export const SEASONS = ['spring', 'summer', 'fall', 'winter'] as const
export type Season = (typeof SEASONS)[number]

/** 儿歌副歌的顺序 */
export const CHORUS_ORDER: Season[] = ['winter', 'spring', 'summer', 'fall']

export const LEAF_COLORS = ['#E4572E', '#F29A3A', '#F7C948', '#C9472B']

export interface SeasonLines {
    zh: string
    /** 这个季节里 "I love the ..." 的东西，也是儿歌的单词 */
    thing: string
    thingZh: string
    love: { en: string; zh: string }
    /** 季节特点的一句话 */
    feature: { en: string; zh: string }
    /** 家庭活动里表演这个季节的动作 */
    action: { en: string; zh: string }
}

export const SONG_SEASONS: Record<Season, SeasonLines> = song.seasons
export const SONG_WORDS: string[] = song.words
export const CHORUS = song.chorus
export const ENDING = song.ending

/** 副歌里每个季节名开始的时间（秒），两遍共 8 个，按 CHORUS_ORDER 排 */
export const CHORUS_AT: number[] = song.chorusAt
/** 季节那几段里，第二句（季节特点）开始的时间（秒） */
export const FEATURE_AT: number = song.featureAt
