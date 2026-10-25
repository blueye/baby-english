import { Feedback, LessonConfig, LessonStage } from '@/types'
import { FRUITS, FRUIT_INFO, Fruit, STALL_LAYOUT, stallHotspot } from '@/components/story/fruitThings'

/**
 * S1-Fruits Theme Lessons（按显示顺序）
 * =======================
 * 唱一唱: 课堂儿歌 "Are You Hungry?"（s1-fruits-5）
 * 认一认: 12 张水果卡点读
 * 听一听: 听 "Where is the apple?" 找水果
 * 说一说: 看水果，选出 "I like apples."
 * 找一找: 一堆水果里找出所有的苹果，干扰项是颜色、形状相近的水果
 * 翻一翻: 翻牌配对
 * 水果店: 点货架上的每种水果听 "I like ..."，最后说 "Yummy!"
 *
 * 水果单张图沿用 public/images/fruits/，水果店图由 tools/generate_fruits_images.cjs 渲染，
 * 音频由 tools/generate_fruits_audio.py 生成（儿歌由 generate_fruits_song_audio.py 生成）。
 */

const AUDIO = '/audio/s1/fruits'
const IMAGE = '/images/fruits'

const card = (fruit: string) => `${IMAGE}/${fruit}.svg`
const wordAudio = (fruit: Fruit) => `${AUDIO}/word-${fruit}.mp3`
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

/**
 * 同步课堂儿歌 "Are You Hungry?"：核心词 apple, banana, watermelon, grapes，
 * 重点句型 "Are you hungry?" / "Yes, I am." / "I like apples." / "Yummy!"。
 * 排在主题第一课（order 1），id 仍是后加的 s1-fruits-5：已有课程的 id 不重排，学习进度按 id 记录，重排会对不上。
 * 每幕的动画在 src/components/story/areYouHungryScenes.tsx，
 * 音频由 tools/generate_fruits_song_audio.py 生成，英文台词要与其中的 SONG 一致。
 */
const SONG: Array<{ word: string; en: string; zh: string; image?: string }> = [
    { word: 'hungry', en: 'Are you hungry? Yes, I am!', zh: '你饿了吗? 是的, 我饿了!' },
    {
        word: 'apple',
        en: 'Are you hungry? Yes, I am. I like apples. Yummy!',
        zh: '你饿了吗? 是的, 我饿了。我喜欢苹果。真好吃!',
        image: '/images/fruits/apple.svg',
    },
    {
        word: 'banana',
        en: 'Are you hungry? Yes, I am. I like bananas. Yummy!',
        zh: '你饿了吗? 是的, 我饿了。我喜欢香蕉。真好吃!',
        image: '/images/fruits/banana.svg',
    },
    {
        word: 'watermelon',
        en: 'Are you hungry? Yes, I am. I like watermelon. Yummy!',
        zh: '你饿了吗? 是的, 我饿了。我喜欢西瓜。真好吃!',
        image: '/images/fruits/watermelon.svg',
    },
    {
        word: 'grapes',
        en: 'Are you hungry? Yes, I am. I like grapes. Yummy!',
        zh: '你饿了吗? 是的, 我饿了。我喜欢葡萄。真好吃!',
        image: '/images/fruits/grape.svg',
    },
]

const s1FruitsLesson5: LessonConfig = {
    id: 's1-fruits-5',
    level: 'S1',
    theme: 'Fruits',
    title: { en: 'Song: Are You Hungry?', zh: '唱一唱' },
    description: { en: 'Are you hungry? Yes, I am. Yummy!', zh: '儿歌: 小熊饿了, 一起吃水果' },
    targetWords: ['apple', 'banana', 'watermelon', 'grapes'],
    order: 1,
    stages: [
        {
            id: 'stage-1',
            type: 'story',
            prompt: { en: 'Song: Are You Hungry?', zh: '儿歌: Are You Hungry?' },
            scenes: SONG.map(({ word, en, zh, image }) => ({
                id: `ayh-${word}`,
                word,
                text: { en, zh },
                audioUrl: `/audio/s1/fruits/song-${word}.mp3`,
                image,
            })),
            feedback: feedback('Great job!', '太棒了!'),
        },
    ],
    reward: {
        stars: 3,
        coins: 30,
    },
}

/** 轮转起点让每关拿到不同的干扰项组合 */
function pickDistractors(target: Fruit, count: number): Fruit[] {
    const candidates = FRUITS.filter((f) => f !== target)
    const offset = (FRUITS.indexOf(target) * 3) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

const FIND_ORDER: Fruit[] = ['apple', 'grape', 'banana', 'kiwi', 'watermelon', 'strawberry', 'orange', 'peach', 'mango', 'blueberry']

function findStage(id: string, target: Fruit): LessonStage {
    const { zh } = FRUIT_INFO[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is the ${target}?`, zh: `${zh}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((fruit, index) => ({
            id: `opt-${index + 1}`,
            value: fruit,
            image: card(fruit),
            correct: fruit === target,
        })),
        feedback: feedback(`${capitalize(target)}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SAY_ROUNDS: Fruit[] = ['apple', 'banana', 'strawberry', 'grape', 'orange', 'watermelon', 'peach', 'pear']

function sayStage(id: string, target: Fruit): LessonStage {
    const { zh, plural } = FRUIT_INFO[target]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'What do you like?', zh: '你喜欢什么水果?' },
        promptAudio: `${AUDIO}/what-like.mp3`,
        promptImage: card(target),
        options: [target, ...pickDistractors(target, 2)].map((fruit, index) => ({
            id: `opt-${index + 1}`,
            value: fruit,
            text: `I like ${FRUIT_INFO[fruit].plural}.`,
            audioUrl: `${AUDIO}/like-${fruit}.mp3`,
            correct: fruit === target,
        })),
        feedback: feedback(`I like ${plural}.`, `对了, 我喜欢${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 找一找：每轮 4 个目标、8 个干扰项；干扰项挑颜色或形状相近的，樱桃、柠檬、菠萝只当干扰项 */
const HUNTS: Array<{ target: Fruit; others: string[] }> = [
    { target: 'apple', others: ['strawberry', 'cherry', 'peach', 'cherry', 'orange', 'strawberry', 'watermelon', 'peach'] },
    { target: 'banana', others: ['lemon', 'mango', 'pear', 'lemon', 'pineapple', 'mango', 'pear', 'orange'] },
    { target: 'grape', others: ['blueberry', 'cherry', 'blueberry', 'kiwi', 'cherry', 'blueberry', 'apple', 'strawberry'] },
    { target: 'orange', others: ['mango', 'peach', 'lemon', 'mango', 'apple', 'peach', 'pineapple', 'lemon'] },
    { target: 'strawberry', others: ['apple', 'cherry', 'watermelon', 'cherry', 'peach', 'apple', 'grape', 'watermelon'] },
]

function huntStage(id: string, { target, others }: (typeof HUNTS)[number]): LessonStage {
    const { zh, plural } = FRUIT_INFO[target]
    const tiles = [...Array(4).fill(target), ...others]
    return {
        id,
        type: 'find-all',
        prompt: { en: `Find all the ${plural}!`, zh: `找出所有的${zh}!` },
        promptAudio: `${AUDIO}/find-${target}.mp3`,
        options: tiles.map((fruit, index) => ({
            id: `opt-${index + 1}`,
            value: fruit,
            image: card(fruit),
            audioUrl: fruit === target ? wordAudio(target) : undefined,
            correct: fruit === target,
        })),
        feedback: feedback(`All the ${plural}!`, `${zh}都找到了!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const MEMORY_ROUNDS: Fruit[][] = [
    ['apple', 'banana', 'orange', 'grape'],
    ['watermelon', 'strawberry', 'pear', 'peach'],
    ['mango', 'kiwi', 'blueberry', 'melon'],
]

function stallStage(id: string): LessonStage {
    return {
        id,
        type: 'photo-tap',
        prompt: { en: 'Tap the fruits you like', zh: '点一点水果店里的水果' },
        promptImage: `${IMAGE}/stall.svg`,
        options: STALL_LAYOUT.map((spot, index) => ({
            id: `opt-${index + 1}`,
            value: spot.who,
            audioUrl: `${AUDIO}/like-${spot.who}.mp3`,
            hotspot: stallHotspot(spot),
            correct: true,
        })),
        finale: { text: { en: 'Yummy!', zh: '真好吃!' }, audioUrl: `${AUDIO}/yummy.mp3` },
        feedback: feedback('Great job!', '太棒了!'),
    }
}

interface LessonPlan {
    /** 课程 id 的序号 s1-fruits-{id}；原来 1-4 号课的 id 沿用给新内容，学习进度按 id 记录 */
    id: number
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
}

const PLANS: LessonPlan[] = [
    {
        id: 1,
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 12 fruits', zh: '认识 12 种水果' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: FRUITS.map((fruit, index) => ({
                    id: `opt-${index + 1}`,
                    value: fruit,
                    image: card(fruit),
                    audioUrl: wordAudio(fruit),
                    correct: true,
                })),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        id: 2,
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the apple?', zh: '听问题, 找水果' },
        stages: FIND_ORDER.map((fruit, index) => findStage(`stage-${index + 1}`, fruit)),
    },
    {
        id: 3,
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'I like apples.', zh: '看图选句子: I like apples.' },
        stages: SAY_ROUNDS.map((fruit, index) => sayStage(`stage-${index + 1}`, fruit)),
    },
    {
        id: 4,
        title: { en: 'Fruit Hunt', zh: '找一找' },
        description: { en: 'Find all the apples!', zh: '在一堆水果里找出同一种' },
        stages: HUNTS.map((hunt, index) => huntStage(`stage-${index + 1}`, hunt)),
    },
    {
        id: 6,
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((fruits, index) => ({
            id: `stage-${index + 1}`,
            type: 'memory-match' as const,
            prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
            options: fruits.map((fruit, i) => ({ id: `opt-${i + 1}`, value: fruit, image: card(fruit), audioUrl: wordAudio(fruit), correct: true })),
            feedback: feedback('Great job!', '太棒了!'),
        })),
    },
    {
        id: 7,
        title: { en: 'Fruit Shop', zh: '水果店' },
        description: { en: 'I like apples! Yummy!', zh: '点一点水果店里的水果' },
        stages: [stallStage('stage-1')],
    },
]

export const fruitsLessons: LessonConfig[] = [
    s1FruitsLesson5,
    ...PLANS.map((plan, index) => ({
        id: `s1-fruits-${plan.id}`,
        level: 'S1' as const,
        theme: 'Fruits' as const,
        title: plan.title,
        description: plan.description,
        targetWords: [...FRUITS],
        order: index + 2,
        stages: plan.stages,
        reward: {
            stars: 3,
            coins: 30,
        },
    })),
]
