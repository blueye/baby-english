/**
 * 课堂儿歌 "What Do You Hear?" 的共用数据：六种动物、叫声、台词和儿歌每句开始的时间。
 * 儿歌动画（whatDoYouHearScenes.tsx）、图片（tools/hear-cards.tsx）、
 * 音频（tools/generate_hear_audio.py）和关卡（src/data/lessons/hear.ts）都从这里取。
 */

export const ANIMALS = ['dog', 'cat', 'duck', 'rooster', 'pig', 'elephant'] as const
export type Animal = (typeof ANIMALS)[number]

/**
 * call 是气泡里写的叫声，声音是真实录音（tools/generate_hear_audio.py 的 CALLS），叫几声要和录音对上。
 * source 是单词卡和单词读音所在的主题目录：五种动物沿用已有主题，只有公鸡是新画的。
 */
export const ANIMAL_INFO: Record<Animal, { zh: string; call: string; zhCall: string; source: 'pet' | 'farm' | 'animals' | 'hear' }> = {
    dog: { zh: '小狗', call: 'Woof! Woof!', zhCall: '汪汪', source: 'farm' },
    cat: { zh: '小猫', call: 'Meow! Meow!', zhCall: '喵喵', source: 'pet' },
    duck: { zh: '鸭子', call: 'Quack! Quack!', zhCall: '嘎嘎', source: 'farm' },
    rooster: { zh: '公鸡', call: 'Cock-a-doodle-doo!', zhCall: '喔喔喔', source: 'hear' },
    pig: { zh: '小猪', call: 'Oink! Oink!', zhCall: '哼哼', source: 'farm' },
    elephant: { zh: '大象', call: 'Toot!', zhCall: '嘟——', source: 'animals' },
}

export const QUESTION = 'Listen, listen. What do you hear?'

const article = (animal: Animal) => (/^[aeiou]/.test(animal) ? 'an' : 'a')

/** "I hear a dog." / "I hear an elephant." */
export const hearLine = (animal: Animal) => `I hear ${article(animal)} ${animal}.`

/** 儿歌每段四句：老师问，灌木丛后面传来叫声，小熊答出是谁，动物出来再叫一声 */
export function verseLines(animal: Animal): string[] {
    const { call } = ANIMAL_INFO[animal]
    return [QUESTION, call, `I hear ${article(animal)} ${animal}!`, call]
}

/** 每句开始的时间（秒），与 tools/generate_hear_audio.py 的 SLOTS 一致 */
export const SLOTS = { call: 2.9, answer: 5.3, again: 7.1 }
