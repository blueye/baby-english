/**
 * 自然拼读第 1 单元（s a t p i n）的共享数据。
 * 故事动画、图片生成脚本（tools/phonics-cards.tsx）和课程数据（src/data/lessons/phonics1.ts）都从这里取；
 * tools/generate_phonics_audio.py 的 SOUNDS、KEYWORDS、WORDS、STORY 与这里一一对应。
 */

export type Sound = 's' | 'a' | 't' | 'p' | 'i' | 'n'

/** Jolly Phonics、Letters and Sounds 都从这 6 个音开始：学完就能拼出 30 多个词 */
export const UNIT1_SOUNDS: Sound[] = ['s', 'a', 't', 'p', 'i', 'n']

export interface Keyword {
    word: string
    zh: string
    image: string
}

export interface SoundInfo {
    /** 音标写法，给家长看，如 /æ/ */
    ipa: string
    /**
     * 首音例词，第一个是本音动画里的主角。尽量选首音后面直接跟短元音的词：
     * 像 snake 那样开头是辅音连缀、中间 a 读长音的词，会和本单元教的 /s/、/æ/ 打架。
     */
    keywords: Keyword[]
}

const OWN = '/images/phonics'

export const SOUNDS: Record<Sound, SoundInfo> = {
    s: {
        ipa: '/s/',
        keywords: [
            { word: 'sun', zh: '太阳', image: `${OWN}/sun.svg` },
            { word: 'sock', zh: '袜子', image: `${OWN}/sock.svg` },
            { word: 'six', zh: '六', image: '/images/numbers/six.svg' },
        ],
    },
    a: {
        ipa: '/æ/',
        keywords: [
            { word: 'ant', zh: '蚂蚁', image: `${OWN}/word-ant.svg` },
            { word: 'apple', zh: '苹果', image: '/images/fruits/apple.svg' },
            { word: 'alligator', zh: '短吻鳄', image: `${OWN}/alligator.svg` },
        ],
    },
    t: {
        ipa: '/t/',
        keywords: [
            { word: 'tap', zh: '轻敲', image: `${OWN}/word-tap.svg` },
            { word: 'turtle', zh: '乌龟', image: '/images/animals/turtle.svg' },
            { word: 'table', zh: '桌子', image: '/images/things/table.svg' },
        ],
    },
    p: {
        ipa: '/p/',
        keywords: [
            { word: 'pig', zh: '小猪', image: '/images/farm/pig.svg' },
            { word: 'panda', zh: '熊猫', image: '/images/animals/panda.svg' },
            { word: 'pencil', zh: '铅笔', image: '/images/things/pencil.svg' },
        ],
    },
    i: {
        ipa: '/ɪ/',
        keywords: [
            { word: 'igloo', zh: '冰屋', image: `${OWN}/igloo.svg` },
            { word: 'insect', zh: '昆虫', image: `${OWN}/insect.svg` },
            { word: 'ink', zh: '墨水', image: `${OWN}/ink.svg` },
        ],
    },
    n: {
        ipa: '/n/',
        keywords: [
            { word: 'nest', zh: '鸟窝', image: `${OWN}/nest.svg` },
            { word: 'nose', zh: '鼻子', image: '/images/body/nose.svg' },
            { word: 'net', zh: '网兜', image: `${OWN}/net.svg` },
        ],
    },
}

/** 只用 s a t p i n 就能拼出、又画得出来的词 */
export type Word = 'ant' | 'pan' | 'pin' | 'tin' | 'tap' | 'nap' | 'sit' | 'sip' | 'pat' | 'pit'

/**
 * meet 是认词时的一句话（音频 meet-{word}.mp3）：先读词，再用这个词说一句，动作词配小熊的动作示范。
 * 拼读题之前先认识词义，孩子选错时才分得清是没拼出来还是不认识这个词。
 */
export const WORDS: Record<Word, { zh: string; meet: { en: string; zh: string } }> = {
    ant: { zh: '蚂蚁', meet: { en: 'Ant. This is an ant.', zh: 'ant, 蚂蚁' } },
    pan: { zh: '平底锅', meet: { en: 'Pan. This is a pan.', zh: 'pan, 平底锅' } },
    pin: { zh: '图钉', meet: { en: 'Pin. This is a pin.', zh: 'pin, 图钉' } },
    tin: { zh: '铁罐', meet: { en: 'Tin. This is a tin.', zh: 'tin, 铁罐头' } },
    tap: { zh: '轻敲', meet: { en: 'Tap. Tap, tap, tap the drum!', zh: 'tap, 轻轻敲: 敲敲鼓' } },
    nap: { zh: '打个盹', meet: { en: 'Nap. Take a nap.', zh: 'nap, 打个盹: 睡一会儿' } },
    sit: { zh: '坐', meet: { en: 'Sit. Sit down.', zh: 'sit, 坐: 坐下' } },
    sip: { zh: '小口喝', meet: { en: 'Sip. Sip, sip, sip.', zh: 'sip, 小口小口地喝' } },
    pat: { zh: '轻轻拍', meet: { en: 'Pat. Pat the dog.', zh: 'pat, 轻轻拍: 拍拍小狗' } },
    pit: { zh: '坑', meet: { en: 'Pit. This is a pit.', zh: 'pit, 地上的坑' } },
}

export const WORD_LIST = Object.keys(WORDS) as Word[]

export const wordImage = (word: Word) => `${OWN}/word-${word}.svg`

/** 单元小测用的词：整个单元都没出现过，用来看孩子能不能独立拼读新词 */
export const UNSEEN_WORDS = ['tip', 'nip', 'tan', 'sap'] as const
export type UnseenWord = (typeof UNSEEN_WORDS)[number]

/** 单词拆成字母，第 1 单元每个字母都只发一个音 */
export const lettersOf = (word: string) => word.split('') as Sound[]

/**
 * 故事里的认读词 a：在句子里读轻轻的 /ə/，不读字母音 /æ/，这就是它"特殊"的部分。
 * 卡片上用一颗心标出（UFLI 的 heart word 记法），音频 tricky-a.mp3 和 a-{word}.mp3。
 */
export const TRICKY_A = {
    phrases: ['tin', 'pan', 'pin'] as Word[],
    note: { en: 'In a sentence, a says /ə/, not /æ/.', zh: '小词 a 在句子里轻轻读 /ə/, 不读 /æ/' },
}

/**
 * 可拼读小故事 "Nat and Pip"：小蚂蚁 Nat 和小猪 Pip。
 * 除了故事前单独教的认读词 a，每个词都是 s a t p i n 拼得出的三个音（或两个音）的词，
 * 不带词尾 -s，和前面练过的词长度一样；word 是字幕里高亮的词，image 是角上的单词卡。音频是 story-{n}.mp3。
 */
export const STORY: Array<{ en: string; zh: string; word: string; image?: Word }> = [
    { en: 'Nat sat.', zh: '小蚂蚁 Nat 坐下了。', word: 'sat' },
    { en: 'Nat sat in a tin.', zh: 'Nat 坐进铁罐里。', word: 'tin', image: 'tin' },
    { en: 'Pip sat in a pan.', zh: '小猪 Pip 坐进锅里。', word: 'pan', image: 'pan' },
    { en: 'Tap! Tap! Tap!', zh: '嗒! 嗒! 嗒! Pip 敲敲铁罐。', word: 'tap', image: 'tap' },
    { en: 'Pat, pat, pat.', zh: 'Pip 轻轻拍拍 Nat。', word: 'pat', image: 'pat' },
    { en: 'Nap, Nat! Nap, Pip!', zh: '睡吧, Nat! 睡吧, Pip!', word: 'nap', image: 'nap' },
]

/**
 * 本音动画的口诀 "S says /s/, /s/, sun!" 四段开始的时间（秒）：字母名、两遍字母音、例词，
 * 与 tools/generate_phonics_audio.py 的 CHANT_AT 一致，动画按这个时间演。
 */
export const CHANT_AT = { name: 0.3, sounds: [1.3, 2.2], word: 3.1 }

/** 故事第 4 幕三声 "Tap!" 的时间，与 tools/generate_phonics_audio.py 的 TAP_AT 一致 */
export const TAP_AT = [0.4, 1.2, 2.0]
