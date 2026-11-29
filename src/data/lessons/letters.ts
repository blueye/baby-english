import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { ABC_LINES } from '@/components/story/abcSong'

/**
 * S1-Letters Theme Lessons（按显示顺序）
 * ========================
 * 唱一唱: ABC Song，字母歌动画，唱到哪个字母哪块牌弹出来
 * Lesson 1: A B C D E
 * Lesson 2: F G H I J
 * Lesson 3: K L M N O
 * Lesson 4: P Q R S T
 * Lesson 5: U V W X Y Z
 * 找一找: 一堆字母里找出所有的 A/a、b、d、p、m、M，专练形近字母
 * Lesson 6: A-Z review, drills the confusable pairs
 *
 * 每个分组课以单词卡点读开场，以大小写翻牌配对收尾。
 *
 * 字母是唯一一个 26 项、每项两种字形的主题，逐关手写会有近三千行重复结构，
 * 因此这里用关卡构造函数表达，六课的编排集中在文件末尾的 LESSON_PLAN 里。
 */

const AUDIO = '/audio/s1/letters'
const IMAGE = '/images/letters'
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'

/**
 * 首次学习阶段，形近字母不互为干扰项：低幼期一旦形成 b/d 这类混淆很难纠正。
 * 第 6 课通过 forcedDistractors 显式把它们放在一起做对比。
 */
const CONFUSABLE: Record<string, string> = {
    a: 'o',
    b: 'dpq',
    c: 'go',
    d: 'bpq',
    e: 'f',
    f: 'et',
    g: 'qjy',
    h: 'n',
    i: 'jlt',
    j: 'ig',
    k: 'x',
    l: 'it',
    m: 'nw',
    n: 'mh',
    o: 'cq',
    p: 'bdqr',
    q: 'bdpg',
    r: 'p',
    s: 'z',
    t: 'lif',
    u: 'vwn',
    v: 'wuy',
    w: 'mvu',
    x: 'k',
    y: 'vg',
    z: 's',
}

interface ExampleWord {
    word: string
    zh: string
    image: string
}

/** 例词优先复用其他主题已有的图片，仅 7 个字母需要专属素材 */
const EXAMPLE_WORDS: Record<string, ExampleWord> = {
    a: { word: 'Apple', zh: '苹果', image: '/images/fruits/apple.svg' },
    b: { word: 'Banana', zh: '香蕉', image: '/images/fruits/banana.svg' },
    c: { word: 'Cow', zh: '奶牛', image: '/images/farm/cow.svg' },
    d: { word: 'Duck', zh: '鸭子', image: '/images/farm/duck.svg' },
    e: { word: 'Elephant', zh: '大象', image: '/images/animals/elephant.svg' },
    f: { word: 'Foot', zh: '脚', image: '/images/body/foot.svg' },
    g: { word: 'Grape', zh: '葡萄', image: '/images/fruits/grape.svg' },
    h: { word: 'Hand', zh: '手', image: '/images/body/hand.svg' },
    i: { word: 'Ice cream', zh: '冰淇淋', image: `${IMAGE}/word-ice-cream.svg` },
    j: { word: 'Juice', zh: '果汁', image: `${IMAGE}/word-juice.svg` },
    k: { word: 'Kiwi', zh: '猕猴桃', image: '/images/fruits/kiwi.svg' },
    l: { word: 'Lemon', zh: '柠檬', image: '/images/fruits/lemon.svg' },
    m: { word: 'Monkey', zh: '猴子', image: '/images/animals/monkey.svg' },
    n: { word: 'Nose', zh: '鼻子', image: '/images/body/nose.svg' },
    o: { word: 'Orange', zh: '橙子', image: '/images/fruits/orange.svg' },
    p: { word: 'Pig', zh: '猪', image: '/images/farm/pig.svg' },
    q: { word: 'Queen', zh: '女王', image: `${IMAGE}/word-queen.svg` },
    r: { word: 'Red', zh: '红色', image: '/images/colors/red.svg' },
    s: { word: 'Sheep', zh: '绵羊', image: '/images/farm/sheep.svg' },
    t: { word: 'Turtle', zh: '乌龟', image: '/images/animals/turtle.svg' },
    u: { word: 'Umbrella', zh: '雨伞', image: `${IMAGE}/word-umbrella.svg` },
    v: { word: 'Van', zh: '面包车', image: `${IMAGE}/word-van.svg` },
    w: { word: 'Watermelon', zh: '西瓜', image: '/images/fruits/watermelon.svg' },
    x: { word: 'Xylophone', zh: '木琴', image: `${IMAGE}/word-xylophone.svg` },
    y: { word: 'Yellow', zh: '黄色', image: '/images/colors/yellow.svg' },
    z: { word: 'Zebra', zh: '斑马', image: `${IMAGE}/word-zebra.svg` },
}

const card = (letter: string, upper: boolean) =>
    `${IMAGE}/${upper ? 'upper' : 'lower'}-${letter}.svg`

const glyph = (letter: string, upper: boolean) => (upper ? letter.toUpperCase() : letter)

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
 * 从已学过的字母池中挑干扰项。轮转起点让不同关卡拿到不同干扰项，
 * 池子太小时才退回使用形近字母。
 */
function pickDistractors(target: string, pool: string, count: number): string[] {
    const banned = CONFUSABLE[target] ?? ''
    const candidates = pool.split('').filter((letter) => letter !== target)
    const safe = candidates.filter((letter) => !banned.includes(letter))
    const risky = candidates.filter((letter) => banned.includes(letter))

    const offset = safe.length > 0 ? ALPHABET.indexOf(target) % safe.length : 0
    const rotated = [...safe.slice(offset), ...safe.slice(0, offset)]

    return [...rotated, ...risky].slice(0, count)
}

function letterOptions(
    target: string,
    distractors: string[],
    upper: boolean
): LessonOption[] {
    return [target, ...distractors].map((letter, index) => ({
        id: `opt-${index + 1}`,
        value: glyph(letter, upper),
        image: card(letter, upper),
        correct: letter === target,
    }))
}

interface StageContext {
    /** 到本课为止累计学过的字母，用作干扰项池，天然形成滚动复习 */
    pool: string
    forcedDistractors?: string[]
}

/** 听字母名，从同一字形的卡片中点选 */
function tapLetterStage(
    id: string,
    target: string,
    upper: boolean,
    optionCount: number,
    ctx: StageContext
): LessonStage {
    const distractors =
        ctx.forcedDistractors ?? pickDistractors(target, ctx.pool, optionCount - 1)
    const shown = glyph(target, upper)

    return {
        id,
        type: 'listen-tap',
        prompt: {
            en: `Tap the letter ${target.toUpperCase()}`,
            zh: `点击字母 ${target.toUpperCase()}`,
        },
        promptAudio: `${AUDIO}/tap-${target}.mp3`,
        options: letterOptions(target, distractors, upper),
        feedback: feedback(`${shown}!`, `找到了 ${shown}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 看一种字形的卡片，从另一种字形中找出同一个字母 */
function matchCaseStage(
    id: string,
    target: string,
    fromUpper: boolean,
    optionCount: number,
    ctx: StageContext
): LessonStage {
    const distractors =
        ctx.forcedDistractors ?? pickDistractors(target, ctx.pool, optionCount - 1)

    return {
        id,
        type: 'listen-tap',
        promptImage: card(target, fromUpper),
        prompt: fromUpper
            ? { en: 'Find the small letter', zh: '找出它的小写' }
            : { en: 'Find the big letter', zh: '找出它的大写' },
        promptAudio: fromUpper ? `${AUDIO}/find-small.mp3` : `${AUDIO}/find-big.mp3`,
        options: letterOptions(target, distractors, !fromUpper),
        feedback: fromUpper
            ? {
                correct: {
                    message: {
                        en: `${target.toUpperCase()} and ${target}!`,
                        zh: `${target.toUpperCase()} 和 ${target} 是一对!`,
                    },
                    audioUrl: '/audio/feedback/correct.mp3',
                },
                incorrect: {
                    message: { en: 'Try again!', zh: '再试一次!' },
                    audioUrl: '/audio/feedback/try-again.mp3',
                },
            }
            : feedback(
                `${target} and ${target.toUpperCase()}!`,
                `${target} 和 ${target.toUpperCase()} 是一对!`
            ),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 听"大写/小写"的指令，在同一个字母的两种字形中选 */
function bigOrLittleStage(id: string, target: string, wantUpper: boolean): LessonStage {
    const upperCase = target.toUpperCase()

    return {
        id,
        type: 'multiple-choice',
        prompt: wantUpper
            ? { en: `Find the big letter ${upperCase}`, zh: `找出大写的 ${upperCase}` }
            : { en: `Find the small letter ${upperCase}`, zh: `找出小写的 ${upperCase}` },
        promptAudio: wantUpper ? `${AUDIO}/big-${target}.mp3` : `${AUDIO}/little-${target}.mp3`,
        options: [
            {
                id: 'opt-1',
                value: upperCase,
                image: card(target, true),
                correct: wantUpper,
            },
            {
                id: 'opt-2',
                value: target,
                image: card(target, false),
                correct: !wantUpper,
            },
        ],
        feedback: feedback(
            wantUpper ? `Big ${upperCase}!` : `Small ${target}!`,
            wantUpper ? `这是大写 ${upperCase}!` : `这是小写 ${target}!`
        ),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 看字母卡，从几段声音里选出它的读音 */
function letterSoundStage(
    id: string,
    target: string,
    upper: boolean,
    optionCount: number,
    ctx: StageContext
): LessonStage {
    const distractors =
        ctx.forcedDistractors ?? pickDistractors(target, ctx.pool, optionCount - 1)

    return {
        id,
        type: 'multiple-choice',
        promptImage: card(target, upper),
        prompt: { en: 'Which one is this letter?', zh: '这个字母怎么读?' },
        promptAudio: `${AUDIO}/which-sound.mp3`,
        // 选项文字统一为音符，否则字母直接写在选项上就不用听了
        options: [target, ...distractors].map((letter, index) => ({
            id: `opt-${index + 1}`,
            value: letter.toUpperCase(),
            text: '🎵',
            audioUrl: `${AUDIO}/name-${letter}.mp3`,
            correct: letter === target,
        })),
        feedback: feedback(
            `Yes, ${glyph(target, upper)}!`,
            `对了, 这是 ${glyph(target, upper)}!`
        ),
        hints: { after: 2, type: 'highlight' },
    }
}

/** "A is for apple" —— 借例词图把字母音和字形绑起来 */
function startsWithStage(
    id: string,
    target: string,
    optionCount: number,
    ctx: StageContext
): LessonStage {
    const distractors =
        ctx.forcedDistractors ?? pickDistractors(target, ctx.pool, optionCount - 1)
    const example = EXAMPLE_WORDS[target]

    return {
        id,
        type: 'multiple-choice',
        promptImage: example.image,
        prompt: {
            en: `${example.word} starts with which letter?`,
            zh: `${example.word}(${example.zh}) 是哪个字母开头?`,
        },
        promptAudio: `${AUDIO}/isfor-${target}.mp3`,
        options: [target, ...distractors].map((letter, index) => ({
            id: `opt-${index + 1}`,
            value: letter.toUpperCase(),
            image: card(letter, true),
            correct: letter === target,
        })),
        feedback: feedback(
            `${target.toUpperCase()} is for ${example.word}!`,
            `${target.toUpperCase()} 是 ${example.word} 的开头!`
        ),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 认一认：并排展示大小写，点卡片听 "A is for apple" */
function flashCardsStage(id: string, letters: string): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
        options: letters.split('').map((letter, index) => ({
            id: `opt-${index + 1}`,
            value: `${letter.toUpperCase()} ${letter}`,
            image: `${IMAGE}/pair-${letter}.svg`,
            audioUrl: `${AUDIO}/isfor-${letter}.mp3`,
            correct: true,
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 翻一翻：大写和小写配成一对，翻开时读字母名 */
function caseMemoryStage(id: string, letters: string): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Match the big and small letters', zh: '把大写和小写配成一对' },
        options: letters.split('').map((letter, index) => ({
            id: `opt-${index + 1}`,
            value: letter.toUpperCase(),
            image: card(letter, true),
            pair: { image: card(letter, false), text: letter },
            audioUrl: `${AUDIO}/name-${letter}.mp3`,
            correct: true,
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

interface Hunt {
    /** 音频 hunt-{id}.mp3，提示语要与 tools/generate_letters_audio.py 的 HUNT_FILES 一致 */
    id: string
    /** 每个字符一张卡，大写字符用大写卡 */
    targets: string
    others: string
    prompt: { en: string; zh: string }
    done: { en: string; zh: string }
}

/** 每轮 12 张卡里 4 张是目标，干扰项尽量用形近字母 */
const HUNTS: Hunt[] = [
    {
        id: 'a',
        targets: 'AaAa',
        others: 'EeHhTtKk',
        prompt: { en: 'Find all the letter A, big and small', zh: '找出所有的 A 和 a' },
        done: { en: "All the A's!", zh: '所有的 A 都找到了!' },
    },
    {
        id: 'b',
        targets: 'bbbb',
        others: 'ddddppqq',
        prompt: { en: 'Find all the small letter b', zh: '找出所有的小写 b' },
        done: { en: "All the b's!", zh: '所有的 b 都找到了!' },
    },
    {
        id: 'd',
        targets: 'dddd',
        others: 'bbbbqqpp',
        prompt: { en: 'Find all the small letter d', zh: '找出所有的小写 d' },
        done: { en: "All the d's!", zh: '所有的 d 都找到了!' },
    },
    {
        id: 'p',
        targets: 'pppp',
        others: 'qqqqbbdd',
        prompt: { en: 'Find all the small letter p', zh: '找出所有的小写 p' },
        done: { en: "All the p's!", zh: '所有的 p 都找到了!' },
    },
    {
        id: 'm',
        targets: 'mmmm',
        others: 'nnnnhhww',
        prompt: { en: 'Find all the small letter m', zh: '找出所有的小写 m' },
        done: { en: "All the m's!", zh: '所有的 m 都找到了!' },
    },
    {
        id: 'big-m',
        targets: 'MMMM',
        others: 'WWWWNNNN',
        prompt: { en: 'Find all the big letter M', zh: '找出所有的大写 M' },
        done: { en: "All the M's!", zh: '所有的 M 都找到了!' },
    },
]

function huntStage(id: string, hunt: Hunt): LessonStage {
    const tiles = [...hunt.targets].map((g) => ({ g, correct: true })).concat([...hunt.others].map((g) => ({ g, correct: false })))
    return {
        id,
        type: 'find-all',
        prompt: hunt.prompt,
        promptAudio: `${AUDIO}/hunt-${hunt.id}.mp3`,
        options: tiles.map(({ g, correct }, index) => {
            const letter = g.toLowerCase()
            return {
                id: `opt-${index + 1}`,
                value: g,
                image: card(letter, g !== letter),
                audioUrl: `${AUDIO}/name-${letter}.mp3`,
                correct,
            }
        }),
        feedback: feedback(hunt.done.en, hunt.done.zh),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 字母歌：四句各一幕，最后一幕 "Now I know my ABCs"；动画在 src/components/story/abcScenes.tsx */
function abcSongStage(id: string): LessonStage {
    const lines = ABC_LINES.map((line, i) => {
        const first = line[0].toUpperCase()
        const last = line[line.length - 1].toUpperCase()
        return {
            id: `abc-${i + 1}`,
            word: `${first}-${last}`,
            text: { en: line.toUpperCase().split('').join(', '), zh: `字母歌: ${first} 到 ${last}` },
            audioUrl: `${AUDIO}/abc-${i + 1}.mp3`,
            image: card(line[0], true),
        }
    })
    return {
        id,
        type: 'story',
        prompt: { en: 'ABC Song', zh: '字母歌' },
        scenes: [
            ...lines,
            {
                id: `abc-${ABC_LINES.length + 1}`,
                word: 'ABC',
                text: { en: "Now I know my ABCs. Next time won't you sing with me?", zh: '我会唱字母歌啦, 下次和我一起唱吧!' },
                audioUrl: `${AUDIO}/abc-${ABC_LINES.length + 1}.mp3`,
            },
        ],
        feedback: feedback('Great job!', '太棒了!'),
    }
}

interface LessonPlan {
    /** 课程 id 的序号 s1-letters-{id}；学习进度按 id 记录，后加的课排在前面也不改已有课的 id */
    id: number
    letters: string
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    /** 干扰项池，累计前几课的字母形成滚动复习 */
    pool: string
    optionCount: number
    stickers?: string[]
    badge?: string
    build: (plan: LessonPlan) => LessonStage[]
}

function standardStages(plan: LessonPlan): LessonStage[] {
    const [l1, l2, l3, l4, l5, l6] = plan.letters.split('')
    const ctx: StageContext = { pool: plan.pool }
    const n = plan.optionCount
    const stages: LessonStage[] = []
    let seq = 0
    const nextId = () => `stage-${++seq}`

    stages.push(flashCardsStage(nextId(), plan.letters))

    // 大写认读
    stages.push(tapLetterStage(nextId(), l1, true, n, ctx))
    stages.push(tapLetterStage(nextId(), l2, true, n, ctx))
    stages.push(tapLetterStage(nextId(), l3, true, n, ctx))

    // 小写认读
    stages.push(tapLetterStage(nextId(), l4, false, n, ctx))
    stages.push(tapLetterStage(nextId(), l5, false, n, ctx))
    if (l6) {
        stages.push(tapLetterStage(nextId(), l6, false, n, ctx))
    }

    // 大小写互找
    stages.push(matchCaseStage(nextId(), l1, true, n, ctx))
    stages.push(matchCaseStage(nextId(), l4, false, n, ctx))

    // 听大小写指令
    stages.push(bigOrLittleStage(nextId(), l2, true))
    stages.push(bigOrLittleStage(nextId(), l5, false))

    // 看字母选声音
    stages.push(letterSoundStage(nextId(), l3, true, 3, ctx))
    stages.push(letterSoundStage(nextId(), l1, false, 3, ctx))

    // 例词首字母
    stages.push(startsWithStage(nextId(), l2, n, ctx))

    // 大小写配对，取本课最后四个字母，正好一屏 8 张牌
    stages.push(caseMemoryStage(nextId(), plan.letters.slice(-4)))

    return stages
}

function reviewStages(): LessonStage[] {
    const ctx: StageContext = { pool: ALPHABET }
    const stages: LessonStage[] = []
    let seq = 0
    const nextId = () => `stage-${++seq}`

    // 形近字母对比：这里刻意把 CONFUSABLE 里的字母放进同一组选项
    const contrasts: Array<[string, string[]]> = [
        ['b', ['d', 'p', 'q']],
        ['d', ['b', 'q', 'p']],
        ['m', ['n', 'w', 'h']],
        ['u', ['v', 'w', 'n']],
    ]
    contrasts.forEach(([target, distractors]) => {
        stages.push(
            tapLetterStage(nextId(), target, false, 4, { pool: ALPHABET, forcedDistractors: distractors })
        )
    })

    // 双向大小写互找，覆盖全表
    stages.push(matchCaseStage(nextId(), 'p', true, 4, ctx))
    stages.push(matchCaseStage(nextId(), 'q', false, 4, ctx))
    stages.push(matchCaseStage(nextId(), 'g', true, 4, ctx))
    stages.push(matchCaseStage(nextId(), 'n', false, 4, ctx))

    stages.push(bigOrLittleStage(nextId(), 'r', true))
    stages.push(bigOrLittleStage(nextId(), 'k', false))

    stages.push(letterSoundStage(nextId(), 'j', true, 3, ctx))
    stages.push(letterSoundStage(nextId(), 'w', false, 3, ctx))

    stages.push(startsWithStage(nextId(), 'z', 4, ctx))

    // 形近的 b d p q 做大小写配对
    stages.push(caseMemoryStage(nextId(), 'bdpq'))

    return stages
}

function songStages(): LessonStage[] {
    return [abcSongStage('stage-1')]
}

function huntStages(): LessonStage[] {
    return HUNTS.map((hunt, index) => huntStage(`stage-${index + 1}`, hunt))
}

/** 按显示顺序排列 */
const LESSON_PLANS: LessonPlan[] = [
    {
        id: 7,
        letters: ALPHABET,
        title: { en: 'ABC Song', zh: '唱一唱' },
        description: { en: 'Sing the ABC song with Little Bear', zh: '和小熊一起唱字母歌' },
        pool: ALPHABET,
        optionCount: 4,
        build: songStages,
    },
    {
        id: 1,
        letters: 'abcde',
        title: { en: 'Letters A - E', zh: '字母 A - E' },
        description: { en: 'Meet A, B, C, D and E', zh: '认识 A, B, C, D, E' },
        pool: 'abcde',
        optionCount: 3,
        stickers: ['sticker-letters-abc'],
        build: standardStages,
    },
    {
        id: 2,
        letters: 'fghij',
        title: { en: 'Letters F - J', zh: '字母 F - J' },
        description: { en: 'Meet F, G, H, I and J', zh: '认识 F, G, H, I, J' },
        pool: 'abcdefghij',
        optionCount: 4,
        stickers: ['sticker-letters-fgh'],
        build: standardStages,
    },
    {
        id: 3,
        letters: 'klmno',
        title: { en: 'Letters K - O', zh: '字母 K - O' },
        description: { en: 'Meet K, L, M, N and O', zh: '认识 K, L, M, N, O' },
        pool: 'abcdefghijklmno',
        optionCount: 4,
        stickers: ['sticker-letters-klm'],
        build: standardStages,
    },
    {
        id: 4,
        letters: 'pqrst',
        title: { en: 'Letters P - T', zh: '字母 P - T' },
        description: { en: 'Meet P, Q, R, S and T', zh: '认识 P, Q, R, S, T' },
        pool: 'abcdefghijklmnopqrst',
        optionCount: 4,
        stickers: ['sticker-letters-pqr'],
        build: standardStages,
    },
    {
        id: 5,
        letters: 'uvwxyz',
        title: { en: 'Letters U - Z', zh: '字母 U - Z' },
        description: { en: 'Meet U, V, W, X, Y and Z', zh: '认识 U, V, W, X, Y, Z' },
        pool: ALPHABET,
        optionCount: 4,
        stickers: ['sticker-letters-xyz'],
        build: standardStages,
    },
    {
        id: 8,
        letters: 'abdpm',
        title: { en: 'Letter Hunt', zh: '找一找' },
        description: { en: 'Find all the b, d, p and m', zh: '在一堆字母里找出所有的 b, d, p, m' },
        pool: ALPHABET,
        optionCount: 4,
        build: huntStages,
    },
    {
        id: 6,
        letters: 'bdpqmn',
        title: { en: 'A to Z Review', zh: 'A 到 Z 大复习' },
        description: { en: 'Tell apart b/d, p/q, m/n and u/v', zh: '分清 b/d, p/q, m/n, u/v' },
        pool: ALPHABET,
        optionCount: 4,
        stickers: ['sticker-letters-complete'],
        badge: 'badge-letters-complete',
        build: reviewStages,
    },
]

export const lettersLessons: LessonConfig[] = LESSON_PLANS.map((plan, index) => ({
    id: `s1-letters-${plan.id}`,
    level: 'S1',
    theme: 'Letters',
    title: plan.title,
    description: plan.description,
    targetWords: plan.letters.split(''),
    order: index + 1,
    stages: plan.build(plan),
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
        ...(plan.badge ? { badge: plan.badge } : {}),
    },
}))
