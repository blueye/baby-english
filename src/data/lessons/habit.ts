import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'

/**
 * S1-Habit Theme Lessons
 * ======================
 * 同步课本 Habit 单元（故事书 Go to the Toilet，Unit 1-4 复习）的 10 个目标词，
 * 先看故事把 10 个词串起来，后三课对应单独做的复习网页里的三种玩法：
 * Lesson 1: 看故事 —— 小熊玩耍、想拉便便、去厕所、洗手，一幕一个词
 * Lesson 2: 认一认 —— 单词卡点读
 * Lesson 3: 听一听 —— 听问题找图片，每个词一关
 * Lesson 4: 翻一翻 —— 翻牌配对，三轮覆盖全部单词
 *
 * 图片是课本单词卡的裁剪图，smiling 除外（tools/generate_habit_images.py），
 * 提问音频与单独做的复习网页一致（tools/generate_habit_audio.py）。
 * 故事每幕的动画在 src/components/story/goToTheToiletScenes.tsx。
 */

const AUDIO = '/audio/s1/habit'
const IMAGE = '/images/habit'

interface HabitWord {
    zh: string
    kind: 'thing' | 'action'
}

/** 按课本单词卡的顺序排列 */
const WORDS: Record<string, HabitWord> = {
    playing: { zh: '玩耍', kind: 'action' },
    poo: { zh: '便便', kind: 'thing' },
    toilet: { zh: '马桶', kind: 'thing' },
    drawing: { zh: '画画', kind: 'action' },
    slippers: { zh: '拖鞋', kind: 'thing' },
    driving: { zh: '开车', kind: 'action' },
    mirror: { zh: '镜子', kind: 'thing' },
    reading: { zh: '看书', kind: 'action' },
    potty: { zh: '小马桶', kind: 'thing' },
    smiling: { zh: '微笑', kind: 'action' },
}

const WORD_LIST = Object.keys(WORDS)

/**
 * 课本的 smiling 卡画的是一坨笑着的便便，容易和 poo 混淆，
 * 这里换成故事里小熊大笑的画面（SVG），其余沿用课本卡片的裁剪图。
 */
function imageOf(word: string): string {
    return word === 'smiling' ? `${IMAGE}/smiling.svg` : `${IMAGE}/${word}.jpg`
}

const OPTION_COUNT = 4

/** 轮转起点让每关拿到不同的干扰项组合 */
function pickDistractors(target: string, count: number): string[] {
    const candidates = WORD_LIST.filter((word) => word !== target)
    const offset = WORD_LIST.indexOf(target) % candidates.length
    const rotated = [...candidates.slice(offset), ...candidates.slice(0, offset)]
    return rotated.slice(0, count)
}

function question(word: string): { en: string; zh: string } {
    const { zh, kind } = WORDS[word]
    if (kind === 'action') {
        return { en: `Who is ${word}?`, zh: `谁在${zh}?` }
    }
    if (word === 'slippers') {
        return { en: 'Where are the slippers?', zh: '拖鞋在哪里?' }
    }
    return { en: `Where is the ${word}?`, zh: `${zh}在哪里?` }
}

const defaultFeedback: Feedback = {
    correct: {
        message: { en: 'Great job!', zh: '太棒了!' },
        audioUrl: '/audio/feedback/correct.mp3',
    },
    incorrect: {
        message: { en: 'Try again!', zh: '再试一次!' },
        audioUrl: '/audio/feedback/try-again.mp3',
    },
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
        feedback: defaultFeedback,
    }
}

function findStage(id: string, target: string): LessonStage {
    const options: LessonOption[] = [target, ...pickDistractors(target, OPTION_COUNT - 1)].map(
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
        feedback: {
            correct: {
                message: { en: `${shown}!`, zh: `${WORDS[target].zh}!` },
                audioUrl: '/audio/feedback/correct.mp3',
            },
            incorrect: {
                message: { en: 'Try again!', zh: '再试一次!' },
                audioUrl: '/audio/feedback/try-again.mp3',
            },
        },
        hints: { after: 2, type: 'highlight' },
    }
}

/** 故事按情节排序；英文台词要包含本幕的词，并与 tools/generate_habit_audio.py 的 STORY_LINES 一致 */
const STORY: Array<{ word: string; en: string; zh: string }> = [
    { word: 'playing', en: "I'm playing!", zh: '我在玩。' },
    { word: 'drawing', en: "I'm drawing.", zh: '我在画画。' },
    { word: 'reading', en: "I'm reading.", zh: '我在看书。' },
    { word: 'driving', en: "I'm driving! Beep beep!", zh: '我在开车! 嘀嘀!' },
    { word: 'poo', en: 'Oh! I need to poo!', zh: '哎呀! 我要拉便便!' },
    { word: 'slippers', en: 'Put on my slippers.', zh: '穿上我的拖鞋。' },
    { word: 'toilet', en: 'Go to the toilet!', zh: '去厕所!' },
    { word: 'potty', en: 'Sit on the potty. Plop!', zh: '坐上小马桶。扑通!' },
    { word: 'mirror', en: 'Wash my hands. Look in the mirror!', zh: '洗洗手, 照照镜子!' },
    { word: 'smiling', en: "I'm smiling! Good habit!", zh: '我笑啦! 好习惯!' },
]

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Go to the Toilet', zh: '故事: Go to the Toilet' },
        scenes: STORY.map(({ word, en, zh }) => ({
            id: `gtt-${word}`,
            word,
            text: { en, zh },
            audioUrl: `${AUDIO}/story-${word}.mp3`,
            image: imageOf(word),
        })),
        feedback: defaultFeedback,
    }
}

function memoryStage(id: string, words: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: wordOptions(words),
        feedback: defaultFeedback,
    }
}

/** 每轮 4 对（8 张），第三轮补齐前两轮没出现的 reading、smiling */
const MEMORY_ROUNDS: string[][] = [
    ['playing', 'toilet', 'slippers', 'mirror'],
    ['poo', 'drawing', 'driving', 'potty'],
    ['reading', 'smiling', 'poo', 'toilet'],
]

const s1HabitLesson1: LessonConfig = {
    id: 's1-habit-1',
    level: 'S1',
    theme: 'Habit',
    title: { en: 'Story Time', zh: '看故事' },
    description: { en: 'Little Bear goes to the toilet', zh: '小熊去上厕所' },
    targetWords: STORY.map((line) => line.word),
    order: 1,
    stages: [storyStage('stage-1')],
    reward: {
        stars: 3,
        coins: 30,
    },
}

const s1HabitLesson2: LessonConfig = {
    id: 's1-habit-2',
    level: 'S1',
    theme: 'Habit',
    title: { en: 'Look & Listen', zh: '认一认' },
    description: { en: 'Go to the Toilet: meet the 10 words', zh: 'Go to the Toilet: 认识 10 个单词' },
    targetWords: WORD_LIST,
    order: 2,
    stages: [flashCardsStage('stage-1', WORD_LIST)],
    reward: {
        stars: 3,
        coins: 30,
    },
}

const s1HabitLesson3: LessonConfig = {
    id: 's1-habit-3',
    level: 'S1',
    theme: 'Habit',
    title: { en: 'Listen & Find', zh: '听一听' },
    description: { en: 'Listen to the question and find the picture', zh: '听问题, 找图片' },
    targetWords: WORD_LIST,
    order: 3,
    stages: WORD_LIST.map((word, index) => findStage(`stage-${index + 1}`, word)),
    reward: {
        stars: 3,
        coins: 30,
    },
}

const s1HabitLesson4: LessonConfig = {
    id: 's1-habit-4',
    level: 'S1',
    theme: 'Habit',
    title: { en: 'Flip & Match', zh: '翻一翻' },
    description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
    targetWords: WORD_LIST,
    order: 4,
    stages: MEMORY_ROUNDS.map((words, index) => memoryStage(`stage-${index + 1}`, words)),
    reward: {
        stars: 3,
        coins: 30,
        stickers: ['sticker-habit-toilet'],
    },
}

export const habitLessons: LessonConfig[] = [s1HabitLesson1, s1HabitLesson2, s1HabitLesson3, s1HabitLesson4]
