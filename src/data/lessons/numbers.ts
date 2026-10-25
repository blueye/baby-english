import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { KIND_VARIANTS, NUMBER_WORDS, STORY_THINGS, TRAIN_ROUNDS } from '@/components/story/countingThings'

/**
 * S1-Numbers Theme Lessons
 * ========================
 * 1 到 10 的认读和数数，七课各用一种玩法：
 * Lesson 1: 看故事 —— 小熊数数，第 n 幕数 n 个东西，读到几，第几个就弹出来
 * Lesson 2: 认一认 —— 10 张数字卡点读
 * Lesson 3: 听一听 —— 听 "Where is number seven?" 找数字
 * Lesson 4: 数一数 —— 一个一个点着数，数完说出总数
 * Lesson 5: 有几个 —— 数苹果，选出对的数字；干扰项是相邻的数，必须真的数
 * Lesson 6: 翻一翻 —— 数字卡和同样多的苹果配对
 * Lesson 7: 数字火车 —— 四节车厢缺一节，选出缺的数
 *
 * 图片由 tools/generate_numbers_images.cjs 渲染，音频由 tools/generate_numbers_audio.py 生成；
 * 故事每幕的动画在 src/components/story/countingScenes.tsx，数的东西和节拍定义在 countingThings.ts。
 */

const AUDIO = '/audio/s1/numbers'
const IMAGE = '/images/numbers'
const NUMBERS = NUMBER_WORDS.map((_, i) => i + 1)
const ZH_NUMBERS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

const wordOf = (n: number) => NUMBER_WORDS[n - 1]
const capitalized = (n: number) => wordOf(n).charAt(0).toUpperCase() + wordOf(n).slice(1)
const digitImage = (n: number) => `${IMAGE}/${wordOf(n)}.svg`
const countImage = (n: number) => `${IMAGE}/count-${n}.svg`
const wordAudio = (n: number) => `${AUDIO}/word-${wordOf(n)}.mp3`

/** 中文数量，2 读作"两" */
const zhAmount = (n: number, measure: string) => `${n === 2 ? '两' : ZH_NUMBERS[n - 1]}${measure}`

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

/** 总数那句话，英文要与 tools/generate_numbers_audio.py 的 total_line 一致 */
function totalLine(n: number): { en: string; zh: string } {
    const { en, zh, measure } = STORY_THINGS[n - 1]
    return { en: `${capitalized(n)} ${en}!`, zh: `${zhAmount(n, measure)}${zh}!` }
}

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Count with Little Bear', zh: '和小熊一起数数' },
        scenes: NUMBERS.map((n) => {
            const counting = NUMBERS.slice(0, n)
            const total = totalLine(n)
            return {
                id: `count-${n}`,
                word: wordOf(n),
                text: {
                    en: `${counting.map(capitalized).join(', ')}. ${total.en}`,
                    zh: `${counting.map((k) => ZH_NUMBERS[k - 1]).join('、')}, ${total.zh}`,
                },
                audioUrl: `${AUDIO}/story-${n}.mp3`,
                image: digitImage(n),
            }
        }),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 听音找数字的出题顺序，打乱以免按顺序猜 */
const FIND_ORDER = [3, 7, 1, 9, 5, 10, 2, 8, 4, 6]

/** 轮转起点让每关拿到不同的干扰项组合 */
function pickDistractors(target: number, count: number): number[] {
    const candidates = NUMBERS.filter((n) => n !== target)
    const offset = (target * 3) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function findStage(id: string, target: number): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is number ${wordOf(target)}?`, zh: `数字 ${target} 在哪里?` },
        promptAudio: `${AUDIO}/where-${wordOf(target)}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((n, index) => ({
            id: `opt-${index + 1}`,
            value: wordOf(n),
            image: digitImage(n),
            correct: n === target,
        })),
        feedback: feedback(`${capitalized(target)}!`, `是 ${target}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 数一数的几轮，数的东西沿用故事里同一个数的东西，结束语也就是故事里那句 */
const COUNT_ROUNDS = [3, 5, 4, 7, 10]

function countStage(id: string, n: number): LessonStage {
    const { kind, en, zh } = STORY_THINGS[n - 1]
    return {
        id,
        type: 'count-tap',
        prompt: { en: `Let's count the ${en}!`, zh: `一起数一数${zh}!` },
        promptAudio: `${AUDIO}/lets-count-${kind}.mp3`,
        // 第 k 次点击读 options[k-1] 的音频，所以按 1..n 排列
        options: NUMBERS.slice(0, n).map((k) => ({
            id: `opt-${k}`,
            value: kind,
            image: `${IMAGE}/obj-${kind}-${(k - 1) % KIND_VARIANTS[kind]}.svg`,
            audioUrl: `${AUDIO}/count-${k}.mp3`,
            correct: true,
        })),
        finale: { text: totalLine(n), audioUrl: `${AUDIO}/total-${n}.mp3` },
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 选项是前后相邻的数，差一个也分得出来才算数对了 */
function neighbors(n: number): number[] {
    return n === 1 ? [2, 3] : n === 10 ? [9, 8] : [n - 1, n + 1]
}

function numberOption(n: number, index: number, correct: boolean): LessonOption {
    return { id: `opt-${index + 1}`, value: wordOf(n), text: `${n}`, audioUrl: wordAudio(n), correct }
}

const HOW_MANY_ROUNDS = [3, 5, 2, 6, 4, 8]

function howManyStage(id: string, n: number): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'How many apples?', zh: '有几个苹果?' },
        promptAudio: `${AUDIO}/how-many.mp3`,
        promptImage: countImage(n),
        options: [n, ...neighbors(n)].map((k, index) => numberOption(k, index, k === n)),
        feedback: feedback(`${capitalized(n)} apples!`, `${zhAmount(n, '个')}苹果!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对：数字卡配同样多的苹果，第三轮补齐 9、10 并复习 */
const MEMORY_ROUNDS = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 3, 6],
]

function memoryStage(id: string, numbers: number[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Match the number and the apples', zh: '把数字和同样多的苹果配成一对' },
        options: numbers.map((n, index) => ({
            id: `opt-${index + 1}`,
            value: `${n}`,
            image: digitImage(n),
            pair: { image: countImage(n) },
            audioUrl: wordAudio(n),
            correct: true,
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 干扰项取火车上没有的、离答案最近的两个数 */
function trainStage(id: string, start: number, missing: number): LessonStage {
    const answer = start + missing
    const onTrain = [0, 1, 2, 3].map((i) => start + i)
    const distractors = NUMBERS.filter((n) => !onTrain.includes(n))
        .sort((a, b) => Math.abs(a - answer) - Math.abs(b - answer) || a - b)
        .slice(0, 2)
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Which number is missing?', zh: '火车少了哪个数字?' },
        promptAudio: `${AUDIO}/missing.mp3`,
        promptImage: `${IMAGE}/train-${start}-${missing}.svg`,
        options: [answer, ...distractors].map((n, index) => numberOption(n, index, n === answer)),
        feedback: feedback(`${capitalized(answer)}!`, `是 ${answer}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story: Count with Me', zh: '看故事' },
        description: { en: 'Count from one to ten with Little Bear', zh: '和小熊从 1 数到 10' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the numbers 1 - 10', zh: '认识数字 1 - 10' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: NUMBERS.map((n, index) => ({
                    id: `opt-${index + 1}`,
                    value: wordOf(n),
                    image: digitImage(n),
                    audioUrl: wordAudio(n),
                    correct: true,
                })),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is number seven?', zh: '听数字, 找数字' },
        stages: FIND_ORDER.map((n, index) => findStage(`stage-${index + 1}`, n)),
        stickers: ['sticker-number-1'],
    },
    {
        title: { en: 'Count It', zh: '数一数' },
        description: { en: 'Tap and count one by one', zh: '一个一个点着数' },
        stages: COUNT_ROUNDS.map((n, index) => countStage(`stage-${index + 1}`, n)),
        stickers: ['sticker-number-2'],
    },
    {
        title: { en: 'How Many?', zh: '有几个' },
        description: { en: 'Count the apples and pick the number', zh: '数苹果, 选数字' },
        stages: HOW_MANY_ROUNDS.map((n, index) => howManyStage(`stage-${index + 1}`, n)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Match each number with its apples', zh: '数字和苹果配对' },
        stages: MEMORY_ROUNDS.map((numbers, index) => memoryStage(`stage-${index + 1}`, numbers)),
        stickers: ['sticker-number-3'],
    },
    {
        title: { en: 'Number Train', zh: '数字火车' },
        description: { en: 'Which number is missing?', zh: '火车少了哪个数字?' },
        stages: TRAIN_ROUNDS.map(([start, missing], index) => trainStage(`stage-${index + 1}`, start, missing)),
        stickers: ['sticker-number-complete'],
    },
]

/** 原来的 4 课被这 7 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前四课上 */
export const numbersLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-numbers-${index + 1}`,
    level: 'S1',
    theme: 'Numbers',
    title: plan.title,
    description: plan.description,
    targetWords: [...NUMBER_WORDS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
