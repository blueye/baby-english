import { Feedback, LessonConfig, LessonStage } from '@/types'
import { BODY_PARTS, BodyPart, PART_INFO, PART_SPOTS, mapHotspot } from '@/components/story/bodyThings'

/**
 * S1-Body Theme Lessons
 * =====================
 * 十二个身体部位，重点句型 "This is my nose." / "Touch your nose!"，七课各用一种玩法：
 * Lesson 1: 唱一唱 —— "Head, Shoulders, Knees and Toes"，唱到哪里小朋友就摸哪里
 * Lesson 2: 认一认 —— 12 张部位卡点读
 * Lesson 3: 点一点 —— 听 "Touch your nose!"，在全身图上点对的位置
 * Lesson 4: 说一说 —— 看圈出来的部位，选出 "This is my nose."
 * Lesson 5: 数一数 —— 两只眼睛、一个鼻子、十个脚趾，选出对的数
 * Lesson 6: 翻一翻 —— 翻牌配对
 * Lesson 7: 跟着做 —— 点卡片听口令，跟着摸一摸
 *
 * 图片由 tools/generate_body_images.cjs 渲染，音频由 tools/generate_body_audio.py 生成；
 * 儿歌动画在 src/components/story/bodyScenes.tsx，部位位置和节拍定义在 bodyThings.ts。
 */

const AUDIO = '/audio/s1/body'
const IMAGE = '/images/body'
/** 数一数的选项直接用数字主题的读音 */
const NUMBER_AUDIO = '/audio/s1/numbers'
const NUMBER_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']

const card = (part: BodyPart) => `${IMAGE}/${part}.svg`
const wordAudio = (part: BodyPart) => `${AUDIO}/word-${part}.mp3`
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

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
function pickDistractors(target: BodyPart, count: number): BodyPart[] {
    const candidates = BODY_PARTS.filter((p) => p !== target)
    const offset = (BODY_PARTS.indexOf(target) * 3) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

/** 儿歌四幕的歌词，英文要与 tools/generate_body_audio.py 的 LINES 一致 */
const SONG: Array<{ word: string; image: BodyPart; en: string; zh: string }> = [
    { word: 'head', image: 'head', en: 'Head, shoulders, knees and toes, knees and toes.', zh: '头, 肩膀, 膝盖和脚趾, 膝盖和脚趾。' },
    { word: 'eyes', image: 'eye', en: 'Eyes and ears and mouth and nose.', zh: '眼睛, 耳朵, 嘴巴和鼻子。' },
    { word: 'arms', image: 'arm', en: 'Arms and legs and hands and feet.', zh: '手臂, 腿, 手和脚。' },
    { word: 'toes', image: 'toe', en: 'Head, shoulders, knees and toes, knees and toes!', zh: '头, 肩膀, 膝盖和脚趾, 膝盖和脚趾!' },
]

function songStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Head, Shoulders, Knees and Toes', zh: '儿歌: Head, Shoulders, Knees and Toes' },
        scenes: SONG.map(({ word, image, en, zh }, i) => ({
            id: `body-song-${i + 1}`,
            word,
            text: { en, zh },
            audioUrl: `${AUDIO}/song-${i + 1}.mp3`,
            image: card(image),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 脚趾在全身图上太小，不放进点一点 */
const TAP_ROUNDS: BodyPart[] = ['nose', 'hand', 'ear', 'knee', 'head', 'foot', 'mouth', 'shoulder', 'eye', 'leg', 'arm']

function tapStage(id: string, target: BodyPart): LessonStage {
    const { zh, plural } = PART_INFO[target]
    const spots = TAP_ROUNDS.flatMap((part) => PART_SPOTS[part].map((spot) => ({ part, spot })))
    return {
        id,
        type: 'tap-spot',
        prompt: { en: `Touch your ${plural}!`, zh: `摸摸${zh}! 在图上点一点` },
        promptAudio: `${AUDIO}/touch-${target}.mp3`,
        promptImage: `${IMAGE}/body-map.svg`,
        options: spots.map(({ part, spot }, index) => ({
            id: `opt-${index + 1}`,
            value: part,
            hotspot: mapHotspot(spot),
            audioUrl: wordAudio(part),
            correct: part === target,
        })),
        feedback: feedback(`${capitalize(target)}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SAY_ROUNDS: BodyPart[] = ['nose', 'eye', 'ear', 'mouth', 'hand', 'foot', 'knee', 'toe']

function sayStage(id: string, target: BodyPart): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: "What's this?", zh: '这是哪里?' },
        promptAudio: `${AUDIO}/what-is-this.mp3`,
        promptImage: card(target),
        options: [target, ...pickDistractors(target, 2)].map((part, index) => ({
            id: `opt-${index + 1}`,
            value: part,
            text: `This is my ${part}.`,
            audioUrl: `${AUDIO}/this-is-${part}.mp3`,
            correct: part === target,
        })),
        feedback: feedback(`This is my ${target}.`, `对了, 这是我的${PART_INFO[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 数一数的部位，与 tools/body-cards.tsx 的 COUNTED 一致；measure 是中文量词 */
const COUNT_ROUNDS: Array<{ part: BodyPart; measure: string; options: number[] }> = [
    { part: 'eye', measure: '只', options: [2, 1, 3] },
    { part: 'nose', measure: '个', options: [1, 2, 3] },
    { part: 'hand', measure: '只', options: [2, 3, 1] },
    { part: 'ear', measure: '只', options: [2, 1, 3] },
    { part: 'mouth', measure: '张', options: [1, 3, 2] },
    { part: 'toe', measure: '个', options: [10, 5, 2] },
]
const ZH_NUMBERS = ['一', '两', '三', '四', '五', '六', '七', '八', '九', '十']

function countStage(id: string, { part, measure, options }: (typeof COUNT_ROUNDS)[number]): LessonStage {
    const { zh, plural, count } = PART_INFO[part]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: `How many ${plural}?`, zh: `数一数, 有几${measure}${zh}?` },
        promptAudio: `${AUDIO}/how-many-${part}.mp3`,
        promptImage: `${IMAGE}/count-${part}.svg`,
        options: options.map((n, index) => ({
            id: `opt-${index + 1}`,
            value: `${n}`,
            text: `${n}`,
            audioUrl: `${NUMBER_AUDIO}/word-${NUMBER_WORDS[n - 1]}.mp3`,
            correct: n === count,
        })),
        feedback: feedback(`${capitalize(NUMBER_WORDS[count - 1])} ${plural}!`, `${ZH_NUMBERS[count - 1]}${measure}${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对，三轮按从头到脚的顺序覆盖全部部位 */
const MEMORY_ROUNDS: BodyPart[][] = [
    ['head', 'eye', 'ear', 'nose'],
    ['mouth', 'shoulder', 'arm', 'hand'],
    ['knee', 'leg', 'foot', 'toe'],
]

function cardsStage(id: string, audioOf: (part: BodyPart) => string, prompt: { en: string; zh: string }): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt,
        options: BODY_PARTS.map((part, index) => ({
            id: `opt-${index + 1}`,
            value: part,
            image: card(part),
            audioUrl: audioOf(part),
            correct: true,
        })),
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
        title: { en: 'Song: Head, Shoulders', zh: '唱一唱' },
        description: { en: 'Head, shoulders, knees and toes!', zh: '边唱边摸: 头, 肩膀, 膝盖和脚趾' },
        stages: [songStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 12 body words', zh: '认识 12 个身体部位' },
        stages: [cardsStage('stage-1', wordAudio, { en: 'Tap a card and listen', zh: '点卡片, 听一听' })],
    },
    {
        title: { en: 'Touch and Find', zh: '点一点' },
        description: { en: 'Touch your nose!', zh: '听口令, 在小朋友身上点对的位置' },
        stages: TAP_ROUNDS.map((part, index) => tapStage(`stage-${index + 1}`, part)),
        stickers: ['sticker-head'],
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'This is my nose.', zh: '看图选句子: This is my nose.' },
        stages: SAY_ROUNDS.map((part, index) => sayStage(`stage-${index + 1}`, part)),
        stickers: ['sticker-nose'],
    },
    {
        title: { en: 'How Many?', zh: '数一数' },
        description: { en: 'Two eyes, one nose, ten toes', zh: '两只眼睛, 一个鼻子, 十个脚趾' },
        stages: COUNT_ROUNDS.map((round, index) => countStage(`stage-${index + 1}`, round)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((parts, index) => ({
            id: `stage-${index + 1}`,
            type: 'memory-match' as const,
            prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
            options: parts.map((part, i) => ({ id: `opt-${i + 1}`, value: part, image: card(part), audioUrl: wordAudio(part), correct: true })),
            feedback: feedback('Great job!', '太棒了!'),
        })),
        stickers: ['sticker-hand'],
    },
    {
        title: { en: 'Touch It!', zh: '跟着做' },
        description: { en: 'Listen and touch with your family', zh: '听口令, 和家人一起摸一摸' },
        stages: [cardsStage('stage-1', (part) => `${AUDIO}/touch-${part}.mp3`, { en: 'Tap a card and touch it!', zh: '点卡片听口令, 跟着摸一摸' })],
        stickers: ['sticker-foot'],
    },
]

/** 原来的 4 课被这 7 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前四课上 */
export const bodyLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-body-${index + 1}`,
    level: 'S1',
    theme: 'Body',
    title: plan.title,
    description: plan.description,
    targetWords: [...BODY_PARTS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
