import { PersonProps } from './Family'
import { FamilyPerson } from './familyLayout'

/**
 * 课堂儿歌 "The People in My Family" 的歌词和人物，儿歌动画（peopleInMyFamilyScenes.tsx）、
 * 图片（tools/family-cards.tsx）和关卡数据（src/data/lessons/family.ts）共用。
 * 核心词 mommy, daddy, sister, brother, uncle, aunt, grandma, grandpa, cousin，
 * 重点句型 "This is my mommy." / "Say hello to the people in my family."。
 */

export const SONG_WORDS = ['mommy', 'daddy', 'sister', 'brother', 'uncle', 'aunt', 'grandma', 'grandpa', 'cousin'] as const
export type SongWord = (typeof SONG_WORDS)[number]

/** 儿歌里叫 mommy、daddy，画的还是故事里的妈妈、爸爸 */
export const SONG_PERSON: Record<SongWord, FamilyPerson> = {
    mommy: 'mom',
    daddy: 'dad',
    sister: 'sister',
    brother: 'brother',
    uncle: 'uncle',
    aunt: 'aunt',
    grandma: 'grandma',
    grandpa: 'grandpa',
    cousin: 'cousin',
}

export const WORD_ZH: Record<SongWord, string> = {
    mommy: '妈妈',
    daddy: '爸爸',
    sister: '姐姐',
    brother: '哥哥',
    uncle: '叔叔',
    aunt: '阿姨',
    grandma: '奶奶',
    grandpa: '爷爷',
    cousin: '表姐',
}

export const CHORUS = { en: 'Say hello to the people in my family!', zh: '和我的家人打个招呼吧!' }
export const HELLO = { en: 'Hello, hello, hello!', zh: '你好, 你好, 你好!' }

export const thisIsLine = (word: SongWord) => ({ en: `This is my ${word}.`, zh: `这是我的${WORD_ZH[word]}。` })

/**
 * 两位家人一段：第一幕唱 "This is my mommy."，第二幕唱 "This is my daddy." 再接副歌；
 * 最后一段是表姐，接着全家一起出来打招呼。英文要与 tools/generate_family_audio.py 的 SONG 一致。
 */
export interface SongScene {
    word: SongWord | 'family'
    lines: Array<{ en: string; zh: string }>
}

export const SONG: SongScene[] = [
    ...SONG_WORDS.map((word, i) => ({
        word,
        lines: i % 2 === 1 ? [thisIsLine(word), CHORUS] : [thisIsLine(word)],
    })),
    { word: 'family', lines: [HELLO, CHORUS] },
]

/** 副歌开始的时间（秒），要与 tools/generate_family_audio.py 的 SLOTS 一致 */
export const CHORUS_AT = { pair: 1.9, family: 2.6 }

/** 课后活动聊家人喜欢做什么，每件事配一位家人，要与 tools/generate_family_audio.py 的 LIKES 一致 */
export const LIKES = [
    { activity: 'read', word: 'mommy' },
    { activity: 'cook', word: 'daddy' },
    { activity: 'sing', word: 'grandma' },
    { activity: 'play', word: 'cousin' },
] as const
export type Like = (typeof LIKES)[number]['activity']

/** 爷爷右手拄拐杖、阿姨左手拎包，打招呼只能用另一只手 */
const BUSY_HAND: Partial<Record<FamilyPerson, 'L' | 'R'>> = { grandpa: 'R', aunt: 'L' }

/** 打招呼举哪只手：尽量用 prefer 那只，站在左边的人用左手，免得和旁边的人手碰手 */
export function waveArm(who: FamilyPerson, prefer: 'L' | 'R' = 'R'): 'L' | 'R' {
    if (BUSY_HAND[who] !== prefer) return prefer
    return prefer === 'L' ? 'R' : 'L'
}

export function wavePose(who: FamilyPerson): PersonProps {
    return waveArm(who) === 'L' ? { armL: 150 } : { armR: 150 }
}
