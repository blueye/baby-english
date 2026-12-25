import { BilingualText, Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { CHORUS, ENDING, SONG_SEASONS, SONG_WORDS, Season } from '@/components/story/seasonsThings'

/**
 * S1-Seasons Theme Lessons
 * ========================
 * 同步课本 Seasons 单元（故事书 It's Fun）单词卡上的 10 个词，
 * Unit 3 的重点句型 "It is fall." / "I can see red leaves." / "Leaves are falling." 原样用作 fall、leaves 两幕的台词，
 * Unit 4 的重点句型 "It's winter. It's snowing." / "I like colorful snow." / "Oh, my! I am crying."
 * 原样用作故事最后三幕的台词。
 * Lesson 1: 看故事 —— 小熊从春天走到冬天，一幕一个词
 * Lesson 2: 认一认 —— 单词卡点读
 * Lesson 3: 听一听 —— 听问题找图片，每个词一关
 * Lesson 4: 说一说 —— 看单词卡，从三句里选出对的一句，含 Unit 3、Unit 4 的重点句型
 * Lesson 5: 翻一翻 —— 翻牌配对，三轮覆盖全部单词
 * 课堂儿歌 The Seasons Song：核心词 spring, summer, fall, winter, flowers, sun, leaves, snow，
 * 重点句型 "Winter and spring, summer and fall." / "In the summer I love the sun."，
 * 每个季节再配一句季节特点：花开、天热、树叶变黄落下、下雪。台词在 src/data/seasonsSong.json。
 * Lesson 6: 唱一唱 —— 副歌、四季各一段（先唱 "I love the ..."，再唱季节特点）、结尾
 * Lesson 7: 认一认 —— 8 张单词卡点读
 * Lesson 8: 听一听 —— 听 "Which one is spring?" / "Where is the sun?" 找图片，每个词一关
 * Lesson 9: 说一说 —— 看东西选 "In the spring I love the flowers."，再看季节风景选季节特点
 * Lesson 10: 翻一翻 —— 翻牌配对，前两轮是季节和东西，第三轮把季节和它的东西配成一对
 * Lesson 11: 家庭趣味活动 —— 重看儿歌，跟着表演四季的动作，再看窗外问 "What season is it?"
 * Unit 3 的家庭趣味活动接在最后：
 * Lesson 12: 家庭趣味活动 —— 重看故事，先说 fall, leaves 和三句重点句，再点卡片核对
 *
 * 故事书的图片是课本单词卡的裁剪图（tools/generate_seasons_images.py），儿歌的单词卡由
 * tools/generate_seasons_song_images.cjs 渲染；音频由 tools/generate_seasons_audio.py 生成；
 * 故事每幕的动画在 src/components/story/itsFunScenes.tsx，儿歌的在 seasonsSongScenes.tsx。
 */

const AUDIO = '/audio/s1/seasons'
const IMAGE = '/images/seasons'

const SEASONS = ['spring', 'summer', 'fall', 'winter'] as const satisfies readonly Season[]
const isSeason = (word: string): word is Season => (SEASONS as readonly string[]).includes(word)

interface SeasonWord {
    zh: string
    /** 课本按季节分 Unit，同一季节的卡片画面互相包含（春天的卡上有花、冬天的卡上有雪），不能互为干扰项 */
    season: (typeof SEASONS)[number]
}

/** 按课本单词卡的顺序排列 */
const WORDS: Record<string, SeasonWord> = {
    spring: { zh: '春天', season: 'spring' },
    flowers: { zh: '花', season: 'spring' },
    summer: { zh: '夏天', season: 'summer' },
    stream: { zh: '小溪', season: 'summer' },
    fish: { zh: '鱼', season: 'summer' },
    fall: { zh: '秋天', season: 'fall' },
    leaves: { zh: '树叶', season: 'fall' },
    winter: { zh: '冬天', season: 'winter' },
    snow: { zh: '雪', season: 'winter' },
    crying: { zh: '哭', season: 'winter' },
}

const WORD_LIST = Object.keys(WORDS)

const imageOf = (word: string) => `${IMAGE}/${word}.jpg`
const songImage = (word: string) => `${IMAGE}/song-${word}.svg`

/** 另外三个季节各出一张干扰项，按目标词的序号在季节内轮转，让每关拿到不同的组合 */
function pickDistractors(target: string): string[] {
    const turn = WORD_LIST.indexOf(target)
    return SEASONS.filter((season) => season !== WORDS[target].season).map((season) => {
        const group = WORD_LIST.filter((word) => WORDS[word].season === season)
        return group[turn % group.length]
    })
}

/** 英文要与 tools/generate_seasons_audio.py 的 where_prompt 一致 */
function question(word: string, zh: string): { en: string; zh: string } {
    if (isSeason(word)) {
        return { en: `Which one is ${word}?`, zh: `哪个是${zh}?` }
    }
    if (word === 'crying') {
        return { en: 'Who is crying?', zh: '谁在哭?' }
    }
    if (word === 'flowers' || word === 'fish' || word === 'leaves') {
        return { en: `Where are the ${word}?`, zh: `${zh}在哪里?` }
    }
    return { en: `Where is the ${word}?`, zh: `${zh}在哪里?` }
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

function wordOptions(words: string[]): LessonOption[] {
    return words.map((word, index) => ({
        id: `opt-${index + 1}`,
        value: word,
        image: imageOf(word),
        audioUrl: `${AUDIO}/word-${word}.mp3`,
        correct: true,
    }))
}

const TAP_AND_LISTEN = { en: 'Tap a card and listen', zh: '点卡片, 听一听' }

function flashCardsStage(id: string, words: string[], prompt: BilingualText = TAP_AND_LISTEN): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt,
        options: wordOptions(words),
        rowOf: Math.min(words.length, 5),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: string): LessonStage {
    const options: LessonOption[] = [target, ...pickDistractors(target)].map(
        (word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            image: imageOf(word),
            correct: word === target,
        })
    )
    const shown = target.charAt(0).toUpperCase() + target.slice(1)

    return {
        id,
        type: 'listen-tap',
        prompt: question(target, WORDS[target].zh),
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options,
        feedback: feedback(`${shown}!`, `${WORDS[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 故事按季节排序；英文台词要包含本幕的词，并与 tools/generate_seasons_audio.py 的 STORY_LINES 一致 */
const STORY: Array<{ word: string; en: string; zh: string }> = [
    { word: 'spring', en: "It's spring!", zh: '春天来了!' },
    { word: 'flowers', en: 'I like flowers!', zh: '我喜欢花!' },
    { word: 'summer', en: "It's summer. It's hot!", zh: '夏天到了, 好热呀!' },
    { word: 'stream', en: 'Look! A stream. Splash, splash!', zh: '看! 一条小溪。哗啦哗啦!' },
    { word: 'fish', en: 'Fish! I see fish!', zh: '小鱼! 我看到小鱼了!' },
    { word: 'fall', en: 'It is fall.', zh: '秋天到了。' },
    { word: 'leaves', en: 'I can see red leaves. Leaves are falling.', zh: '我看到红红的树叶。树叶飘下来了。' },
    { word: 'winter', en: "It's winter. It's snowing.", zh: '冬天到了。下雪啦。' },
    { word: 'snow', en: 'I like colorful snow.', zh: '我喜欢彩色的雪。' },
    { word: 'crying', en: 'Oh, my! I am crying.', zh: '哎呀! 我哭了。' },
]

function storyStage(id: string, prompt: BilingualText = { en: "It's Fun", zh: "故事: It's Fun" }): LessonStage {
    return {
        id,
        type: 'story',
        prompt,
        scenes: STORY.map(({ word, en, zh }) => ({
            id: `fun-${word}`,
            word,
            text: { en, zh },
            audioUrl: `${AUDIO}/story-${word}.mp3`,
            image: imageOf(word),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 说一说的句子，英文要与 tools/generate_seasons_audio.py 的 SENTENCES 一致；fall 和两句 leaves 按 Unit 3 原文 */
const SENTENCES: Record<string, { en: string; zh: string; image: string }> = {
    spring: { en: "It's spring.", zh: '春天到了', image: imageOf('spring') },
    summer: { en: "It's summer.", zh: '夏天到了', image: imageOf('summer') },
    fall: { en: 'It is fall.', zh: '秋天到了', image: imageOf('fall') },
    'red-leaves': { en: 'I can see red leaves.', zh: '我看到红红的树叶', image: imageOf('leaves') },
    // 课本的树叶卡是一堆落在地上的叶子，换成儿歌里叶子正往下飘的秋景
    falling: { en: 'Leaves are falling.', zh: '树叶飘下来了', image: songImage('fall') },
    winter: { en: "It's winter.", zh: '冬天到了', image: imageOf('winter') },
    snow: { en: "It's snowing.", zh: '下雪了', image: imageOf('snow') },
    crying: { en: 'I am crying.', zh: '我哭了', image: imageOf('crying') },
}

/**
 * 每关的句子和两个错误句子。"It's winter." 和 "It's snowing." 对冬天、雪两张卡都说得通，不放在一起；
 * 秋天的三句对秋景和树叶都说得通，也不互为干扰项。
 */
const SAY_ROUNDS: Array<[string, string[]]> = [
    ['spring', ['summer', 'winter']],
    ['summer', ['spring', 'fall']],
    ['fall', ['summer', 'winter']],
    ['red-leaves', ['spring', 'crying']],
    ['falling', ['snow', 'summer']],
    ['winter', ['spring', 'fall']],
    ['snow', ['summer', 'crying']],
    ['crying', ['spring', 'snow']],
]

function sayStage(id: string, target: string, wrong: string[]): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出对的句子' },
        promptAudio: `${AUDIO}/look-and-say.mp3`,
        promptImage: SENTENCES[target].image,
        options: [target, ...wrong].map((key, index) => ({
            id: `opt-${index + 1}`,
            value: key,
            text: SENTENCES[key].en,
            audioUrl: `${AUDIO}/say-${key}.mp3`,
            correct: key === target,
        })),
        feedback: feedback(SENTENCES[target].en, `对了, ${SENTENCES[target].zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

function memoryStage(id: string, words: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: wordOptions(words),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 每轮 4 对（8 张），第三轮补齐前两轮没出现的 fish、crying */
const MEMORY_ROUNDS: string[][] = [
    ['spring', 'summer', 'fall', 'winter'],
    ['flowers', 'stream', 'leaves', 'snow'],
    ['fish', 'crying', 'flowers', 'leaves'],
]

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: LessonStage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Story Time', zh: '看故事' },
        description: { en: 'Little Bear walks through the four seasons', zh: '小熊走过春夏秋冬' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: "It's Fun: meet the 10 words", zh: "It's Fun: 认识 10 个单词" },
        stages: [flashCardsStage('stage-1', WORD_LIST)],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Listen to the question and find the picture', zh: '听问题, 找图片' },
        stages: WORD_LIST.map((word, index) => findStage(`stage-${index + 1}`, word)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'It is fall. / Leaves are falling. / I am crying.', zh: '看图选句子: It is fall. / Leaves are falling. / I am crying.' },
        stages: SAY_ROUNDS.map(([word, wrong], index) => sayStage(`stage-${index + 1}`, word, wrong)),
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((words, index) => memoryStage(`stage-${index + 1}`, words)),
        stickers: ['sticker-seasons-snow'],
    },
]

// ===== 儿歌 The Seasons Song =====

const wordAudio = (word: string) => `${AUDIO}/word-${word}.mp3`
const SONG_ZH: Record<string, string> = Object.fromEntries(
    SEASONS.flatMap((season) => [
        [season, SONG_SEASONS[season].zh],
        [SONG_SEASONS[season].thing, SONG_SEASONS[season].thingZh],
    ])
)

function songCardOptions(words: string[]): LessonOption[] {
    return words.map((word, index) => ({
        id: `opt-${index + 1}`,
        value: word,
        image: songImage(word),
        audioUrl: wordAudio(word),
        correct: true,
    }))
}

/** 副歌和结尾没有单个季节，按钮上写 seasons / love */
function songStage(id: string, prompt: BilingualText): LessonStage {
    const verse = SEASONS.map((season) => {
        const { love, feature } = SONG_SEASONS[season]
        return {
            id: `seasons-song-${season}`,
            word: season,
            text: { en: `${love.en} ${feature.en}`, zh: `${love.zh} ${feature.zh}` },
            audioUrl: `${AUDIO}/song-${season}.mp3`,
        }
    })
    return {
        id,
        type: 'story',
        prompt,
        scenes: [
            { id: 'seasons-song-chorus', word: 'seasons', text: CHORUS, audioUrl: `${AUDIO}/song-chorus.mp3` },
            ...verse,
            { id: 'seasons-song-end', word: 'love', text: ENDING, audioUrl: `${AUDIO}/song-end.mp3` },
        ],
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/**
 * 季节只和季节放在一起，东西只和东西放在一起：季节风景里画着本季节的东西，
 * 东西又和别的季节的风景混不起来（夏天的树也有叶子），这样每题只有一个答案。
 */
function songFindStage(id: string, target: string): LessonStage {
    const group = SONG_WORDS.filter((word) => isSeason(word) === isSeason(target))
    const shown = target.charAt(0).toUpperCase() + target.slice(1)
    return {
        id,
        type: 'listen-tap',
        prompt: question(target, SONG_ZH[target]),
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: group.map((word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            image: songImage(word),
            correct: word === target,
        })),
        feedback: feedback(`${shown}!`, `${SONG_ZH[target]}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 季节交替着问，先问季节再问东西 */
const SONG_FIND_ORDER = ['summer', 'winter', 'spring', 'fall', 'sun', 'snow', 'flowers', 'leaves']

type LineKind = 'love' | 'feature'

function songSentenceOption(kind: LineKind, season: Season, index: number, correct: boolean): LessonOption {
    return {
        id: `opt-${index + 1}`,
        value: `${kind}-${season}`,
        text: SONG_SEASONS[season][kind].en,
        audioUrl: `${AUDIO}/${kind}-${season}.mp3`,
        correct,
    }
}

/** 另外两个错误的季节，按季节的序号轮转 */
function otherSeasons(target: Season): Season[] {
    const turn = SEASONS.indexOf(target)
    return [1, 2].map((step) => SEASONS[(turn + step) % SEASONS.length])
}

/** love 看东西（花）选 "In the spring I love the flowers."；feature 看季节风景选季节特点 */
function songSayStage(id: string, kind: LineKind, target: Season): LessonStage {
    const line = SONG_SEASONS[target][kind]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出对的句子' },
        promptAudio: `${AUDIO}/look-and-say.mp3`,
        promptImage: songImage(kind === 'love' ? SONG_SEASONS[target].thing : target),
        options: [target, ...otherSeasons(target)].map((season, index) => songSentenceOption(kind, season, index, season === target)),
        feedback: feedback(line.en, `对了, ${line.zh}`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SONG_SAY_ORDER: Season[] = ['summer', 'spring', 'winter', 'fall']

function songMemoryStage(id: string, prompt: BilingualText, options: LessonOption[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt,
        options,
        feedback: feedback('Great job!', '太棒了!'),
    }
}

const FIND_PAIRS = { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' }

/** 第三轮：季节和它的东西配对，配上后读 "In the spring I love the flowers." */
const seasonThingPairs: LessonOption[] = SEASONS.map((season, index) => ({
    id: `opt-${index + 1}`,
    value: season,
    image: songImage(season),
    pair: { image: songImage(SONG_SEASONS[season].thing) },
    audioUrl: `${AUDIO}/love-${season}.mp3`,
    correct: true,
}))

/** 家庭活动：点季节卡听动作提示，大人和孩子一起表演 */
function actionStage(id: string): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt: {
            en: 'Act out each season: smell the flowers, fan yourself, watch the leaves fall, shiver in the snow.',
            zh: '点季节卡听提示, 和孩子一起表演: 春天闻花香, 夏天扇扇子, 秋天看树叶飘落, 冬天冷得发抖',
        },
        options: SEASONS.map((season, index) => ({
            id: `opt-${index + 1}`,
            value: season,
            image: songImage(season),
            audioUrl: `${AUDIO}/action-${season}.mp3`,
            correct: true,
        })),
        rowOf: 4,
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 家庭活动：问 "What season is it?"，停一下给孩子回答，再示范 "It's spring!" */
function askStage(id: string): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt: {
            en: 'Look out the window and ask: What season is it?',
            zh: '一起看看窗外, 问孩子 What season is it? 点卡片听示范, 问完会停一下给孩子回答',
        },
        options: SEASONS.map((season, index) => ({
            id: `opt-${index + 1}`,
            value: season,
            image: songImage(season),
            audioUrl: `${AUDIO}/ask-${season}.mp3`,
            correct: true,
        })),
        rowOf: 4,
        feedback: feedback('Great job!', '太棒了!'),
    }
}

const SONG_PROMPT = { en: 'Song: The Seasons Song', zh: '儿歌: The Seasons Song' }

const SONG_PLANS: LessonPlan[] = [
    {
        title: { en: 'Song: The Seasons Song', zh: '唱一唱' },
        description: { en: 'Winter and spring, summer and fall.', zh: '儿歌: 春天花开, 夏天好热, 秋天落叶, 冬天下雪' },
        stages: [songStage('stage-1', SONG_PROMPT)],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 8 words of the song', zh: '认识儿歌里的 8 个单词' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: songCardOptions(SONG_WORDS),
                rowOf: 4,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Which one is spring? Where is the sun?', zh: '听问题, 找季节和东西' },
        stages: SONG_FIND_ORDER.map((word, index) => songFindStage(`stage-${index + 1}`, word)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'In the summer I love the sun. / In summer, it\'s hot.', zh: '看图选句子: 我爱什么, 季节是什么样' },
        stages: [
            ...SONG_SAY_ORDER.map((season, index) => songSayStage(`stage-${index + 1}`, 'love', season)),
            ...SONG_SAY_ORDER.map((season, index) => songSayStage(`stage-${index + 5}`, 'feature', season)),
        ],
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards, then match each season with what you love', zh: '翻牌配对, 最后把季节和它的东西配成一对' },
        stages: [
            songMemoryStage('stage-1', FIND_PAIRS, songCardOptions([...SEASONS])),
            songMemoryStage('stage-2', FIND_PAIRS, songCardOptions(SEASONS.map((season) => SONG_SEASONS[season].thing))),
            songMemoryStage('stage-3', { en: 'Match each season with what you love in it', zh: '把季节和它的东西配成一对' }, seasonThingPairs),
        ],
    },
    {
        title: { en: 'Home Fun: Act Out the Seasons', zh: '家庭活动: 演一演四季' },
        description: { en: 'Sing along, act out each season, and ask "What season is it?"', zh: '跟着儿歌表演四季, 再看窗外说说现在是什么季节' },
        stages: [
            songStage('stage-1', { en: 'Sing along and act it out together', zh: '和孩子一起跟着唱, 边唱边做动作' }),
            actionStage('stage-2'),
            askStage('stage-3'),
        ],
        stickers: ['sticker-seasons-sun'],
    },
]

// ===== Unit 3 家庭趣味活动 =====

const FALL_WORDS = ['fall', 'leaves']
const FALL_SENTENCES = ['fall', 'red-leaves', 'falling']

const FALL_PLANS: LessonPlan[] = [
    {
        title: { en: "Home Fun: It's Fall", zh: '家庭活动: 秋天到了' },
        description: { en: 'Watch the story again, then say fall, leaves and the sentences', zh: '重看故事, 再练 fall, leaves 和三句重点句' },
        stages: [
            storyStage('stage-1', { en: 'Home Fun: watch the story again together', zh: '家庭趣味活动: 和孩子一起再看一遍故事' }),
            flashCardsStage('stage-2', FALL_WORDS, { en: 'Say the word first, then tap to check.', zh: '先让孩子看图说单词, 再点卡片听一听对不对' }),
            {
                id: 'stage-3',
                type: 'flash-cards',
                prompt: { en: 'Say the sentence first, then tap to check.', zh: '先让孩子看图说句子, 再点卡片听一听对不对' },
                options: FALL_SENTENCES.map((key, index) => ({
                    id: `opt-${index + 1}`,
                    value: SENTENCES[key].en,
                    image: SENTENCES[key].image,
                    audioUrl: `${AUDIO}/say-${key}.mp3`,
                    correct: true,
                })),
                rowOf: 3,
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
        stickers: ['sticker-seasons-leaves'],
    },
]

const UNITS: Array<{ words: readonly string[]; plans: LessonPlan[] }> = [
    { words: WORD_LIST, plans: PLANS },
    { words: SONG_WORDS, plans: SONG_PLANS },
    { words: FALL_WORDS, plans: FALL_PLANS },
]

/** 后加的课都接在最后，已有课程的 id 不变 */
export const seasonsLessons: LessonConfig[] = UNITS.flatMap(({ words, plans }) => plans.map((plan) => ({ plan, words }))).map(({ plan, words }, index) => ({
    id: `s1-seasons-${index + 1}`,
    level: 'S1',
    theme: 'Seasons',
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
