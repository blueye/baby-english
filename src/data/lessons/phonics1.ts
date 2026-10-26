import { Feedback, Grapheme, LessonConfig, LessonOption, LessonStage } from '@/types'
import {
    Keyword,
    SOUNDS,
    STORY,
    Sound,
    TRICKY_A,
    UNIT1_SOUNDS,
    UNSEEN_WORDS,
    UnseenWord,
    WORDS,
    WORD_LIST,
    Word,
    lettersOf,
    wordImage,
} from '@/components/story/phonicsThings'

/**
 * 自然拼读第 1 单元：s a t p i n
 * ==============================
 * 孩子已经认识字母名，这一单元把字母名换成字母音，学完 4 个音就开始拼读。
 * 顺序参考 Letters and Sounds 第 2 阶段（s a t p，再 i n），课程设计见 docs/phonics-curriculum.md。
 *
 * 每课都按"复习旧音 → 少量新内容 → 认词义 → 合音（先跟我练、再自己试）→ 拆音或拼词"循环：
 * Lesson 1: s a t p —— 本音动画、点读卡、听音选字母、听首音；认识 tap、pat，第一次拼读和拼写
 * Lesson 2: i n —— 复习 s a t p；认识 pin、tin、sit、pit 并拼读
 * Lesson 3: a 还是 i —— 认识 nap、pan、sip、ant；拼读，补中间的元音（中国孩子最难分的就是短元音）
 * Lesson 4: 拼一拼 —— 混合复习，大量自己试的拼读
 * Lesson 5: 自己拼 —— 先点圆点拆音，再自由摆字母、检查、自己改
 * Lesson 6: 故事 Nat and Pip —— 先教认读词 a（读 /ə/），再读可拼读的小故事，翻牌配对
 * Lesson 7: 单元小测 —— 没学过的词（tip、nip、tan、sap），不示范，建议隔天做，看能不能独立拼读
 *
 * 跟我练的关卡不计分；自己试时听整词算一次提示，用了提示这一关最多半分。
 * 每关标了练的是哪项技能（stage.skill），课后写进练习记录（src/utils/practice.ts）。
 *
 * 音频由 tools/generate_phonics_audio.py 生成，图片由 tools/generate_phonics_images.cjs 生成。
 */

const AUDIO = '/audio/s1/phonics1'
const IMAGE = '/images/phonics'

const letterImage = (letter: string) => `/images/letters/lower-${letter}.svg`
const grapheme = (letter: Sound): Grapheme => ({ text: letter, audioUrl: `${AUDIO}/sound-${letter}.mp3` })
const graphemesOf = (word: string) => lettersOf(word).map(grapheme)
const capital = (word: string) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`
const keyword = (sound: Sound, index: number): Keyword => SOUNDS[sound].keywords[index]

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

/** 关卡的 id 按在课里的顺序统一编号（见 stagesOf） */
type Stage = Omit<LessonStage, 'id'>

const options = (items: Array<Omit<LessonOption, 'id'>>): LessonOption[] => items.map((item, index) => ({ id: `opt-${index + 1}`, ...item }))

/** 图片选项：单词图，或者（还没学几个词的时候）例词图做干扰项 */
type Picture = Word | Keyword

function pictureOptions(target: Word, others: Picture[]): LessonOption[] {
    return options(
        [target, ...others].map((picture) =>
            typeof picture === 'string'
                ? { value: picture, image: wordImage(picture), audioUrl: `${AUDIO}/word-${picture}.mp3`, correct: picture === target }
                : { value: picture.word, image: picture.image, correct: false }
        )
    )
}

// ===== 字母音 =====

function soundStory(sounds: Sound[]): Stage {
    return {
        type: 'story',
        prompt: { en: 'Letter sounds', zh: '字母的音' },
        scenes: sounds.map((sound) => {
            const { ipa, keywords } = SOUNDS[sound]
            const main = keywords[0]
            return {
                id: `phonics-sound-${sound}`,
                word: sound,
                text: {
                    en: `${sound.toUpperCase()} says ${ipa}, ${ipa}, ${main.word}!`,
                    zh: `字母 ${sound.toUpperCase()} 发 ${ipa} 的音, ${main.word} 是${main.zh}`,
                },
                audioUrl: `${AUDIO}/chant-${sound}.mp3`,
                image: main.image,
            }
        }),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 字母卡听纯音，每个字母后面跟它的 3 个例词卡，听 "/s/, /s/, sun" */
function soundCards(sounds: Sound[]): Stage {
    return {
        type: 'flash-cards',
        prompt: { en: 'Tap a card: hear the sound', zh: '点卡片, 听字母的音' },
        // 一行一个字母：字母卡后面跟它的 3 个例词
        rowOf: 4,
        options: options(
            sounds.flatMap((sound) => [
                { value: sound, image: letterImage(sound), audioUrl: `${AUDIO}/sound-${sound}.mp3`, correct: true },
                ...SOUNDS[sound].keywords.map((item) => ({
                    value: item.word,
                    image: item.image,
                    audioUrl: `${AUDIO}/key-${item.word}.mp3`,
                    correct: true,
                })),
            ])
        ),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 听音选字母；choices 是选项里的全部字母 */
function whichLetter(target: Sound, choices: Sound[]): Stage {
    return {
        type: 'listen-tap',
        skill: 'sounds',
        prompt: { en: 'Which letter makes this sound?', zh: '哪个字母发这个音?' },
        promptAudio: `${AUDIO}/which-letter-${target}.mp3`,
        labels: 'hide',
        options: options(choices.map((letter) => ({ value: letter, image: letterImage(letter), audioUrl: `${AUDIO}/sound-${letter}.mp3`, correct: letter === target }))),
        feedback: feedback(`${target.toUpperCase()} says ${SOUNDS[target].ipa}!`, `对了, ${target} 发 ${SOUNDS[target].ipa}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 听音找首音相同的图：answer 是目标音的例词，decoys 是别的音的例词 */
function firstSound(target: Sound, answer: Keyword, decoys: Keyword[]): Stage {
    return {
        type: 'listen-tap',
        skill: 'sounds',
        prompt: { en: 'What starts with this sound?', zh: '哪个图片的开头是这个音?' },
        promptAudio: `${AUDIO}/first-sound-${target}.mp3`,
        // 单词小字写在图下，给陪着的大人看；孩子还不会读，靠听首音选
        labels: 'quiet',
        options: options(
            [answer, ...decoys].map((item) => ({
                value: item.word,
                image: item.image,
                audioUrl: `${AUDIO}/key-${item.word}.mp3`,
                correct: item === answer,
            }))
        ),
        feedback: feedback(`${capital(answer.word)}!`, `对了, ${answer.word} 以 ${SOUNDS[target].ipa} 开头`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 听一个音，找出所有以它开头的图：目标音的 3 个例词，混进另外 5 个 */
function soundHunt(target: Sound, index: number): Stage {
    const others = UNIT1_SOUNDS.filter((sound) => sound !== target)
    const decoys = others.map((sound, i) => keyword(sound, (index + i) % 3))
    return {
        type: 'find-all',
        skill: 'sounds',
        prompt: { en: 'Find all the pictures that start with this sound!', zh: `找出所有以 ${SOUNDS[target].ipa} 开头的图片` },
        promptAudio: `${AUDIO}/find-all-${target}.mp3`,
        labels: 'quiet',
        options: options([
            ...SOUNDS[target].keywords.map((item) => ({ value: item.word, image: item.image, audioUrl: `${AUDIO}/key-${item.word}.mp3`, correct: true })),
            ...decoys.map((item) => ({ value: item.word, image: item.image, correct: false })),
        ]),
        feedback: feedback('You found them all!', '全找到啦!'),
        hints: { after: 3, type: 'highlight' },
    }
}

// ===== 词义 =====

/** 拼读之前先认识这些词：图放大，动作词由小熊示范，读词再用词说一句 */
function meetWords(words: Word[]): Stage {
    return {
        type: 'story',
        prompt: { en: 'New words', zh: '认识新词' },
        scenes: words.map((word) => ({
            id: `phonics-word-${word}`,
            word,
            text: WORDS[word].meet,
            audioUrl: `${AUDIO}/meet-${word}.mp3`,
            image: wordImage(word),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

// ===== 合音 =====

/** 机器人说话：听分开读的 "p - i - n"，不看字母，口头合音 */
function robotTalk(target: Word, others: Picture[]): Stage {
    return {
        type: 'listen-tap',
        skill: 'blending',
        prompt: { en: 'Robot talk! What is it?', zh: '机器人把音分开说, 是哪个词?' },
        promptAudio: `${AUDIO}/robot-${target}.mp3`,
        promptImage: `${IMAGE}/robot.svg`,
        labels: 'hide',
        options: pictureOptions(target, others),
        feedback: feedback(`${lettersOf(target).join(' - ')}, ${target}!`, `对了, 是 ${target} ${WORDS[target].zh}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 看字母合音：guided 是跟我练（示范后再选，不计分），否则是自己试 */
function blend(target: Word, others: Picture[], mode: 'guided' | 'independent'): Stage {
    const guided = mode === 'guided'
    return {
        type: 'blend',
        mode,
        skill: 'blending',
        prompt: guided ? { en: 'Blend with me!', zh: '点字母听音, 再点箭头拼起来' } : { en: 'Read it!', zh: '自己拼一拼, 选出图片' },
        promptAudio: `${AUDIO}/${guided ? 'prompt-blend' : 'prompt-blend-try'}.mp3`,
        graphemes: graphemesOf(target),
        wordAudio: `${AUDIO}/blend-${target}.mp3`,
        options: pictureOptions(target, others),
        feedback: feedback(`${capital(target)}!`, `${target} 是${WORDS[target].zh}`),
        hints: { after: 1, type: 'highlight' },
    }
}

/** 听词选单词卡：单元小测用，unseen 的词整个单元都没出现过 */
function readCheck(target: Word | UnseenWord, others: Array<Word | UnseenWord>): Stage {
    const unseen = (UNSEEN_WORDS as readonly string[]).includes(target)
    return {
        type: 'listen-tap',
        skill: 'blending',
        ...(unseen ? { unseen } : {}),
        prompt: { en: `Which word is ${target}?`, zh: `哪个是 ${target}? 读一读每个词` },
        promptAudio: `${AUDIO}/which-word-${target}.mp3`,
        labels: 'hide',
        options: options(
            [target, ...others].map((word) => ({ value: word, image: `${IMAGE}/read-${word}.svg`, audioUrl: `${AUDIO}/word-${word}.mp3`, correct: word === target }))
        ),
        feedback: feedback(`${capital(target)}!`, `对了, ${target}`),
    }
}

// ===== 拆音和拼词 =====

const vowelIndex = (word: string) => lettersOf(word).findIndex((letter) => letter === 'a' || letter === 'i')

function middleSound(target: Word | UnseenWord, unseen = false): Stage {
    const vowel = vowelIndex(target)
    const other: Sound = lettersOf(target)[vowel] === 'a' ? 'i' : 'a'
    return {
        type: 'build-word',
        skill: 'segmenting',
        ...(unseen ? { unseen } : {}),
        prompt: { en: 'a or i?', zh: '中间是 a 还是 i?' },
        promptAudio: `${AUDIO}/middle-${target}.mp3`,
        ...(unseen ? {} : { promptImage: wordImage(target as Word) }),
        graphemes: graphemesOf(target),
        blanks: [vowel],
        tiles: [grapheme(other)],
        wordAudio: `${AUDIO}/built-${target}.mp3`,
        feedback: feedback(`${capital(target)}!`, `对了, ${target}`),
        hints: { after: 1, type: 'highlight' },
    }
}

/** 多给的字母块：已学过、又不在这个词里的一个元音和一个辅音 */
function extraTiles(target: string, known: Sound[]): Grapheme[] {
    const letters = lettersOf(target)
    const spare = known.filter((letter) => !letters.includes(letter))
    const vowel = spare.find((letter) => letter === 'a' || letter === 'i')
    const consonant = spare.find((letter) => letter !== 'a' && letter !== 'i')
    return [vowel, consonant].filter((letter): letter is Sound => !!letter).map(grapheme)
}

/** 拼写：默认是跟我拼（填错的字母放不进去），independent 是自己拼（先拆音、再摆、检查、自己改） */
function spell(target: Word | UnseenWord, known: Sound[], mode?: 'independent', unseen = false): Stage {
    return {
        type: 'build-word',
        skill: 'spelling',
        ...(mode ? { mode } : {}),
        ...(unseen ? { unseen } : {}),
        prompt: mode ? { en: 'Say the sounds, then spell it!', zh: '先拆开每个音, 再拼出这个词' } : { en: 'Spell the word!', zh: '听一听, 把这个词拼出来' },
        promptAudio: `${AUDIO}/spell-${target}.mp3`,
        ...(unseen ? {} : { promptImage: wordImage(target as Word) }),
        graphemes: graphemesOf(target),
        tiles: extraTiles(target, known),
        wordAudio: `${AUDIO}/built-${target}.mp3`,
        feedback: feedback(`${capital(target)}!`, `拼对了, ${target}`),
        hints: { after: 2, type: 'highlight' },
    }
}

// ===== 认读词和故事 =====

/** 认读词 a：一颗心标出特殊的部分（读 /ə/），再听它放在词前面怎么读 */
function trickyWord(): Stage {
    return {
        type: 'flash-cards',
        prompt: TRICKY_A.note,
        options: options([
            { value: 'a', image: `${IMAGE}/tricky-a.svg`, audioUrl: `${AUDIO}/tricky-a.mp3`, correct: true },
            ...TRICKY_A.phrases.map((word) => ({ value: `a ${word}`, image: wordImage(word), audioUrl: `${AUDIO}/a-${word}.mp3`, correct: true })),
        ]),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

const STORY_SCENES = ['nat-sits', 'nat-tin', 'pip-pan', 'tap-tin', 'pip-pats', 'nat-pip-nap']

function storyStage(): Stage {
    return {
        type: 'story',
        prompt: { en: 'Nat and Pip', zh: '故事: Nat and Pip' },
        scenes: STORY.map((line, i) => ({
            id: `phonics-${STORY_SCENES[i]}`,
            word: line.word,
            text: { en: line.en, zh: line.zh },
            audioUrl: `${AUDIO}/story-${i + 1}.mp3`,
            ...(line.image ? { image: wordImage(line.image) } : {}),
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 图片和单词配对：单词卡上只有字母，要读出来才知道配哪张图 */
function wordMemory(words: Word[]): Stage {
    return {
        type: 'memory-match',
        prompt: { en: 'Match the picture and the word', zh: '翻牌: 图片配单词' },
        labels: 'hide',
        options: options(
            words.map((word) => ({
                value: word,
                image: wordImage(word),
                pair: { image: `${IMAGE}/text-${word}.svg` },
                audioUrl: `${AUDIO}/word-${word}.mp3`,
                correct: true,
            }))
        ),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

// ===== 课程编排 =====

const SATP: Sound[] = ['s', 'a', 't', 'p']
const ALL = UNIT1_SOUNDS

interface LessonPlan {
    title: { en: string; zh: string }
    description: { en: string; zh: string }
    stages: Stage[]
    stickers?: string[]
}

const PLANS: LessonPlan[] = [
    {
        title: { en: 'Sounds: s a t p', zh: '认识 s a t p' },
        description: { en: 'S says /s/; first words: tap, pat', zh: '字母名是 S, 字母音是 /s/; 拼出第一个词' },
        stages: [
            soundStory(SATP),
            soundCards(SATP),
            whichLetter('t', SATP),
            whichLetter('s', SATP),
            whichLetter('p', SATP),
            firstSound('a', keyword('a', 1), [keyword('s', 1), keyword('t', 1)]),
            firstSound('p', keyword('p', 0), [keyword('a', 0), keyword('s', 2)]),
            meetWords(['tap', 'pat']),
            robotTalk('tap', ['pat', keyword('a', 1)]),
            blend('tap', ['pat', keyword('s', 1)], 'guided'),
            blend('pat', ['tap', keyword('s', 0)], 'independent'),
            spell('tap', SATP),
            spell('pat', SATP),
        ],
    },
    {
        title: { en: 'Sounds: i n', zh: '认识 i n' },
        description: { en: 'Two more sounds; pin, tin, sit, pit', zh: '复习 s a t p, 再学 i n' },
        stages: [
            whichLetter('a', SATP),
            soundStory(['i', 'n']),
            soundCards(['i', 'n']),
            whichLetter('i', ['i', 'n', 'a', 't']),
            whichLetter('n', ['n', 'i', 'p', 's']),
            firstSound('i', keyword('i', 1), [keyword('n', 0), keyword('a', 2)]),
            meetWords(['pin', 'tin', 'sit', 'pit']),
            robotTalk('pin', ['tin', 'pit']),
            robotTalk('sit', ['pit', 'pat']),
            blend('tin', ['pin', 'tap'], 'guided'),
            blend('pin', ['tin', 'pat'], 'independent'),
            blend('pit', ['pat', 'sit'], 'independent'),
            spell('sit', ALL),
            spell('pin', ALL),
            spell('tin', ALL),
        ],
    },
    {
        title: { en: 'a or i?', zh: 'a 还是 i' },
        description: { en: 'New words: nap, pan, sip, ant', zh: '认识新词, 听中间的元音' },
        stages: [
            soundHunt('s', 0),
            meetWords(['nap', 'pan', 'sip', 'ant']),
            robotTalk('nap', ['tap', 'pin']),
            robotTalk('sip', ['sit', 'nap']),
            blend('pan', ['pin', 'nap'], 'guided'),
            blend('nap', ['tap', 'pan'], 'independent'),
            blend('sip', ['sit', 'nap'], 'independent'),
            blend('ant', ['pan', 'nap'], 'independent'),
            middleSound('pan'),
            middleSound('pin'),
            middleSound('pat'),
            middleSound('pit'),
            spell('nap', ALL),
            spell('pan', ALL),
        ],
    },
    {
        title: { en: 'Read It', zh: '拼一拼' },
        description: { en: 'Read the words on your own', zh: '复习字母音, 自己拼读' },
        stages: [
            soundHunt('n', 1),
            whichLetter('p', ['p', 'n', 'i', 't']),
            whichLetter('i', ['i', 'a', 's', 'n']),
            robotTalk('tin', ['pin', 'tap']),
            blend('sit', ['sip', 'pit'], 'independent'),
            blend('tap', ['pat', 'nap'], 'independent'),
            blend('pan', ['pin', 'nap'], 'independent'),
            blend('tin', ['pin', 'tap'], 'independent'),
            blend('nap', ['pan', 'tap'], 'independent'),
            middleSound('sit'),
            middleSound('nap'),
            spell('pin', ALL),
            spell('sip', ALL),
            spell('ant', ALL),
        ],
    },
    {
        title: { en: 'Spell It', zh: '自己拼' },
        description: { en: 'Say the sounds, build the word, check it', zh: '先拆音, 再拼词, 拼错了自己改' },
        stages: [
            soundHunt('t', 2),
            blend('pit', ['pat', 'sit'], 'independent'),
            blend('sip', ['sit', 'nap'], 'independent'),
            middleSound('tap'),
            middleSound('sip'),
            spell('sit', ALL, 'independent'),
            spell('pan', ALL, 'independent'),
            spell('tin', ALL, 'independent'),
            spell('nap', ALL, 'independent'),
            spell('pit', ALL, 'independent'),
            spell('sip', ALL, 'independent'),
        ],
    },
    {
        title: { en: 'Story: Nat and Pip', zh: '故事: Nat and Pip' },
        description: { en: 'The little word a, then a story', zh: '先学小词 a, 再读小故事' },
        stages: [trickyWord(), storyStage(), wordMemory(['ant', 'tin', 'pan', 'pin']), wordMemory(['nap', 'sit', 'tap', 'pit'])],
        stickers: ['sticker-phonics-ant'],
    },
    {
        title: { en: 'Unit Check', zh: '单元小测' },
        description: { en: 'New words, no help: best on another day', zh: '没学过的词, 不示范; 最好隔天再做' },
        stages: [
            whichLetter('n', ['n', 'p', 'a', 's']),
            whichLetter('a', ['a', 'i', 't', 'n']),
            readCheck('tip', ['pit', 'tap']),
            readCheck('nip', ['pin', 'nap']),
            readCheck('tan', ['tin', 'ant']),
            readCheck('sap', ['sip', 'tap']),
            middleSound('nip', true),
            spell('tip', ALL, 'independent', true),
            spell('tan', ALL, 'independent', true),
        ],
    },
]

const stagesOf = (plan: LessonPlan): LessonStage[] => plan.stages.map((stage, index) => ({ ...stage, id: `stage-${index + 1}` }))

export const phonics1Lessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-phonics1-${index + 1}`,
    level: 'S1',
    theme: 'Phonics1',
    title: plan.title,
    description: plan.description,
    targetWords: WORD_LIST,
    order: index + 1,
    stages: stagesOf(plan),
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
