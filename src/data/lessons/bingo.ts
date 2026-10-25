import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'

/**
 * S1-Bingo Theme Lessons
 * ======================
 * 同步课堂儿歌 "Bingo"：唱到被换掉的字母时不出声，改做动作。
 * 核心词 clap, jump, pat your head, pat your legs, pat your tummy，
 * 重点句型 "Clap your hands." / "Jump up and down." / "Pat your head." / "Pat your legs." / "Pat your tummy."。
 * Lesson 1: 唱一唱 —— 儿歌动画，第一段唱 B-I-N-G-O，之后每段多换掉一个字母，换一个动作
 * Lesson 2: 认一认 —— 5 张动作卡点读
 * Lesson 3: 听一听 —— 听口令找动作
 * Lesson 4: 说一说 —— 看动作，从三句口令里选出对的一句
 * Lesson 5: 翻一翻 —— 翻牌配对，两轮覆盖 5 个动作
 * Lesson 6: 跟着做 —— 对应课后的家庭活动：点卡片听口令，大家一起做动作
 *
 * 图片由 tools/generate_bingo_images.cjs 从动画里的小熊姿势渲染，
 * 音频由 tools/generate_bingo_audio.py 生成；儿歌每幕的动画在 src/components/story/bingoScenes.tsx。
 */

const AUDIO = '/audio/s1/bingo'
const IMAGE = '/images/bingo'

interface Action {
    /** 卡片上的词 */
    word: string
    /** 口令，英文要与 tools/generate_bingo_audio.py 的 ACTIONS 一致（不含句末标点） */
    command: string
    zh: string
    /** 儿歌里代替字母的那一下 */
    beat: { en: string; zh: string }
}

/** 按儿歌里出现的顺序排列，第 n 个动作换掉 B-I-N-G-O 的前 n 个字母 */
const ACTIONS: Record<string, Action> = {
    clap: { word: 'clap', command: 'Clap your hands', zh: '拍拍手', beat: { en: 'clap', zh: '拍手' } },
    jump: { word: 'jump', command: 'Jump up and down', zh: '跳一跳', beat: { en: 'jump', zh: '跳' } },
    head: { word: 'pat your head', command: 'Pat your head', zh: '拍拍头', beat: { en: 'pat', zh: '拍' } },
    legs: { word: 'pat your legs', command: 'Pat your legs', zh: '拍拍腿', beat: { en: 'pat', zh: '拍' } },
    tummy: { word: 'pat your tummy', command: 'Pat your tummy', zh: '拍拍肚子', beat: { en: 'pat', zh: '拍' } },
}
const ACTION_LIST = Object.keys(ACTIONS)
const WORD_LIST = ACTION_LIST.map((key) => ACTIONS[key].word)

const LETTERS = ['B', 'I', 'N', 'G', 'O']

const imageOf = (key: string) => `${IMAGE}/${key}.svg`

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
function pickDistractors(target: string, count: number): string[] {
    const candidates = ACTION_LIST.filter((key) => key !== target)
    const offset = ACTION_LIST.indexOf(target) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function cardOptions(keys: string[], audioOf: (key: string) => string): LessonOption[] {
    return keys.map((key, index) => ({
        id: `opt-${index + 1}`,
        value: ACTIONS[key].word,
        image: imageOf(key),
        audioUrl: audioOf(key),
        correct: true,
    }))
}

/**
 * 儿歌每段的台词。英文要与 tools/generate_bingo_audio.py 的 FIRST_LINE、LAST_LINE 和口令一致，
 * 括号里是被动作换掉的字母，音频里那一拍是动作的声音。
 */
function songLine(key: string): { en: string; zh: string } {
    if (key === 'bingo') {
        return {
            en: 'There was a farmer had a dog, and Bingo was his name-o! B-I-N-G-O, and Bingo was his name-o!',
            zh: '农夫有一只小狗, 它的名字叫 Bingo! B-I-N-G-O, 它的名字叫 Bingo!',
        }
    }
    const { command, zh, beat } = ACTIONS[key]
    const replaced = ACTION_LIST.indexOf(key) + 1
    const spell = (sound: string) => [...Array(replaced).fill(`(${sound})`), ...LETTERS.slice(replaced)].join('-')
    return {
        en: `${command}! ${spell(beat.en)}, and Bingo was his name-o!`,
        zh: `${zh}! ${spell(beat.zh)}, 它的名字叫 Bingo!`,
    }
}

function songStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Song: Bingo', zh: '儿歌: Bingo' },
        scenes: ['bingo', ...ACTION_LIST].map((key) => ({
            id: `bingo-${key}`,
            word: key === 'bingo' ? 'Bingo' : ACTIONS[key].word,
            text: songLine(key),
            audioUrl: `${AUDIO}/song-${key}.mp3`,
            image: imageOf(key),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: string): LessonStage {
    const { command, zh } = ACTIONS[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `${command}!`, zh: `找一找: ${zh}` },
        promptAudio: `${AUDIO}/do-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((key, index) => ({
            id: `opt-${index + 1}`,
            value: ACTIONS[key].word,
            image: imageOf(key),
            correct: key === target,
        })),
        feedback: feedback(`${command}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 重点句型：看小熊的动作选出对应的口令 */
function sayStage(id: string, target: string): LessonStage {
    const { command, zh } = ACTIONS[target]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出对的口令' },
        promptAudio: `${AUDIO}/look-and-say.mp3`,
        promptImage: imageOf(target),
        options: [target, ...pickDistractors(target, 2)].map((key, index) => ({
            id: `opt-${index + 1}`,
            value: key,
            text: `${ACTIONS[key].command}.`,
            audioUrl: `${AUDIO}/say-${key}.mp3`,
            correct: key === target,
        })),
        feedback: feedback(`${command}.`, `对了, ${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

function memoryStage(id: string, keys: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: cardOptions(keys, (key) => `${AUDIO}/word-${key}.mp3`),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 每轮 4 对（8 张），两轮合起来覆盖 5 个动作 */
const MEMORY_ROUNDS: string[][] = [
    ['clap', 'jump', 'head', 'legs'],
    ['tummy', 'legs', 'clap', 'jump'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Song: Bingo', zh: '唱一唱' },
        description: { en: 'Sing B-I-N-G-O and do the actions', zh: '唱 B-I-N-G-O, 用动作代替字母' },
        stages: [songStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 5 actions', zh: '认识 5 个动作' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: cardOptions(ACTION_LIST, (key) => `${AUDIO}/word-${key}.mp3`),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Listen and find the action', zh: '听口令, 找动作' },
        stages: ACTION_LIST.map((key, index) => findStage(`stage-${index + 1}`, key)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'Clap your hands. / Pat your head.', zh: '看图选口令: Clap your hands. / Pat your head.' },
        stages: ACTION_LIST.map((key, index) => sayStage(`stage-${index + 1}`, key)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((keys, index) => memoryStage(`stage-${index + 1}`, keys)),
    },
    {
        title: { en: 'Do It!', zh: '跟着做' },
        description: { en: 'Listen and do the action together', zh: '听口令, 和家人一起做动作' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: {
                    en: 'Tap a card, listen and do it!',
                    zh: '点卡片听口令, 大家一起做动作! 也可以轮流喊口令',
                },
                options: cardOptions(ACTION_LIST, (key) => `${AUDIO}/do-${key}.mp3`),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-bingo-dog'],
    },
]

export const bingoLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-bingo-${index + 1}`,
    level: 'S1',
    theme: 'Bingo',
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
