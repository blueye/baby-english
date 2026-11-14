import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { FamilyMember, FamilyPerson, PHOTO_LAYOUT, SONG_PHOTO_LAYOUT, photoHotspot } from '@/components/story/familyLayout'
import { CHORUS, LIKES, SONG, SONG_PERSON, SONG_WORDS, SongWord, WORD_ZH, thisIsLine } from '@/components/story/familySong'

/**
 * S1-Family Theme Lessons
 * =======================
 * 同步课本 Family 单元（故事书 My Family，Unit 4）：目标词 dad, family，
 * 重点句型 "This is my dad." / "I love my family."；在此基础上扩充到 9 位家人。
 * Lesson 1: 看故事 —— 小主人公一幕介绍一位家人 "This is my ..."，最后全家合影 "I love my family!"
 * Lesson 2: 认一认 —— 10 张单词卡点读
 * Lesson 3: 听一听 —— 听 "Where is my dad?" 找图片，每个词一关
 * Lesson 4: 猜一猜 —— 家人躲在门后探出头，选出 "This is my ..."；最后一关看全家福选 "I love my family."
 * Lesson 5: 翻一翻 —— 翻牌配对，三轮覆盖全部单词
 * Lesson 6: 全家福 —— 点照片里的每个人听 "This is my ..."，都点过后说 "I love my family."
 * 课堂儿歌 The People in My Family：核心词 mommy, daddy, sister, brother, uncle, aunt, grandma, grandpa, cousin，
 * 重点句型 "This is my mommy." / "Say hello to the people in my family."。
 * Lesson 7: 唱一唱 —— 家人两位一段登场，唱到副歌一起挥手说 Hello，最后全家一起打招呼
 * Lesson 8: 认一认 —— 9 张单词卡点读
 * Lesson 9: 听一听 —— 听 "Where is my cousin?" 找图片，每个词一关
 * Lesson 10: 说一说 —— 看图选 "This is my ..."；最后一关看一家人举手，选 "Say hello to the people in my family!"
 * Lesson 11: 翻一翻 —— 翻牌配对，三轮覆盖全部单词
 * Lesson 12: 家庭趣味活动 —— 点全家福里的每个人听 "This is my ..."，再聊家人喜欢做什么：read, cook, sing, play
 *
 * 人物画在 src/components/story/Family.tsx，图片由 tools/generate_family_images.cjs 渲染，
 * 音频由 tools/generate_family_audio.py 生成；故事每幕的动画在 src/components/story/myFamilyScenes.tsx，
 * 儿歌的歌词在 familySong.ts，每幕的动画在 peopleInMyFamilyScenes.tsx。
 */

const AUDIO = '/audio/s1/family'
const IMAGE = '/images/family'

interface Member {
    zh: string
    /** 英文要与 tools/generate_family_audio.py 的 SENTENCES 一致 */
    sentence: { en: string; zh: string }
}

/** 按单词卡的顺序排列，课本的目标词 dad 在最前 */
const MEMBERS: Record<FamilyMember, Member> = {
    dad: { zh: '爸爸', sentence: { en: 'This is my dad.', zh: '这是我的爸爸。' } },
    mom: { zh: '妈妈', sentence: { en: 'This is my mom.', zh: '这是我的妈妈。' } },
    brother: { zh: '哥哥', sentence: { en: 'This is my brother.', zh: '这是我的哥哥。' } },
    sister: { zh: '姐姐', sentence: { en: 'This is my sister.', zh: '这是我的姐姐。' } },
    baby: { zh: '小宝宝', sentence: { en: 'This is my baby sister.', zh: '这是我的小妹妹。' } },
    grandpa: { zh: '爷爷', sentence: { en: 'This is my grandpa.', zh: '这是我的爷爷。' } },
    grandma: { zh: '奶奶', sentence: { en: 'This is my grandma.', zh: '这是我的奶奶。' } },
    uncle: { zh: '叔叔', sentence: { en: 'This is my uncle.', zh: '这是我的叔叔。' } },
    aunt: { zh: '阿姨', sentence: { en: 'This is my aunt.', zh: '这是我的阿姨。' } },
}
const MEMBER_LIST = Object.keys(MEMBERS) as FamilyMember[]
const WORD_LIST = [...MEMBER_LIST, 'family']

const LOVE_FAMILY = { en: 'I love my family.', zh: '我爱我的家人。' }

/** 叔叔和爸爸、阿姨和妈妈只看图分不出来，不能互为干扰项 */
const LOOK_ALIKE: Partial<Record<FamilyMember, FamilyMember>> = {
    dad: 'uncle',
    uncle: 'dad',
    mom: 'aunt',
    aunt: 'mom',
}

const imageOf = (word: string) => `${IMAGE}/${word}.svg`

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
 * 干扰项只从家人里选（全家福里有每个人，不和单个家人放在一起），排除长得像的那位；
 * 轮转起点让每关拿到不同的组合。
 */
function pickDistractors(target: string, count: number): FamilyMember[] {
    const candidates = MEMBER_LIST.filter((m) => m !== target && m !== LOOK_ALIKE[target as FamilyMember])
    const offset = WORD_LIST.indexOf(target) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function cardOptions(words: string[]): LessonOption[] {
    return words.map((word, index) => ({
        id: `opt-${index + 1}`,
        value: word,
        image: imageOf(word),
        audioUrl: `${AUDIO}/word-${word}.mp3`,
        correct: true,
    }))
}

/** 故事台词，一幕一位家人，最后一幕是全家；英文要与 tools/generate_family_audio.py 一致 */
function storyStage(id: string): LessonStage {
    const members = MEMBER_LIST.map((m) => ({
        id: `fam-${m}`,
        word: m,
        text: MEMBERS[m].sentence,
        audioUrl: `${AUDIO}/this-is-${m}.mp3`,
        image: imageOf(m),
    }))
    return {
        id,
        type: 'story',
        prompt: { en: 'My Family', zh: '故事: My Family' },
        scenes: [
            ...members,
            {
                id: 'fam-family',
                word: 'family',
                text: { en: 'This is my family. I love my family!', zh: '这是我的家人。我爱我的家人!' },
                audioUrl: `${AUDIO}/story-family.mp3`,
                image: imageOf('family'),
            },
        ],
        feedback: feedback('Great job!', '太棒了!'),
    }
}

function findStage(id: string, target: string): LessonStage {
    const isFamily = target === 'family'
    const zh = isFamily ? '我的家人' : MEMBERS[target as FamilyMember].zh
    const en = target === 'baby' ? 'Where is the baby?' : `Where is my ${target}?`
    return {
        id,
        type: 'listen-tap',
        prompt: { en, zh: `${zh}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickDistractors(target, 3)].map((word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            image: imageOf(word),
            correct: word === target,
        })),
        feedback: isFamily ? feedback('My family!', '我的家人!') : feedback(MEMBERS[target as FamilyMember].sentence.en, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

function sentenceOption(key: FamilyMember | 'family', index: number, correct: boolean): LessonOption {
    const isFamily = key === 'family'
    return {
        id: `opt-${index + 1}`,
        value: key,
        text: isFamily ? LOVE_FAMILY.en : MEMBERS[key].sentence.en,
        audioUrl: isFamily ? `${AUDIO}/love-family.mp3` : `${AUDIO}/this-is-${key}.mp3`,
        correct,
    }
}

/** 门后探头的家人，从三句 "This is my ..." 里选出是谁 */
function peekStage(id: string, target: FamilyMember): LessonStage {
    const { sentence } = MEMBERS[target]
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Who is it?', zh: '门后是谁? 选出对的句子' },
        promptAudio: `${AUDIO}/who-is-it.mp3`,
        promptImage: imageOf(`peek-${target}`),
        options: [target, ...pickDistractors(target, 2)].map((key, index) => sentenceOption(key, index, key === target)),
        feedback: feedback(sentence.en, `对了, ${sentence.zh}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 最后一关看全家福说 "I love my family."；叔叔阿姨不在这张图里，用作干扰项 */
function loveFamilyStage(id: string): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出对的句子' },
        promptAudio: `${AUDIO}/look-and-say.mp3`,
        promptImage: imageOf('family'),
        options: [
            sentenceOption('family', 0, true),
            sentenceOption('uncle', 1, false),
            sentenceOption('aunt', 2, false),
        ],
        feedback: feedback(LOVE_FAMILY.en, `对了, ${LOVE_FAMILY.zh}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 头部特征明显、在门后也认得出的家人，与 tools/family-cards.tsx 的 PEEK_MEMBERS 一致 */
const PEEK_ROUNDS: FamilyMember[] = ['grandpa', 'dad', 'baby', 'grandma', 'brother', 'mom', 'sister']

function memoryStage(id: string, options: LessonOption[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options,
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 每轮 4 对（8 张），第三轮补齐前两轮没出现的 aunt、family */
const MEMORY_ROUNDS: string[][] = [
    ['dad', 'mom', 'grandpa', 'grandma'],
    ['brother', 'sister', 'baby', 'uncle'],
    ['aunt', 'family', 'dad', 'baby'],
]

function photoStage(id: string): LessonStage {
    return {
        id,
        type: 'photo-tap',
        prompt: { en: 'Tap and meet my family', zh: '点一点, 认识我的家人' },
        promptImage: imageOf('photo'),
        options: PHOTO_LAYOUT.map((spot, index) => ({
            id: `opt-${index + 1}`,
            value: spot.who,
            audioUrl: `${AUDIO}/this-is-${spot.who}.mp3`,
            hotspot: photoHotspot(spot),
            correct: true,
        })),
        finale: { text: LOVE_FAMILY, audioUrl: `${AUDIO}/love-family.mp3` },
        feedback: feedback('Great job!', '太棒了!'),
    }
}

// ===== 儿歌 The People in My Family =====

/** 儿歌里同类的人只看图分不出来：妈妈和阿姨、爸爸和叔叔，表姐和哥哥姐姐都是小孩 */
const SONG_LOOK_ALIKE: Partial<Record<SongWord, SongWord[]>> = {
    mommy: ['aunt'],
    aunt: ['mommy'],
    daddy: ['uncle'],
    uncle: ['daddy'],
    cousin: ['sister', 'brother'],
    sister: ['cousin'],
    brother: ['cousin'],
}

const songImage = (word: SongWord) => imageOf(SONG_PERSON[word])
const thisIsAudio = (word: SongWord | 'me') => `${AUDIO}/this-is-${word}.mp3`
const SAY_HELLO_AUDIO = `${AUDIO}/say-hello.mp3`

function pickSongDistractors(target: SongWord, count: number): SongWord[] {
    const candidates = SONG_WORDS.filter((w) => w !== target && !SONG_LOOK_ALIKE[target]?.includes(w))
    const offset = (SONG_WORDS.indexOf(target) * 2) % candidates.length
    return [...candidates.slice(offset), ...candidates.slice(0, offset)].slice(0, count)
}

function songCardOptions(words: readonly SongWord[]): LessonOption[] {
    return words.map((word, index) => ({
        id: `opt-${index + 1}`,
        value: word,
        image: songImage(word),
        audioUrl: `${AUDIO}/word-${word}.mp3`,
        correct: true,
    }))
}

/** 歌词与 tools/generate_family_audio.py 的 SONG 一致；场景里有人物，不再放单词卡 */
function songStage(id: string): LessonStage {
    return {
        id,
        type: 'story',
        prompt: { en: 'Song: The People in My Family', zh: '儿歌: The People in My Family' },
        scenes: SONG.map(({ word, lines }) => ({
            id: `people-${word}`,
            word,
            text: { en: lines.map((line) => line.en).join(' '), zh: lines.map((line) => line.zh).join(' ') },
            audioUrl: `${AUDIO}/song-${word}.mp3`,
        })),
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 先练新词表姐，再和其他家人穿插 */
const SONG_FIND_ORDER: SongWord[] = ['cousin', 'mommy', 'grandpa', 'sister', 'daddy', 'aunt', 'brother', 'grandma', 'uncle']

function songFindStage(id: string, target: SongWord): LessonStage {
    const zh = WORD_ZH[target]
    return {
        id,
        type: 'listen-tap',
        prompt: { en: `Where is my ${target}?`, zh: `${zh}在哪里?` },
        promptAudio: `${AUDIO}/where-${target}.mp3`,
        options: [target, ...pickSongDistractors(target, 3)].map((word, index) => ({
            id: `opt-${index + 1}`,
            value: word,
            image: songImage(word),
            correct: word === target,
        })),
        feedback: feedback(thisIsLine(target).en, `${zh}!`),
        hints: { after: 2, type: 'highlight' },
    }
}

const SONG_SAY_ORDER: SongWord[] = ['cousin', 'mommy', 'grandpa', 'sister', 'daddy', 'aunt', 'brother']

function songSentenceOption(word: SongWord, index: number, correct: boolean): LessonOption {
    return { id: `opt-${index + 1}`, value: word, text: thisIsLine(word).en, audioUrl: thisIsAudio(word), correct }
}

function songSayStage(id: string, target: SongWord): LessonStage {
    const line = thisIsLine(target)
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Who is it?', zh: '这是谁? 选出对的句子' },
        promptAudio: `${AUDIO}/who-is-it.mp3`,
        promptImage: songImage(target),
        options: [target, ...pickSongDistractors(target, 2)].map((word, index) => songSentenceOption(word, index, word === target)),
        feedback: feedback(line.en, `对了, ${line.zh}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 一家人举手打招呼，选副歌那句；叔叔阿姨不在这张图里，用作干扰项 */
function sayHelloStage(id: string): LessonStage {
    return {
        id,
        type: 'animal-identification',
        prompt: { en: 'Look and say', zh: '看图, 选出对的句子' },
        promptAudio: `${AUDIO}/look-and-say.mp3`,
        promptImage: imageOf('hello'),
        options: [
            { id: 'opt-1', value: 'hello', text: CHORUS.en, audioUrl: SAY_HELLO_AUDIO, correct: true },
            songSentenceOption('uncle', 1, false),
            songSentenceOption('aunt', 2, false),
        ],
        feedback: feedback(CHORUS.en, `对了, ${CHORUS.zh}`),
        hints: { after: 2, type: 'highlight' },
    }
}

/** 每轮 4 对（8 张），第三轮补齐前两轮没出现的 aunt，新词表姐出现两次 */
const SONG_MEMORY_ROUNDS: SongWord[][] = [
    ['mommy', 'daddy', 'cousin', 'grandma'],
    ['sister', 'brother', 'uncle', 'grandpa'],
    ['aunt', 'cousin', 'mommy', 'daddy'],
]

const PERSON_WORD = Object.fromEntries(SONG_WORDS.map((word) => [SONG_PERSON[word], word])) as Partial<Record<FamilyPerson, SongWord>>

/** 全家福里点到谁就说 "This is my mommy."，点到小主人公说 "This is me!" */
function helloPhotoStage(id: string): LessonStage {
    return {
        id,
        type: 'photo-tap',
        prompt: { en: 'Point to each person: This is my ...', zh: '指着照片里的每个人, 说 This is my ...' },
        promptImage: imageOf('photo-hello'),
        options: SONG_PHOTO_LAYOUT.map((spot, index) => {
            const word = PERSON_WORD[spot.who] ?? 'me'
            return {
                id: `opt-${index + 1}`,
                value: word,
                audioUrl: thisIsAudio(word),
                hotspot: photoHotspot(spot),
                correct: true,
            }
        }),
        finale: { text: CHORUS, audioUrl: SAY_HELLO_AUDIO },
        feedback: feedback('Great job!', '太棒了!'),
    }
}

/** 课后活动的后半段：问 "What does your mommy like to do?"，停一下给孩子回答，再示范 "My mommy likes to read!" */
function likesStage(id: string): LessonStage {
    return {
        id,
        type: 'flash-cards',
        prompt: {
            en: 'Talk about what your family likes to do: read, cook, sing or play.',
            zh: '和孩子聊聊家人喜欢做什么: read, cook, sing, play。点卡片听示范, 问完会停一下给孩子回答, 也可以换成家里人真正喜欢做的事',
        },
        options: LIKES.map(({ activity }, index) => ({
            id: `opt-${index + 1}`,
            value: activity,
            image: imageOf(`like-${activity}`),
            audioUrl: `${AUDIO}/like-${activity}.mp3`,
            correct: true,
        })),
        rowOf: 4,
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
        title: { en: 'Story: My Family', zh: '看故事' },
        description: { en: 'This is my dad. I love my family!', zh: '小主人公介绍自己的家人' },
        stages: [storyStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 10 words', zh: '认识 10 个单词' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: cardOptions(WORD_LIST),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is my dad?', zh: '听问题, 找家人' },
        stages: WORD_LIST.map((word, index) => findStage(`stage-${index + 1}`, word)),
    },
    {
        title: { en: 'Who Is It?', zh: '猜一猜' },
        description: { en: 'Who is behind the door? This is my ...', zh: '门后是谁? 说 This is my ...' },
        stages: [
            ...PEEK_ROUNDS.map((member, index) => peekStage(`stage-${index + 1}`, member)),
            loveFamilyStage(`stage-${PEEK_ROUNDS.length + 1}`),
        ],
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: MEMORY_ROUNDS.map((words, index) => memoryStage(`stage-${index + 1}`, cardOptions(words))),
    },
    {
        title: { en: 'Family Photo', zh: '全家福' },
        description: { en: 'Tap everyone and say "I love my family."', zh: '点照片里的家人, 说 I love my family.' },
        stages: [photoStage('stage-1')],
        stickers: ['sticker-family-love'],
    },
]

const SONG_PLANS: LessonPlan[] = [
    {
        title: { en: 'Song: The People in My Family', zh: '唱一唱' },
        description: { en: 'Say hello to the people in my family!', zh: '儿歌: 认识家人, 一起打招呼' },
        stages: [songStage('stage-1')],
    },
    {
        title: { en: 'Look & Listen', zh: '认一认' },
        description: { en: 'Meet the 9 words of the song', zh: '认识儿歌里的 9 个单词' },
        stages: [
            {
                id: 'stage-1',
                type: 'flash-cards',
                prompt: { en: 'Tap a card and listen', zh: '点卡片, 听一听' },
                options: songCardOptions(SONG_WORDS),
                feedback: feedback('Great job!', '太棒了!'),
            },
        ],
    },
    {
        title: { en: 'Listen & Find', zh: '听一听' },
        description: { en: 'Where is my cousin?', zh: '听问题, 找家人' },
        stages: SONG_FIND_ORDER.map((word, index) => songFindStage(`stage-${index + 1}`, word)),
    },
    {
        title: { en: 'Say It', zh: '说一说' },
        description: { en: 'This is my mommy.', zh: '看图选句子: This is my ...' },
        stages: [
            ...SONG_SAY_ORDER.map((word, index) => songSayStage(`stage-${index + 1}`, word)),
            sayHelloStage(`stage-${SONG_SAY_ORDER.length + 1}`),
        ],
    },
    {
        title: { en: 'Flip & Match', zh: '翻一翻' },
        description: { en: 'Flip the cards and find the pairs', zh: '翻牌配对' },
        stages: SONG_MEMORY_ROUNDS.map((words, index) => memoryStage(`stage-${index + 1}`, songCardOptions(words))),
    },
    {
        title: { en: 'Home Fun: Family Photos', zh: '家庭活动: 看全家福' },
        description: { en: 'Point to each person and talk about what they like to do', zh: '指着照片说 This is my ..., 再聊聊家人喜欢做什么' },
        stages: [helloPhotoStage('stage-1'), likesStage('stage-2')],
        stickers: ['sticker-family-hello'],
    },
]

const UNITS: Array<{ words: readonly string[]; plans: LessonPlan[] }> = [
    { words: WORD_LIST, plans: PLANS },
    { words: SONG_WORDS, plans: SONG_PLANS },
]

/**
 * 原来的 2 课被故事书的 6 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前两课上。
 * 儿歌的课接在后面，已有课程的 id 不变。
 */
export const familyLessons: LessonConfig[] = UNITS.flatMap(({ words, plans }) => plans.map((plan) => ({ plan, words }))).map(({ plan, words }, index) => ({
    id: `s1-family-${index + 1}`,
    level: 'S1',
    theme: 'Family',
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
