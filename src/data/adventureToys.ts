import { AdventureTheme } from '@/types/adventure'
import { book, choose, discover, listen, say, story, toy } from './adventureContent'
import { pack, sort } from './adventureGames'
import { bag, cup, express, family, missing, search, thingRequests, things } from './adventureNewContent'

const chooseThing = () => choose('favorite', 'room', say('t-choice'), things, thingRequests)
const tellThing = () => express('tell-choice', 'room', 'favorite', thingRequests.toy, say('t-speak'), { en: 'Offer the object or a picture your child chose. Accept a point, one word, or “A toy, please”. Respond by handing it over, then swap roles.', zh: '拿出孩子选的物品或图片。指一指、说一个词或 A toy, please. 都可以；把它递给孩子，再交换角色。' })

export const toysTheme: AdventureTheme = {
  id: 'toys', title: { en: 'The tidy-up room', zh: '玩具整理屋' }, question: { en: 'Where did my things go?', zh: '小熊的东西都去哪儿了？' },
  description: { en: 'Find lost things, pack a little bag, and open a toy shop with Puppy.', zh: '在房间找失物，装好出门的小包，再和小狗开一家玩具店。' }, words: ['toy', 'book', 'bag', 'cup'], icon: 'search', color: '#8a7954', scene: 'room', difficulty: 2, challenge: { en: 'Find one → remember → sort and pack', zh: '找一样 → 记一记 → 分类与清单组合' },
  lessons: [
    { id: 'toys-1', difficulty: 1, title: { en: 'Help tidy Little Bear’s room', zh: '帮小熊收拾房间' }, goal: { en: 'Recognise four everyday things and find one in a room.', zh: '认识四件常见物品，在房间里找到一样东西。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      story('start', 'room', ['t-room-story', 't-room-help']),
      discover('room-things', 'room', things, 't-meet'),
      listen('find-book', 'room', say('t-book-please'), [toy, book], book.id, book.speech),
      search('lost-book', 'room', say('t-find-book'), things.slice(0, 3), [book.id]),
      pack('tidy-two', 'room', say('t-tidy-two'), [{ word: toy, count: 1 }, { word: book, count: 1 }], [toy, book, bag], true),
      chooseThing(), tellThing(),
      family('real-tidy', 'room', { en: 'A real little tidy-up', zh: '真的来收拾一下' }, say('t-home-tidy'), thingRequests.book, { en: 'A book and a toy, or their pictures', zh: '一本书和一个玩具，也可以用图片' }, { en: 'Ask for the book, then put it away together. Let your child ask for a toy. Give the requested object and swap roles.', zh: '说 A book, please.，把书一起归位。再让孩子要玩具；递给孩子后交换角色，让语言真的有用。' }),
    ] },
    { id: 'toys-2', difficulty: 1, title: { en: 'Pack a bag for our outing', zh: '装好出门的小包' }, goal: { en: 'Reuse familiar objects; remember three pictures and notice a missing one.', zh: '复用熟悉物品，记住三张图，发现藏起来的一件。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      story('start', 'room', ['t-outing-story', 't-outing-pack']),
      discover('outing-things', 'room', things, 't-meet', true),
      listen('bag', 'room', say('t-bag-please'), [book, bag, cup], bag.id, bag.speech),
      pack('outing-basket', 'room', say('t-outing-pack'), [{ word: book, count: 1 }, { word: cup, count: 1 }], [toy, book, cup]),
      missing('hidden-cup', 'room', [book, cup, bag], cup.id),
      chooseThing(), tellThing(),
      family('real-bag', 'room', { en: 'Pack with your family', zh: '和家人真的装个包' }, say('t-home-bag'), thingRequests.cup, { en: 'A small bag, a book, and a cup or pictures', zh: '一个小包、一本书和一个杯子，也可以用图片' }, { en: 'Request one item at a time, then try two if your child is ready. Let your child choose and request an extra toy.', zh: '先一次要一样，熟悉后再试两样。让孩子挑一个额外的玩具，并用单词、短句或动作来要。' }),
    ] },
    { id: 'toys-3', difficulty: 2, title: { en: 'The things are hiding', zh: '物品捉迷藏' }, goal: { en: 'Find two things, remember four, and repair an incorrect basket.', zh: '一次找两样，记住四张图，再修正装错的篮子。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      story('start', 'room', ['t-hide-story', 't-hide-help']),
      discover('remember-things', 'room', things, 't-meet', true),
      listen('cup', 'room', say('t-cup-please'), [cup, bag, toy], cup.id, cup.speech),
      search('find-two', 'room', say('t-find-cup-bag'), things, [cup.id, bag.id]),
      missing('hidden-bag', 'room', things, bag.id),
      pack('fix-the-basket', 'room', say('t-outing-pack'), [{ word: book, count: 1 }, { word: cup, count: 1 }], things, false, [toy.id, book.id]),
      chooseThing(), tellThing(),
      family('real-hide', 'room', { en: 'Your turn to hide something', zh: '这次换你来藏' }, say('t-home-hide'), thingRequests.toy, { en: 'Two or three familiar toys, a book, or pictures', zh: '两三件熟悉的玩具、书或图片' }, { en: 'Look at two objects together, then hide one. Name or point to the missing object, then let your child be the hider.', zh: '先一起看两件物品，再藏起一件。可以说名称或指一指，接着让孩子来藏；熟练后再增加物品。' }),
    ] },
    { id: 'toys-4', difficulty: 2, title: { en: 'Our little toy shop', zh: '开一家小小玩具店' }, goal: { en: 'Sort books and toys, follow a short quantity list, and request a chosen item.', zh: '区分书和玩具，按数量清单配货，再请求自己想要的东西。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      story('start', 'room', ['t-shop-story', 't-shop-help']),
      discover('shop-things', 'room', things, 't-meet', true),
      listen('customer-wants', 'room', say('t-toy-please'), [cup, book, toy], toy.id, toy.speech),
      sort('shop-shelves', 'room', say('t-sort'), [{ id: 'book-1', word: book, group: 'books' }, { id: 'toy-1', word: toy, group: 'toys' }, { id: 'book-2', word: book, group: 'books' }, { id: 'toy-2', word: toy, group: 'toys' }], [{ id: 'books', name: { en: 'Books', zh: '书架' }, image: book.image, speech: say('t-books-group') }, { id: 'toys', name: { en: 'Toys', zh: '玩具架' }, image: toy.image, speech: say('t-toys-group') }]),
      pack('customer-list', 'room', say('t-shop-list'), [{ word: toy, count: 2 }, { word: book, count: 1 }], things),
      missing('shop-memory', 'room', things, toy.id),
      chooseThing(), tellThing(),
      family('real-shop', 'room', { en: 'Your family toy shop', zh: '家里的玩具店' }, say('t-home-shop'), thingRequests.toy, { en: 'Two toys, a book and a little bag, or pictures', zh: '两个玩具、一本书和一个小包，也可以用图片' }, { en: 'Take turns being the customer. Use “A toy, please”, “Here you are”, and “Thank you”. Start with one item and add a quantity only when ready.', zh: '轮流当客人，用 A toy, please.、Here you are.、Thank you. 来交流。从一样开始，熟悉后再加数量；孩子可以用动作参与。' }),
    ] },
  ],
}
