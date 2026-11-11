/**
 * 去市场主题（课本 Go to the Market 单元）的共用数据：单词、故事台词、重点句。
 * Unit 1 在家准备、去市场买水果；Unit 4 在市场的玩具摊买小汽车和拼图。
 * 道具和布景（marketArt.tsx）、故事动画（goToTheMarketScenes.tsx）、图片（tools/market-cards.tsx）、
 * 音频（tools/generate_market_audio.py）和关卡（src/data/lessons/market.ts）都从这里取。
 */

export const WORDS = ['bag', 'list', 'market'] as const
export type Word = (typeof WORDS)[number]

export const WORD_ZH: Record<Word, string> = { bag: '袋子', list: '购物清单', market: '市场' }

/** Unit 4 的核心词 */
export const TOY_WORDS = ['car', 'puzzle'] as const
export type ToyWord = (typeof TOY_WORDS)[number]

export const TOY_WORD_ZH: Record<ToyWord, string> = { car: '小汽车', puzzle: '拼图' }

/** "This is a bag." */
export const thisIsLine = (word: Word | ToyWord) => `This is a ${word}.`
export const BIG_BAG_LINE = 'I can see a big bag.'
export const GO_LINE = "Let's go to the market."
export const RED_CAR_LINE = 'I want a red car!'
export const HERE_LINE = 'Here you are!'
export const LOVE_PUZZLE_LINE = 'I love this puzzle!'

/** 购物清单上的四样东西，按从上到下的顺序 */
export const LIST_ITEMS = ['apple', 'banana', 'carrot', 'milk'] as const
export type ListItem = (typeof LIST_ITEMS)[number]

/** 市场里水果摊的位置，故事里从这里拿苹果和香蕉放进袋子 */
export const FRUIT_STALL = { x: 560, width: 210 }

/** 玩具摊柜台上摆的东西：三辆小汽车和一盒拼图，x 是各自的中心 */
export const TOY_STALL = { x: 330, width: 440, cars: { blue: 420, red: 520, yellow: 620 }, puzzle: 705 }
export type ToyCarColor = keyof typeof TOY_STALL.cars

/**
 * 家庭活动"写购物清单"里可以挑的东西：学过的小汽车、拼图，加上故事里见过的水果、蔬菜和牛奶。
 * 图片是 public/images/market/{card}.svg，小熊说的 line 录在 want-{id}.mp3，英文要与 tools/generate_market_audio.py 的 WANTS 一致。
 */
export const WANTS = [
    { id: 'red-car', card: 'car', label: 'red car', line: RED_CAR_LINE },
    { id: 'blue-car', card: 'blue-car', label: 'blue car', line: 'I want a blue car!' },
    { id: 'puzzle', card: 'puzzle', label: 'puzzle', line: 'I want a puzzle!' },
    { id: 'apple', card: 'apple', label: 'apple', line: 'I want an apple!' },
    { id: 'banana', card: 'banana', label: 'banana', line: 'I want a banana!' },
    { id: 'orange', card: 'orange', label: 'orange', line: 'I want an orange!' },
    { id: 'carrot', card: 'carrot', label: 'carrot', line: 'I want a carrot!' },
    { id: 'milk', card: 'milk', label: 'milk', line: 'I want some milk!' },
]

export type Speaker = 'bear' | 'mom'

export interface StoryPage {
    id: string
    /** 本幕的目标词，台词里会高亮 */
    word: string
    /** 左上角的单词卡，public/images/market/{card}.svg */
    card: string
    lines: Array<{ who: Speaker; en: string }>
    zh: string
}

/**
 * 故事 "Go to the Market" Unit 1：妈妈写好购物清单，拿出袋子，小熊挑了个大袋子，一起去市场买苹果和香蕉。
 * 每幕的台词按 tools/generate_market_audio.py 的 SLOTS 依次开始，英文要与其中的 STORY 一致（TOY_STORY 同样）。
 */
export const STORY: StoryPage[] = [
    {
        id: 'list',
        word: 'list',
        card: 'list',
        lines: [
            { who: 'bear', en: "What's this, Mama?" },
            { who: 'mom', en: 'This is a list.' },
        ],
        zh: '妈妈, 这是什么? 这是一张购物清单。',
    },
    {
        id: 'bag',
        word: 'bag',
        card: 'bag',
        lines: [
            { who: 'bear', en: "What's this?" },
            { who: 'mom', en: 'This is a bag.' },
        ],
        zh: '这是什么? 这是一个袋子。',
    },
    {
        id: 'big-bag',
        word: 'big bag',
        card: 'big-bag',
        lines: [
            { who: 'bear', en: 'Look!' },
            { who: 'bear', en: 'I can see a big bag!' },
        ],
        zh: '看! 我看到一个大袋子!',
    },
    {
        id: 'go',
        word: 'market',
        card: 'go',
        lines: [
            { who: 'bear', en: "Let's go to the market!" },
            { who: 'mom', en: 'OK!' },
        ],
        zh: '我们去市场吧! 好呀!',
    },
    {
        id: 'market',
        word: 'market',
        card: 'market',
        lines: [
            { who: 'mom', en: 'This is a market.' },
            { who: 'bear', en: 'Wow!' },
        ],
        zh: '这是市场。哇!',
    },
    {
        id: 'shop',
        word: 'bag',
        card: 'big-bag',
        lines: [
            { who: 'mom', en: 'Apples and bananas.' },
            { who: 'bear', en: 'In my big bag!' },
        ],
        zh: '苹果和香蕉。放进我的大袋子!',
    },
]

/** Unit 4：在玩具摊，小熊想要红色小汽车，妈妈递给他；又看到一盒拼图，妈妈也递给他 */
export const TOY_STORY: StoryPage[] = [
    {
        id: 'toys',
        word: 'car',
        card: 'car',
        lines: [
            { who: 'bear', en: 'Look! A car!' },
            { who: 'mom', en: 'This is a car.' },
        ],
        zh: '看! 一辆小汽车! 这是一辆小汽车。',
    },
    {
        id: 'red-car',
        word: 'red car',
        card: 'want-car',
        lines: [
            { who: 'mom', en: 'Which one?' },
            { who: 'bear', en: RED_CAR_LINE },
        ],
        zh: '要哪一辆? 我想要红色的小汽车!',
    },
    {
        id: 'here-car',
        word: 'Here you are',
        card: 'here-car',
        lines: [
            { who: 'mom', en: HERE_LINE },
            { who: 'bear', en: 'Thank you, Mama!' },
        ],
        zh: '给你! 谢谢妈妈!',
    },
    {
        id: 'puzzle',
        word: 'puzzle',
        card: 'puzzle',
        lines: [
            { who: 'bear', en: "What's this?" },
            { who: 'mom', en: 'This is a puzzle.' },
        ],
        zh: '这是什么? 这是一盒拼图。',
    },
    {
        id: 'love-puzzle',
        word: 'puzzle',
        card: 'love-puzzle',
        lines: [
            { who: 'mom', en: HERE_LINE },
            { who: 'bear', en: LOVE_PUZZLE_LINE },
        ],
        zh: '给你! 我好喜欢这盒拼图!',
    },
]
