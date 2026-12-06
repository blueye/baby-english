import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import shapes from '../shapes.json'

/**
 * S1-Shapes Theme Lessons
 * =======================
 * 课堂儿歌 The Shape Song #1：核心词 circle, diamond, heart, square，
 * 重点句型 "Can you make a circle?" / "Can you find a diamond?" / "Can you make a square?" / "Can you find a heart?"。
 * 课后活动是边唱边用手比形状，再在家里找这些形状的东西，轮流问 "Can you find a circle?"。
 * 内容放在小熊家里的日常：挂钟是圆形，风筝是菱形，三明治是正方形，气球是心形；四种形状的饼干只差在形状上。
 * Lesson 1: 看故事 —— 比个圆形像挂钟，风筝是菱形，比个正方形像三明治，心形气球送妈妈
 * Lesson 2: 认一认 —— 四种形状的单词卡，再跟读四个重点句型
 * Lesson 3: 听一听 —— 听 "Can you find a ...?" 找形状
 * Lesson 4: 家里找一找 —— 认识家里各是什么形状的东西，再从东西和饼干里找出同一种形状
 * Lesson 5: 做一做 —— 听 "Can you make a ...?" 用手比形状，再找小熊比的是哪一个
 * Lesson 6: 翻一翻 —— 形状和东西配对、形状和饼干配对
 * Lesson 7: 家庭趣味活动 —— 重看故事，轮流问 "Can you find a ...?" 在家里找形状，一起用手比形状
 *
 * 台词在 shapes.json；图片由 `node tools/generate_cards.cjs shapes` 渲染，
 * 音频由 `python3 tools/generate_theme_audio.py shapes` 生成，故事动画在 src/components/story/shapesScenes.tsx。
 * 歌词是唱片的版权内容，这里不照搬，只用课堂给出的词和句型。
 */

type Shape = (typeof shapes.words)[number]

const AUDIO = '/audio/s1/shapes'

const card = (name: string) => `/images/shapes/${name}.svg`
const audio = (name: string) => `${AUDIO}/${name}.mp3`
const zhOf = (shape: Shape) => (shapes.zh as Record<string, string>)[shape]
const OBJECT_OF = Object.fromEntries(shapes.objects.map((object) => [object.shape, object])) as Record<Shape, (typeof shapes.objects)[number]>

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
        scenes: shapes.scenes.map((scene) => ({
            id: `shapes-${scene.id}`,
            word: scene.word,
            text: { en: `${scene.cue.en} ${scene.answer.en}`, zh: scene.cue.zh + scene.answer.zh },
            audioUrl: audio(`story-${scene.id}`),
            image: card(scene.card),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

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

const wordCard = (shape: string) => ({ value: shape, image: card(shape), audioUrl: audio(`word-${shape}`) })
const SENTENCE_CARDS = shapes.scenes.map((scene) => ({ value: scene.cue.en, image: card(scene.card), audioUrl: audio(`line-${scene.id}`) }))
const OBJECT_CARDS = shapes.objects.map((object) => ({ value: object.en, image: card(object.id), audioUrl: audio(`line-${object.id}`) }))
const MAKE_CARDS = shapes.make.map((entry) => ({ value: `Can you make a ${entry.shape}? ${entry.en}`, image: card(`make-${entry.shape}`), audioUrl: audio(`make-${entry.shape}`) }))
const HOME_CARDS = shapes.objects.map((object) => ({ value: `Can you find a ${object.shape}? ${object.en}`, image: card(object.id), audioUrl: audio(`home-${object.id}`) }))

/** 听问题从几张图里找；卡片下的字会泄露答案，所以不显示 */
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

/** 听 "Can you find a ...?"，三张形状卡里找；干扰项轮流换 */
const findShapeStage = (id: string, shape: Shape, others: Shape[]) =>
    findStage(id, audio(`question-find-${shape}`), shape, others, { en: `A ${shape}!`, zh: `${zhOf(shape)}！` })

/** 听 "Can you make a ...?"，找小熊比的是哪个形状 */
const findMakeStage = (id: string, shape: Shape, others: Shape[]) =>
    findStage(
        id,
        audio(`question-make-${shape}`),
        `make-${shape}`,
        others.map((other) => `make-${other}`),
        { en: `Look! A ${shape}!`, zh: `看！一个${zhOf(shape)}！` },
    )

/** 家里的四样东西加四块饼干，找出所有同一种形状的：一样东西和一块饼干 */
function findAllStage(id: string, shape: Shape): LessonStage {
    const object = OBJECT_OF[shape]
    const tiles = [...shapes.objects.map((entry) => ({ name: entry.id, shape: entry.shape })), ...shapes.words.map((word) => ({ name: `cookie-${word}`, shape: word }))]
    return {
        id,
        type: 'find-all',
        prompt: { en: `Can you find a ${shape}?`, zh: `找出所有${zhOf(shape)}的东西！` },
        promptAudio: audio(`question-find-${shape}`),
        options: tiles.map((tile, index) => ({
            id: `opt-${index + 1}`,
            value: tile.name,
            image: card(tile.name),
            audioUrl: audio(`word-${shape}`),
            correct: tile.shape === shape,
        })),
        feedback: feedback(object.en, object.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

function memoryStage(id: string, pairOf: (shape: Shape) => string): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Match the shape and the picture', zh: '把形状和同样形状的东西配成一对' },
        options: shapes.words.map((shape, index) => ({ id: `opt-${index + 1}`, ...wordCard(shape), pair: { image: card(pairOf(shape)) }, correct: true })),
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
        title: { en: 'Story: The Shape Song', zh: '看故事 · 形状歌' },
        description: { en: 'Can you make a circle?', zh: '小熊用手比形状，在家里找形状' },
        stages: [storyStage('stage-1', { en: 'The Shape Song', zh: '形状歌' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet circle, diamond, heart and square', zh: '认识四种形状，跟读句子' },
        stages: [
            flashStage('stage-1', { en: 'Tap a card. Listen and say the word.', zh: '点卡片，听一听，再说一遍。' }, shapes.words.map(wordCard)),
            flashStage('stage-2', { en: 'Tap a picture and say the sentence.', zh: '点图片听一听，跟读完整的句子。' }, SENTENCE_CARDS),
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Can you find a heart?', zh: '听问题，找形状' },
        stages: [
            findShapeStage('stage-1', 'circle', ['square', 'heart']),
            findShapeStage('stage-2', 'diamond', ['circle', 'square']),
            findShapeStage('stage-3', 'square', ['diamond', 'heart']),
            findShapeStage('stage-4', 'heart', ['circle', 'diamond']),
        ],
    },
    {
        title: { en: 'Shapes at Home', zh: '家里找一找' },
        description: { en: 'The clock is a circle!', zh: '挂钟、风筝、三明治、气球各是什么形状' },
        stages: [
            flashStage('stage-1', { en: 'Tap a picture. What shape is it?', zh: '点图片听一听：家里的东西是什么形状？' }, OBJECT_CARDS),
            findAllStage('stage-2', 'circle'),
            findAllStage('stage-3', 'square'),
            findAllStage('stage-4', 'heart'),
            findAllStage('stage-5', 'diamond'),
        ],
    },
    {
        title: { en: 'Make a Shape', zh: '做一做' },
        description: { en: 'Can you make a square?', zh: '用手比形状' },
        stages: [
            flashStage(
                'stage-1',
                { en: 'Tap a picture: "Can you make a circle?" Make the shape with your hands in the pause.', zh: '点图片听 "Can you make a circle?"，停顿时和孩子一起用手比出这个形状，再听小熊说' },
                MAKE_CARDS,
            ),
            findMakeStage('stage-2', 'square', ['circle', 'heart']),
            findMakeStage('stage-3', 'heart', ['diamond', 'square']),
            findMakeStage('stage-4', 'circle', ['square', 'diamond']),
        ],
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Match the shapes and the things', zh: '形状和东西配对' },
        stages: [memoryStage('stage-1', (shape) => OBJECT_OF[shape].id), memoryStage('stage-2', (shape) => `cookie-${shape}`)],
    },
    {
        title: { en: 'Home Fun: Find & Make', zh: '家庭活动: 找一找 比一比' },
        description: { en: 'Find shapes at home and make them with your hands', zh: '和孩子在家里找形状，用手比形状' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍故事' }),
            flashStage(
                'stage-2',
                {
                    en: 'Tap a picture: "Can you find a circle?" Your child answers in the pause. Then look around your home and take turns asking.',
                    zh: '点图片听 "Can you find a circle?"，停顿时让孩子先说再听示范。然后在家里找一找：盘子、钟是圆形，窗户、方巾是正方形，和孩子轮流问',
                },
                HOME_CARDS,
            ),
            flashStage(
                'stage-3',
                { en: 'Make each shape with your hands together: circle, diamond, heart, square.', zh: '和孩子一起用手比出圆形、菱形、心形、正方形，也可以边唱 The Shape Song 边比' },
                MAKE_CARDS,
            ),
        ],
        stickers: ['sticker-shapes-heart'],
    },
]

export const shapesLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-shapes-${index + 1}`,
    level: 'S1',
    theme: 'Shapes',
    title: plan.title,
    description: plan.description,
    targetWords: [...shapes.words],
    unit: 1,
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
