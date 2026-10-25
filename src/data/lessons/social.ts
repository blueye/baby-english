import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { DIALOGUES, EXPRESSIONS, Expression, REPLY_ROUNDS, Speaker } from '@/components/story/socialThings'

/**
 * S1-Social Theme Lessons
 * =======================
 * 九个礼貌用语：good morning, hello, please, thank you, you're welcome, sorry, that's OK, goodbye, good night。
 * Lesson 1: 看故事 —— 小熊的一天，从早上好到晚安，一幕一句
 * Lesson 2: 认一认 —— 9 张场景卡点读
 * Lesson 3: 听一听 —— 听用语找场景
 * Lesson 4: 怎么说 —— 看场景，选出这时候该说的话
 * Lesson 5: 接一接 —— 小狗或熊妈妈先说一句，选出小熊的回答（Thank you → You're welcome）
 * Lesson 6: 翻一翻 —— 翻牌配对
 * Lesson 7: 演一演 —— 点场景卡听完整对话，和家人一起演
 *
 * 图片由 tools/generate_social_images.cjs 渲染，音频由 tools/generate_social_audio.py 生成；
 * 故事每幕的动画在 src/components/story/socialScenes.tsx，用语和对话定义在 socialThings.ts。
 */

const AUDIO = '/audio/s1/social'
const IMAGE = '/images/social'

const INFO = Object.fromEntries(EXPRESSIONS.map((e) => [e.id, e])) as Record<Expression, (typeof EXPRESSIONS)[number]>
const IDS = EXPRESSIONS.map((e) => e.id)
const card = (id: Expression) => `${IMAGE}/${id}.svg`
const wordAudio = (id: Expression) => `${AUDIO}/word-${id}.mp3`

/** 一问一答的两句画面相近，不互为干扰项 */
const PARTNER: Partial<Record<Expression, Expression>> = {
    'thank-you': 'youre-welcome',
    'youre-welcome': 'thank-you',
    sorry: 'thats-ok',
    'thats-ok': 'sorry',
}

const SPEAKER_NAMES: Record<Speaker, { en: string; zh: string }> = {
    bear: { en: 'Little Bear', zh: '小熊' },
    mom: { en: 'Mom', zh: '熊妈妈' },
    puppy: { en: 'Puppy', zh: '小狗' },
}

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
function pickDistractors(target: Expression, count: number): Expression[] {
    const candidates = IDS.filter((id) => id !== target && id !== PARTNER[target])
    const offset = (IDS.indexOf(target) * 2) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function cardOptions(ids: Expression[], audioOf: (id: Expression) => string): LessonOption[] {
    return ids.map((id, index) => ({
        id: `opt-${index + 1}`,
        value: INFO[id].word,
        image: card(id),
        audioUrl: audioOf(id),
        correct: true,
    }))
}

/** 小熊单说一句，作为"怎么说""接一接"的答案选项 */
function lineOption(id: Expression, index: number, correct: boolean): LessonOption {
    return { id: `opt-${index + 1}`, value: id, text: INFO[id].short, audioUrl: `${AUDIO}/bear-${id}.mp3`, correct }
}

function storyStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: "Little Bear's Day", zh: '小熊的一天' },
        scenes: IDS.map((expression) => {
            const lines = DIALOGUES[expression]
            return {
                id: `day-${expression}`,
                word: INFO[expression].word,
                text: { en: lines.map((l) => l.en).join(' '), zh: lines.map((l) => l.zh).join(' ') },
                audioUrl: `${AUDIO}/story-${expression}.mp3`,
                image: card(expression),
            }
        }),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: Expression): LessonStage {
    const { word, zh, short } = INFO[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Which one is "${word}"?`, zh: `哪张是"${zh}"?` },
        promptAudio: `${AUDIO}/find-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((expression, index) => ({
            id: `opt-${index + 1}`,
            value: INFO[expression].word,
            image: card(expression),
            correct: expression === target,
        })),
        feedback: feedback(short, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 看场景说话的几轮；不客气、没关系是回答，放到"接一接"里练 */
const SAY_ROUNDS: Array<[Expression, Expression[]]> = [
    ['good-morning', ['good-night', 'sorry']],
    ['hello', ['thank-you', 'good-night']],
    ['please', ['sorry', 'goodbye']],
    ['thank-you', ['sorry', 'good-morning']],
    ['sorry', ['thank-you', 'good-night']],
    ['goodbye', ['hello', 'please']],
    ['good-night', ['good-morning', 'please']],
]

function sayStage(id: string, target: Expression, wrong: Expression[]): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'What do you say?', zh: '这时候该说什么?' },
        promptAudio: `${AUDIO}/what-do-you-say.mp3`,
        promptImage: card(target),
        options: [target, ...wrong].map((expression, index) => lineOption(expression, index, expression === target)),
        feedback: feedback(INFO[target].short, `对了, 说"${INFO[target].zh}"!`),
        hints: { after: 2, type: 'highlight' },
    }
}

function replyStage(id: string, round: (typeof REPLY_ROUNDS)[number]): LessonStage {
    const speaker = SPEAKER_NAMES[round.who]
    const answer = INFO[round.answer]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: `${speaker.en} says "${round.say}" What do you say?`, zh: `${speaker.zh}说 "${round.say}", 你怎么回答?` },
        promptAudio: `${AUDIO}/reply-${round.id}.mp3`,
        promptImage: `${IMAGE}/say-${round.id}.svg`,
        options: [round.answer, ...round.wrong].map((expression, index) => lineOption(expression, index, expression === round.answer)),
        feedback: feedback(answer.short, `对了, 回答"${answer.zh}"!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对，三轮合起来覆盖全部 9 个用语 */
const MEMORY_ROUNDS: Expression[][] = [
    ['hello', 'goodbye', 'please', 'thank-you'],
    ['sorry', 'good-morning', 'good-night', 'youre-welcome'],
    ['thats-ok', 'hello', 'thank-you', 'sorry'],
]

function memoryStage(id: string, ids: Expression[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: cardOptions(ids, wordAudio),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: "Story: Little Bear's Day", zh: '看故事' },
        description: { en: 'From good morning to good night', zh: '小熊的一天, 从早上好到晚安' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 9 polite words', zh: '认识 9 个礼貌用语' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: cardOptions(IDS, wordAudio),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Which one is "thank you"?', zh: '听用语, 找场景' },
        stages: IDS.map((expression, index) => findStage(`stage-${index + 1}`, expression)),
        stickers: ['sticker-hello'],
    },
    {
        title: { en: 'What Do You Say?', zh: '怎么说' },
        description: { en: 'Pick the right words for each moment', zh: '看场景, 选出该说的话' },
        stages: SAY_ROUNDS.map(([target, wrong], index) => sayStage(`stage-${index + 1}`, target, wrong)),
    },
    {
        title: { en: 'Answer Back', zh: '接一接' },
        description: { en: "Thank you! — You're welcome!", zh: '别人说一句, 小熊怎么回答' },
        stages: REPLY_ROUNDS.map((round, index) => replyStage(`stage-${index + 1}`, round)),
        stickers: ['sticker-thank-you'],
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((ids, index) => memoryStage(`stage-${index + 1}`, ids)),
    },
    {
        title: { en: 'Act It Out', zh: '演一演' },
        description: { en: 'Listen to the talk and act it out at home', zh: '听对话, 和家人一起演一演' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card, listen and act it out!', zh: '点卡片听对话, 和家人一起演一演' },
                options: cardOptions(IDS, (expression) => `${AUDIO}/story-${expression}.mp3`),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-sorry'],
    },
]

/** 原来的 3 课被这 7 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前三课上 */
export const socialLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-social-${index + 1}`,
    level: 'S1',
    theme: 'Social',
    title: plan.title,
    description: plan.description,
    targetWords: EXPRESSIONS.map((e) => e.word),
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
