import { Feedback, LessonConfig, LessonStage } from '@/types'
import { ROOM_LAYOUT, THINGS, THING_INFO, Thing, roomHotspot } from '@/components/story/thingsThings'

/**
 * S1-Things Theme Lessons
 * =======================
 * 十样东西（原来的 6 样加书包、铅笔、杯子、帽子），重点句型 "This is my book." / "It's a book."：
 * Lesson 1: 看故事 —— 小熊介绍自己的东西，边说边用："This is my book. I like to read!"
 * Lesson 2: 认一认 —— 10 张物品卡点读
 * Lesson 3: 听一听 —— 听 "Where is the book?" 找东西
 * Lesson 4: 说一说 —— 看东西，选出 "It's a book."
 * Lesson 5: 找一找 —— 在小熊的房间里点出说到的东西
 * Lesson 6: 翻一翻 —— 翻牌配对
 * Lesson 7: 说说我的东西 —— 点卡片听小熊说，再拿自己的东西学着说 "This is my ..."
 *
 * 东西画在 src/components/story/thingsObjects.tsx，图片由 tools/generate_things_images.cjs 渲染，
 * 音频由 tools/generate_things_audio.py 生成；故事每幕的动画在 src/components/story/thingsScenes.tsx。
 */

const AUDIO = '/audio/s1/things'
const IMAGE = '/images/things'

const card = (thing: Thing) => `${IMAGE}/${thing}.svg`
const wordAudio = (thing: Thing) => `${AUDIO}/word-${thing}.mp3`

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
function pickDistractors(target: Thing, count: number): Thing[] {
    const candidates = THINGS.filter((t) => t !== target)
    const offset = (THINGS.indexOf(target) * 3) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function cardsStage(id: string, audioOf: (thing: Thing) => string, prompt: { en: string; zh: string }): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt,
        options: THINGS.map((thing, index) => ({
            id: `opt-${index + 1}`,
            value: thing,
            image: card(thing),
            audioUrl: audioOf(thing),
            correct: true,
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'My Things', zh: '故事: 我的东西' },
        scenes: THINGS.map((thing) => ({
            id: `things-${thing}`,
            word: thing,
            text: THING_INFO[thing].line,
            audioUrl: `${AUDIO}/my-${thing}.mp3`,
            image: card(thing),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: Thing): LessonStage {
    const { zh } = THING_INFO[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is the ${target}?`, zh: `${zh}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((thing, index) => ({
            id: `opt-${index + 1}`,
            value: thing,
            image: card(thing),
            correct: thing === target,
        })),
        feedback: feedback(`The ${target}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SAY_ROUNDS: Thing[] = ['book', 'cup', 'hat', 'bag', 'chair', 'pencil', 'basketball', 'toy']

function sayStage(id: string, target: Thing): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: "What's this?", zh: '这是什么?' },
        promptAudio: `${AUDIO}/what-is-this.mp3`,
        promptImage: card(target),
        options: [target, ...pickDistractors(target, 2)].map((thing, index) => ({
            id: `opt-${index + 1}`,
            value: thing,
            text: `It's a ${thing}.`,
            audioUrl: `${AUDIO}/its-${thing}.mp3`,
            correct: thing === target,
        })),
        feedback: feedback(`It's a ${target}.`, `对了, 是${THING_INFO[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SPOT_ORDER: Thing[] = ['basketball', 'hat', 'cup', 'chair', 'toy', 'bag', 'book', 'football', 'pencil', 'table']

function spotStage(id: string, target: Thing): LessonStage {
    const { zh } = THING_INFO[target]
    return {
        id,
        type: 'tap-spot',
        prompt: { en: `Where is the ${target}?`, zh: `${zh}在哪里? 在房间里点一点` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        promptImage: `${IMAGE}/room.svg`,
        options: ROOM_LAYOUT.map((spot, index) => ({
            id: `opt-${index + 1}`,
            value: spot.who,
            hotspot: roomHotspot(spot),
            audioUrl: wordAudio(spot.who),
            correct: spot.who === target,
        })),
        feedback: feedback(`The ${target}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const MEMORY_ROUNDS: Thing[][] = [
    ['basketball', 'football', 'book', 'toy'],
    ['chair', 'table', 'bag', 'pencil'],
    ['cup', 'hat', 'book', 'toy'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story: My Things', zh: '看故事' },
        description: { en: 'This is my book. I like to read!', zh: '小熊介绍自己的东西' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 10 things', zh: '认识 10 样东西' },
        stages: [cardsStage('stage-1', wordAudio, { en: 'Tap a card and listen', zh: '点卡片, 听一听' })],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the book?', zh: '听问题, 找东西' },
        stages: THINGS.map((thing, index) => findStage(`stage-${index + 1}`, thing)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: "It's a book.", zh: "看图选句子: It's a book." },
        stages: SAY_ROUNDS.map((thing, index) => sayStage(`stage-${index + 1}`, thing)),
    },
    {
        title: { en: "Little Bear's Room", zh: '找一找' },
        description: { en: 'Find the things in the room', zh: '在小熊的房间里找东西' },
        stages: SPOT_ORDER.map((thing, index) => spotStage(`stage-${index + 1}`, thing)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((things, index) => ({
            id: `stage-${index + 1}`,
            type: 'memory-match' as const,
            prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
            options: things.map((thing, i) => ({ id: `opt-${i + 1}`, value: thing, image: card(thing), audioUrl: wordAudio(thing), correct: true })),
            feedback: feedback('Great job!', '太棒了!'),
        })),
    },
    {
        title: { en: 'Show and Tell', zh: '说说我的东西' },
        description: { en: 'Find your own things and say "This is my ..."', zh: '找出自己的东西, 学小熊说一说' },
        stages: [
            cardsStage('stage-1', (thing) => `${AUDIO}/my-${thing}.mp3`, {
                en: 'Tap a card, then show your own and say "This is my ..."',
                zh: '点卡片听小熊说, 再拿出自己的东西说 "This is my ..."',
            }),
        ],
    },
]

/** 原来的 2 课被这 7 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前两课上 */
export const thingsLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-things-${index + 1}`,
    level: 'S1',
    theme: 'Things',
    title: plan.title,
    description: plan.description,
    targetWords: [...THINGS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
    },
}))
