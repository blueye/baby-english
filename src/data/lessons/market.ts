import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { BIG_BAG_LINE, GO_LINE, STORY, WORDS, WORD_ZH, Word, thisIsLine } from '@/components/story/marketThings'

/**
 * S1-Market Theme Lessons
 * =======================
 * 同步课本 Go to the Market 单元 Unit 1：核心词 bag, list, market，
 * 重点句型 "This is a bag / a market / a list." / "I can see a big bag." / "Let's go to the market."。
 * Lesson 1: 看故事 —— 妈妈拿出购物清单和袋子，小熊挑了个大袋子，一起去市场
 * Lesson 2: 认一认 —— 3 张单词卡点读
 * Lesson 3: 听一听 —— 听问题找图片，再听两句重点句找图（大袋子和小袋子比一比）
 * Lesson 4: 说一说 —— 看图，从三句里选出对的一句
 * Lesson 5: 翻一翻 —— 翻牌配对，两轮
 * Lesson 6: 跟着说 —— 对应课后的家庭练习：点卡片听小熊说重点句，再跟着说
 *
 * 图片由 tools/generate_market_images.cjs 渲染，音频由 tools/generate_market_audio.py 生成；
 * 故事每幕的动画在 src/components/story/goToTheMarketScenes.tsx。
 * 后面的 Unit 接着往 PLANS 后面加课，已有课程的 id 不变。
 */

const AUDIO = '/audio/s1/market'
const IMAGE = '/images/market'

const card = (name: string) => `${IMAGE}/${name}.svg`

/** 除了三个词，还有两张句子图：大袋子、去市场 */
interface Picture {
    card: string
    /** 卡片下面显示的字 */
    label: string
    /** 小熊说的整句 */
    sentence: string
    sentenceAudio: string
}

const PICTURES: Record<Word | 'big-bag' | 'go', Picture> = {
    bag: { card: 'bag', label: 'bag', sentence: thisIsLine('bag'), sentenceAudio: `${AUDIO}/this-is-bag.mp3` },
    list: { card: 'list', label: 'list', sentence: thisIsLine('list'), sentenceAudio: `${AUDIO}/this-is-list.mp3` },
    market: { card: 'market', label: 'market', sentence: thisIsLine('market'), sentenceAudio: `${AUDIO}/this-is-market.mp3` },
    'big-bag': { card: 'big-bag', label: 'big bag', sentence: BIG_BAG_LINE, sentenceAudio: `${AUDIO}/big-bag.mp3` },
    go: { card: 'go', label: "let's go", sentence: GO_LINE, sentenceAudio: `${AUDIO}/go.mp3` },
}
type PictureKey = keyof typeof PICTURES

function feedback(en: string, zh: string): Feedback {
    return {
        correct: {
            message: { en, zh },
            audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
            message: { en: 'Try again!', zh: '再试一次!' },
            audioUrl: '/audio/feedback/try-again.mp3',
        },
    }
}

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Go to the Market', zh: '故事: 去市场' },
        scenes: STORY.map((page) => ({
            id: `market-${page.id}`,
            word: page.word,
            text: { en: page.lines.map((line) => line.en).join(' '), zh: page.zh },
            audioUrl: `${AUDIO}/story-${page.id}.mp3`,
            image: card(page.card),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function pictureOptions(keys: PictureKey[], target: PictureKey | null, audioOf?: (key: PictureKey) => string): LessonOption[] {
    return keys.map((key, index) => ({
        id: `opt-${index + 1}`,
        value: PICTURES[key].label,
        image: card(PICTURES[key].card),
        ...(audioOf ? { audioUrl: audioOf(key) } : {}),
        correct: target === null || key === target,
    }))
}

const wordAudio = (key: PictureKey) => (key in WORD_ZH ? `${AUDIO}/word-${key}.mp3` : PICTURES[key].sentenceAudio)

function findStage(id: string, target: Word): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is the ${target}?`, zh: `${WORD_ZH[target]}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: pictureOptions([...WORDS], target),
        feedback: feedback(thisIsLine(target), `${WORD_ZH[target]}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 听整句找图，distractors 是干扰图的文件名；卡片下的字会泄露答案，所以不显示 */
function findSentenceStage(id: string, target: 'big-bag' | 'go', distractors: string[], zh: string): LessonStage {
    const { sentence, sentenceAudio } = PICTURES[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: sentence, zh },
        promptAudio: sentenceAudio,
        options: [target, ...distractors].map((name, index) => ({
            id: `opt-${index + 1}`,
            value: name,
            image: card(name),
            correct: name === target,
        })),
        labels: 'hide',
        feedback: feedback(sentence, '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 看图选句子；三个词问 "What's this?"，大袋子问 "What can you see?" */
function sayStage(id: string, target: PictureKey): LessonStage {
    const isWord = target in WORD_ZH
    const others: PictureKey[] = isWord ? WORDS.filter((word) => word !== target) : ['list', 'market']
    return {
        id,
        type: 'animal-identification',
        prompt: isWord ? { en: "What's this?", zh: '这是什么?' } : { en: 'What can you see?', zh: '你看到了什么?' },
        promptAudio: isWord ? `${AUDIO}/what-is-this.mp3` : `${AUDIO}/what-can-you-see.mp3`,
        promptImage: card(PICTURES[target].card),
        options: [target, ...others].map((key, index) => ({
            id: `opt-${index + 1}`,
            value: key,
            text: PICTURES[key].sentence,
            audioUrl: PICTURES[key].sentenceAudio,
            correct: key === target,
        })),
        feedback: feedback(PICTURES[target].sentence, '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对（8 张） */
const MEMORY_ROUNDS: PictureKey[][] = [
    ['bag', 'list', 'market', 'go'],
    ['list', 'market', 'big-bag', 'go'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story: Go to the Market', zh: '看故事' },
        description: { en: "Let's go to the market!", zh: '和小熊、妈妈一起去市场' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 3 words', zh: '认识 bag, list, market' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: pictureOptions([...WORDS], null, wordAudio),
                rowOf: 3,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the bag?', zh: '听一听, 找图片' },
        stages: [
            ...WORDS.map((word, index) => findStage(`stage-${index + 1}`, word)),
            findSentenceStage('stage-4', 'big-bag', ['small-bag', 'list'], '我看到一个大袋子。'),
            findSentenceStage('stage-5', 'go', ['bag', 'list'], '我们去市场吧。'),
        ],
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'This is a list.', zh: '看图选句子' },
        stages: (['list', 'bag', 'big-bag', 'market'] as PictureKey[]).map((key, index) => sayStage(`stage-${index + 1}`, key)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((keys, index) => ({
            id: `stage-${index + 1}`,
            type: 'memory-match' as const,
            prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
            options: pictureOptions(keys, null, wordAudio),
            feedback: feedback('Great job!', '太棒了!'),
        })),
    },
    {
        title: { en: 'Say It with Little Bear', zh: '跟着说' },
        description: { en: 'This is a bag. Let\'s go to the market!', zh: '听小熊说, 再跟着说一说' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: {
                    en: 'Tap a card, listen and say it. Then find a bag at home: "This is a bag!"',
                    zh: '点卡片听小熊说, 跟着说一说; 再在家里找一个袋子, 说 "This is a bag!"',
                },
                options: (['list', 'bag', 'big-bag', 'go', 'market'] as PictureKey[]).map((key, index) => ({
                    id: `opt-${index + 1}`,
                    value: PICTURES[key].sentence,
                    image: card(PICTURES[key].card),
                    audioUrl: PICTURES[key].sentenceAudio,
                    correct: true,
                })),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-market-bag'],
    },
]

export const marketLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-market-${index + 1}`,
    level: 'S1',
    theme: 'Market',
    title: plan.title,
    description: plan.description,
    targetWords: [...WORDS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
