/**
 * 去市场主题（课本 Go to the Market 单元）的共用数据：单词、故事台词、重点句。
 * 道具和布景（marketArt.tsx）、故事动画（goToTheMarketScenes.tsx）、图片（tools/market-cards.tsx）、
 * 音频（tools/generate_market_audio.py）和关卡（src/data/lessons/market.ts）都从这里取。
 */

export const WORDS = ['bag', 'list', 'market'] as const
export type Word = (typeof WORDS)[number]

export const WORD_ZH: Record<Word, string> = { bag: '袋子', list: '购物清单', market: '市场' }

/** "This is a bag." */
export const thisIsLine = (word: Word) => `This is a ${word}.`
export const BIG_BAG_LINE = 'I can see a big bag.'
export const GO_LINE = "Let's go to the market."

/** 购物清单上的四样东西，按从上到下的顺序 */
export const LIST_ITEMS = ['apple', 'banana', 'carrot', 'milk'] as const
export type ListItem = (typeof LIST_ITEMS)[number]

/** 市场里水果摊的位置，故事里从这里拿苹果和香蕉放进袋子 */
export const FRUIT_STALL = { x: 560, width: 210 }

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
 * 故事 "Go to the Market"：妈妈写好购物清单，拿出袋子，小熊挑了个大袋子，一起去市场买苹果和香蕉。
 * 每幕的台词按 tools/generate_market_audio.py 的 SLOTS 依次开始，英文要与其中的 STORY 一致。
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
