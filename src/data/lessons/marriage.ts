import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'

/**
 * S1-Marriage Theme Lessons
 * =========================
 * 同步课本 Marriage 单元（故事书 Marry Me，Unit 1-4 复习）单词卡上的 10 个词：
 * love, marry, teddy bear, shout, voice, throw, talk, milk, ring, veil。
 * Lesson 1: 看故事 —— 小熊和泰迪熊玩"结婚"游戏，一幕一个词
 * Lesson 2: 认一认 —— 单词卡点读
 * Lesson 3: 听一听 —— 听问题找图片，每个词一关
 * Lesson 4: 说一说 —— 看单词卡，从三句故事台词里选出对的一句
 * Lesson 5: 翻一翻 —— 翻牌配对，三轮覆盖全部单词
 *
 * 图片是课本单词卡的裁剪图（tools/generate_marriage_images.py），
 * 音频由 tools/generate_marriage_audio.py 生成；故事每幕的动画在 src/components/story/marryMeScenes.tsx。
 */

const AUDIO = '/audio/s1/marriage'
const IMAGE = '/images/marriage'

type WordKey = 'love' | 'marry' | 'teddy-bear' | 'voice' | 'shout' | 'talk' | 'throw' | 'milk' | 'ring' | 'veil'

interface Word {
    word: string
    zh: string
    /** 听一听的问题，英文要与 tools/generate_marriage_audio.py 的 WORDS 一致 */
    question: { en: string; zh: string }
    /** 故事里这一幕的台词 */
    line: { en: string; zh: string }
}

/** 按课本单词卡的顺序排列 */
const WORDS: Record<WordKey, Word> = {
    love: {
        word: 'love',
        zh: '爱',
        question: { en: 'Which one is love?', zh: '哪个是"爱"?' },
        line: { en: 'I love you, Teddy!', zh: '泰迪, 我爱你!' },
    },
    marry: {
        word: 'marry',
        zh: '结婚',
        question: { en: 'Who is getting married?', zh: '谁在结婚?' },
        line: { en: 'Teddy, will you marry me?', zh: '泰迪, 你愿意和我结婚吗?' },
    },
    'teddy-bear': {
        word: 'teddy bear',
        zh: '泰迪熊',
        question: { en: 'Where is the teddy bear?', zh: '泰迪熊在哪里?' },
        line: { en: 'This is my teddy bear.', zh: '这是我的泰迪熊。' },
    },
    voice: {
        word: 'voice',
        zh: '声音',
        question: { en: 'Which one is voice?', zh: '哪个是"声音"?' },
        line: { en: 'Shh! Use a quiet voice.', zh: '嘘! 小声一点。' },
    },
    shout: {
        word: 'shout',
        zh: '大喊',
        question: { en: 'Who is shouting?', zh: '谁在大喊?' },
        line: { en: 'Hooray! I shout, hooray!', zh: '好耶! 我大声喊: 好耶!' },
    },
    talk: {
        word: 'talk',
        zh: '说话',
        question: { en: 'Who is talking?', zh: '谁在说话?' },
        line: { en: 'I talk to Teddy. Hi, Teddy!', zh: '我和泰迪说话。你好, 泰迪!' },
    },
    throw: {
        word: 'throw',
        zh: '扔',
        question: { en: 'Who is throwing?', zh: '谁在扔东西?' },
        line: { en: 'Throw the flowers! Hooray!', zh: '把花扔出去! 好耶!' },
    },
    milk: {
        word: 'milk',
        zh: '牛奶',
        question: { en: 'Where is the milk?', zh: '牛奶在哪里?' },
        line: { en: "Let's drink milk! Cheers!", zh: '一起喝牛奶! 干杯!' },
    },
    ring: {
        word: 'ring',
        zh: '戒指',
        question: { en: 'Where is the ring?', zh: '戒指在哪里?' },
        line: { en: 'Here is a ring for you!', zh: '送你一枚戒指!' },
    },
    veil: {
        word: 'veil',
        zh: '面纱',
        question: { en: 'Where is the veil?', zh: '面纱在哪里?' },
        line: { en: 'A pretty veil for Teddy!', zh: '给泰迪戴上漂亮的面纱!' },
    },
}
const WORD_LIST = Object.keys(WORDS) as WordKey[]

/** 两张卡都是一个小动物在桌边张大嘴，只看图分不出来，不互为干扰项 */
const LOOK_ALIKE: Partial<Record<WordKey, WordKey>> = { voice: 'shout', shout: 'voice' }

const imageOf = (key: WordKey) => `${IMAGE}/${key}.jpg`
const wordAudio = (key: WordKey) => `${AUDIO}/word-${key}.mp3`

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

/** 轮转起点让每关拿到不同的干扰项组合 */
function pickDistractors(target: WordKey, pool: WordKey[], count: number): WordKey[] {
    const candidates = pool.filter((key) => key !== target && key !== LOOK_ALIKE[target])
    const offset = (pool.indexOf(target) * 3) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function wordOptions(keys: WordKey[]): LessonOption[] {
    return keys.map((key, index) => ({
        id: `opt-${index + 1}`,
        value: WORDS[key].word,
        image: imageOf(key),
        audioUrl: wordAudio(key),
        correct: true,
    }))
}

/** 故事按情节排序：介绍泰迪熊、说爱它、求婚、送戒指、戴面纱，大喊被提醒小声，最后喝牛奶、抛捧花 */
const STORY_ORDER: WordKey[] = ['teddy-bear', 'love', 'talk', 'marry', 'ring', 'veil', 'shout', 'voice', 'milk', 'throw']

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Marry Me', zh: '故事: Marry Me' },
        scenes: STORY_ORDER.map((key) => ({
            id: `marry-${key}`,
            word: WORDS[key].word,
            text: WORDS[key].line,
            audioUrl: `${AUDIO}/story-${key}.mp3`,
            image: imageOf(key),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: WordKey): LessonStage {
    const { word, zh, question } = WORDS[target]
    return {
        id,
        type: 'listen-tap',
        prompt: question,
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickDistractors(target, WORD_LIST, 3)].map((key, index) => ({
            id: `opt-${index + 1}`,
            value: WORDS[key].word,
            image: imageOf(key),
            correct: key === target,
        })),
        feedback: feedback(`${word.charAt(0).toUpperCase()}${word.slice(1)}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 故事台词和课本单词卡对得上的词；扔东西、说话两张卡画的是别的情节，不放进说一说 */
const SAY_ROUNDS: WordKey[] = ['teddy-bear', 'love', 'marry', 'ring', 'veil', 'milk', 'shout', 'voice']

function sayStage(id: string, target: WordKey): LessonStage {
    const { line } = WORDS[target]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出对的句子' },
        promptAudio: `${AUDIO}/look-and-say.mp3`,
        promptImage: imageOf(target),
        options: [target, ...pickDistractors(target, SAY_ROUNDS, 2)].map((key, index) => ({
            id: `opt-${index + 1}`,
            value: key,
            text: WORDS[key].line.en,
            audioUrl: `${AUDIO}/story-${key}.mp3`,
            correct: key === target,
        })),
        feedback: feedback(line.en, `对了, ${line.zh}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对（8 张），第三轮补齐前两轮没出现的 voice、throw */
const MEMORY_ROUNDS: WordKey[][] = [
    ['love', 'marry', 'teddy-bear', 'ring'],
    ['veil', 'milk', 'shout', 'talk'],
    ['voice', 'throw', 'love', 'ring'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story: Marry Me', zh: '看故事' },
        description: { en: 'Little Bear and his teddy play wedding', zh: '小熊和泰迪熊玩结婚游戏' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Marry Me: meet the 10 words', zh: 'Marry Me: 认识 10 个单词' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: wordOptions(WORD_LIST),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Listen to the question and find the picture', zh: '听问题, 找图片' },
        stages: WORD_LIST.map((key, index) => findStage(`stage-${index + 1}`, key)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'Here is a ring for you!', zh: '看单词卡, 选出故事里的句子' },
        stages: SAY_ROUNDS.map((key, index) => sayStage(`stage-${index + 1}`, key)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((keys, index) => ({
            id: `stage-${index + 1}`,
            type: 'memory-match' as const,
            prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
            options: wordOptions(keys),
            feedback: feedback('Great job!', '太棒了!'),
        })),
        stickers: ['sticker-marriage-ring'],
    },
]

export const marriageLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-marriage-${index + 1}`,
    level: 'S1',
    theme: 'Marriage',
    title: plan.title,
    description: plan.description,
    targetWords: WORD_LIST.map((key) => WORDS[key].word),
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
