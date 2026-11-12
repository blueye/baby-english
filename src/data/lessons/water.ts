import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { FISH_LINE, POOL_LINE, STORY, SWIMMERS, SWIM_LINE, Swimmer, WORDS, WORD_ZH, Word, canLine, canQuestion } from '@/components/story/waterThings'

/**
 * S1-Water Theme Lessons
 * ======================
 * 同步课本 Playing in the Water 单元。
 * Unit 1：核心词 pool, swim，重点句型 "It is a pool." / "I can swim." / "Fish can swim."。
 * Lesson 1: 看故事 —— 小熊在家看小鱼游，妈妈带他去游泳池，小熊套着游泳圈下水，说自己也会游泳
 * Lesson 2: 认一认 —— pool, swim 单词卡点读
 * Lesson 3: 听一听 —— 听 "Where is the pool?" 从几个地方里找游泳池，再听三句重点句找图
 * Lesson 4: 说一说 —— 看图，从三句重点句里选出对的一句
 * Lesson 5: 谁会游泳 —— 听 "Can a duck swim?"，选 "A duck can swim." 还是 "A duck can't swim."
 * Lesson 6: 翻一翻 —— 翻牌配对，两轮，第二轮是会游泳的小熊、小鱼、鸭子和小狗
 * Lesson 7: 家庭趣味活动 —— 重看故事，跟着说重点句，再玩课后活动里的 "Can a lion swim?" 问答
 *
 * 图片由 tools/generate_water_images.cjs 渲染，音频由 tools/generate_water_audio.py 生成；
 * 故事每幕的动画在 src/components/story/playingInTheWaterScenes.tsx。
 * 后面的 Unit 接着往 PLANS 后面加课，已有课程的 id 不变。
 */

const AUDIO = '/audio/s1/water'
const IMAGE = '/images/water'

const card = (name: string) => `${IMAGE}/${name}.svg`
const animalImage = (animal: Swimmer) => `/images/${SWIMMERS[animal].source}/${animal}.svg`

/** 三句重点句各配一张图 */
type Key = 'pool' | 'swim' | 'fish'

const KEYS: Record<Key, { label: string; sentence: string; sentenceAudio: string }> = {
    pool: { label: 'pool', sentence: POOL_LINE, sentenceAudio: `${AUDIO}/it-is-pool.mp3` },
    swim: { label: 'swim', sentence: SWIM_LINE, sentenceAudio: `${AUDIO}/i-can-swim.mp3` },
    fish: { label: 'fish', sentence: FISH_LINE, sentenceAudio: `${AUDIO}/fish-can-swim.mp3` },
}

const wordAudio = (word: Word) => `${AUDIO}/word-${word}.mp3`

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

function storyStage(id: string, prompt: BilingualText): LessonStage {
    return {
        id,
        type: 'story',
        prompt,
        scenes: STORY.map((page) => ({
            id: `water-${page.id}`,
            word: page.word,
            text: { en: page.lines.map((line) => line.en).join(' '), zh: page.zh },
            audioUrl: `${AUDIO}/story-${page.id}.mp3`,
            image: card(page.card),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function wordCards(): LessonOption[] {
    return WORDS.map((word, index) => ({
        id: `opt-${index + 1}`,
        value: word,
        image: card(word),
        audioUrl: wordAudio(word),
        correct: true,
    }))
}

/** 游泳池和学过的市场、厨房、卧室放在一起，都是地方 */
const PLACES: Record<string, string> = {
    pool: card('pool'),
    market: '/images/market/market.svg',
    kitchen: '/images/house/kitchen.svg',
    bedroom: '/images/house/bedroom.svg',
}

function findPoolStage(id: string, prompt: BilingualText, promptAudio: string, others: string[]): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt,
        promptAudio,
        options: ['pool', ...others].map((place, index) => ({
            id: `opt-${index + 1}`,
            value: place,
            image: PLACES[place],
            correct: place === 'pool',
        })),
        feedback: feedback(POOL_LINE, '这是游泳池!'),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 听重点句找图；三张图都在水里，要听清是 "I" 还是 "Fish"，卡片下的字会泄露答案，所以不显示 */
function findSentenceStage(id: string, target: 'swim' | 'fish', zh: string): LessonStage {
    const { sentence, sentenceAudio } = KEYS[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: sentence, zh },
        promptAudio: sentenceAudio,
        options: (['swim', 'fish', 'pool'] as Key[]).map((key, index) => ({
            id: `opt-${index + 1}`,
            value: key,
            image: card(key),
            correct: key === target,
        })),
        labels: 'hide',
        feedback: feedback(sentence, '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

const QUESTIONS = {
    pool: { en: "What's this?", zh: '这是什么?', audio: 'what-is-this' },
    swim: { en: 'What does Little Bear say?', zh: '小熊说什么?', audio: 'what-does-bear-say' },
    fish: { en: 'What can fish do?', zh: '小鱼会做什么?', audio: 'what-can-fish-do' },
}

/** 看图选句子，三个选项总是三句重点句 */
function sayStage(id: string, target: Key): LessonStage {
    const question = QUESTIONS[target]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: question.en, zh: question.zh },
        promptAudio: `${AUDIO}/${question.audio}.mp3`,
        promptImage: card(target),
        options: (Object.keys(KEYS) as Key[]).map((key, index) => ({
            id: `opt-${index + 1}`,
            value: key,
            text: KEYS[key].sentence,
            audioUrl: KEYS[key].sentenceAudio,
            correct: key === target,
        })),
        feedback: feedback(KEYS[target].sentence, '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 看动物在陆地上的图，听 "Can a duck swim?"，在会和不会两句里选；图上不画水，免得泄露答案 */
function canStage(id: string, animal: Swimmer): LessonStage {
    const { zh, can } = SWIMMERS[animal]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: canQuestion(animal), zh: `${zh}会游泳吗?` },
        promptAudio: `${AUDIO}/can-${animal}.mp3`,
        promptImage: animalImage(animal),
        options: [true, false].map((yes, index) => ({
            id: `opt-${index + 1}`,
            value: yes ? 'can' : 'cant',
            text: canLine(animal, yes),
            audioUrl: `${AUDIO}/${animal}-${yes ? 'can' : 'cant'}.mp3`,
            correct: yes === can,
        })),
        feedback: feedback(canLine(animal, can), can ? `对了, ${zh}会游泳!` : `对了, ${zh}不会游泳!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const CAN_ORDER: Swimmer[] = ['duck', 'chicken', 'dog', 'giraffe', 'fish']

/** 第二轮的卡片：都在水里游，翻开时说 "... can swim." */
const SWIM_PAIRS = [
    { value: 'swim', image: card('swim'), audioUrl: KEYS.swim.sentenceAudio },
    { value: 'fish', image: card('fish'), audioUrl: KEYS.fish.sentenceAudio },
    { value: 'duck', image: card('duck-swim'), audioUrl: `${AUDIO}/duck-can.mp3` },
    { value: 'dog', image: card('dog-swim'), audioUrl: `${AUDIO}/dog-can.mp3` },
]

function memoryStage(id: string, options: Array<Omit<LessonOption, 'id' | 'correct'>>): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: options.map((option, index) => ({ id: `opt-${index + 1}`, ...option, correct: true })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 课后活动问到的动物：狮子是活动单上的例子，其实会游泳，只是不爱下水 */
const ASK_ORDER: Swimmer[] = ['lion', 'dog', 'duck', 'chicken', 'elephant', 'giraffe']

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const UNIT1: LessonPlan[] = [
    {
        title: { en: 'Story: Playing in the Water', zh: '看故事' },
        description: { en: 'I can swim!', zh: '和小熊一起去游泳池' },
        stages: [storyStage('stage-1', { en: 'Playing in the Water', zh: '故事: 玩水' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet pool and swim', zh: '认识 pool, swim' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: wordCards(),
                rowOf: 2,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the pool?', zh: '听一听, 找图片' },
        stages: [
            findPoolStage('stage-1', { en: 'Where is the pool?', zh: `${WORD_ZH.pool}在哪里?` }, `${AUDIO}/where-pool.mp3`, ['market', 'kitchen']),
            findSentenceStage('stage-2', 'swim', '我会游泳。'),
            findSentenceStage('stage-3', 'fish', '小鱼会游泳。'),
            findPoolStage('stage-4', { en: POOL_LINE, zh: '这是游泳池。' }, KEYS.pool.sentenceAudio, ['bedroom', 'market']),
        ],
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'I can swim.', zh: '看图选句子' },
        stages: (['pool', 'swim', 'fish'] as Key[]).map((key, index) => sayStage(`stage-${index + 1}`, key)),
    },
    {
        title: { en: 'Who Can Swim?', zh: '谁会游泳' },
        description: { en: 'Can a duck swim?', zh: '听问题, 选会还是不会' },
        stages: CAN_ORDER.map((animal, index) => canStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: [
            memoryStage('stage-1', [...WORDS.map((word) => ({ value: word, image: card(word), audioUrl: wordAudio(word) })), { value: 'fish', image: card('fish'), audioUrl: '/audio/s1/pet/word-fish.mp3' }]),
            memoryStage('stage-2', SWIM_PAIRS),
        ],
    },
    {
        title: { en: 'Home Fun: Can a Lion Swim?', zh: '家庭活动: 狮子会游泳吗' },
        description: { en: 'Watch the story again and ask "Can a lion swim?"', zh: '和孩子重看故事, 说重点句, 再玩 "Can a lion swim?" 问答' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍故事' }),
            {
                id: 'stage-2',
                type: 'flash-cards',
                prompt: {
                    en: 'Tap a card, listen and say it together.',
                    zh: '点卡片听小熊说, 和孩子一起跟着说一说',
                },
                options: (['pool', 'swim', 'fish'] as Key[]).map((key, index) => ({
                    id: `opt-${index + 1}`,
                    value: KEYS[key].sentence,
                    image: card(key),
                    audioUrl: KEYS[key].sentenceAudio,
                    correct: true,
                })),
                rowOf: 3,
                feedback: feedback('Great job!', '太棒了!'),
            },
            {
                id: 'stage-3',
                type: 'flash-cards',
                prompt: {
                    en: 'Ask "Can a lion swim?". Your child answers "A lion can swim." or "A lion can\'t swim."',
                    zh: '问孩子 "Can a lion swim?", 让孩子答 "A lion can swim." 或 "A lion can\'t swim."。点卡片听示范, 问完会停一下给孩子回答。狮子其实会游泳, 只是不爱下水',
                },
                options: ASK_ORDER.map((animal, index) => ({
                    id: `opt-${index + 1}`,
                    value: animal,
                    image: animalImage(animal),
                    audioUrl: `${AUDIO}/ask-${animal}.mp3`,
                    correct: true,
                })),
                rowOf: 3,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-water-swim'],
    },
]

const PLANS: LessonPlan[] = [...UNIT1]

export const waterLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-water-${index + 1}`,
    level: 'S1',
    theme: 'Water',
    title: plan.title,
    description: plan.description,
    targetWords: [...WORDS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
