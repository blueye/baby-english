import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import {
    ANIMALS,
    ANIMAL_ZH,
    Animal,
    FINALE_LINES,
    HOUSE_LAYOUTS,
    ROOMS,
    ROOM_ZH,
    Room,
    SAY_ROUNDS,
    VERSES,
    houseHotspot,
    inRoomLine,
    verseLines,
} from '@/components/story/houseThings'

/**
 * S1-House Theme Lessons
 * ======================
 * 同步课堂儿歌 "Can You Find a Cat?"：核心词 cat, dog, bird, fish, bathroom, kitchen, bedroom，
 * 重点句型 "Can you find a cat?" / "Where is the bird?" / "The fish is in the kitchen." / "The dog is in the bathroom."。
 * Lesson 1: 唱一唱 —— 儿歌动画，小熊拿着放大镜在卧室、卫生间、厨房里找动物
 * Lesson 2: 认一认 —— 7 张单词卡点读
 * Lesson 3: 听一听 —— 听 "Can you find a cat?" 找动物，听 "Where is the kitchen?" 找房间
 * Lesson 4: 找一找 —— 在房子剖面图里点出说到的动物，点对了听 "The cat is in the bedroom."
 * Lesson 5: 说一说 —— 看图回答 "Where is the fish?"，从三句 "The fish is in the ..." 里选出对的一句
 * Lesson 6: 翻一翻 —— 翻牌配对，两轮覆盖 4 种动物和 3 个房间
 * Lesson 7: 捉迷藏 —— 对应课后的家庭活动：把玩具动物藏在家里，问 "Can you find the cat?"，答 "It's in the bathroom!"
 *
 * 动物单词卡、单词读音和 "Where is the cat?" 沿用宠物主题（public/images/pet/、public/audio/s1/pet/）；
 * 房间图片由 tools/generate_house_images.cjs 渲染，其余音频由 tools/generate_house_audio.py 生成；
 * 儿歌每幕的动画在 src/components/story/canYouFindACatScenes.tsx。
 */

const AUDIO = '/audio/s1/house'
const IMAGE = '/images/house'
const PET_AUDIO = '/audio/s1/pet'
const PET_IMAGE = '/images/pet'

type Word = Animal | Room

const WORD_LIST: Word[] = [...ANIMALS, ...ROOMS]

const isAnimal = (word: Word): word is Animal => (ANIMALS as readonly string[]).includes(word)
const zhOf = (word: Word) => (isAnimal(word) ? ANIMAL_ZH[word] : ROOM_ZH[word])
const card = (word: Word) => (isAnimal(word) ? `${PET_IMAGE}/${word}.svg` : `${IMAGE}/${word}.svg`)
const wordAudio = (word: Word) => (isAnimal(word) ? `${PET_AUDIO}/word-${word}.mp3` : `${AUDIO}/word-${word}.mp3`)
const inRoomAudio = (animal: Animal, room: Room) => `${AUDIO}/${animal}-in-${room}.mp3`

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

/** 干扰项只从同一类里取：动物配动物，房间配房间 */
function pickDistractors(target: Word, count: number): Word[] {
    const group: readonly Word[] = isAnimal(target) ? ANIMALS : ROOMS
    const candidates = group.filter((word) => word !== target)
    const offset = group.indexOf(target) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function cardOptions(words: Word[], audioOf: (word: Word) => string): LessonOption[] {
    return words.map((word, index) => ({
        id: `opt-${index + 1}`,
        value: word,
        image: card(word),
        audioUrl: audioOf(word),
        correct: true,
    }))
}

function songStage(id: string): LessonStage {
    const verses = VERSES.map((verse) => {
        const { animal, room, soundZh } = verse
        const zh = `你能找到${ANIMAL_ZH[animal]}吗? ${ANIMAL_ZH[animal]}在哪里? ${ANIMAL_ZH[animal]}在${ROOM_ZH[room]}里! ${soundZh}`
        return {
            id: `house-${animal}`,
            word: room,
            text: { en: verseLines(verse).join(' '), zh },
            audioUrl: `${AUDIO}/song-${animal}.mp3`,
            image: card(room),
        }
    })
    return {
        id,
        type: 'story',
        prompt: { en: 'Song: Can You Find a Cat?', zh: '儿歌: Can You Find a Cat?' },
        scenes: [
            ...verses,
            {
                id: 'house-all',
                word: 'find',
                text: { en: FINALE_LINES.join(' '), zh: '你能把它们都找到吗? 我能! 小猫、小狗、小鱼和小鸟!' },
                audioUrl: `${AUDIO}/song-all.mp3`,
            },
        ],
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 动物听 "Can you find a cat?"，房间听 "Where is the kitchen?" */
function findStage(id: string, target: Word): LessonStage {
    const zh = zhOf(target)
    const animal = isAnimal(target)
    return {
        id,
        type: 'listen-tap',
        prompt: animal ? { en: `Can you find a ${target}?`, zh: `你能找到${zh}吗?` } : { en: `Where is the ${target}?`, zh: `${zh}在哪里?` },
        promptAudio: animal ? `${AUDIO}/find-${target}.mp3` : `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            image: card(word),
            correct: word === target,
        })),
        feedback: feedback(`The ${target}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const FIND_ORDER: Word[] = ['cat', 'bedroom', 'dog', 'bathroom', 'fish', 'kitchen', 'bird']

/** 房子图里点出动物；点对了读 "The cat is in the bedroom."，其余动物是干扰项 */
function spotStage(id: string, layout: Record<Animal, Room>, image: string, target: Animal): LessonStage {
    const room = layout[target]
    return {
        id,
        type: 'tap-spot',
        prompt: { en: `Where is the ${target}?`, zh: `${ANIMAL_ZH[target]}在哪里? 在房子里点一点` },
        promptAudio: `${PET_AUDIO}/where-${target}.mp3`,
        promptImage: image,
        options: ANIMALS.map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            hotspot: houseHotspot(animal, layout[animal]),
            audioUrl: inRoomAudio(animal, layout[animal]),
            correct: animal === target,
        })),
        feedback: feedback(inRoomLine(target, room), `${ANIMAL_ZH[target]}在${ROOM_ZH[room]}里!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 两种藏法各找一遍，顺序错开，不让孩子按位置记答案 */
const SPOT_ROUNDS: Animal[][] = [
    ['cat', 'dog', 'fish', 'bird'],
    ['dog', 'bird', 'cat', 'fish'],
]

/** 重点句型：看图回答 "Where is the fish?"，三句只差在房间 */
function sayStage(id: string, animal: Animal, room: Room): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: `Where is the ${animal}?`, zh: `${ANIMAL_ZH[animal]}在哪里?` },
        promptAudio: `${PET_AUDIO}/where-${animal}.mp3`,
        promptImage: `${IMAGE}/${animal}-in-${room}.svg`,
        options: ROOMS.map((option, index) => ({
            id: `opt-${index + 1}`,
            value: option,
            text: inRoomLine(animal, option),
            audioUrl: inRoomAudio(animal, option),
            correct: option === room,
        })),
        feedback: feedback(inRoomLine(animal, room), `对了, ${ANIMAL_ZH[animal]}在${ROOM_ZH[room]}里!`),
        hints: { after: 2, type: 'highlight' },
    }
}

function memoryStage(id: string, words: Word[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: cardOptions(words, wordAudio),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 每轮 4 对（8 张），两轮合起来覆盖全部 7 个词 */
const MEMORY_ROUNDS: Word[][] = [
    ['cat', 'dog', 'bird', 'fish'],
    ['bathroom', 'kitchen', 'bedroom', 'cat'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Song: Can You Find a Cat?', zh: '唱一唱' },
        description: { en: 'Help Little Bear find the animals', zh: '和小熊一起在家里找小动物' },
        stages: [songStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 7 words', zh: '认识 4 种动物和 3 个房间' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: cardOptions(WORD_LIST, wordAudio),
                rowOf: 4,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Can you find a cat?', zh: '听问题, 找动物和房间' },
        stages: FIND_ORDER.map((word, index) => findStage(`stage-${index + 1}`, word)),
    },
    {
        title: { en: 'Find in the House', zh: '找一找' },
        description: { en: 'Where is the bird?', zh: '在小熊家里找动物' },
        stages: SPOT_ROUNDS.flatMap((animals, round) =>
            animals.map((animal, index) =>
                spotStage(`stage-${round * animals.length + index + 1}`, HOUSE_LAYOUTS[round], `${IMAGE}/house-${round + 1}.svg`, animal)
            )
        ),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'The fish is in the kitchen.', zh: '看图选句子: The fish is in the kitchen.' },
        stages: SAY_ROUNDS.map(({ animal, room }, index) => sayStage(`stage-${index + 1}`, animal, room)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((words, index) => memoryStage(`stage-${index + 1}`, words)),
    },
    {
        title: { en: 'Hide and Seek', zh: '捉迷藏' },
        description: { en: 'Hide toy animals at home and find them', zh: '把玩具动物藏在家里, 一起找一找' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: {
                    en: 'Hide a toy animal at home. Ask "Can you find the cat?" and answer "It\'s in the bathroom!"',
                    zh: '把玩具动物藏在家里。点动物听问题 "Can you find the cat?"，找到后点房间说 "It\'s in the bathroom!"',
                },
                options: cardOptions(WORD_LIST, (word) => (isAnimal(word) ? `${AUDIO}/find-the-${word}.mp3` : `${AUDIO}/its-in-${word}.mp3`)),
                rowOf: 4,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-house-cat'],
    },
]

export const houseLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-house-${index + 1}`,
    level: 'S1',
    theme: 'House',
    title: plan.title,
    description: plan.description,
    targetWords: WORD_LIST,
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
