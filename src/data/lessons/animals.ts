import { Feedback, LessonConfig, LessonStage } from '@/types'
import { ANIMAL_INFO, ZOO_ANIMALS, ZOO_LAYOUT, ZooAnimal, zooHotspot } from '@/components/story/animalThings'

/**
 * S1-Animals Theme Lessons
 * ========================
 * 十种动物（原来的 7 种加长颈鹿、斑马、熊猫），重点句型 "I see an elephant." / "It's a monkey."：
 * Lesson 1: 看故事 —— 小熊逛动物园，一幕一种动物，"I see a monkey. It can climb!"
 * Lesson 2: 认一认 —— 10 张动物卡点读
 * Lesson 3: 听一听 —— 听 "Where is the elephant?" 找动物
 * Lesson 4: 说一说 —— 看动物，选出 "It's an elephant."
 * Lesson 5: 猜影子 —— 看剪影，找出是哪种动物
 * Lesson 6: 翻一翻 —— 动物和它的影子配对
 * Lesson 7: 动物园 —— 点全景图里的每只动物听 "I see ..."，最后说 "I love the zoo!"
 *
 * 动物画在 src/components/story/ZooAnimals.tsx，图片由 tools/generate_animals_images.cjs 渲染，
 * 音频由 tools/generate_animals_audio.py 生成；故事每幕的动画在 src/components/story/zooScenes.tsx。
 */

const AUDIO = '/audio/s1/animals'
const IMAGE = '/images/animals'

const card = (animal: ZooAnimal) => `${IMAGE}/${animal}.svg`
const wordAudio = (animal: ZooAnimal) => `${AUDIO}/word-${animal}.mp3`
const withArticle = (animal: ZooAnimal) => `${ANIMAL_INFO[animal].article} ${animal}`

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
function pickDistractors(target: ZooAnimal, count: number): ZooAnimal[] {
    const candidates = ZOO_ANIMALS.filter((a) => a !== target)
    const offset = (ZOO_ANIMALS.indexOf(target) * 3) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

/** "I see an elephant. It's big!"，英文要与 tools/generate_animals_audio.py 一致 */
function seeLine(animal: ZooAnimal): { en: string; zh: string } {
    const { zh, fact } = ANIMAL_INFO[animal]
    return { en: `I see ${withArticle(animal)}. ${fact.en}`, zh: `我看到${zh}。${fact.zh}` }
}

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'At the Zoo', zh: '故事: 逛动物园' },
        scenes: ZOO_ANIMALS.map((animal) => ({
            id: `zoo-${animal}`,
            word: animal,
            text: seeLine(animal),
            audioUrl: `${AUDIO}/see-${animal}.mp3`,
            image: card(animal),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: ZooAnimal): LessonStage {
    const { zh } = ANIMAL_INFO[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is the ${target}?`, zh: `${zh}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            image: card(animal),
            correct: animal === target,
        })),
        feedback: feedback(`The ${target}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SAY_ROUNDS: ZooAnimal[] = ['elephant', 'giraffe', 'monkey', 'panda', 'zebra', 'hippo', 'turtle', 'leopard']

function sayStage(id: string, target: ZooAnimal): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: "What's this?", zh: '这是什么动物?' },
        promptAudio: `${AUDIO}/what-is-this.mp3`,
        promptImage: card(target),
        options: [target, ...pickDistractors(target, 2)].map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            text: `It's ${withArticle(animal)}.`,
            audioUrl: `${AUDIO}/its-${animal}.mp3`,
            correct: animal === target,
        })),
        feedback: feedback(`It's ${withArticle(target)}.`, `对了, 是${ANIMAL_INFO[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 外形特别的动物先出，剪影一眼认得出 */
const SHADOW_ROUNDS: ZooAnimal[] = ['giraffe', 'elephant', 'turtle', 'monkey', 'goldfish', 'leopard', 'panda', 'hippo']

function shadowStage(id: string, target: ZooAnimal): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: 'Whose shadow is this?', zh: '这是谁的影子?' },
        promptAudio: `${AUDIO}/whose-shadow.mp3`,
        promptImage: `${IMAGE}/shadow-${target}.svg`,
        options: [target, ...pickDistractors(target, 3)].map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            image: card(animal),
            correct: animal === target,
        })),
        feedback: feedback(`It's ${withArticle(target)}!`, `是${ANIMAL_INFO[target].zh}的影子!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对：动物配它的影子，三轮覆盖全部 10 种 */
const MEMORY_ROUNDS: ZooAnimal[][] = [
    ['elephant', 'giraffe', 'monkey', 'turtle'],
    ['zebra', 'panda', 'hippo', 'leopard'],
    ['hamster', 'goldfish', 'giraffe', 'elephant'],
]

function memoryStage(id: string, animals: ZooAnimal[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Match each animal with its shadow', zh: '把动物和它的影子配成一对' },
        options: animals.map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            image: card(animal),
            pair: { image: `${IMAGE}/shadow-${animal}.svg` },
            audioUrl: wordAudio(animal),
            correct: true,
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function zooStage(id: string): LessonStage {
    return {
        id,
        type: 'photo-tap',
        prompt: { en: 'Tap the animals at the zoo', zh: '点一点动物园里的动物' },
        promptImage: `${IMAGE}/zoo.svg`,
        options: ZOO_LAYOUT.map((spot, index) => ({
            id: `opt-${index + 1}`,
            value: spot.who,
            audioUrl: `${AUDIO}/see-${spot.who}.mp3`,
            hotspot: zooHotspot(spot),
            correct: true,
        })),
        finale: { text: { en: 'I love the zoo!', zh: '我喜欢动物园!' }, audioUrl: `${AUDIO}/love-zoo.mp3` },
        feedback: feedback('Great job!', '太棒了!'),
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
        title: { en: 'Story: At the Zoo', zh: '看故事' },
        description: { en: 'I see a monkey. It can climb!', zh: '小熊逛动物园' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 10 animals', zh: '认识 10 种动物' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: ZOO_ANIMALS.map((animal, index) => ({
                    id: `opt-${index + 1}`,
                    value: animal,
                    image: card(animal),
                    audioUrl: wordAudio(animal),
                    correct: true,
                })),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the elephant?', zh: '听问题, 找动物' },
        stages: ZOO_ANIMALS.map((animal, index) => findStage(`stage-${index + 1}`, animal)),
        stickers: ['sticker-animals-1'],
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: "It's an elephant.", zh: "看图选句子: It's an elephant." },
        stages: SAY_ROUNDS.map((animal, index) => sayStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Shadow Game', zh: '猜影子' },
        description: { en: 'Whose shadow is this?', zh: '看影子, 猜动物' },
        stages: SHADOW_ROUNDS.map((animal, index) => shadowStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Match each animal with its shadow', zh: '动物和影子配对' },
        stages: MEMORY_ROUNDS.map((animals, index) => memoryStage(`stage-${index + 1}`, animals)),
    },
    {
        title: { en: 'At the Zoo', zh: '动物园' },
        description: { en: 'Tap every animal and say "I see ..."', zh: '点动物园里的每只动物' },
        stages: [zooStage('stage-1')],
        stickers: ['sticker-animals-complete'],
    },
]

/** 原来的 4 课被这 7 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前四课上 */
export const animalsLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-animals-${index + 1}`,
    level: 'S1',
    theme: 'Animals',
    title: plan.title,
    description: plan.description,
    targetWords: [...ZOO_ANIMALS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
