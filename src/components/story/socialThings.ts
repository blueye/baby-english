/**
 * 礼貌用语主题的共用数据：九个用语、故事每幕的对话、"接一接"的题目。
 * 故事动画（socialScenes.tsx）、图片（tools/social-cards.tsx）、音频（tools/generate_social_audio.py）
 * 和关卡（src/data/lessons/social.ts）都从这里取。
 */

export type Expression =
    | 'good-morning'
    | 'hello'
    | 'please'
    | 'thank-you'
    | 'youre-welcome'
    | 'sorry'
    | 'thats-ok'
    | 'goodbye'
    | 'good-night'

export type Speaker = 'bear' | 'mom' | 'puppy'

/** 按故事顺序排列：小熊的一天从早上好到晚安；word 是卡片上的词，short 是小熊单说这一句 */
export const EXPRESSIONS: Array<{ id: Expression; word: string; zh: string; short: string }> = [
    { id: 'good-morning', word: 'good morning', zh: '早上好', short: 'Good morning!' },
    { id: 'hello', word: 'hello', zh: '你好', short: 'Hello!' },
    { id: 'please', word: 'please', zh: '请', short: 'Please!' },
    { id: 'thank-you', word: 'thank you', zh: '谢谢', short: 'Thank you!' },
    { id: 'youre-welcome', word: "you're welcome", zh: '不客气', short: "You're welcome!" },
    { id: 'sorry', word: 'sorry', zh: '对不起', short: 'Sorry!' },
    { id: 'thats-ok', word: "that's OK", zh: '没关系', short: "That's OK!" },
    { id: 'goodbye', word: 'goodbye', zh: '再见', short: 'Goodbye!' },
    { id: 'good-night', word: 'good night', zh: '晚安', short: 'Good night!' },
]

export interface Line {
    who: Speaker
    en: string
    zh: string
}

/** 故事每幕的对话，最多两句，英文要与 tools/generate_social_audio.py 的 DIALOGUES 一致 */
export const DIALOGUES: Record<Expression, Line[]> = {
    'good-morning': [
        { who: 'bear', en: 'Good morning, Mom!', zh: '妈妈, 早上好!' },
        { who: 'mom', en: 'Good morning, Little Bear!', zh: '小熊, 早上好!' },
    ],
    hello: [
        { who: 'puppy', en: 'Hello, Little Bear!', zh: '你好, 小熊!' },
        { who: 'bear', en: 'Hello, Puppy!', zh: '你好, 小狗!' },
    ],
    please: [
        { who: 'bear', en: 'A cookie, please!', zh: '请给我一块饼干!' },
        { who: 'mom', en: 'Here you are!', zh: '给你!' },
    ],
    'thank-you': [{ who: 'bear', en: 'Thank you, Mom!', zh: '谢谢妈妈!' }],
    'youre-welcome': [{ who: 'mom', en: "You're welcome!", zh: '不客气!' }],
    sorry: [{ who: 'bear', en: 'Oops! Sorry, Puppy!', zh: '哎呀! 对不起, 小狗!' }],
    'thats-ok': [{ who: 'puppy', en: "That's OK!", zh: '没关系!' }],
    goodbye: [
        { who: 'puppy', en: 'Goodbye, Little Bear!', zh: '再见, 小熊!' },
        { who: 'bear', en: 'Goodbye, Puppy!', zh: '再见, 小狗!' },
    ],
    'good-night': [
        { who: 'bear', en: 'Good night, Mom!', zh: '晚安, 妈妈!' },
        { who: 'mom', en: 'Good night, Little Bear!', zh: '晚安, 小熊!' },
    ],
}

/** 每幕第一句、第二句开始的时间（秒），与 tools/generate_social_audio.py 的 SLOTS 一致，对话气泡按这个时间弹出 */
export const LINE_SLOTS = [0.3, 2.2]

/** 接一接：别人先说一句，小熊回答；wrong 是两个错的回答 */
export const REPLY_ROUNDS: Array<{ id: Expression; who: Speaker; say: string; answer: Expression; wrong: Expression[] }> = [
    { id: 'hello', who: 'puppy', say: 'Hello!', answer: 'hello', wrong: ['sorry', 'good-night'] },
    { id: 'thank-you', who: 'puppy', say: 'Thank you!', answer: 'youre-welcome', wrong: ['hello', 'sorry'] },
    { id: 'good-morning', who: 'mom', say: 'Good morning!', answer: 'good-morning', wrong: ['goodbye', 'thats-ok'] },
    { id: 'sorry', who: 'puppy', say: 'Sorry!', answer: 'thats-ok', wrong: ['thank-you', 'good-morning'] },
    { id: 'goodbye', who: 'puppy', say: 'Goodbye!', answer: 'goodbye', wrong: ['please', 'youre-welcome'] },
    { id: 'good-night', who: 'mom', say: 'Good night!', answer: 'good-night', wrong: ['hello', 'thank-you'] },
]
