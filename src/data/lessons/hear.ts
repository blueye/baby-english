import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { ANIMALS, ANIMAL_INFO, Animal, QUESTION, hearLine, verseLines } from '@/components/story/hearThings'

/**
 * S1-Hear Theme Lessons
 * =====================
 * 同步课堂儿歌 "What Do You Hear?"：核心词 dog, cat, duck, rooster, pig, elephant，
 * 重点句型 "Listen, listen. What do you hear?" / "I hear a dog."。
 * Lesson 1: 唱一唱 —— 儿歌动画，灌木丛后面传来叫声，小熊听出是谁，灌木丛分开动物露出来
 * Lesson 2: 认一认 —— 6 张动物卡点读
 * Lesson 3: 听一听 —— 听 "Where is the duck?" 找动物
 * Lesson 4: 谁在叫 —— 听 "What do you hear?" 和一声叫，找出是哪种动物
 * Lesson 5: 说一说 —— 听叫声，从三句 "I hear a ..." 里选出对的一句
 * Lesson 6: 翻一翻 —— 翻牌，把动物和它的叫声配成一对
 * Lesson 7: 猜叫声 —— 对应课后的家庭活动：学一声动物叫，问 "What do you hear?"，答 "I hear a dog."
 *
 * 五种动物的单词卡、单词读音和 "Where is the dog?" 沿用宠物、农场、动物主题（见 hearThings.ts 的 ANIMAL_INFO.source）；
 * 公鸡卡和只听见叫声的看图由 tools/generate_hear_images.cjs 渲染，其余音频由 tools/generate_hear_audio.py 生成；
 * 儿歌每幕的动画在 src/components/story/whatDoYouHearScenes.tsx。
 */

const AUDIO = '/audio/s1/hear'
const IMAGE = '/images/hear'

const card = (animal: Animal) => `/images/${ANIMAL_INFO[animal].source}/${animal}.svg`
const wordAudio = (animal: Animal) => `/audio/s1/${ANIMAL_INFO[animal].source}/word-${animal}.mp3`
const whereAudio = (animal: Animal) => `/audio/s1/${ANIMAL_INFO[animal].source}/where-${animal}.mp3`
const soundCard = (animal: Animal) => `${IMAGE}/sound-${animal}.svg`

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
function pickDistractors(target: Animal, count: number): Animal[] {
    const candidates = ANIMALS.filter((animal) => animal !== target)
    const offset = (ANIMALS.indexOf(target) * 2) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function cardOptions(animals: readonly Animal[], audioOf: (animal: Animal) => string, imageOf = card): LessonOption[] {
    return animals.map((animal, index) => ({
        id: `opt-${index + 1}`,
        value: animal,
        image: imageOf(animal),
        audioUrl: audioOf(animal),
        correct: true,
    }))
}

function pickOptions(target: Animal): LessonOption[] {
    return [target, ...pickDistractors(target, 3)].map((animal, index) => ({
        id: `opt-${index + 1}`,
        value: animal,
        image: card(animal),
        correct: animal === target,
    }))
}

/** 场景里不放单词卡：卡片一出来就把要猜的动物露出来了 */
function songStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Song: What Do You Hear?', zh: '儿歌: What Do You Hear?' },
        scenes: ANIMALS.map((animal) => {
            const { zh, zhCall } = ANIMAL_INFO[animal]
            return {
                id: `hear-${animal}`,
                word: animal,
                text: { en: verseLines(animal).join(' '), zh: `听一听, 听一听, 你听到了什么? ${zhCall}! 我听到了${zh}! ${zhCall}!` },
                audioUrl: `${AUDIO}/song-${animal}.mp3`,
            }
        }),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: Animal): LessonStage {
    const { zh } = ANIMAL_INFO[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is the ${target}?`, zh: `${zh}在哪里?` },
        promptAudio: whereAudio(target),
        options: pickOptions(target),
        feedback: feedback(`The ${target}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const FIND_ORDER: Animal[] = ['duck', 'dog', 'elephant', 'cat', 'rooster', 'pig']

/** 只听见叫声，看图里也只有灌木丛和叫声气泡，选出是哪种动物 */
function whoStage(id: string, target: Animal): LessonStage {
    const { zh } = ANIMAL_INFO[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: QUESTION, zh: '听一听, 你听到了什么?' },
        promptAudio: `${AUDIO}/hear-${target}.mp3`,
        promptImage: soundCard(target),
        options: pickOptions(target),
        feedback: feedback(hearLine(target), `我听到了${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const WHO_ORDER: Animal[] = ['cat', 'pig', 'rooster', 'dog', 'elephant', 'duck']

/** 重点句型：听叫声选句子，三句只差在动物 */
function sayStage(id: string, target: Animal): LessonStage {
    const { zh } = ANIMAL_INFO[target]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'What do you hear?', zh: '你听到了什么? 选出要说的话' },
        promptAudio: `${AUDIO}/hear-${target}.mp3`,
        promptImage: soundCard(target),
        options: [target, ...pickDistractors(target, 2)].map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            text: hearLine(animal),
            audioUrl: `${AUDIO}/i-hear-${animal}.mp3`,
            correct: animal === target,
        })),
        feedback: feedback(hearLine(target), `对了, 我听到了${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SAY_ORDER: Animal[] = ['dog', 'duck', 'elephant', 'cat', 'pig', 'rooster']

/** 一张是动物，另一张是只听见叫声的灌木丛，翻开都会叫，孩子靠听来配对 */
function memoryStage(id: string, animals: Animal[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Match each animal to its sound', zh: '翻牌, 把动物和它的叫声配成一对' },
        options: animals.map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            image: card(animal),
            pair: { image: soundCard(animal) },
            audioUrl: `${AUDIO}/call-${animal}.mp3`,
            correct: true,
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 每轮 4 对（8 张），两轮合起来覆盖全部 6 种动物 */
const MEMORY_ROUNDS: Animal[][] = [
    ['dog', 'cat', 'duck', 'rooster'],
    ['pig', 'elephant', 'cat', 'duck'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Song: What Do You Hear?', zh: '唱一唱' },
        description: { en: 'Listen with Little Bear', zh: '和小熊一起听, 是谁在叫' },
        stages: [songStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 6 animals', zh: '认识 6 种动物' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: cardOptions(ANIMALS, wordAudio),
                rowOf: 3,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the duck?', zh: '听问题, 找动物' },
        stages: FIND_ORDER.map((animal, index) => findStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Who Is It?', zh: '谁在叫' },
        description: { en: 'Listen, listen. What do you hear?', zh: '听叫声, 找动物' },
        stages: WHO_ORDER.map((animal, index) => whoStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'I hear a dog.', zh: '听叫声选句子: I hear a dog.' },
        stages: SAY_ORDER.map((animal, index) => sayStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Match the animals and their sounds', zh: '翻牌, 动物和叫声配对' },
        stages: MEMORY_ROUNDS.map((animals, index) => memoryStage(`stage-${index + 1}`, animals)),
    },
    {
        title: { en: 'Guess the Sound', zh: '猜叫声' },
        description: { en: 'Make an animal sound and guess', zh: '在家玩猜动物叫声的游戏' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: {
                    en: 'Make an animal sound and ask "What do you hear?". Your child answers "I hear a dog."',
                    zh: '学一声动物叫（汪汪、喵喵、嘎嘎），问 "What do you hear?"，让孩子猜，答 "I hear a dog."。点卡片听示范，叫声后停一下给孩子猜',
                },
                options: cardOptions(ANIMALS, (animal) => `${AUDIO}/game-${animal}.mp3`, soundCard),
                rowOf: 3,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-hear-rooster'],
    },
]

export const hearLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-hear-${index + 1}`,
    level: 'S1',
    theme: 'Hear',
    title: plan.title,
    description: plan.description,
    targetWords: [...ANIMALS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
