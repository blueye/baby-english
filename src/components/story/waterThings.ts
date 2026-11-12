/**
 * 玩水主题（课本 Playing in the Water 单元）的共用数据：单词、重点句、会不会游泳的动物、故事台词。
 * 道具和布景（waterArt.tsx）、故事动画（playingInTheWaterScenes.tsx）、图片（tools/water-cards.tsx）、
 * 音频（tools/generate_water_audio.py）和关卡（src/data/lessons/water.ts）都从这里取。
 */

export const WORDS = ['pool', 'swim'] as const
export type Word = (typeof WORDS)[number]

export const WORD_ZH: Record<Word, string> = { pool: '游泳池', swim: '游泳' }

export const POOL_LINE = 'It is a pool.'
export const SWIM_LINE = 'I can swim.'
export const FISH_LINE = 'Fish can swim.'

/**
 * "Can a lion swim?" 里问到的动物，can 是答案。都选公认的说法：狮子、大象、狗会游泳，鸡和长颈鹿不会。
 * 图片和单词读音沿用宠物、农场、动物主题，source 是它们所在的目录。
 */
export const SWIMMERS = {
    fish: { zh: '小鱼', source: 'pet', can: true },
    duck: { zh: '鸭子', source: 'farm', can: true },
    dog: { zh: '小狗', source: 'pet', can: true },
    lion: { zh: '狮子', source: 'pet', can: true },
    elephant: { zh: '大象', source: 'animals', can: true },
    chicken: { zh: '小鸡', source: 'farm', can: false },
    giraffe: { zh: '长颈鹿', source: 'animals', can: false },
} as const
export type Swimmer = keyof typeof SWIMMERS

const article = (animal: Swimmer) => (/^[aeiou]/.test(animal) ? 'an' : 'a')
const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1)

/** "Can a duck swim?" */
export const canQuestion = (animal: Swimmer) => `Can ${article(animal)} ${animal} swim?`
/** "A duck can swim." / "A chicken can't swim." */
export const canLine = (animal: Swimmer, can: boolean) => `${capitalize(article(animal))} ${animal} ${can ? 'can' : "can't"} swim.`

export type Speaker = 'bear' | 'mom'

export interface StoryPage {
    id: string
    /** 本幕的目标词，台词里会高亮 */
    word: string
    /** 左上角的单词卡，public/images/water/{card}.svg */
    card: string
    lines: Array<{ who: Speaker; en: string }>
    zh: string
}

/**
 * 故事 "Playing in the Water" Unit 1：小熊在家看鱼缸里的小鱼游来游去，妈妈带他去游泳池，
 * 小熊套着游泳圈下水，学小鱼游起来。
 * 每幕的台词按 tools/generate_water_audio.py 的 SLOTS 依次开始，英文要与其中的 STORY 一致。
 */
export const STORY: StoryPage[] = [
    {
        id: 'fish',
        word: 'fish',
        card: 'fish',
        lines: [
            { who: 'bear', en: 'Look, Mama! A fish!' },
            { who: 'mom', en: FISH_LINE },
        ],
        zh: '妈妈快看! 一条小鱼! 小鱼会游泳。',
    },
    {
        id: 'pool',
        word: 'pool',
        card: 'pool',
        lines: [
            { who: 'bear', en: "What's this, Mama?" },
            { who: 'mom', en: POOL_LINE },
        ],
        zh: '妈妈, 这是什么? 这是游泳池。',
    },
    {
        id: 'swim',
        word: 'swim',
        card: 'swim',
        lines: [
            { who: 'bear', en: 'I can swim!' },
            { who: 'mom', en: 'Wow! Good job!' },
        ],
        zh: '我会游泳! 哇, 真棒!',
    },
    {
        id: 'too',
        word: 'I can swim, too',
        card: 'swim',
        lines: [
            { who: 'bear', en: 'Fish can swim.' },
            { who: 'bear', en: 'I can swim, too!' },
        ],
        zh: '小鱼会游泳。我也会游泳!',
    },
]
