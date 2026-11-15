import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { COLOR_HEX, ColorName } from '@/components/story/colorThings'
import {
    BACK_LINE,
    COLOR_WORDS,
    DINO_BOXES,
    DINO_IN_CARD,
    DinoPart,
    PART_WORDS,
    PART_ZH,
    PartWord,
    STORY,
    STORY_DINO,
    TAIL_LINE,
    WINGS_LINE,
    colorLine,
} from '@/components/story/playColorsThings'

/**
 * S1-PlayColors Theme Lessons
 * ===========================
 * 同步课本 Let's Play With Colors 单元。
 * Unit 1-2：核心词 red, yellow, white, blue, tail, wings, back，重点句型 "The dinosaur has a tail." / "My back is white." / "The wings are yellow."。
 * Lesson 1: 看故事 —— 小熊给画纸上的白恐龙涂颜色，恐龙活了过来，说自己的背是白的
 * Lesson 2: 认一认 —— 四种颜色和 tail, wings, back 单词卡点读
 * Lesson 3: 听一听 —— 听 "Where is the tail?" 在恐龙身上点，再听三句重点句找图
 * Lesson 4: 说一说 —— 看图从三句重点句里选，再看换了颜色的恐龙选 "The wings are blue."
 * Lesson 5: 哪只恐龙 —— 听 "My back is white."，从只差一块颜色的三只恐龙里找
 * Lesson 6: 涂一涂 —— 听 "Paint the tail red!"，选颜料给两只恐龙一块块涂上颜色
 * Lesson 7: 翻一翻 —— 翻牌配对，第二轮是颜料配同色的部位
 * Lesson 8: 家庭活动 —— 按课后作业复习今天的单词和句子：重看故事、跟着说重点句、读单词
 *
 * 图片由 tools/generate_playcolors_images.cjs 渲染，音频由 tools/generate_playcolors_audio.py 生成；
 * 颜色词的颜料图和读音沿用颜色主题。故事每幕的动画在 src/components/story/letsPlayWithColorsScenes.tsx。
 * 后面的 Unit 接着往 PLANS 后面加课，已有课程的 id 不变。
 */

const AUDIO = '/audio/s1/playcolors'
const IMAGE = '/images/playcolors'
const COLORS_AUDIO = '/audio/s1/colors'
const COLORS_IMAGE = '/images/colors'

const card = (name: string) => `${IMAGE}/${name}.svg`
const wordAudio = (part: PartWord) => `${AUDIO}/word-${part}.mp3`
const lineAudio = (part: PartWord, color: ColorName) => `${AUDIO}/${part}-${color}.mp3`
/** 故事里的恐龙只把这一块换个颜色；和故事里一样时就是 dino.svg */
const variant = (part: PartWord, color: ColorName) => (color === STORY_DINO[part] ? card('dino') : card(`dino-${part}-${color}`))

function lineZh(part: PartWord, color: ColorName): string {
    return part === 'back' ? `我的背是${COLOR_HEX[color].zh}的。` : `${PART_ZH[part]}是${COLOR_HEX[color].zh}的。`
}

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

/** 三句重点句各配一张只突出这一块的单词卡 */
const KEYS: Record<PartWord, { sentence: string; audio: string; zh: string }> = {
    tail: { sentence: TAIL_LINE, audio: `${AUDIO}/has-tail.mp3`, zh: '恐龙有一条尾巴。' },
    back: { sentence: BACK_LINE, audio: lineAudio('back', 'white'), zh: '我的背是白色的。' },
    wings: { sentence: WINGS_LINE, audio: lineAudio('wings', 'yellow'), zh: '翅膀是黄色的。' },
}

function storyStage(id: string, prompt: BilingualText): LessonStage {
    return {
        id,
        type: 'story',
        prompt,
        scenes: STORY.map((page) => ({
            id: `playcolors-${page.id}`,
            word: page.word,
            text: { en: page.lines.map((line) => line.en).join(' '), zh: page.zh },
            audioUrl: `${AUDIO}/story-${page.id}.mp3`,
            image: card(page.card),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function colorCards(): LessonOption[] {
    return COLOR_WORDS.map((color, index) => ({
        id: `opt-${index + 1}`,
        value: color,
        image: `${COLORS_IMAGE}/${color}.svg`,
        audioUrl: `${COLORS_AUDIO}/word-${color}.mp3`,
        correct: true,
    }))
}

function partCards(offset = 0): LessonOption[] {
    return PART_WORDS.map((part, index) => ({
        id: `opt-${offset + index + 1}`,
        value: part,
        image: card(part),
        audioUrl: wordAudio(part),
        correct: true,
    }))
}

function flashStage(id: string, prompt: BilingualText, options: LessonOption[], rowOf: number): LessonStage {
    return { id, type: 'flash-cards', prompt, options, rowOf, feedback: feedback('Great job!', '太棒了!') }
}

/** 点击区域是内切椭圆，四周放宽一点，尾巴尖这类斜出去的地方也能点到 */
const SPOT_PAD = 14

/** 某一块在 dino.svg 上的点击区域，按图片宽高的百分比 */
function hotspot(part: DinoPart) {
    const [x0, y0, x1, y1] = DINO_BOXES[part].map((v, i) => v + (i < 2 ? -SPOT_PAD : SPOT_PAD))
    const { x, y, s } = DINO_IN_CARD
    return { x: ((x + x0 * s) / 400) * 100, y: ((y + y0 * s) / 300) * 100, w: (((x1 - x0) * s) / 400) * 100, h: (((y1 - y0) * s) / 300) * 100 }
}

/** 后背的区域和翅膀根部重叠，后背排在前面，重叠处算翅膀 */
const SPOT_ORDER: PartWord[] = ['back', 'tail', 'wings']

/** 在故事里画好的恐龙身上点出说到的部位；点对了读这一块的重点句 */
function tapStage(id: string, target: PartWord): LessonStage {
    return {
        id,
        type: 'tap-spot',
        prompt: { en: `Where ${target === 'wings' ? 'are' : 'is'} the ${target}?`, zh: `${PART_ZH[target]}在哪里? 在恐龙身上点一点` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        promptImage: card('dino'),
        options: SPOT_ORDER.map((part, index) => ({
            id: `opt-${index + 1}`,
            value: part,
            hotspot: hotspot(part),
            audioUrl: KEYS[part].audio,
            correct: part === target,
        })),
        feedback: feedback(KEYS[target].sentence, KEYS[target].zh),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 听重点句找单词卡；卡片下的字会泄露答案，所以不显示 */
function findSentenceStage(id: string, target: PartWord): LessonStage {
    const { sentence, audio, zh } = KEYS[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: sentence, zh },
        promptAudio: audio,
        options: PART_WORDS.map((part, index) => ({
            id: `opt-${index + 1}`,
            value: part,
            image: card(part),
            correct: part === target,
        })),
        labels: 'hide',
        feedback: feedback(sentence, '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

const QUESTIONS: Record<PartWord, { en: string; zh: string; audio: string }> = {
    tail: { en: 'What does the dinosaur have?', zh: '恐龙有什么?', audio: 'what-have' },
    wings: { en: 'What color are the wings?', zh: '翅膀是什么颜色?', audio: 'what-color-wings' },
    back: { en: 'What does the dinosaur say?', zh: '恐龙说什么? 看看它的背', audio: 'what-dino-say' },
}

/** 看单词卡选句子，三个选项总是三句重点句 */
function sayStage(id: string, target: PartWord): LessonStage {
    const question = QUESTIONS[target]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: question.en, zh: question.zh },
        promptAudio: `${AUDIO}/${question.audio}.mp3`,
        promptImage: card(target),
        options: PART_WORDS.map((part, index) => ({
            id: `opt-${index + 1}`,
            value: part,
            text: KEYS[part].sentence,
            audioUrl: KEYS[part].audio,
            correct: part === target,
        })),
        feedback: feedback(KEYS[target].sentence, '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 一块换了颜色的恐龙和两种别的颜色，"哪只恐龙"和"说颜色"共用；图片与 tools/playcolors-cards.tsx 的 VARIANTS 一致 */
type ColorRound = [PartWord, ColorName, ColorName[]]

const COLOR_QUESTIONS: Record<PartWord, { en: string; zh: string; audio: string }> = {
    tail: { en: 'What color is the tail?', zh: '尾巴是什么颜色?', audio: 'what-color-tail' },
    wings: QUESTIONS.wings,
    back: QUESTIONS.back,
}

/** 看换了颜色的恐龙，三句只差在颜色 */
function colorSayStage(id: string, [part, color, others]: ColorRound): LessonStage {
    const question = COLOR_QUESTIONS[part]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: question.en, zh: question.zh },
        promptAudio: `${AUDIO}/${question.audio}.mp3`,
        promptImage: variant(part, color),
        options: [color, ...others].map((option, index) => ({
            id: `opt-${index + 1}`,
            value: option,
            text: colorLine(part, option),
            audioUrl: lineAudio(part, option),
            correct: option === color,
        })),
        feedback: feedback(colorLine(part, color), `对了, ${lineZh(part, color)}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 听一句颜色句，从只差这一块颜色的三只恐龙里找 */
function whichStage(id: string, [part, color, others]: ColorRound): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: colorLine(part, color), zh: lineZh(part, color) },
        promptAudio: lineAudio(part, color),
        options: [color, ...others].map((option, index) => ({
            id: `opt-${index + 1}`,
            value: `${option} ${part}`,
            image: variant(part, option),
            correct: option === color,
        })),
        labels: 'hide',
        feedback: feedback(colorLine(part, color), '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

const WHICH_ROUNDS: ColorRound[] = [
    ['wings', 'yellow', ['red', 'blue']],
    ['back', 'white', ['yellow', 'red']],
    ['tail', 'red', ['yellow', 'white']],
    ['wings', 'blue', ['yellow', 'red']],
    ['back', 'yellow', ['white', 'red']],
    ['tail', 'yellow', ['red', 'white']],
]

const COLOR_SAY_ROUNDS: ColorRound[] = [
    ['wings', 'blue', ['yellow', 'red']],
    ['back', 'yellow', ['white', 'red']],
    ['tail', 'yellow', ['red', 'white']],
]

/**
 * 两只恐龙各涂三块，每次只有一块是白的要涂；与 tools/playcolors-cards.tsx 的 PAINT_ORDER、
 * tools/generate_playcolors_audio.py 的 PAINTS 一致。白色涂上去和没涂差别太小，不放进来。
 */
const PAINT_ROUNDS: Array<Array<[DinoPart, ColorName]>> = [
    [
        ['body', 'blue'],
        ['tail', 'red'],
        ['wings', 'yellow'],
    ],
    [
        ['back', 'red'],
        ['wings', 'blue'],
        ['tail', 'yellow'],
    ],
]

const POTS: ColorName[] = ['red', 'yellow', 'blue']

function paintStage(id: string, part: DinoPart, color: ColorName, before: string, after: string): LessonStage {
    const zh = COLOR_HEX[color].zh
    const finale =
        part === 'body'
            ? { text: { en: 'A blue dinosaur!', zh: '一只蓝色的恐龙!' }, audioUrl: `${AUDIO}/blue-dino.mp3` }
            : { text: { en: colorLine(part, color), zh: lineZh(part, color) }, audioUrl: lineAudio(part, color) }
    return {
        id,
        type: 'paint',
        prompt: part === 'body' ? { en: `Paint the dinosaur ${color}!`, zh: `把恐龙涂成${zh}!` } : { en: `Paint the ${part} ${color}!`, zh: `把${PART_ZH[part]}涂成${zh}!` },
        promptAudio: `${AUDIO}/paint-${part}-${color}.mp3`,
        promptImage: card(before),
        revealImage: card(after),
        options: POTS.map((pot, index) => ({
            id: `opt-${index + 1}`,
            value: pot,
            image: `${COLORS_IMAGE}/pot-${pot}.svg`,
            correct: pot === color,
        })),
        finale,
        feedback: feedback('Great job!', '太棒了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

function paintStages(): LessonStage[] {
    return PAINT_ROUNDS.flatMap((steps, n) =>
        steps.map(([part, color], k) => paintStage(`stage-${n * steps.length + k + 1}`, part, color, k === 0 ? 'blank' : `paint-${n + 1}-${k}`, `paint-${n + 1}-${k + 1}`)),
    )
}

function memoryStage(id: string, options: Array<Omit<LessonOption, 'id' | 'correct'>>): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that go together', zh: '翻开两张配成一对的卡片' },
        options: options.map((option, index) => ({ id: `opt-${index + 1}`, ...option, correct: true })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

const BLUE_DINO = { image: card('dino-blue'), audioUrl: `${AUDIO}/blue-dino.mp3` }

/** 第二轮：颜料配同色的部位，翻开时读这一块的颜色句 */
const COLOR_PAIRS: Array<Omit<LessonOption, 'id' | 'correct'>> = [
    ...PART_WORDS.map((part) => {
        const color = STORY_DINO[part]
        return { value: color, image: `${COLORS_IMAGE}/${color}.svg`, pair: { image: card(part), text: part }, audioUrl: lineAudio(part, color) }
    }),
    { value: 'blue', image: `${COLORS_IMAGE}/blue.svg`, pair: { image: BLUE_DINO.image, text: 'dinosaur' }, audioUrl: BLUE_DINO.audioUrl },
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const UNIT1_2: LessonPlan[] = [
    {
        title: { en: "Story: Let's Play With Colors", zh: '看故事' },
        description: { en: 'The dinosaur has a tail.', zh: '和小熊一起给恐龙涂颜色' },
        stages: [storyStage('stage-1', { en: "Let's Play With Colors", zh: '故事: 一起玩颜色' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the colors and tail, wings, back', zh: '认识四种颜色和 tail, wings, back' },
        stages: [
            flashStage('stage-1', { en: 'Tap a color and listen', zh: '点颜色, 听一听' }, colorCards(), 4),
            flashStage('stage-2', { en: 'Tap a card and listen', zh: '点卡片, 听一听' }, partCards(), 3),
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the tail?', zh: '听一听, 在恐龙身上找' },
        stages: [
            tapStage('stage-1', 'tail'),
            tapStage('stage-2', 'wings'),
            tapStage('stage-3', 'back'),
            findSentenceStage('stage-4', 'tail'),
            findSentenceStage('stage-5', 'back'),
            findSentenceStage('stage-6', 'wings'),
        ],
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'The wings are yellow.', zh: '看图选句子' },
        stages: [
            ...PART_WORDS.map((part, index) => sayStage(`stage-${index + 1}`, part)),
            ...COLOR_SAY_ROUNDS.map((round, index) => colorSayStage(`stage-${PART_WORDS.length + index + 1}`, round)),
        ],
    },
    {
        title: { en: 'Which Dinosaur?', zh: '哪只恐龙' },
        description: { en: 'My back is white.', zh: '听句子, 找颜色对的恐龙' },
        stages: WHICH_ROUNDS.map((round, index) => whichStage(`stage-${index + 1}`, round)),
    },
    {
        title: { en: 'Paint the Dinosaur', zh: '涂一涂' },
        description: { en: 'Paint the tail red!', zh: '听指令, 给恐龙涂颜色' },
        stages: paintStages(),
        stickers: ['sticker-playcolors-paint'],
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: [
            memoryStage('stage-1', [...partCards().map(({ value, image, audioUrl }) => ({ value, image, audioUrl })), { value: 'dinosaur', ...BLUE_DINO }]),
            memoryStage('stage-2', COLOR_PAIRS),
        ],
    },
    {
        title: { en: 'Home Fun: Review', zh: '家庭活动: 复习' },
        description: { en: 'Watch the story again and say the words and sentences', zh: '和孩子重看故事, 复习今天学的单词和句子' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍故事' }),
            flashStage(
                'stage-2',
                { en: 'Tap a card, listen and say it together.', zh: '点卡片听一听, 和孩子一起跟着说重点句' },
                PART_WORDS.map((part, index) => ({ id: `opt-${index + 1}`, value: KEYS[part].sentence, image: card(part), audioUrl: KEYS[part].audio, correct: true })),
                3,
            ),
            flashStage('stage-3', { en: 'Review the words: tap, listen and say.', zh: '复习今天学的单词: 点一点, 听一听, 跟着说' }, [...colorCards(), ...partCards(COLOR_WORDS.length)], 4),
        ],
        stickers: ['sticker-playcolors-dino'],
    },
]

const PLANS: LessonPlan[] = [...UNIT1_2]

export const playColorsLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-playcolors-${index + 1}`,
    level: 'S1',
    theme: 'PlayColors',
    title: plan.title,
    description: plan.description,
    targetWords: [...COLOR_WORDS, ...PART_WORDS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
