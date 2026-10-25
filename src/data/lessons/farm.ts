import { Feedback, LessonConfig, LessonStage } from '@/types'
import { FARM_ANIMALS, FARM_INFO, FARM_LAYOUT, FarmAnimal, farmHotspot } from '@/components/story/farmThings'

/**
 * S1-Farm Theme Lessons
 * =====================
 * 八种农场动物（原来的 6 种加山羊、小狗）和它们的叫声，重点句型 "The cow says moo."：
 * Lesson 1: 看故事 —— 农场里一幕一种动物："Look! A cow!" "Moo! Moo!" "The cow says moo!"
 * Lesson 2: 认一认 —— 8 张动物卡点读
 * Lesson 3: 听一听 —— 听 "Where is the cow?" 找动物
 * Lesson 4: 谁在叫 —— 听叫声，找出是哪种动物
 * Lesson 5: 怎么叫 —— 看动物，选出它的叫声
 * Lesson 6: 翻一翻 —— 翻牌配对
 * Lesson 7: 找一找 —— 在农场全景图里点出说到的动物
 *
 * 动物画在 src/components/story/FarmAnimals.tsx，图片由 tools/generate_farm_images.cjs 渲染，
 * 音频由 tools/generate_farm_audio.py 生成；故事每幕的动画在 src/components/story/farmScenes.tsx。
 */

const AUDIO = '/audio/s1/farm'
const IMAGE = '/images/farm'

const card = (animal: FarmAnimal) => `${IMAGE}/${animal}.svg`
const wordAudio = (animal: FarmAnimal) => `${AUDIO}/word-${animal}.mp3`

/** 绵羊和山羊的叫声听起来很像，不互为干扰项 */
const LOOK_ALIKE: Partial<Record<FarmAnimal, FarmAnimal>> = { sheep: 'goat', goat: 'sheep' }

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
function pickDistractors(target: FarmAnimal, count: number): FarmAnimal[] {
    const candidates = FARM_ANIMALS.filter((a) => a !== target && a !== LOOK_ALIKE[target])
    const offset = (FARM_ANIMALS.indexOf(target) * 3) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

const saysLine = (animal: FarmAnimal) => `The ${animal} says ${FARM_INFO[animal].sound}.`

/** 故事台词，英文要与 tools/generate_farm_audio.py 一致 */
function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'On the Farm', zh: '故事: 农场里' },
        scenes: FARM_ANIMALS.map((animal) => {
            const { zh, call, zhCall, sound } = FARM_INFO[animal]
            return {
                id: `farm-${animal}`,
                word: animal,
                text: { en: `Look! A ${animal}! ${call} The ${animal} says ${sound}!`, zh: `看! ${zh}! ${zhCall}! ${zh}${zhCall}地叫!` },
                audioUrl: `${AUDIO}/story-${animal}.mp3`,
                image: card(animal),
            }
        }),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: FarmAnimal): LessonStage {
    const { zh } = FARM_INFO[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is the ${target}?`, zh: `${zh}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            image: card(animal),
            correct: animal === target,
        })),
        feedback: feedback(`The ${target}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const WHO_ORDER: FarmAnimal[] = ['cow', 'duck', 'pig', 'dog', 'sheep', 'chicken', 'horse', 'goat']

function whoStage(id: string, target: FarmAnimal): LessonStage {
    const { zh, sound, zhCall } = FARM_INFO[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Who says "${sound}"?`, zh: `谁在"${zhCall}"地叫?` },
        promptAudio: `${AUDIO}/who-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            image: card(animal),
            correct: animal === target,
        })),
        feedback: feedback(saysLine(target), `${zh}${zhCall}地叫!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 看动物选叫声：选项是叫声本身，点喇叭能听 */
function callStage(id: string, target: FarmAnimal): LessonStage {
    const { zh, zhCall } = FARM_INFO[target]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: `What does the ${target} say?`, zh: `${zh}怎么叫?` },
        promptAudio: `${AUDIO}/what-says-${target}.mp3`,
        promptImage: card(target),
        options: [target, ...pickDistractors(target, 2)].map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            text: FARM_INFO[animal].call,
            audioUrl: `${AUDIO}/call-${animal}.mp3`,
            correct: animal === target,
        })),
        feedback: feedback(saysLine(target), `对了, ${zh}${zhCall}地叫!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const MEMORY_ROUNDS: FarmAnimal[][] = [
    ['cow', 'pig', 'sheep', 'horse'],
    ['chicken', 'duck', 'goat', 'dog'],
]

function memoryStage(id: string, animals: FarmAnimal[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: animals.map((animal, index) => ({
            id: `opt-${index + 1}`,
            value: animal,
            image: card(animal),
            audioUrl: `${AUDIO}/call-${animal}.mp3`,
            correct: true,
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

const SPOT_ORDER: FarmAnimal[] = ['pig', 'horse', 'duck', 'cow', 'chicken', 'goat', 'dog', 'sheep']

function spotStage(id: string, target: FarmAnimal): LessonStage {
    const { zh } = FARM_INFO[target]
    return {
        id,
        type: 'tap-spot',
        prompt: { en: `Where is the ${target}?`, zh: `${zh}在哪里? 在农场里点一点` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        promptImage: `${IMAGE}/farm.svg`,
        options: FARM_LAYOUT.map((spot, index) => ({
            id: `opt-${index + 1}`,
            value: spot.who,
            hotspot: farmHotspot(spot),
            audioUrl: `${AUDIO}/call-${spot.who}.mp3`,
            correct: spot.who === target,
        })),
        feedback: feedback(`The ${target}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story: On the Farm', zh: '看故事' },
        description: { en: 'The cow says moo!', zh: '农场里的动物和它们的叫声' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 8 farm animals', zh: '认识 8 种农场动物' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: FARM_ANIMALS.map((animal, index) => ({
                    id: `opt-${index + 1}`,
                    value: animal,
                    image: card(animal),
                    audioUrl: wordAudio(animal),
                    correct: true,
                })),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the cow?', zh: '听问题, 找动物' },
        stages: FARM_ANIMALS.map((animal, index) => findStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Who Says It?', zh: '谁在叫' },
        description: { en: 'Who says moo?', zh: '听叫声, 找动物' },
        stages: WHO_ORDER.map((animal, index) => whoStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Animal Sounds', zh: '怎么叫' },
        description: { en: 'What does the cow say?', zh: '看动物, 选叫声' },
        stages: FARM_ANIMALS.map((animal, index) => callStage(`stage-${index + 1}`, animal)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((animals, index) => memoryStage(`stage-${index + 1}`, animals)),
    },
    {
        title: { en: 'On the Farm', zh: '找一找' },
        description: { en: 'Find the animals on the farm', zh: '在农场里找动物' },
        stages: SPOT_ORDER.map((animal, index) => spotStage(`stage-${index + 1}`, animal)),
    },
]

/** 原来的 3 课被这 7 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前三课上 */
export const farmLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-farm-${index + 1}`,
    level: 'S1',
    theme: 'Farm',
    title: plan.title,
    description: plan.description,
    targetWords: [...FARM_ANIMALS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
    },
}))
