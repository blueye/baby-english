import { BookArt } from './bookKit'
import { NIGHT_TIME_ART } from './nightTimeArt'

/** 每本书的画，key 与 src/data/books 里的书 id 对应 */
export const BOOK_ART: Record<string, BookArt> = {
    'night-time': NIGHT_TIME_ART,
}
