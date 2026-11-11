import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import {
    BIG_BAG_LINE,
    GO_LINE,
    HERE_LINE,
    LOVE_PUZZLE_LINE,
    RED_CAR_LINE,
    STORY,
    StoryPage,
    TOY_STORY,
    TOY_WORDS,
    TOY_WORD_ZH,
    ToyWord,
    WANTS,
    WORDS,
    WORD_ZH,
    Word,
    thisIsLine,
} from '@/components/story/marketThings'

/**
 * S1-Market Theme Lessons
 * =======================
 * 同步课本 Go to the Market 单元。
 * Unit 1：核心词 bag, list, market，
 * 重点句型 "This is a bag / a market / a list." / "I can see a big bag." / "Let's go to the market."。
 * Lesson 1: 看故事 —— 妈妈拿出购物清单和袋子，小熊挑了个大袋子，一起去市场
 * Lesson 2: 认一认 —— 3 张单词卡点读
 * Lesson 3: 听一听 —— 听问题找图片，再听两句重点句找图（大袋子和小袋子比一比）
 * Lesson 4: 说一说 —— 看图，从三句里选出对的一句
 * Lesson 5: 翻一翻 —— 翻牌配对，两轮
 * Lesson 6: 跟着说 —— 对应课后的家庭练习：点卡片听小熊说重点句，再跟着说
 * Unit 4：核心词 car, puzzle，重点句型 "Here you are!" / "I love this puzzle!" / "I want a red car!"。
 * Lesson 7: 看故事 —— 在玩具摊，小熊想要红色小汽车，妈妈递给他；又看到一盒拼图，妈妈也递给他
 * Lesson 8: 认一认 —— car, puzzle 单词卡点读
 * Lesson 9: 听一听 —— 听问题找图片，再从三辆车里找红色的，最后听 "Here you are!" 找图
 * Lesson 10: 涂一涂 —— 听小熊说想要哪辆车，选颜料给小汽车上色，妈妈说 "Here you are!"
 * Lesson 11: 说一说 —— 看图，从三句里选出对的一句
 * Lesson 12: 翻一翻 —— 翻牌配对，两轮，第一轮带上 Unit 1 的词
 * Lesson 13: 家庭趣味活动 —— 重看整个故事，读学过的词，再挑三样东西写一张自己的购物清单
 *
 * 图片由 tools/generate_market_images.cjs 渲染，音频由 tools/generate_market_audio.py 生成；
 * 故事每幕的动画在 src/components/story/goToTheMarketScenes.tsx。
 * 后面的 Unit 接着往 PLANS 后面加课，已有课程的 id 不变。
 */

const AUDIO = '/audio/s1/market'
const IMAGE = '/images/market'

const card = (name: string) => `${IMAGE}/${name}.svg`

/** 除了核心词，还有几张句子图：大袋子、去市场、想要红色小汽车、递给你、喜欢拼图 */
interface Picture {
    card: string
    /** 卡片下面显示的字 */
    label: string
    /** 小熊或妈妈说的整句 */
    sentence: string
    sentenceAudio: string
}

type PictureKey = Word | ToyWord | 'big-bag' | 'go' | 'want-car' | 'here-car' | 'love-puzzle'

const wordPicture = (word: Word | ToyWord): Picture => ({
    card: word,
    label: word,
    sentence: thisIsLine(word),
    sentenceAudio: `${AUDIO}/this-is-${word}.mp3`,
})

const PICTURES: Record<PictureKey, Picture> = {
    bag: wordPicture('bag'),
    list: wordPicture('list'),
    market: wordPicture('market'),
    'big-bag': { card: 'big-bag', label: 'big bag', sentence: BIG_BAG_LINE, sentenceAudio: `${AUDIO}/big-bag.mp3` },
    go: { card: 'go', label: "let's go", sentence: GO_LINE, sentenceAudio: `${AUDIO}/go.mp3` },
    car: wordPicture('car'),
    puzzle: wordPicture('puzzle'),
    'want-car': { card: 'want-car', label: 'I want a red car', sentence: RED_CAR_LINE, sentenceAudio: `${AUDIO}/want-red-car.mp3` },
    'here-car': { card: 'here-car', label: 'here you are', sentence: HERE_LINE, sentenceAudio: `${AUDIO}/here-you-are.mp3` },
    'love-puzzle': { card: 'love-puzzle', label: 'I love this puzzle', sentence: LOVE_PUZZLE_LINE, sentenceAudio: `${AUDIO}/love-puzzle.mp3` },
}

const WORD_NAMES: Record<Word | ToyWord, string> = { ...WORD_ZH, ...TOY_WORD_ZH }
const isWord = (key: PictureKey): key is Word | ToyWord => key in WORD_NAMES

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

function storyStage(id: string, pages: StoryPage[], prompt: BilingualText): LessonStage {
    return {
        id,
        type: 'story',
        prompt,
        scenes: pages.map((page) => ({
            id: `market-${page.id}`,
            word: page.word,
            text: { en: page.lines.map((line) => line.en).join(' '), zh: page.zh },
            audioUrl: `${AUDIO}/story-${page.id}.mp3`,
            image: card(page.card),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function pictureOptions(keys: PictureKey[], target: PictureKey | null, audioOf?: (key: PictureKey) => string): LessonOption[] {
    return keys.map((key, index) => ({
        id: `opt-${index + 1}`,
        value: PICTURES[key].label,
        image: card(PICTURES[key].card),
        ...(audioOf ? { audioUrl: audioOf(key) } : {}),
        correct: target === null || key === target,
    }))
}

const wordAudio = (key: PictureKey) => (isWord(key) ? `${AUDIO}/word-${key}.mp3` : PICTURES[key].sentenceAudio)

function findStage(id: string, target: Word | ToyWord, keys: PictureKey[] = [...WORDS]): LessonStage {
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is the ${target}?`, zh: `${WORD_NAMES[target]}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: pictureOptions(keys, target),
        feedback: feedback(thisIsLine(target), `${WORD_NAMES[target]}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/**
 * 听整句找图，distractors 是干扰图的文件名，answer 缺省为这句的图；卡片下的字会泄露答案，所以不显示。
 * "I want a red car!" 用单独的红色小汽车做答案，和蓝色、黄色的比颜色。
 */
function findSentenceStage(
    id: string,
    target: 'big-bag' | 'go' | 'want-car' | 'here-car',
    distractors: string[],
    zh: string,
    answer = PICTURES[target].card,
): LessonStage {
    const { sentence, sentenceAudio } = PICTURES[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: sentence, zh },
        promptAudio: sentenceAudio,
        options: [answer, ...distractors].map((name, index) => ({
            id: `opt-${index + 1}`,
            value: name,
            image: card(name),
            correct: name === answer,
        })),
        labels: 'hide',
        feedback: feedback(sentence, '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

const QUESTIONS = {
    'what-is-this': { en: "What's this?", zh: '这是什么?' },
    'what-can-you-see': { en: 'What can you see?', zh: '你看到了什么?' },
    'what-does-bear-say': { en: 'What does Little Bear say?', zh: '小熊说什么?' },
    'what-does-mama-say': { en: 'What does Mama say?', zh: '妈妈说什么?' },
}

/** 看图选句子；Unit 1 的词问 "What's this?"，大袋子问 "What can you see?"，Unit 4 另给干扰句和问题 */
function sayStage(id: string, target: PictureKey, others?: PictureKey[], question?: keyof typeof QUESTIONS): LessonStage {
    const unit1Word = target in WORD_ZH
    const choices = others ?? (unit1Word ? WORDS.filter((word) => word !== target) : ['list', 'market'])
    const ask = question ?? (unit1Word ? 'what-is-this' : 'what-can-you-see')
    return {
        id,
        type: 'animal-identification',
        prompt: QUESTIONS[ask],
        promptAudio: `${AUDIO}/${ask}.mp3`,
        promptImage: card(PICTURES[target].card),
        options: [target, ...choices].map((key, index) => ({
            id: `opt-${index + 1}`,
            value: key,
            text: PICTURES[key].sentence,
            audioUrl: PICTURES[key].sentenceAudio,
            correct: key === target,
        })),
        feedback: feedback(PICTURES[target].sentence, '对了!'),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对（8 张） */
function memoryStages(rounds: PictureKey[][]): LessonStage[] {
    return rounds.map((keys, index) => ({
        id: `stage-${index + 1}`,
        type: 'memory-match' as const,
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: pictureOptions(keys, null, wordAudio),
        feedback: feedback('Great job!', '太棒了!'),
    }))
}

/** 小熊说想要哪辆车，选对颜料给没上色的小汽车涂上；结束时妈妈说 "Here you are!" */
function paintCarStage(id: string, color: 'red' | 'blue'): LessonStage {
    const want = WANTS.find((thing) => thing.id === `${color}-car`)!
    return {
        id,
        type: 'paint',
        prompt: { en: want.line, zh: color === 'red' ? '小熊想要红色的小汽车, 找找红色颜料!' : '小熊还想要蓝色的小汽车, 找找蓝色颜料!' },
        promptAudio: `${AUDIO}/want-${want.id}.mp3`,
        promptImage: card('car-blank'),
        revealImage: card(want.card),
        options: ['red', 'blue', 'yellow'].map((pot) => ({
            id: pot,
            value: pot,
            image: `/images/colors/pot-${pot}.svg`,
            correct: pot === color,
        })),
        finale: { text: { en: HERE_LINE, zh: '给你!' }, audioUrl: `${AUDIO}/here-you-are.mp3` },
        feedback: feedback(HERE_LINE, '给你!'),
        hints: { after: 2, type: 'highlight' },
    }
}

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const UNIT1: LessonPlan[] = [
    {
        title: { en: 'Story: Go to the Market', zh: '看故事' },
        description: { en: "Let's go to the market!", zh: '和小熊、妈妈一起去市场' },
        stages: [storyStage('stage-1', STORY, { en: 'Go to the Market', zh: '故事: 去市场' })],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 3 words', zh: '认识 bag, list, market' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: pictureOptions([...WORDS], null, wordAudio),
                rowOf: 3,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is the bag?', zh: '听一听, 找图片' },
        stages: [
            ...WORDS.map((word, index) => findStage(`stage-${index + 1}`, word)),
            findSentenceStage('stage-4', 'big-bag', ['small-bag', 'list'], '我看到一个大袋子。'),
            findSentenceStage('stage-5', 'go', ['bag', 'list'], '我们去市场吧。'),
        ],
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'This is a list.', zh: '看图选句子' },
        stages: (['list', 'bag', 'big-bag', 'market'] as PictureKey[]).map((key, index) => sayStage(`stage-${index + 1}`, key)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: memoryStages([
            ['bag', 'list', 'market', 'go'],
            ['list', 'market', 'big-bag', 'go'],
        ]),
    },
    {
        title: { en: 'Say It with Little Bear', zh: '跟着说' },
        description: { en: 'This is a bag. Let\'s go to the market!', zh: '听小熊说, 再跟着说一说' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: {
                    en: 'Tap a card, listen and say it. Then find a bag at home: "This is a bag!"',
                    zh: '点卡片听小熊说, 跟着说一说; 再在家里找一个袋子, 说 "This is a bag!"',
                },
                options: (['list', 'bag', 'big-bag', 'go', 'market'] as PictureKey[]).map((key, index) => ({
                    id: `opt-${index + 1}`,
                    value: PICTURES[key].sentence,
                    image: card(PICTURES[key].card),
                    audioUrl: PICTURES[key].sentenceAudio,
                    correct: true,
                })),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-market-bag'],
    },
]

const UNIT4: LessonPlan[] = [
    {
        title: { en: 'Story: At the Toy Stall', zh: '看故事: 买玩具' },
        description: { en: 'I want a red car!', zh: '在市场的玩具摊买小汽车和拼图' },
        stages: [storyStage('stage-1', TOY_STORY, { en: 'At the Toy Stall', zh: '故事: 买玩具' })],
    },
    {
        title: { en: 'Look & Listen: Toys', zh: '认一认: 玩具' },
        description: { en: 'Meet car and puzzle', zh: '认识 car, puzzle' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: pictureOptions([...TOY_WORDS], null, wordAudio),
                rowOf: 2,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find: Toys', zh: '听一听: 玩具' },
        description: { en: 'Where is the car?', zh: '听一听, 找图片' },
        stages: [
            findStage('stage-1', 'car', ['car', 'puzzle', 'bag']),
            findStage('stage-2', 'puzzle', ['car', 'puzzle', 'bag']),
            findSentenceStage('stage-3', 'want-car', ['blue-car', 'yellow-car'], '我想要红色的小汽车!', 'car'),
            findSentenceStage('stage-4', 'here-car', ['puzzle', 'bag'], '给你!'),
        ],
    },
    {
        title: { en: 'Paint the Car', zh: '涂一涂' },
        description: { en: 'I want a red car!', zh: '小熊想要哪辆车? 选颜料涂一涂' },
        stages: [paintCarStage('stage-1', 'red'), paintCarStage('stage-2', 'blue')],
    },
    {
        title: { en: 'Say It: Toys', zh: '说一说: 玩具' },
        description: { en: 'I love this puzzle!', zh: '看图选句子' },
        stages: [
            sayStage('stage-1', 'car', ['puzzle', 'bag'], 'what-is-this'),
            sayStage('stage-2', 'want-car', ['love-puzzle', 'here-car'], 'what-does-bear-say'),
            sayStage('stage-3', 'here-car', ['want-car', 'love-puzzle'], 'what-does-mama-say'),
            sayStage('stage-4', 'love-puzzle', ['want-car', 'puzzle'], 'what-does-bear-say'),
        ],
    },
    {
        title: { en: 'Flip & Match: Toys', zh: '翻一翻: 玩具' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: memoryStages([
            ['car', 'puzzle', 'bag', 'list'],
            ['puzzle', 'want-car', 'here-car', 'love-puzzle'],
        ]),
    },
    {
        title: { en: 'Home Fun: My Shopping List', zh: '家庭活动: 我的购物清单' },
        description: { en: 'Watch the whole story again and make your own list', zh: '和孩子重看整个故事, 读学过的词, 写一张自己的购物清单' },
        stages: [
            storyStage('stage-1', [...STORY, ...TOY_STORY], {
                en: 'Home Fun: watch the whole story again together',
                zh: '家庭趣味活动: 和孩子一起再看一遍整个故事',
            }),
            {
                id: 'stage-2',
                type: 'flash-cards',
                prompt: {
                    en: 'Read the words from the story. Say each one when you hear it.',
                    zh: '读一读故事里学过的词, 听到哪个就说哪个',
                },
                options: pictureOptions([...WORDS, ...TOY_WORDS], null, wordAudio),
                feedback: feedback('Great job!', '太棒了!'),
            },
            {
                id: 'stage-3',
                type: 'shopping-list',
                prompt: {
                    en: 'Make your own shopping list! Tap three things and say "I want ...".',
                    zh: '写一张自己的购物清单: 挑三样东西, 跟着说 "I want ..."; 再和孩子在纸上画一张',
                },
                options: WANTS.map((thing) => ({
                    id: thing.id,
                    value: thing.label,
                    image: card(thing.card),
                    audioUrl: `${AUDIO}/want-${thing.id}.mp3`,
                    correct: true,
                })),
                listSize: 3,
                finale: { text: { en: HERE_LINE, zh: '给你!' }, audioUrl: `${AUDIO}/here-you-are.mp3` },
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-market-car'],
    },
]

const UNITS: Array<{ words: readonly string[]; plans: LessonPlan[] }> = [
    { words: WORDS, plans: UNIT1 },
    { words: TOY_WORDS, plans: UNIT4 },
]

export const marketLessons: LessonConfig[] = UNITS.flatMap(({ words, plans }) => plans.map((plan) => ({ plan, words }))).map(({ plan, words }, index) => ({
    id: `s1-market-${index + 1}`,
    level: 'S1',
    theme: 'Market',
    title: plan.title,
    description: plan.description,
    targetWords: [...words],
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
