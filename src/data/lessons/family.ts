import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { FamilyMember, PHOTO_LAYOUT, photoHotspot } from '@/components/story/familyLayout'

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
 *
 * 人物画在 src/components/story/Family.tsx，图片由 tools/generate_family_images.cjs 渲染，
 * 音频由 tools/generate_family_audio.py 生成；故事每幕的动画在 src/components/story/myFamilyScenes.tsx。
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

function memoryStage(id: string, words: string[]): LessonStage {
    return {
        id,
        type: 'memory-match',
        prompt: { en: 'Find two cards that are the same', zh: '翻开两张一样的卡片' },
        options: cardOptions(words),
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
        stages: MEMORY_ROUNDS.map((words, index) => memoryStage(`stage-${index + 1}`, words)),
    },
    {
        title: { en: 'Family Photo', zh: '全家福' },
        description: { en: 'Tap everyone and say "I love my family."', zh: '点照片里的家人, 说 I love my family.' },
        stages: [photoStage('stage-1')],
        stickers: ['sticker-family-love'],
    },
]

/** 原来的 2 课被这 6 课取代；id 按新顺序从 1 编起，学习进度按 id 记录，旧进度落在前两课上 */
export const familyLessons: LessonConfig[] = PLANS.map((plan, index) => ({
    id: `s1-family-${index + 1}`,
    level: 'S1',
    theme: 'Family',
    title: plan.title,
    description: plan.description,
    targetWords: WORD_LIST,
    order: index + 1,
    stages: plan.stages,
    reward: {
        stars: 3,
        coins: 30,
        ...(plan.stickers ? { stickers: plan.stickers } : {}),
    },
}))
