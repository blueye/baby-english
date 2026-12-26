import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { ROOM_LAYOUT, TOYS, roomHotspot } from '@/components/story/christmasThings'
import christmas from '../christmas.json'

/**
 * S1-Christmas Theme Lessons
 * ==========================
 * 课堂儿歌 What Do You Want for Christmas?（Super Simple Songs）：核心词 train, robot, teddy bear, Santa, rocket，
 * 重点句型 "What do you want for Christmas?" / "I want a train." / "I want a robot." / "Santa!"。
 * 课后活动是和孩子一起画愿望单：问 "What do you want for Christmas?"，孩子画一样玩具并说 "I want a ...!"，顶上写 Santa，"寄"给圣诞老人。
 * 内容放在圣诞夜小熊家的客厅：圣诞老人来了，一样一样问小熊想要什么，想要的玩具出现在小熊的想法泡泡里。
 * Lesson 1: 看故事 —— 圣诞老人来了，小熊说出想要的四样玩具
 * Lesson 2: 认一认 —— 五个单词卡，再跟读重点句
 * Lesson 3: 听一听 —— 听 "I want a robot." 找出玩具
 * Lesson 4: 说一说 —— 看小熊想要的玩具，从三句里选出对的一句
 * Lesson 5: 找一找 —— 听圣诞老人问、小熊答，在客厅的圣诞树下点出那样玩具
 * Lesson 6: 翻一翻 —— 翻出两张一样的玩具，再把玩具和小熊的愿望配起来
 * Lesson 7: 家庭趣味活动 —— 重看故事，轮流问 "What do you want for Christmas?"，挑一样玩具写进给圣诞老人的愿望单
 *
 * 台词在 christmas.json；图片由 `node tools/generate_cards.cjs christmas` 渲染，
 * 音频由 `python3 tools/generate_theme_audio.py christmas` 生成，故事动画在 src/components/story/christmasScenes.tsx。
 * 歌词是唱片的版权内容，这里不照搬，只用课堂给出的词和句型。
 */

type Scene = (typeof christmas.scenes)[number]

const AUDIO = '/audio/s1/christmas'

const card = (name: string) => `/images/christmas/${name}.svg`
const audio = (name: string) => `${AUDIO}/${name}.mp3`
const SCENE = Object.fromEntries(christmas.scenes.map((scene) => [scene.id, scene])) as Record<string, Scene>
const idOf = (word: string) => (christmas.ids as Record<string, string>)[word]
/** 玩具配小熊许愿的图，"Santa!" 配小熊向圣诞老人招手的图 */
const sentenceCard = (id: string) => card(id === 'santa' ? 'hi-santa' : `want-${id}`)

function feedback(en: string, zh: string): Feedback {
    return {
        correct: { message: { en, zh }, audioUrl: '/audio/feedback/correct.mp3' },
        incorrect: { message: { en: 'Try again!', zh: '再试一次!' }, audioUrl: '/audio/feedback/try-again.mp3' },
    }
}

const answerFeedback = (id: string) => feedback(SCENE[id].answer.en, SCENE[id].answer.zh)

function storyStage(id: string, prompt: BilingualText): LessonStage {
    return {
        id,
        type: 'story',
        prompt,
        scenes: christmas.scenes.map((scene) => ({
            id: `christmas-${scene.id}`,
            word: scene.word,
            text: { en: `${scene.cue.en} ${scene.answer.en}`, zh: scene.cue.zh + scene.answer.zh },
            audioUrl: audio(`story-${scene.id}`),
            image: card(scene.id),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function flashStage(id: string, prompt: BilingualText, cards: Array<Pick<LessonOption, 'value' | 'image' | 'audioUrl'>>, rowOf?: number): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt,
        options: cards.map((option, index) => ({ id: `opt-${index + 1}`, ...option, correct: true })),
        ...(rowOf ? { rowOf } : {}),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

const WORD_CARDS = christmas.words.map((word) => ({ value: word, image: card(idOf(word)), audioUrl: audio(`word-${idOf(word)}`) }))
const SENTENCE_CARDS = [
    { value: christmas.question.en, image: card('ask'), audioUrl: audio('line-ask') },
    ...christmas.scenes.map((scene) => ({ value: scene.answer.en, image: sentenceCard(scene.id), audioUrl: audio(`line-${scene.id}`) })),
]
const HOME_CARDS = TOYS.map((toy) => ({ value: `${christmas.question.en} ${SCENE[toy].answer.en}`, image: card(`want-${toy}`), audioUrl: audio(`home-${toy}`) }))

/** 每关的两个干扰项轮着换，火车和火箭读音不像，可以放在一起 */
const ROUNDS: Array<[string, string[]]> = [
    ['train', ['robot', 'rocket']],
    ['teddy', ['train', 'robot']],
    ['rocket', ['teddy', 'train']],
    ['santa', ['robot', 'teddy']],
    ['robot', ['rocket', 'teddy']],
]

/** 听句子找玩具；卡片下的字会泄露答案，所以不显示 */
function findStage(id: string, target: string, others: string[]): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: 'Listen and tap the matching picture.', zh: '听小熊说，点出它想要的东西。' },
        promptAudio: audio(`line-${target}`),
        options: [target, ...others].map((name, index) => ({ id: `opt-${index + 1}`, value: name, image: card(name), correct: name === target })),
        labels: 'hide',
        feedback: answerFeedback(target),
        hints: { after: 2, type: 'highlight' },
    }
}

function sayStage(id: string, target: string, others: string[]): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出小熊说的话' },
        promptAudio: audio('question-say'),
        promptImage: sentenceCard(target),
        options: [target, ...others].map((name, index) => ({
            id: `opt-${index + 1}`,
            value: name,
            text: SCENE[name].answer.en,
            audioUrl: audio(`line-${name}`),
            correct: name === target,
        })),
        feedback: answerFeedback(target),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 放故事里那一幕的对话（圣诞老人问、小熊答），在客厅大图里点出说到的东西 */
function roomStage(id: string, target: string): LessonStage {
    const zh = (christmas.zh as Record<string, string>)[target]
    const { word } = SCENE[target]
    return {
        id,
        type: 'tap-spot',
        prompt: { en: 'Listen and tap it in the room.', zh: `听一听，在客厅里点出${zh}` },
        promptAudio: audio(`story-${target}`),
        promptImage: card('room'),
        options: ROOM_LAYOUT.map((spot, index) => ({
            id: `opt-${index + 1}`,
            value: spot.who,
            hotspot: roomHotspot(spot),
            audioUrl: audio(`word-${spot.who}`),
            correct: spot.who === target,
        })),
        feedback: feedback(`${word[0].toUpperCase()}${word.slice(1)}!`, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 第一轮翻出一样的两张玩具；第二轮把玩具和小熊许愿的图配起来，配上后读 "I want a train." */
const SAME_PAIRS = TOYS.map((toy, index) => ({ id: `opt-${index + 1}`, value: toy, image: card(toy), audioUrl: audio(`word-${toy}`), correct: true }))
const WISH_PAIRS = TOYS.map((toy, index) => ({
    id: `opt-${index + 1}`,
    value: toy,
    image: card(toy),
    pair: { image: card(`want-${toy}`) },
    audioUrl: audio(`line-${toy}`),
    correct: true,
}))

function memoryStage(id: string, prompt: BilingualText, options: LessonOption[]): LessonStage {
    return { id, type: 'memory-match', prompt, options, feedback: feedback('Great job!', '太棒了!') }
}

const santaLine = SCENE.santa.cue

interface LessonPlan {
    title: BilingualText
    description: BilingualText
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story: What Do You Want for Christmas?', zh: '看故事 · 圣诞节想要什么' },
        description: { en: 'Santa! I want a train.', zh: '圣诞老人来了，小熊说出想要的玩具' },
        stages: [storyStage('stage-1', { en: 'What Do You Want for Christmas?', zh: '圣诞节你想要什么' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet train, robot, teddy bear, Santa and rocket', zh: '认识五个单词，跟读句子' },
        stages: [
            flashStage('stage-1', { en: 'Tap a card. Listen and say the word.', zh: '点卡片，听一听，再说一遍。' }, WORD_CARDS),
            flashStage('stage-2', { en: 'Tap a picture and say the sentence.', zh: '点图片听一听，跟读完整的句子。' }, SENTENCE_CARDS, 3),
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'I want a robot.', zh: '听小熊说，找出它想要的东西' },
        stages: ROUNDS.map(([target, others], index) => findStage(`stage-${index + 1}`, target, others)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'I want a teddy bear.', zh: '看图，选出小熊说的话' },
        stages: [...ROUNDS].reverse().map(([target, others], index) => sayStage(`stage-${index + 1}`, target, others)),
    },
    {
        title: { en: 'Under the Tree', zh: '找一找' },
        description: { en: 'What do you want for Christmas?', zh: '听圣诞老人和小熊的对话，在客厅里点出来' },
        stages: ['train', 'santa', 'teddy', 'rocket', 'robot'].map((target, index) => roomStage(`stage-${index + 1}`, target)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Find the pairs, then match each toy to the wish', zh: '翻牌配对，再把玩具和小熊的愿望配起来' },
        stages: [
            memoryStage('stage-1', { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' }, SAME_PAIRS),
            memoryStage('stage-2', { en: 'Match each toy to Little Bear\'s wish', zh: '把玩具和小熊想要它的图配成一对' }, WISH_PAIRS),
        ],
    },
    {
        title: { en: 'Home Fun: A Wish List for Santa', zh: '家庭活动: 给圣诞老人的愿望单' },
        description: { en: 'Ask "What do you want for Christmas?" and make a wish list', zh: '轮流问 What do you want for Christmas?，画一张愿望单' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍故事' }),
            flashStage(
                'stage-2',
                {
                    en: 'Tap a card: "What do you want for Christmas?" Your child answers in the pause, then hears Little Bear. Then ask your child the same question.',
                    zh: '点卡片听 "What do you want for Christmas?"，停顿时让孩子先说 "I want a ..."，再听小熊说。然后换您来问孩子',
                },
                HOME_CARDS,
                4,
            ),
            {
                id: 'stage-3',
                type: 'shopping-list',
                prompt: {
                    en: 'Make a wish list for Santa! Pick one toy and say "I want a ...". Then draw it on paper and write "Santa" at the top.',
                    zh: '做一张给圣诞老人的愿望单：挑一样玩具，跟着说 "I want a ..."。再和孩子在纸上画出来，顶上写 Santa，"寄"给圣诞老人',
                },
                options: TOYS.map((toy) => ({
                    id: toy,
                    value: SCENE[toy].word,
                    image: card(toy),
                    audioUrl: audio(`line-${toy}`),
                    correct: true,
                })),
                listSize: 1,
                listTitle: { en: '🎅 Dear Santa', zh: '🎅 写给圣诞老人' },
                finale: { text: { en: santaLine.en, zh: santaLine.zh }, audioUrl: audio('line-merry') },
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-christmas-santa'],
    },
]

export const christmasLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-christmas-${index + 1}`,
    level: 'S1',
    theme: 'Christmas',
    title: plan.title,
    description: plan.description,
    targetWords: [...christmas.words],
    unit: 1,
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
