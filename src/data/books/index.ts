import { BilingualText } from '@/types'
import { Book, BookWordTimes } from '@/types/book'
import nightTime from './night-time.json'
import nightTimeWords from './night-time-words.json'

/**
 * 绘本：每本书的文字在 {id}.json，读音由 `python3 tools/generate_book_audio.py {id}` 生成，
 * 同时生成 {id}-words.json 记下每个词的读音时间；画在 src/components/book。
 */

export interface BookSeries {
    id: string
    name: BilingualText
    books: string[]
}

export const BOOK_SERIES: BookSeries[] = [{ id: 'peep-inside', name: { en: 'Peep Inside', zh: '偷偷看里面' }, books: ['night-time'] }]

// JSON 里的坐标推断成 number[]，与 Book 的元组类型不兼容，所以经 unknown 转换
export const BOOKS: Record<string, { book: Book; words: BookWordTimes }> = {
    'night-time': { book: nightTime as unknown as Book, words: nightTimeWords as unknown as BookWordTimes },
}
