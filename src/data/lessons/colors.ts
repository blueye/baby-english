import { Feedback, LessonConfig, LessonStage } from '@/types'
import { COLORS, COLOR_HEX, COLOR_THINGS, ColorName, ITEM_KINDS } from '@/components/story/colorThings'

/**
 * S1-Colors Theme Lessons
 * =======================
 * 十种颜色，重点句型 "What color is it?" / "It's red."，七课各用一种玩法：
 * Lesson 1: 看故事 —— 小熊画画，一幕一种颜色，颜色从左往右刷上去，"It's red! A red apple!"
 * Lesson 2: 认一认 —— 10 张颜料卡点读
 * Lesson 3: 听一听 —— 听 "Which one is red?" 找颜色
 * Lesson 4: 说一说 —— 看东西，从三句里选出 "It's red."
 * Lesson 5: 涂一涂 —— 听 "Paint the apple red!"，选对颜料罐，图片刷上颜色
 * Lesson 6: 找一找 —— 一堆气球、小汽车、花、蜡笔里找出所有红色的
 * Lesson 7: 翻一翻 —— 颜料和同色的东西配对
 *
 * 图片由 tools/generate_colors_images.cjs 渲染，音频由 tools/generate_colors_audio.py 生成；
 * 故事每幕的动画在 src/components/story/paintScenes.tsx，颜色和东西定义在 colorThings.ts。
 */

const AUDIO = '/audio/s1/colors'
const IMAGE = '/images/colors'

const splat = (color: ColorName) => `${IMAGE}/${color}.svg`
const wordAudio = (color: ColorName) => `${AUDIO}/word-${color}.mp3`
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

/** "It's red! A red apple!"，英文要与 tools/generate_colors_audio.py 的 answer_line 一致 */
function answerLine(color: ColorName): { en: string; zh: string } {
    const { en: thing, zh: thingZh } = COLOR_THINGS[color]
    const { zh } = COLOR_HEX[color]
    // grapes 是复数，不加 a
    const noun = thing === 'grapes' ? `${color} ${thing}` : `a ${color} ${thing}`
    return { en: `It's ${color}! ${capitalize(noun)}!`, zh: `是${zh}! ${zh}的${thingZh}!` }
}

/** 轮转起点让每关拿到不同的干扰项组合 */
function pickDistractors(target: ColorName, count: number): ColorName[] {
    const candidates = COLORS.filter((c) => c !== target)
    const offset = (COLORS.indexOf(target) * 2) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Little Bear Paints', zh: '小熊画画' },
        scenes: COLORS.map((color) => {
            const line = answerLine(color)
            return {
                id: `paint-${color}`,
                word: color,
                text: { en: `What color is it? ${line.en}`, zh: `这是什么颜色? ${line.zh}` },
                audioUrl: `${AUDIO}/story-${color}.mp3`,
                image: splat(color),
            }
        }),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: ColorName): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Which one is ${target}?`, zh: `哪个是${COLOR_HEX[target].zh}?` },
        promptAudio: `${AUDIO}/which-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((color, index) => ({
            id: `opt-${index + 1}`,
            value: color,
            image: splat(color),
            correct: color === target,
        })),
        feedback: feedback(`${capitalize(target)}!`, `${COLOR_HEX[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SAY_ROUNDS: ColorName[] = ['red', 'yellow', 'blue', 'green', 'purple', 'orange', 'pink', 'black']

function sayStage(id: string, target: ColorName): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'What color is it?', zh: '这是什么颜色?' },
        promptAudio: `${AUDIO}/what-color.mp3`,
        promptImage: `${IMAGE}/obj-${target}.svg`,
        options: [target, ...pickDistractors(target, 2)].map((color, index) => ({
            id: `opt-${index + 1}`,
            value: color,
            text: `It's ${color}.`,
            audioUrl: `${AUDIO}/its-${color}.mp3`,
            correct: color === target,
        })),
        feedback: feedback(`It's ${target}.`, `对了, 是${COLOR_HEX[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 白色的东西没上色时和画好后差别太小，不放进涂一涂 */
const PAINT_ROUNDS: ColorName[] = ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'black']

function paintStage(id: string, target: ColorName): LessonStage {
    const { en: thing, zh: thingZh } = COLOR_THINGS[target]
    return {
        id,
        type: 'paint',
        prompt: { en: `Paint the ${thing} ${target}!`, zh: `把${thingZh}涂成${COLOR_HEX[target].zh}!` },
        promptAudio: `${AUDIO}/paint-${target}.mp3`,
        promptImage: `${IMAGE}/blank-${target}.svg`,
        revealImage: `${IMAGE}/obj-${target}.svg`,
        options: [target, ...pickDistractors(target, 3)].map((color, index) => ({
            id: `opt-${index + 1}`,
            value: color,
            image: `${IMAGE}/pot-${color}.svg`,
            correct: color === target,
        })),
        finale: { text: answerLine(target), audioUrl: `${AUDIO}/line-${target}.mp3` },
        feedback: feedback('Great job!', '太棒了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

const FIND_ROUNDS: ColorName[] = ['red', 'blue', 'yellow', 'green', 'pink']

/** 12 张卡：目标颜色的四种东西各一张，另外 8 张是别的颜色，种类轮流 */
function findAllStage(id: string, target: ColorName): LessonStage {
    const others = pickDistractors(target, 8)
    const tiles = [
        ...ITEM_KINDS.map((kind) => ({ kind, color: target })),
        ...others.map((color, i) => ({ kind: ITEM_KINDS[(i + 1) % ITEM_KINDS.length], color })),
    ]
    return {
        id,
        type: 'find-all',
        prompt: { en: `Find all the ${target} things!`, zh: `找出所有${COLOR_HEX[target].zh}的东西!` },
        promptAudio: `${AUDIO}/find-${target}.mp3`,
        options: tiles.map(({ kind, color }, index) => ({
            id: `opt-${index + 1}`,
            value: `${color} ${kind}`,
            image: `${IMAGE}/item-${kind}-${color}.svg`,
            audioUrl: wordAudio(color),
            correct: color === target,
        })),
        feedback: feedback(`All the ${target} things!`, `${COLOR_HEX[target].zh}的都找到了!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对：颜料配同色的东西，第三轮补齐黑、白并复习 */
const MEMORY_ROUNDS: ColorName[][] = [
    ['red', 'yellow', 'blue', 'green'],
    ['orange', 'purple', 'pink', 'brown'],
    ['black', 'white', 'red', 'blue'],
]

function memoryStage(id: string, colors: ColorName[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Match the paint and the picture', zh: '把颜料和同样颜色的东西配成一对' },
        options: colors.map((color, index) => ({
            id: `opt-${index + 1}`,
            value: color,
            image: splat(color),
            pair: { image: `${IMAGE}/obj-${color}.svg` },
            audioUrl: wordAudio(color),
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
        title: { en: 'Story: Little Bear Paints', zh: '看故事' },
        description: { en: "What color is it? It's red!", zh: '小熊画画, 一幕一种颜色' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 10 colors', zh: '认识 10 种颜色' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: COLORS.map((color, index) => ({
                    id: `opt-${index + 1}`,
                    value: color,
                    image: splat(color),
                    audioUrl: wordAudio(color),
                    correct: true,
                })),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Which one is red?', zh: '听颜色, 找颜色' },
        stages: COLORS.map((color, index) => findStage(`stage-${index + 1}`, color)),
        stickers: ['sticker-colors-1'],
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: "What color is it? It's red.", zh: '看图选句子: It\'s red.' },
        stages: SAY_ROUNDS.map((color, index) => sayStage(`stage-${index + 1}`, color)),
    },
    {
        title: { en: 'Paint It', zh: '涂一涂' },
        description: { en: 'Paint the apple red!', zh: '听指令, 选颜料, 涂颜色' },
        stages: PAINT_ROUNDS.map((color, index) => paintStage(`stage-${index + 1}`, color)),
        stickers: ['sticker-colors-2'],
    },
    {
        title: { en: 'Color Hunt', zh: '找一找' },
        description: { en: 'Find all the red things!', zh: '找出所有同一种颜色的东西' },
        stages: FIND_ROUNDS.map((color, index) => findAllStage(`stage-${index + 1}`, color)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Match the paint and the picture', zh: '颜料和同色的东西配对' },
        stages: MEMORY_ROUNDS.map((colors, index) => memoryStage(`stage-${index + 1}`, colors)),
        stickers: ['sticker-colors-complete'],
    },
]

/** 原来的 3 课被这 7 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前三课上 */
export const colorsLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-colors-${index + 1}`,
    level: 'S1',
    theme: 'Colors',
    title: plan.title,
    description: plan.description,
    targetWords: [...COLORS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
