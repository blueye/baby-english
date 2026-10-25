import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'

/**
 * S1-Pet Theme Lessons
 * ====================
 * 同步课堂儿歌 "I Have a Pet"：核心词 dog, cat, bird, fish, lion, mouse, pet，
 * 重点句型 "I have a pet." / "It is a dog."。
 * Lesson 1: 唱一唱 —— 儿歌动画，小熊介绍自己的宠物，一幕一种动物
 * Lesson 2: 认一认 —— 7 张单词卡点读
 * Lesson 3: 听一听 —— 听问题找动物
 * Lesson 4: 说一说 —— 看动物，从三句 "It is a ..." 里选出对的一句
 * Lesson 5: 翻一翻 —— 翻牌配对，两轮覆盖 6 种动物
 * Lesson 6: 我的宠物 —— 对应课后的家庭活动：选一个宠物，听小熊说整句再跟着说
 *
 * 图片由 tools/generate_pet_images.cjs 从动画里的动物组件渲染，
 * 音频由 tools/generate_pet_audio.py 生成；儿歌每幕的动画在 src/components/story/iHaveAPetScenes.tsx。
 */

const AUDIO = '/audio/s1/pet'
const IMAGE = '/images/pet'

const ANIMALS: Record<string, string> = {
    dog: '小狗',
    cat: '小猫',
    bird: '小鸟',
    fish: '小鱼',
    lion: '狮子',
    mouse: '老鼠',
}
const ANIMAL_LIST = Object.keys(ANIMALS)
const WORD_LIST = ['pet', ...ANIMAL_LIST]

/** 儿歌台词，英文要与 tools/generate_pet_audio.py 的 SONG_LINES 一致 */
const SONG: Array<{ word: string; en: string; zh: string }> = [
    { word: 'pet', en: 'I have a pet!', zh: '我有一只宠物!' },
    { word: 'dog', en: 'I have a pet. It is a dog! Woof, woof!', zh: '我有一只宠物。是小狗! 汪汪!' },
    { word: 'cat', en: 'I have a pet. It is a cat! Meow!', zh: '我有一只宠物。是小猫! 喵!' },
    { word: 'bird', en: 'I have a pet. It is a bird! Tweet, tweet!', zh: '我有一只宠物。是小鸟! 叽叽!' },
    { word: 'fish', en: 'I have a pet. It is a fish! Blub, blub!', zh: '我有一只宠物。是小鱼! 咕噜咕噜!' },
    { word: 'lion', en: 'I have a pet. It is a lion! Roar!', zh: '我有一只宠物。是狮子! 嗷呜!' },
    { word: 'mouse', en: 'I have a pet. It is a mouse! Squeak, squeak!', zh: '我有一只宠物。是老鼠! 吱吱!' },
]

const imageOf = (word: string) => `${IMAGE}/${word}.svg`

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
    const candidates = ANIMAL_LIST.filter((word) => word !== target)
    const offset = ANIMAL_LIST.indexOf(target) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function cardOptions(words: string[], audioOf: (word: string) => string): LessonOption[] {
    return words.map((word, index) => ({
        id: `opt-${index + 1}`,
        value: word,
        image: imageOf(word),
        audioUrl: audioOf(word),
        correct: true,
    }))
}

function songStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Song: I Have a Pet', zh: '儿歌: I Have a Pet' },
        scenes: SONG.map(({ word, en, zh }) => ({
            id: `pet-${word}`,
            word,
            text: { en, zh },
            audioUrl: `${AUDIO}/song-${word}.mp3`,
            image: imageOf(word),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: string): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is the ${target}?`, zh: `${ANIMALS[target]}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            image: imageOf(word),
            correct: word === target,
        })),
        feedback: feedback(`The ${target}!`, `${ANIMALS[target]}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 重点句型：看图选出 "It is a ..." */
function sayStage(id: string, target: string): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'What is it?', zh: '这是什么?' },
        promptAudio: `${AUDIO}/what-is-it.mp3`,
        promptImage: imageOf(target),
        options: [target, ...pickDistractors(target, 2)].map((word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            text: `It is a ${word}.`,
            audioUrl: `${AUDIO}/it-is-${word}.mp3`,
            correct: word === target,
        })),
        feedback: feedback(`It is a ${target}!`, `对了, 是${ANIMALS[target]}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

function memoryStage(id: string, words: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: cardOptions(words, (word) => `${AUDIO}/word-${word}.mp3`),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 每轮 4 对（8 张），两轮合起来覆盖 6 种动物 */
const MEMORY_ROUNDS: string[][] = [
    ['dog', 'cat', 'bird', 'fish'],
    ['lion', 'mouse', 'dog', 'cat'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Song: I Have a Pet', zh: '唱一唱' },
        description: { en: "Meet Little Bear's pets", zh: '听小熊介绍它的宠物' },
        stages: [songStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 7 words', zh: '认识 7 个单词' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: cardOptions(WORD_LIST, (word) => `${AUDIO}/word-${word}.mp3`),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Listen and find the animal', zh: '听问题, 找动物' },
        stages: ANIMAL_LIST.map((word, index) => findStage(`stage-${index + 1}`, word)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'It is a dog / cat / bird ...', zh: '看图选句子: It is a ...' },
        stages: ANIMAL_LIST.map((word, index) => sayStage(`stage-${index + 1}`, word)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((words, index) => memoryStage(`stage-${index + 1}`, words)),
    },
    {
        title: { en: 'My Pet', zh: '我的宠物' },
        description: { en: 'Pick a pet and say "I have a pet."', zh: '选一个宠物, 说 "I have a pet."' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: {
                    en: 'Pick a pet and say: I have a pet. It is a ...',
                    zh: '选一个宠物, 跟小熊一起说: I have a pet. It is a ...',
                },
                options: cardOptions(ANIMAL_LIST, (word) => `${AUDIO}/song-${word}.mp3`),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-pet-dog'],
    },
]

export const petLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-pet-${index + 1}`,
    level: 'S1',
    theme: 'Pet',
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
