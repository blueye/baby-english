import type { BilingualText } from './index'

/** 页面上的一句话，坐标和字号都按 800 x 450 的画布计 */
export interface BookLine {
    id: string // 也是音频文件名：/audio/books/{bookId}/{id}.mp3
    en: string
    zh: string
    at: [number, number, number] // 文字框左上角 x、y 和宽度
    size?: number // 字号，默认 18
    color?: string // 默认用所在页的 ink
    align?: 'left' | 'center' | 'right'
    bubble?: boolean // 白底圆角框，压在图上时更清楚
    tint?: string // bubble 的底色
    who?: string // 谁在说，默认旁白；对应 tools/generate_book_audio.py 的 VOICES
    sound?: string // 读完后接一段真实录音，见 tools/animal_calls.py 的 CALLS
    onFlap?: string // 印在这个折页正面，随折页翻开一起转走
    coveredBy?: string // 被这个折页背面遮住，折页打开时隐藏
    count?: string // 印在页上，进页时不读，这一组东西数完了再读
    added?: boolean // 照片里看不到原文，按书意补写
}

export interface BookFlap {
    id: string // 与画里的折页对应
    lines: BookLine[] // 翻开后露出的文字
}

/** 点着数的一组东西：点一下数一个并读出数到几，数完读 count 指向这一组的句子，再读 lines */
export interface BookCount {
    id: string // 与画里的 counters 对应
    lines: BookLine[] // 数完才出现的话
    found?: boolean // 数完后把这一组圈出来，用于"哪一组有 8 个球"这类题的答案
}

export interface BookPage {
    id: string
    ink: string // 本页文字的默认颜色
    lines: BookLine[]
    flaps: BookFlap[]
    counts?: BookCount[]
}

export interface Book {
    id: string
    series: string
    title: BilingualText
    pages: BookPage[]
    numbers?: number // 点着数时最多数到几，读音是 /audio/books/{id}/number-{n}.mp3
}

/** 每句话里按空格切出的词在音频里的起止秒数，标点和破折号这类没有读音的为 null */
export type BookWordTimes = Record<string, Array<[number, number] | null>>
