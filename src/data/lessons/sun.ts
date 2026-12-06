import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import sun from '../sun.json'

/**
 * S1-Sun Theme Lessons
 * ====================
 * 课本 Good Morning, Sun 单元 Unit 1：核心词 sun, cloud，重点句型 "Good morning!" / "I can see five clouds."。
 * 课后活动是重看故事，读一读、说一说新词。
 * Lesson 1: 看故事 —— 妈妈叫醒小熊，小熊和太阳互道早上好，看见一朵云，数出五朵云
 * Lesson 2: 认一认 —— sun, cloud 等单词卡点读，再跟读故事里的句子
 * Lesson 3: 听一听 —— 听问题找太阳和云，听句子找图
 * Lesson 4: 数一数 —— 数五朵云，看图回答 "How many clouds can you see?" 和 "What do you say in the morning?"
 * Lesson 5: 翻一翻 —— 翻牌配对
 * Lesson 6: 家庭趣味活动 —— 重看故事，读单词，听 "What can you see?" 说句子
 *
 * 台词和问题在 sun.json；图片由 `node tools/generate_cards.cjs sun` 渲染，
 * 音频由 `python3 tools/generate_theme_audio.py sun` 生成，故事动画在 src/components/story/sunScenes.tsx。
 */

const AUDIO = '/audio/s1/sun'
/** 数云沿用数字主题里小熊数数的录音 */
const COUNT_AUDIO = '/audio/s1/numbers'
/** 晚上睡觉的图沿用野餐主题 */
const SHARED_CARDS: Record<string, string> = { night: '/images/picnic/sleep.svg' }

const card = (name: string) => SHARED_CARDS[name] ?? `/images/sun/${name}.svg`
const audio = (name: string) => `${AUDIO}/${name}.mp3`

const SENTENCE = Object.fromEntries(sun.sentences.map((sentence) => [sentence.id, sentence])) as Record<string, (typeof sun.sentences)[number]>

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
        scenes: sun.scenes.map((scene) => ({
            id: `sun-${scene.id}`,
            word: scene.word,
            text: { en: `${scene.cue.en} ${scene.answer.en}`, zh: scene.cue.zh + scene.answer.zh },
            audioUrl: audio(`story-${scene.id}`),
            image: card(scene.card),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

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

const wordCard = (word: string) => ({ value: word, image: card(word), audioUrl: audio(`word-${word}`) })
const WORD_CARDS = [...sun.words, 'morning'].map(wordCard)
const SENTENCE_CARDS = sun.sentences.map((sentence) => ({ value: sentence.en, image: card(sentence.card), audioUrl: audio(`line-${sentence.id}`) }))

/** 听问题或句子从几张图里找；卡片下的字会泄露答案，所以不显示 */
function findStage(id: string, promptAudio: string, answer: string, others: string[], done: BilingualText): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: 'Listen and tap the matching picture.', zh: '听录音，点出对应的图片。' },
        promptAudio,
        options: [answer, ...others].map((name, index) => ({
            id: `opt-${index + 1}`,
            value: name,
            image: card(name),
            correct: name === answer,
        })),
        labels: 'hide',
        feedback: feedback(done.en, done.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

const FIND_STAGES = [
    ...sun.find.map((entry) => (id: string) => findStage(id, audio(`question-where-${entry.id}`), entry.card, entry.others, SENTENCE[entry.id])),
    (id: string) => findStage(id, audio('line-five'), 'clouds-5', ['clouds-2', 'clouds-3'], SENTENCE.five),
    (id: string) => findStage(id, audio('line-morning'), 'morning', ['night'], SENTENCE.morning),
]

function countStage(id: string): LessonStage {
    const five = SENTENCE.five
    return {
        id,
        type: 'count-tap',
        prompt: sun.count,
        promptAudio: audio('question-count'),
        // 第 k 次点击读 options[k-1] 的音频，所以按 1..5 排列
        options: [1, 2, 3, 4, 5].map((k) => ({ id: `opt-${k}`, value: 'cloud', image: card('cloud'), audioUrl: `${COUNT_AUDIO}/count-${k}.mp3`, correct: true })),
        finale: { text: { en: five.en, zh: five.zh }, audioUrl: audio('line-five') },
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 看几朵云的图回答 "How many clouds can you see?"，三个选项总是 2、3、5 朵 */
function howManyStage(id: string, n: number): LessonStage {
    const { question, options } = sun.howMany
    const target = options.find((option) => option.n === n)!
    return {
        id,
        type: 'animal-identification',
        prompt: question,
        promptAudio: audio('question-how-many'),
        promptImage: card(`clouds-${n}`),
        options: options.map((option, index) => ({
            id: `opt-${index + 1}`,
            value: `clouds-${option.n}`,
            text: option.en,
            audioUrl: audio(option.n === 5 ? 'line-five' : `clouds-${option.n}`),
            correct: option.n === n,
        })),
        feedback: feedback(target.en, target.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

function greetStage(id: string): LessonStage {
    const { question, night } = sun.greet
    const morning = SENTENCE.morning
    return {
        id,
        type: 'animal-identification',
        prompt: question,
        promptAudio: audio('question-greet'),
        promptImage: card('morning'),
        options: [
            { id: 'opt-1', value: 'morning', text: morning.en, audioUrl: audio('line-morning'), correct: true },
            { id: 'opt-2', value: 'night', text: night.en, audioUrl: audio('other-night'), correct: false },
        ],
        feedback: feedback(morning.en, morning.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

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
        title: { en: 'Story: Good Morning, Sun', zh: '看故事 · 早上好，太阳' },
        description: { en: 'Good morning, sun!', zh: '小熊和太阳说早上好，数一数天上的云' },
        stages: [storyStage('stage-1', { en: 'Good Morning, Sun · Unit 1', zh: '早上好，太阳 · 第 1 单元' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet sun and cloud', zh: '认识 sun, cloud，跟读句子' },
        stages: [
            flashStage('stage-1', { en: 'Tap a card. Listen and say the word.', zh: '点卡片，听一听，再说一遍。' }, WORD_CARDS),
            flashStage('stage-2', { en: 'Tap a picture and say the sentence.', zh: '点图片听一听，跟读完整的句子。' }, SENTENCE_CARDS, 4),
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the sun?', zh: '听问题和句子, 找图片' },
        stages: FIND_STAGES.map((make, index) => make(`stage-${index + 1}`)),
    },
    {
        title: { en: 'Count & Say', zh: '数一数' },
        description: { en: 'I can see five clouds.', zh: '数云朵，看图选句子' },
        stages: [countStage('stage-1'), howManyStage('stage-2', 5), howManyStage('stage-3', 3), greetStage('stage-4')],
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: [memoryStage('stage-1', ['sun', 'cloud', 'moon', 'morning'])],
    },
    {
        title: { en: 'Home Fun: Read & Say', zh: '家庭活动: 读一读 说一说' },
        description: { en: 'Watch the story again and say the new words', zh: '和孩子重看故事，读新词，说说看见了什么' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch and read the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍、读一遍故事' }),
            flashStage('stage-2', { en: 'Read the new words together. Tap a card and say it.', zh: '和孩子一起读新词：点卡片听一听，再让孩子说一遍' }, sun.words.map(wordCard), 2),
            flashStage(
                'stage-3',
                {
                    en: 'Tap a picture: "What can you see?" Your child answers in the pause, then listens to the answer.',
                    zh: '点图片听问题 "What can you see?"，停顿时让孩子先说，再听示范。也可以带孩子看看窗外，用 "I can see ..." 说一说',
                },
                sun.home.map((entry) => ({ value: entry.en, image: card(entry.card), audioUrl: audio(`home-${entry.id}`) })),
            ),
        ],
        stickers: ['sticker-sun-sun'],
    },
]

export const sunLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-sun-${index + 1}`,
    level: 'S1',
    theme: 'Sun',
    title: plan.title,
    description: plan.description,
    targetWords: [...sun.words],
    unit: 1,
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
