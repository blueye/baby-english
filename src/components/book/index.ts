import { BookArt } from './bookKit'
import { NIGHT_TIME_ART } from './nightTimeArt'
import { NIGHT_TIME_2_ART } from './nightTime2Art'
import { INSIDE_THE_ZOO_ART } from './insideTheZooArt'
import { WHERE_IS_MY_CANDY_ART } from './whereIsMyCandyArt'
import { PULL_UP_A_BLANKET_ART } from './pullUpABlanketArt'
import { I_COUNT_THE_TOYS_ART } from './iCountTheToysArt'
import { PARTY_TIME_ART } from './partyTimeArt'
import { RUN_MOUSE_RUN_ART } from './runMouseRunArt'
import { UH_OH_IM_SORRY_ART } from './uhOhImSorryArt'

/** 每本书的画，key 与 src/data/books 里的书 id 对应 */
export const BOOK_ART: Record<string, BookArt> = {
    'night-time': NIGHT_TIME_ART,
    'night-time-2': NIGHT_TIME_2_ART,
    'inside-the-zoo': INSIDE_THE_ZOO_ART,
    'where-is-my-candy': WHERE_IS_MY_CANDY_ART,
    'pull-up-a-blanket': PULL_UP_A_BLANKET_ART,
    'i-count-the-toys': I_COUNT_THE_TOYS_ART,
    'party-time': PARTY_TIME_ART,
    'run-mouse-run': RUN_MOUSE_RUN_ART,
    'uh-oh-im-sorry': UH_OH_IM_SORRY_ART,
}
