import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import picnic from '../picnic.json'

/**
 * S1-Picnic Theme Lessons
 * =======================
 * 课本 Picnic 单元 Unit 1：核心词 morning, wake，重点句型 "How's the weather in the morning? - It is sunny." / "I wake up in the morning."。
 * 课后活动让孩子说说早上还会做什么，如 "I wash my face in the morning." / "I drink milk in the morning."。
 * Lesson 1: 看故事 —— 妈妈叫小熊起床，问早上天气，洗脸，喝牛奶，天晴了去野餐
 * Lesson 2: 认一认 —— morning, wake 等单词卡点读，再跟读故事里的句子
 * Lesson 3: 听一听 —— 听句子找图
 * Lesson 4: 说一说 —— 看图回答 "How's the weather in the morning?" 和 "What do you do in the morning?"
 * Lesson 5: 翻一翻 —— 翻牌配对
 * Lesson 6: 家庭趣味活动 —— 重看故事，再听问题说说自己早上做什么
 *
 * 台词和问题在 picnic.json；图片由 `node tools/generate_cards.cjs picnic` 渲染，
 * 音频由 `python3 tools/generate_theme_audio.py picnic` 生成，故事动画在 src/components/story/picnicScenes.tsx。
 */

const AUDIO = '/audio/s1/picnic'
/** 晴天和雨天沿用玩水主题的图 */
const SHARED_CARDS: Record<string, string> = { sunny: '/images/water/sunny.svg', rainy: '/images/water/rainy.svg' }

const card = (name: string) => SHARED_CARDS[name] ?? `/images/picnic/${name}.svg`
const audio = (name: string) => `${AUDIO}/${name}.mp3`

type Scene = (typeof picnic.scenes)[number]
const SCENE = Object.fromEntries(picnic.scenes.map((scene) => [scene.id, scene])) as Record<string, Scene>
/** 早上做的三件事，"What do you do in the morning?" 的三个答案 */
const ROUTINE = ['wake', 'face', 'milk'].map((id) => SCENE[id])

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
        scenes: picnic.scenes.map((scene) => ({
            id: `picnic-${scene.id}`,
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

const WORD_CARDS = [...picnic.words, 'sunny', 'milk', 'picnic'].map((word) => ({ value: word, image: card(word), audioUrl: audio(`word-${word}`) }))

/** 每幕第二句是要会说的句子 */
const SENTENCE_CARDS = picnic.scenes
    .filter((scene) => scene.id !== 'picnic')
    .map((scene) => ({ value: scene.answer.en, image: card(scene.card), audioUrl: audio(`line-${scene.id}`) }))

/** 听句子从几张图里找；卡片下的字会泄露答案，所以不显示 */
function findStage(id: string, scene: Scene): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: 'Listen and tap the matching picture.', zh: '听录音，点出对应的图片。' },
        promptAudio: audio(`line-${scene.id}`),
        options: [scene.card, ...(scene.others ?? [])].map((name, index) => ({
            id: `opt-${index + 1}`,
            value: name,
            image: card(name),
            correct: name === scene.card,
        })),
        labels: 'hide',
        feedback: feedback(scene.answer.en, scene.answer.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

function weatherStage(id: string): LessonStage {
    const { question, options } = picnic.weather
    return {
        id,
        type: 'animal-identification',
        prompt: question,
        promptAudio: audio('question-weather'),
        promptImage: card('sunny'),
        options: options.map((option, index) => ({
            id: `opt-${index + 1}`,
            value: option.card,
            text: option.en,
            audioUrl: audio(index === 0 ? 'line-sunny' : `other-${option.card}`),
            correct: index === 0,
        })),
        feedback: feedback(options[0].en, options[0].zh),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 看图回答 "What do you do in the morning?"，三个选项总是早上做的三件事 */
function doStage(id: string, target: Scene): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: picnic.doQuestion,
        promptAudio: audio('question-do'),
        promptImage: card(target.card),
        options: ROUTINE.map((scene, index) => ({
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

function memoryStage(id: string, words: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: words.map((word, index) => ({ id: `opt-${index + 1}`, value: word, image: card(word), audioUrl: audio(`word-${word}`), correct: true })),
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
        title: { en: 'Story: A Sunny Morning', zh: '看故事 · 晴朗的早上' },
        description: { en: 'Wake up, Little Bear!', zh: '小熊起床、洗脸、喝牛奶，出门去野餐' },
        stages: [storyStage('stage-1', { en: 'Picnic · Unit 1', zh: '野餐 · 第 1 单元' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet morning and wake', zh: '认识 morning, wake，跟读句子' },
        stages: [
            flashStage('stage-1', { en: 'Tap a card. Listen and say the word.', zh: '点卡片，听一听，再说一遍。' }, WORD_CARDS, 5),
            flashStage('stage-2', { en: 'Tap a picture and say the sentence.', zh: '点图片听一听，跟读完整的句子。' }, SENTENCE_CARDS, 4),
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Listen and find the picture', zh: '听句子, 找图片' },
        stages: ['wake', 'sunny', 'face', 'milk'].map((id, index) => findStage(`stage-${index + 1}`, SCENE[id])),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: "How's the weather in the morning?", zh: '看图回答问题，选出句子' },
        stages: [weatherStage('stage-1'), ...ROUTINE.map((scene, index) => doStage(`stage-${index + 2}`, scene))],
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: [memoryStage('stage-1', ['morning', 'wake', 'sunny', 'milk'])],
    },
    {
        title: { en: 'Home Fun: My Morning', zh: '家庭活动: 我的早上' },
        description: { en: 'Watch the story again and say what you do in the morning', zh: '和孩子重看故事，再说说早上还会做什么' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍故事' }),
            flashStage(
                'stage-2',
                {
                    en: 'Tap a picture: "What do you do in the morning?" Your child answers in the pause. Then think of more things you do in the morning.',
                    zh: '点图片听问题 "What do you do in the morning?"，停顿时让孩子先说，再听示范。然后和孩子想一想早上还会做什么，用 "I ... in the morning." 说一说',
                },
                picnic.home.map((entry) => ({ value: entry.en, image: card(entry.id), audioUrl: audio(`home-${entry.id}`) })),
                4,
            ),
        ],
        stickers: ['sticker-picnic-morning'],
    },
]

export const picnicLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-picnic-${index + 1}`,
    level: 'S1',
    theme: 'Picnic',
    title: plan.title,
    description: plan.description,
    targetWords: [...picnic.words],
    unit: 1,
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
