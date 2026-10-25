import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'

/**
 * S1-Seasons Theme Lessons
 * ========================
 * 同步课本 Seasons 单元（故事书 It's Fun）单词卡上的 10 个词，
 * Unit 4 的重点句型 "It's winter. It's snowing." / "I like colorful snow." / "Oh, my! I am crying."
 * 原样用作故事最后三幕的台词。
 * Lesson 1: 看故事 —— 小熊从春天走到冬天，一幕一个词
 * Lesson 2: 认一认 —— 单词卡点读
 * Lesson 3: 听一听 —— 听问题找图片，每个词一关
 * Lesson 4: 说一说 —— 看单词卡，从三句里选出对的一句
 * Lesson 5: 翻一翻 —— 翻牌配对，三轮覆盖全部单词
 *
 * 图片是课本单词卡的裁剪图（tools/generate_seasons_images.py），
 * 音频由 tools/generate_seasons_audio.py 生成；故事每幕的动画在 src/components/story/itsFunScenes.tsx。
 */

const AUDIO = '/audio/s1/seasons'
const IMAGE = '/images/seasons'

const SEASONS = ['spring', 'summer', 'fall', 'winter'] as const

interface SeasonWord {
    zh: string
    /** 课本按季节分 Unit，同一季节的卡片画面互相包含（春天的卡上有花、冬天的卡上有雪），不能互为干扰项 */
    season: (typeof SEASONS)[number]
}

/** 按课本单词卡的顺序排列 */
const WORDS: Record<string, SeasonWord> = {
    spring: { zh: '春天', season: 'spring' },
    flowers: { zh: '花', season: 'spring' },
    summer: { zh: '夏天', season: 'summer' },
    stream: { zh: '小溪', season: 'summer' },
    fish: { zh: '鱼', season: 'summer' },
    fall: { zh: '秋天', season: 'fall' },
    leaves: { zh: '树叶', season: 'fall' },
    winter: { zh: '冬天', season: 'winter' },
    snow: { zh: '雪', season: 'winter' },
    crying: { zh: '哭', season: 'winter' },
}

const WORD_LIST = Object.keys(WORDS)

const imageOf = (word: string) => `${IMAGE}/${word}.jpg`

/** 另外三个季节各出一张干扰项，按目标词的序号在季节内轮转，让每关拿到不同的组合 */
function pickDistractors(target: string): string[] {
    const turn = WORD_LIST.indexOf(target)
    return SEASONS.filter((season) => season !== WORDS[target].season).map((season) => {
        const group = WORD_LIST.filter((word) => WORDS[word].season === season)
        return group[turn % group.length]
    })
}

/** 英文要与 tools/generate_seasons_audio.py 的 where_prompt 一致 */
function question(word: string): { en: string; zh: string } {
    const { zh } = WORDS[word]
    if (word === WORDS[word].season) {
        return { en: `Which one is ${word}?`, zh: `哪个是${zh}?` }
    }
    if (word === 'crying') {
        return { en: 'Who is crying?', zh: '谁在哭?' }
    }
    if (word === 'flowers' || word === 'fish' || word === 'leaves') {
        return { en: `Where are the ${word}?`, zh: `${zh}在哪里?` }
    }
    return { en: `Where is the ${word}?`, zh: `${zh}在哪里?` }
}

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

function wordOptions(words: string[]): LessonOption[] {
    return words.map((word, index) => ({
        id: `opt-${index + 1}`,
        value: word,
        image: imageOf(word),
        audioUrl: `${AUDIO}/word-${word}.mp3`,
        correct: true,
    }))
}

function flashCardsStage(id: string, words: string[]): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
        options: wordOptions(words),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: string): LessonStage {
    const options: LessonOption[] = [target, ...pickDistractors(target)].map(
        (word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            image: imageOf(word),
            correct: word === target,
        })
    )
    const shown = target.charAt(0).toUpperCase() + target.slice(1)

    return {
        id,
        type: 'listen-tap',
        prompt: question(target),
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options,
        feedback: feedback(`${shown}!`, `${WORDS[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 故事按季节排序；英文台词要包含本幕的词，并与 tools/generate_seasons_audio.py 的 STORY_LINES 一致 */
const STORY: Array<{ word: string; en: string; zh: string }> = [
    { word: 'spring', en: "It's spring!", zh: '春天来了!' },
    { word: 'flowers', en: 'I like flowers!', zh: '我喜欢花!' },
    { word: 'summer', en: "It's summer. It's hot!", zh: '夏天到了, 好热呀!' },
    { word: 'stream', en: 'Look! A stream. Splash, splash!', zh: '看! 一条小溪。哗啦哗啦!' },
    { word: 'fish', en: 'Fish! I see fish!', zh: '小鱼! 我看到小鱼了!' },
    { word: 'fall', en: "It's fall!", zh: '秋天到了!' },
    { word: 'leaves', en: 'Leaves, leaves, falling down!', zh: '树叶, 树叶, 飘下来!' },
    { word: 'winter', en: "It's winter. It's snowing.", zh: '冬天到了。下雪啦。' },
    { word: 'snow', en: 'I like colorful snow.', zh: '我喜欢彩色的雪。' },
    { word: 'crying', en: 'Oh, my! I am crying.', zh: '哎呀! 我哭了。' },
]

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: "It's Fun", zh: "故事: It's Fun" },
        scenes: STORY.map(({ word, en, zh }) => ({
            id: `fun-${word}`,
            word,
            text: { en, zh },
            audioUrl: `${AUDIO}/story-${word}.mp3`,
            image: imageOf(word),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 说一说的句子，英文要与 tools/generate_seasons_audio.py 的 SENTENCES 一致 */
const SENTENCES: Record<string, { en: string; zh: string }> = {
    spring: { en: "It's spring.", zh: '春天到了' },
    summer: { en: "It's summer.", zh: '夏天到了' },
    fall: { en: "It's fall.", zh: '秋天到了' },
    winter: { en: "It's winter.", zh: '冬天到了' },
    snow: { en: "It's snowing.", zh: '下雪了' },
    crying: { en: 'I am crying.', zh: '我哭了' },
}

/** 每关的图片和两个错误句子；"It's winter." 和 "It's snowing." 对冬天、雪两张卡都说得通，不放在一起 */
const SAY_ROUNDS: Array<[string, string[]]> = [
    ['spring', ['summer', 'winter']],
    ['summer', ['spring', 'fall']],
    ['fall', ['summer', 'winter']],
    ['winter', ['spring', 'fall']],
    ['snow', ['summer', 'crying']],
    ['crying', ['spring', 'snow']],
]

function sayStage(id: string, target: string, wrong: string[]): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出对的句子' },
        promptAudio: `${AUDIO}/look-and-say.mp3`,
        promptImage: imageOf(target),
        options: [target, ...wrong].map((key, index) => ({
            id: `opt-${index + 1}`,
            value: key,
            text: SENTENCES[key].en,
            audioUrl: `${AUDIO}/say-${key}.mp3`,
            correct: key === target,
        })),
        feedback: feedback(SENTENCES[target].en, `对了, ${SENTENCES[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

function memoryStage(id: string, words: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: wordOptions(words),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 每轮 4 对（8 张），第三轮补齐前两轮没出现的 fish、crying */
const MEMORY_ROUNDS: string[][] = [
    ['spring', 'summer', 'fall', 'winter'],
    ['flowers', 'stream', 'leaves', 'snow'],
    ['fish', 'crying', 'flowers', 'leaves'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story Time', zh: '看故事' },
        description: { en: 'Little Bear walks through the four seasons', zh: '小熊走过春夏秋冬' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: "It's Fun: meet the 10 words", zh: "It's Fun: 认识 10 个单词" },
        stages: [flashCardsStage('stage-1', WORD_LIST)],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Listen to the question and find the picture', zh: '听问题, 找图片' },
        stages: WORD_LIST.map((word, index) => findStage(`stage-${index + 1}`, word)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: "It's winter. / I am crying.", zh: "看图选句子: It's winter. / I am crying." },
        stages: SAY_ROUNDS.map(([word, wrong], index) => sayStage(`stage-${index + 1}`, word, wrong)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((words, index) => memoryStage(`stage-${index + 1}`, words)),
        stickers: ['sticker-seasons-snow'],
    },
]

export const seasonsLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-seasons-${index + 1}`,
    level: 'S1',
    theme: 'Seasons',
    title: plan.title,
    description: plan.description,
    targetWords: WORD_LIST,
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
