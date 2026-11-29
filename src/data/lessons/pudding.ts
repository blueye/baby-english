import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import pudding from '../pudding.json'

/**
 * S1-Pudding Theme Lessons
 * ========================
 * 课堂儿歌 Do You Like Pickle Pudding?：pickles, pudding, mushrooms, popsicles, sushi, smoothie, cauliflower, cupcakes，
 * 两两拼成 pickle pudding, mushroom popsicles, sushi smoothie, cauliflower cupcakes；
 * 重点句型 "Do you like pudding?" / "Yes, I do." / "No, I don't. Yucky!"。
 * Lesson 1: 看故事 —— 熊妈妈端上食物问小熊喜不喜欢，单样都喜欢，古怪组合都嫌弃
 * Lesson 2: 认一认 —— 8 种食物和 4 种组合的单词卡
 * Lesson 3: 听一听 —— 听单词找图，组合要和拆开的两样区分
 * Lesson 4: 说一说 —— 看小熊的表情，替小熊回答 "Do you like ...?"
 * Lesson 5: 翻一翻 —— 翻牌配对，两轮
 * Lesson 6: 家庭趣味活动 —— 用歌里的食物问家人 "Do you like ...?"
 *
 * 词表在 pudding.json；图片由 `node tools/generate_cards.cjs pudding` 渲染，
 * 音频由 `python3 tools/generate_theme_audio.py pudding` 生成，故事动画在 src/components/story/puddingScenes.tsx。
 * 歌词是唱片的版权内容，这里不照搬，只用课堂给出的词和句型编成问答小故事。
 */

const AUDIO = '/audio/s1/pudding'
const IMAGE = '/images/pudding'

const slug = (name: string) => name.replace(/ /g, '-')
const card = (name: string) => `${IMAGE}/${slug(name)}.svg`
const audio = (name: string) => `${AUDIO}/${slug(name)}.mp3`

const FOODS = pudding.pairs.flatMap(({ foods }) => foods)
const COMBOS = pudding.pairs.map(({ combo }) => combo)
const likes = (food: string) => !COMBOS.includes(food)
const ask = (food: string) => `Do you like ${food}?`
const zhOf = (food: string) => (pudding.zh as Record<string, string>)[food]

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
        scenes: pudding.pairs
            .flatMap(({ foods, combo }) => [...foods, combo])
            .map((food) => {
                const answer = likes(food) ? pudding.yes : pudding.no
                return {
                    id: `pudding-${slug(food)}`,
                    word: food,
                    text: { en: `${ask(food)} ${answer.en}`, zh: `你喜欢${zhOf(food)}吗? ${answer.zh}` },
                    audioUrl: audio(`story-${food}`),
                    image: card(food),
                }
            }),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

const wordCard = (food: string) => ({ value: food, image: card(food), audioUrl: audio(`word-${food}`) })

function flashStage(id: string, prompt: BilingualText, cards: Array<Pick<LessonOption, 'value' | 'image' | 'audioUrl'>>, rowOf = 4): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt,
        options: cards.map((option, index) => ({ id: `opt-${index + 1}`, ...option, correct: true })),
        rowOf,
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 听单词找图；卡片下的字会泄露答案，所以不显示 */
function findStage(id: string, target: string, others: string[]): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: 'Listen and tap the matching picture.', zh: '听单词，点出对应的图片。' },
        promptAudio: audio(`word-${target}`),
        options: [target, ...others].map((food, index) => ({
            id: `opt-${index + 1}`,
            value: food,
            image: card(food),
            correct: food === target,
        })),
        labels: 'hide',
        feedback: feedback(target, zhOf(target)),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 组合和拆开的两样放在一起听辨，单样食物和别的单样放在一起 */
const FIND_ROUNDS: Array<[string, string[]]> = [
    ['pickles', ['mushrooms', 'cupcakes']],
    ['pickle pudding', ['pickles', 'pudding']],
    ['smoothie', ['sushi', 'popsicles']],
    ['mushroom popsicles', ['popsicles', 'mushrooms']],
    ['cauliflower', ['cupcakes', 'pudding']],
    ['sushi smoothie', ['smoothie', 'sushi']],
    ['cupcakes', ['cauliflower cupcakes', 'popsicles']],
    ['cauliflower cupcakes', ['cauliflower', 'cupcakes']],
]

/** 看图上小熊的表情，替小熊回答 */
function sayStage(id: string, food: string): LessonStage {
    const answer = likes(food) ? pudding.yes : pudding.no
    return {
        id,
        type: 'animal-identification',
        prompt: { en: ask(food), zh: `你喜欢${zhOf(food)}吗? 看看小熊的表情, 替小熊回答` },
        promptAudio: audio(`ask-${food}`),
        promptImage: `${IMAGE}/bear-${slug(food)}.svg`,
        options: [pudding.yes, pudding.no].map((option, index) => ({
            id: `opt-${index + 1}`,
            value: index === 0 ? 'yes' : 'no',
            text: option.en,
            audioUrl: audio(index === 0 ? 'yes' : 'no'),
            correct: option === answer,
        })),
        feedback: feedback(answer.en, answer.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

const SAY_ORDER = ['pudding', 'pickle pudding', 'popsicles', 'mushroom popsicles', 'sushi', 'sushi smoothie', 'cupcakes', 'cauliflower cupcakes']

function memoryStage(id: string, foods: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: foods.map((food, index) => ({ id: `opt-${index + 1}`, ...wordCard(food), correct: true })),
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
        title: { en: 'Story: Do You Like Pickle Pudding?', zh: '看故事 · 你喜欢腌黄瓜布丁吗' },
        description: { en: 'Yes, I do. No, I don\'t. Yucky!', zh: '小熊喜欢哪些, 不喜欢哪些' },
        stages: [storyStage('stage-1', { en: 'Do You Like Pickle Pudding?', zh: '你喜欢腌黄瓜布丁吗?' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Pickles, pudding, mushrooms, popsicles...', zh: '认识 8 种食物和 4 种古怪组合' },
        stages: [
            flashStage('stage-1', { en: 'Tap a card. Listen and say the word.', zh: '点卡片，听一听，再说一遍。' }, FOODS.map(wordCard)),
            flashStage('stage-2', { en: 'Two foods together! Tap and say.', zh: '两样拼在一起! 点卡片听一听，再说一遍。' }, COMBOS.map(wordCard)),
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Pickles or pickle pudding?', zh: '听单词, 找图片' },
        stages: FIND_ROUNDS.map(([target, others], index) => findStage(`stage-${index + 1}`, target, others)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'Do you like pudding?', zh: '看小熊的表情, 选 Yes, I do. 还是 No, I don\'t.' },
        stages: SAY_ORDER.map((food, index) => sayStage(`stage-${index + 1}`, food)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: [memoryStage('stage-1', ['pickles', 'pudding', 'mushrooms', 'popsicles']), memoryStage('stage-2', COMBOS)],
    },
    {
        title: { en: 'Home Fun: Do You Like...?', zh: '家庭活动: 你喜欢吗' },
        description: { en: 'Ask your family "Do you like ___?"', zh: '用歌里的食物问家人 "Do you like ___?"' },
        stages: [
            flashStage(
                'stage-1',
                {
                    en: 'Tap a food to hear the question, then ask a family member. They answer "Yes, I do." or "No, I don\'t. Yucky!"',
                    zh: '点食物听问题，让孩子拿着去问家人 "Do you like ...?"，家人回答 "Yes, I do." 或 "No, I don\'t. Yucky!"',
                },
                FOODS.map((food) => ({ value: ask(food), image: card(food), audioUrl: audio(`ask-${food}`) })),
            ),
            flashStage(
                'stage-2',
                { en: 'Now the family asks your child. Tap to hear an answer.', zh: '换家人问孩子，孩子回答；不会说时点卡片听示范' },
                [pudding.yes, pudding.no].map((answer, index) => ({
                    value: answer.en,
                    image: `${IMAGE}/${index === 0 ? 'yes' : 'no'}.svg`,
                    audioUrl: audio(index === 0 ? 'yes' : 'no'),
                })),
                2,
            ),
        ],
        stickers: ['sticker-pudding-cupcake'],
    },
]

export const puddingLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-pudding-${index + 1}`,
    level: 'S1',
    theme: 'Pudding',
    title: plan.title,
    description: plan.description,
    targetWords: [...FOODS, ...COMBOS],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
