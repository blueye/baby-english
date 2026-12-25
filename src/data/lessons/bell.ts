import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import bell from '../bell.json'

/**
 * S1-Bell Theme Lessons
 * =====================
 * 课堂儿歌 Jingle Jingle Little Bell（Super Simple Songs）：核心词 bell, high / low, fast / slow, here / there，
 * 重点句型 "Ring it fast. Ring it slow." / "Ring it high. Ring it low." / "Ring it over here. Ring it over there."。
 * 课后活动是假装手里拿着小铃铛，快摇、慢摇，举高、放低，在身边摇、伸到身体另一边摇，再问孩子 "Ring it fast or slow?"。
 * 内容放在小熊家的客厅：妈妈拿出小铃铛，一句一句说，小熊照着摇；铃声是真实的雪橇铃录音，快慢能听出来。
 * Lesson 1: 看故事 —— 妈妈拿出小铃铛，小熊照着六个句子摇铃
 * Lesson 2: 认一认 —— 七个单词卡，再跟读六个重点句
 * Lesson 3: 听一听 —— 听句子找小熊摇铃的样子
 * Lesson 4: 快还是慢 —— 只听铃声，分出是快摇还是慢摇
 * Lesson 5: 说一说 —— 看小熊摇铃的样子，从三句里选出对的一句
 * Lesson 6: 翻一翻 —— 翻出两张一样的卡片，再把相反的一对配起来
 * Lesson 7: 家庭趣味活动 —— 重看故事，假装拿着铃铛一起做动作，再轮流问 "Ring it fast or slow?"
 *
 * 台词在 bell.json；图片由 `node tools/generate_cards.cjs bell` 渲染，
 * 音频由 `python3 tools/generate_theme_audio.py bell` 生成，故事动画在 src/components/story/bellScenes.tsx。
 * 歌词是唱片的版权内容，这里不照搬，只用课堂给出的词和句型。
 */

type Scene = (typeof bell.scenes)[number]
type Answer = keyof typeof bell.answers

const AUDIO = '/audio/s1/bell'

const card = (name: string) => `/images/bell/${name}.svg`
const audio = (name: string) => `${AUDIO}/${name}.mp3`
const SCENE = Object.fromEntries(bell.scenes.map((scene) => [scene.id, scene])) as Record<string, Scene>
/** 六个动作句，不含开头介绍铃铛的一幕 */
const ACTION_SCENES = bell.scenes.filter((scene) => scene.id !== 'bell')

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
        scenes: bell.scenes.map((scene) => ({
            id: `bell-${scene.id}`,
            word: scene.word,
            text: scene.answer ? { en: `${scene.cue.en} ${scene.answer.en}`, zh: scene.cue.zh + scene.answer.zh } : scene.cue,
            audioUrl: audio(`story-${scene.id}`),
            image: card(scene.word),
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
/** 妈妈说完句子，铃铛跟着快摇、慢摇或举高摇，听得出句子的意思 */
const SENTENCE_CARDS = ACTION_SCENES.map((scene) => ({ value: scene.cue.en, image: card(scene.id), audioUrl: audio(`story-${scene.id}`) }))
const HOME_CARDS = bell.pairs.flatMap((pair) =>
    pair.words.map((word) => ({ value: `${pair.question.en} ${bell.answers[word as Answer].en}`, image: card(word), audioUrl: audio(`home-${word}`) })),
)

/**
 * 每个动作的两个干扰项：相反的那个，加一个画面分得开的。
 * here 和 low 的铃铛都在身边偏低处，there 的铃铛也挂得低，所以 low 不和 here、there 放在一起；
 * slow 和 low 读音太像，也不放在一起。
 */
const ROUNDS: Array<[string, string[]]> = [
    ['fast', ['slow', 'high']],
    ['high', ['low', 'there']],
    ['here', ['there', 'high']],
    ['slow', ['fast', 'high']],
    ['low', ['high', 'fast']],
    ['there', ['here', 'high']],
]

const answerOf = (word: string) => bell.answers[word as Answer]

/** 听句子找图；卡片下的字会泄露答案，所以不显示 */
function findStage(id: string, target: string, others: string[]): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: 'Listen and tap the matching picture.', zh: '听录音，点出小熊摇铃的样子。' },
        promptAudio: audio(`story-${target}`),
        options: [target, ...others].map((name, index) => ({ id: `opt-${index + 1}`, value: name, image: card(name), correct: name === target })),
        labels: 'hide',
        feedback: feedback(answerOf(target).en, answerOf(target).zh),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 只放铃声，快慢两张卡片都会摇，字可以留着给大人看 */
function listenStage(id: string, speed: 'fast' | 'slow'): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: bell.listen,
        promptAudio: audio(`listen-${speed}`),
        options: (['fast', 'slow'] as const).map((name, index) => ({ id: `opt-${index + 1}`, value: name, image: card(name), correct: name === speed })),
        feedback: feedback(answerOf(speed).en, answerOf(speed).zh),
        hints: { after: 2, type: 'highlight' },
    }
}

function sayStage(id: string, target: string, others: string[]): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出对的句子' },
        promptAudio: audio('question-say'),
        promptImage: card(target),
        options: [target, ...others].map((name, index) => ({
            id: `opt-${index + 1}`,
            value: name,
            text: SCENE[name].cue.en,
            audioUrl: audio(`line-${name}`),
            correct: name === target,
        })),
        feedback: feedback(SCENE[target].cue.en, `对了，${SCENE[target].cue.zh}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 第一轮翻出一样的两张；第二轮把相反的一对配起来，配上后读 "Ring it fast. Ring it slow." */
const SAME_PAIRS = ['fast', 'slow', 'high', 'low'].map((word, index) => ({ id: `opt-${index + 1}`, ...wordCard(word), correct: true }))
const OPPOSITE_PAIRS = bell.pairs.map((pair, index) => {
    const [word, other] = pair.words
    return { id: `opt-${index + 1}`, value: word, image: card(word), pair: { image: card(other) }, audioUrl: audio(`pair-${word}`), correct: true }
})

function memoryStage(id: string, prompt: BilingualText, options: LessonOption[]): LessonStage {
    return { id, type: 'memory-match', prompt, options, feedback: feedback('Great job!', '太棒了!') }
}

interface LessonPlan {
    title: BilingualText
    description: BilingualText
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story: Jingle Jingle Little Bell', zh: '看故事 · 小铃铛' },
        description: { en: 'Ring it fast. Ring it slow.', zh: '妈妈拿出小铃铛，小熊照着摇' },
        stages: [storyStage('stage-1', { en: 'Jingle Jingle Little Bell', zh: '小铃铛' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet bell, fast, slow, high, low, here and there', zh: '认识七个单词，跟读句子' },
        stages: [
            flashStage('stage-1', { en: 'Tap a card. Listen and say the word.', zh: '点卡片，听一听，再说一遍。' }, bell.words.map(wordCard), 4),
            flashStage('stage-2', { en: 'Tap a picture and say the sentence.', zh: '点图片听一听，跟读完整的句子。' }, SENTENCE_CARDS),
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Ring it high. Ring it low.', zh: '听句子，找小熊摇铃的样子' },
        stages: ROUNDS.map(([target, others], index) => findStage(`stage-${index + 1}`, target, others)),
    },
    {
        title: { en: 'Fast or Slow?', zh: '快还是慢' },
        description: { en: 'Listen to the bell: fast or slow?', zh: '听铃声，分出快摇还是慢摇' },
        stages: (['fast', 'slow', 'slow', 'fast'] as const).map((speed, index) => listenStage(`stage-${index + 1}`, speed)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'Ring it over here. Ring it over there.', zh: '看图，选出妈妈说的句子' },
        stages: ROUNDS.map(([target, others], index) => sayStage(`stage-${index + 1}`, target, others)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Find the pairs, then match the opposites', zh: '翻牌配对，再把相反的一对配起来' },
        stages: [
            memoryStage('stage-1', { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' }, SAME_PAIRS),
            memoryStage('stage-2', { en: 'Match the opposites: fast and slow, high and low, here and there', zh: '把相反的配成一对：快和慢、高和低、这边和那边' }, OPPOSITE_PAIRS),
        ],
    },
    {
        title: { en: 'Home Fun: Ring the Bell', zh: '家庭活动: 摇一摇小铃铛' },
        description: { en: 'Pretend to ring a bell together, then ask "Ring it fast or slow?"', zh: '假装拿着小铃铛一起做动作，再问 Ring it fast or slow?' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍故事' }),
            flashStage(
                'stage-2',
                {
                    en: 'Pretend to hold a little bell and do it together: fast, then slow; high, then low; by your side, then across your body.',
                    zh: '假装手里拿着一个小铃铛，点卡片听妈妈说，和孩子一起做：快快摇、慢慢摇，举高摇、放低摇，在身边摇、伸到身体另一边摇',
                },
                SENTENCE_CARDS,
            ),
            flashStage(
                'stage-3',
                {
                    en: 'Tap a card: "Ring it fast or slow?" Your child answers in the pause. Then shake a pretend bell and take turns asking.',
                    zh: '点卡片听 "Ring it fast or slow?"，停顿时让孩子先回答，再听小熊说。然后假装摇铃，和孩子轮流问',
                },
                HOME_CARDS,
            ),
        ],
        stickers: ['sticker-bell-bell'],
    },
]

export const bellLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-bell-${index + 1}`,
    level: 'S1',
    theme: 'Bell',
    title: plan.title,
    description: plan.description,
    targetWords: [...bell.words],
    unit: 1,
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
