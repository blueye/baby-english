import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import delivery from '../delivery.json'

/**
 * S1-Delivery Theme Lessons
 * =========================
 * 交通主题，故事书 Happy Delivery Unit 1-2：目标词 deliver, bus, train, rocket, motorcycle, comb，
 * 重点句型 "I am going on a delivery." / "I am taking a bus." / "I am taking a train."。
 * Lesson 1: 看故事 —— 小熊给狮子送梳子，坐公交车、火车、摩托车和火箭
 * Lesson 2: 认一认 —— 6 个目标词的单词卡
 * Lesson 3: 听一听 —— 听单词找图，再听句子找图
 * Lesson 4: 说一说 —— 看小熊坐什么，选出小熊说的句子
 * Lesson 5: 翻一翻 —— 翻牌配对，两轮
 * Lesson 6: 复习 —— 课后作业：复习当天的单词和句子
 *
 * 台词在 delivery.json；图片由 `node tools/generate_cards.cjs delivery` 渲染，
 * 音频由 `python3 tools/generate_theme_audio.py delivery` 生成，故事动画在 src/components/story/deliveryScenes.tsx。
 */

const AUDIO = '/audio/s1/delivery'
const IMAGE = '/images/delivery'

const card = (name: string) => `${IMAGE}/${name}.svg`
const audio = (name: string) => `${AUDIO}/${name}.mp3`
const zhOf = (word: string) => (delivery.zh as Record<string, string>)[word]

type Scene = (typeof delivery.scenes)[number]
const SCENE = Object.fromEntries(delivery.scenes.map((scene) => [scene.id, scene])) as Record<string, Scene>
/** 小熊自己说的句子：出发送货和四种交通工具 */
const RIDES = ['deliver', 'bus', 'train', 'motorcycle', 'rocket'].map((id) => SCENE[id])

function feedback(en: string, zh: string): Feedback {
    return {
        correct: { message: { en, zh }, audioUrl: '/audio/feedback/correct.mp3' },
        incorrect: { message: { en: 'Try again!', zh: '再试一次!' }, audioUrl: '/audio/feedback/try-again.mp3' },
    }
}

function storyStage(id: string, prompt: BilingualText): LessonStage {
    return {
        id,
        type: 'story',
        prompt,
        scenes: delivery.scenes.map((scene) => ({
            id: `delivery-${scene.id}`,
            word: scene.id,
            text: { en: `${scene.cue.en} ${scene.answer.en}`, zh: scene.cue.zh + scene.answer.zh },
            audioUrl: audio(`story-${scene.id}`),
            image: card(scene.id),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

const wordCard = (word: string) => ({ value: word, image: card(word), audioUrl: audio(`word-${word}`) })

function flashStage(id: string, prompt: BilingualText, cards: Array<Pick<LessonOption, 'value' | 'image' | 'audioUrl'>>, rowOf = 3): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt,
        options: cards.map((option, index) => ({ id: `opt-${index + 1}`, ...option, correct: true })),
        rowOf,
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 听录音从三张图里找；卡片下的字会泄露答案，所以不显示 */
function findStage(id: string, target: string, others: string[], promptAudio: string, answer: BilingualText): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: 'Listen and tap the matching picture.', zh: '听录音，点出对应的图片。' },
        promptAudio,
        options: [target, ...others].map((word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            image: card(word),
            correct: word === target,
        })),
        labels: 'hide',
        feedback: feedback(answer.en, answer.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

const WORD_ROUNDS: Array<[string, string[]]> = [
    ['bus', ['train', 'comb']],
    ['train', ['rocket', 'bus']],
    ['rocket', ['motorcycle', 'train']],
    ['motorcycle', ['bus', 'rocket']],
    ['comb', ['deliver', 'motorcycle']],
    ['deliver', ['comb', 'bus']],
]

const SENTENCE_ROUNDS: Array<[string, string[]]> = [
    ['bus', ['train', 'motorcycle']],
    ['train', ['bus', 'rocket']],
    ['deliver', ['rocket', 'bus']],
]

/** 看图选小熊说的句子；选项是本幕的句子和另外两句 */
function sayStage(id: string, target: Scene, others: string[]): LessonStage {
    const options = [target, ...others.map((other) => SCENE[other])]
    return {
        id,
        type: 'animal-identification',
        prompt: delivery.sayQuestion,
        promptAudio: audio('question-say'),
        promptImage: card(target.id),
        options: options.map((scene, index) => ({
            id: `opt-${index + 1}`,
            value: scene.id,
            text: scene.answer.en,
            audioUrl: audio(`line-${scene.id}`),
            correct: scene.id === target.id,
        })),
        feedback: feedback(target.answer.en, target.answer.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

const SAY_ROUNDS: Array<[string, string[]]> = [
    ['deliver', ['bus', 'train']],
    ['bus', ['train', 'deliver']],
    ['train', ['bus', 'motorcycle']],
    ['motorcycle', ['rocket', 'bus']],
    ['rocket', ['train', 'motorcycle']],
]

function memoryStage(id: string, words: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: words.map((word, index) => ({ id: `opt-${index + 1}`, ...wordCard(word), correct: true })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

interface LessonPlan {
    title: BilingualText
    description: BilingualText
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story: Happy Delivery', zh: '看故事 · 快乐送货' },
        description: { en: 'I am going on a delivery.', zh: '小熊坐公交车、火车、摩托车和火箭, 给狮子送梳子' },
        stages: [storyStage('stage-1', { en: 'Happy Delivery · Unit 1-2', zh: '快乐送货 · 第 1-2 单元' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Bus, train, rocket, motorcycle...', zh: '认识 deliver, bus, train, rocket, motorcycle, comb' },
        stages: [flashStage('stage-1', { en: 'Tap a card. Listen and say the word.', zh: '点卡片，听一听，再说一遍。' }, delivery.words.map(wordCard))],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Listen and find the picture', zh: '听单词和句子, 找图片' },
        stages: [
            ...WORD_ROUNDS.map(([target, others], index) => findStage(`stage-${index + 1}`, target, others, audio(`word-${target}`), { en: target, zh: zhOf(target) })),
            ...SENTENCE_ROUNDS.map(([target, others], index) => findStage(`stage-${WORD_ROUNDS.length + index + 1}`, target, others, audio(`line-${target}`), SCENE[target].answer)),
        ],
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'I am taking a bus.', zh: '看小熊坐什么, 选出小熊说的话' },
        stages: SAY_ROUNDS.map(([target, others], index) => sayStage(`stage-${index + 1}`, SCENE[target], others)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: [memoryStage('stage-1', ['bus', 'train', 'rocket']), memoryStage('stage-2', ['motorcycle', 'comb', 'deliver'])],
    },
    {
        title: { en: 'Home Fun: Review', zh: '家庭活动: 复习' },
        description: { en: 'Review the words and sentences', zh: '复习今天学的单词和句子' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍故事' }),
            flashStage('stage-2', { en: 'Say the word first, then tap to check.', zh: '先让孩子看图说单词，再点卡片听一听对不对' }, delivery.words.map(wordCard)),
            flashStage(
                'stage-3',
                { en: 'Say what Little Bear says, then tap to check.', zh: '先让孩子说小熊说的句子，再点卡片听一听对不对' },
                RIDES.map((scene) => ({ value: scene.answer.en, image: card(scene.id), audioUrl: audio(`line-${scene.id}`) })),
            ),
        ],
        stickers: ['sticker-delivery-bear'],
    },
]

export const deliveryLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-delivery-${index + 1}`,
    level: 'S1',
    theme: 'Delivery',
    title: plan.title,
    description: plan.description,
    targetWords: [...delivery.words],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
