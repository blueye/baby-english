import { BilingualText } from '@/types'
import { Book, BookWordTimes } from '@/types/book'
import nightTime from './night-time.json'
import nightTimeWords from './night-time-words.json'
import nightTime2 from './night-time-2.json'
import nightTime2Words from './night-time-2-words.json'
import insideTheZoo from './inside-the-zoo.json'
import insideTheZooWords from './inside-the-zoo-words.json'
import whereIsMyCandy from './where-is-my-candy.json'
import whereIsMyCandyWords from './where-is-my-candy-words.json'
import pullUpABlanket from './pull-up-a-blanket.json'
import pullUpABlanketWords from './pull-up-a-blanket-words.json'
import iCountTheToys from './i-count-the-toys.json'
import iCountTheToysWords from './i-count-the-toys-words.json'
import partyTime from './party-time.json'
import partyTimeWords from './party-time-words.json'
import runMouseRun from './run-mouse-run.json'
import runMouseRunWords from './run-mouse-run-words.json'
import uhOhImSorry from './uh-oh-im-sorry.json'
import uhOhImSorryWords from './uh-oh-im-sorry-words.json'

/**
 * 绘本：每本书的文字在 {id}.json，读音由 `python3 tools/generate_book_audio.py {id}` 生成，
 * 同时生成 {id}-words.json 记下每个词的读音时间；画在 src/components/book。
 */

export interface BookSeries {
    id: string
    name: BilingualText
    books: string[]
}

export const BOOK_SERIES: BookSeries[] = [
    { id: 'peep-inside', name: { en: 'Peep Inside', zh: '偷偷看里面' }, books: ['night-time', 'night-time-2', 'inside-the-zoo'] },
    { id: 'honey-english', name: { en: 'Honey English Picture Books', zh: 'Honey 英语绘本' }, books: ['where-is-my-candy', 'pull-up-a-blanket'] },
    { id: 'counting', name: { en: 'Counting Books', zh: '数数书' }, books: ['i-count-the-toys'] },
    { id: 'ah-physics', name: { en: 'Ah! Physics', zh: '啊！物理' }, books: ['party-time'] },
    { id: 'look-inside', name: { en: 'Look Inside!', zh: '往里看！' }, books: ['run-mouse-run'] },
    { id: 'little-scholastic', name: { en: 'Little Scholastic', zh: 'Little Scholastic' }, books: ['uh-oh-im-sorry'] },
]

// JSON 里的坐标推断成 number[]，与 Book 的元组类型不兼容，所以经 unknown 转换
export const BOOKS: Record<string, { book: Book; words: BookWordTimes }> = {
    'night-time': { book: nightTime as unknown as Book, words: nightTimeWords as unknown as BookWordTimes },
    'night-time-2': { book: nightTime2 as unknown as Book, words: nightTime2Words as unknown as BookWordTimes },
    'inside-the-zoo': { book: insideTheZoo as unknown as Book, words: insideTheZooWords as unknown as BookWordTimes },
    'where-is-my-candy': { book: whereIsMyCandy as unknown as Book, words: whereIsMyCandyWords as unknown as BookWordTimes },
    'pull-up-a-blanket': { book: pullUpABlanket as unknown as Book, words: pullUpABlanketWords as unknown as BookWordTimes },
    'i-count-the-toys': { book: iCountTheToys as unknown as Book, words: iCountTheToysWords as unknown as BookWordTimes },
    'party-time': { book: partyTime as unknown as Book, words: partyTimeWords as unknown as BookWordTimes },
    'run-mouse-run': { book: runMouseRun as unknown as Book, words: runMouseRunWords as unknown as BookWordTimes },
    'uh-oh-im-sorry': { book: uhOhImSorry as unknown as Book, words: uhOhImSorryWords as unknown as BookWordTimes },
}
