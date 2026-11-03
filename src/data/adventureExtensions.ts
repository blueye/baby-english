import { BilingualText } from '@/types'
import { AdventureLesson, AdventureSpeech, AdventureTogetherStep } from '@/types/adventure'
import { apple, banana, book, bye, choose, clap, discover, feet, fruits, hands, head, hello, jump, likes, listen, nose, okay, orange, please, requests, say, sorry, story, thanks, toy, welcome } from './adventureContent'
import { moveGroups, pack, sequence, sort } from './adventureGames'

const duration = { en: '6–9 min + family play', zh: '6–9 分钟 + 亲子小游戏' }
const speak = (id: string, scene: AdventureTogetherStep['scene'], cue: AdventureSpeech, model: AdventureSpeech, parentTip: BilingualText, choiceFrom?: string): AdventureTogetherStep => ({ id, kind: 'speak', scene, cue, model, parentTip, choiceFrom, title: { en: 'Your turn to lead', zh: '轮到你来表达' }, instruction: { en: 'A word, a gesture or a short phrase is welcome.', zh: '说一个词、做个动作，或试试一句话都可以。' } })
const home = (id: string, scene: AdventureTogetherStep['scene'], cue: AdventureSpeech, model: AdventureSpeech, parentTip: BilingualText, materials: BilingualText): AdventureTogetherStep => ({ id, kind: 'transfer', scene, cue, model, parentTip, materials, title: { en: 'Take the game into real life', zh: '把游戏带进生活' }, instruction: { en: 'Put the screen down and swap roles with your family.', zh: '放下屏幕，和家人交换角色玩一玩。' } })
const shopItems = [
  { id: 'apple', word: apple, group: 'fruit' }, { id: 'banana', word: banana, group: 'fruit' },
  { id: 'toy', word: toy, group: 'toys' }, { id: 'book', word: book, group: 'toys' },
]
const bodyItems = [
  { id: 'clap', word: clap, group: 'hands' }, { id: 'hand', word: hands, group: 'hands' },
  { id: 'jump', word: jump, group: 'feet' }, { id: 'foot', word: feet, group: 'feet' },
]
const gifts = { apple: requests.apple, banana: requests.banana, toy: say('toy-please'), book: say('book-please') }

export const picnic3: AdventureLesson = {
  id: 'picnic-3', difficulty: 2, title: { en: 'The picnic packing list', zh: '照清单，装好野餐篮' }, goal: { en: 'Combine familiar fruit with one and two, then fix a mixed-up basket.', zh: '把熟悉的水果和数量组合起来，帮小熊改正装错的篮子。' }, duration,
  steps: [
    story('start', 'sharing', ['pack-list', 'share']),
    discover('fruit-review', 'picnic', fruits, 'meet-fruit', true),
    listen('orange-review', 'picnic', say('orange-please'), [orange, banana], 'orange', thanks.speech),
    pack('count-together', 'picnic', say('two-apples'), [{ word: apple, count: 2 }], [apple, banana], true),
    pack('packing-list', 'sharing', say('pack-three'), [{ word: apple, count: 2 }, { word: banana, count: 1 }]),
    pack('fix-basket', 'sharing', say('fix-fruit'), [{ word: apple, count: 1 }, { word: orange, count: 1 }], fruits, false, ['banana', 'orange']),
    choose('favorite', 'sharing', say('fruit-choice'), fruits, likes),
    speak('my-fruit', 'sharing', say('your-choice'), likes.apple, { en: 'Let your child choose the fruit and amount. Accept a fruit word before adding “please”.', zh: '让孩子选水果和数量。先接受一个水果词，再按需要示范 please。' }, 'favorite'),
    home('real-list', 'picnic', say('fruit-shop'), say('pack-share'), { en: 'Ask for one fruit, then two. Swap shopper and packer. Use toy fruit or pictures if needed.', zh: '先要一个，再要两个，交换客人和装篮子的角色。可以用玩具水果或图片。' }, { en: 'A basket and two kinds of fruit or pictures', zh: '一个篮子和两种水果或图片' }),
  ],
}

export const move3: AdventureLesson = {
  id: 'move-3', difficulty: 2, title: { en: 'The action relay', zh: '记住口令，动作接力' }, goal: { en: 'Remember two familiar actions in order and give a two-part instruction.', zh: '记住两个熟悉动作的顺序，尝试给出两步口令。' }, duration,
  steps: [
    story('start', 'move', ['relay-story', 'relay-turn']),
    discover('action-review', 'move', [head, nose, clap, jump], 'meet-moves', true),
    listen('head-review', 'move', head.speech, [head, nose], 'head', say('touch-head')),
    sequence('relay-model', 'move', say('clap-jump'), [clap, jump], ['clap', 'jump'], 'actions', true),
    sequence('relay-two', 'move', say('head-clap'), [head, clap, jump], ['head', 'clap']),
    { id: 'do-two', kind: 'act', scene: 'move', title: { en: 'Try it with your body', zh: '用身体把两步连起来' }, instruction: { en: 'Listen to both parts, then do them together.', zh: '先听完两步口令，再和家人一起做。' }, cue: say('head-clap'), model: say('head-clap'), parentTip: { en: 'Wait until the whole cue ends. Give the two actions separately if your child needs help.', zh: '等整句说完再做。孩子需要帮助时，可以拆成两句慢慢说。' } },
    choose('my-action', 'move', say('move-choice'), [clap, jump], { clap: say('clap'), jump: say('jump') }),
    speak('lead-two', 'move', say('your-move'), say('head-clap'), { en: 'Two separate words such as “head, clap” are enough. Follow the order your child chooses.', zh: '说 head、clap 两个词就可以，按孩子给的顺序来做。' }),
    home('family-relay', 'move', say('family-relay'), say('clap-jump'), { en: 'Take turns giving two moves. Start with clap and jump, then add a body word.', zh: '轮流给出两个动作，先用拍手和跳，再加一个身体词。' }, { en: 'A little space and a willing grown-up', zh: '一小块活动空间和一位家人' }),
  ],
}

export const move4: AdventureLesson = {
  id: 'move-4', difficulty: 3, title: { en: "Little Bear's games day", zh: '小熊运动会，你来编游戏' }, goal: { en: 'Sort body-action links, remember three moves, and invent your own routine.', zh: '把身体与动作联系起来，记住三步口令，再编一段自己的动作串。' }, duration,
  steps: [
    story('start', 'move', ['sports-day', 'bear-ready']),
    discover('move-review', 'move', [head, nose, clap, jump], 'meet-moves', true),
    listen('jump-review', 'move', say('jump'), [jump, clap], 'jump', say('game-done')),
    sort('body-sort', 'move', say('sort-moves'), bodyItems, moveGroups),
    sequence('two-move-warmup', 'move', say('head-jump'), [head, clap, jump], ['head', 'jump']),
    sequence('three-move-relay', 'move', say('clap-nose-jump'), [nose, head, clap, jump], ['clap', 'nose', 'jump']),
    sequence('my-routine', 'move', say('create-moves'), [head, nose, clap, jump], ['clap', 'head', 'jump'], 'create'),
    { ...speak('lead-game', 'move', say('your-move'), say('three-moves'), { en: 'Invite your child to show or name the moves they just chose. You can repeat the words after them.', zh: '请孩子展示或说出刚才自己选的动作，家人可以跟着孩子说、跟着做。' }), sequenceFrom: 'my-routine' },
    home('family-games', 'move', say('family-sports'), say('three-moves'), { en: 'Play your child’s routine. Everyone gets a turn as leader; two moves are fine when three feels difficult.', zh: '玩孩子自己编的动作串，轮流当老师。三步觉得难时，先做两步。' }, { en: 'Space for a little family action game', zh: '可以和家人一起活动的小空间' }),
  ],
}

export const friends3: AdventureLesson = {
  id: 'friends-3', difficulty: 2, title: { en: 'The treehouse shop', zh: '小树屋商店开门啦' }, goal: { en: 'Sort familiar objects, fill a small order, and take customer and shopkeeper turns.', zh: '给熟悉物品分类，按要求配货，再轮流当客人和店员。' }, duration,
  steps: [
    story('start', 'welcome', ['shop-open', 'shop-mixed']),
    discover('shop-words', 'welcome', [apple, banana, toy, book], 'shop-open', true),
    listen('toy-order', 'welcome', say('ask-toy'), [toy, book], 'toy', say('here-you-are')),
    sort('sort-together', 'welcome', say('sort-shop'), [shopItems[0], shopItems[2]], undefined, true),
    sort('shop-shelves', 'welcome', say('sort-shop'), shopItems),
    pack('fill-order', 'welcome', say('pack-gifts'), [{ word: book, count: 1 }, { word: toy, count: 1 }], [book, toy, apple]),
    choose('my-gift', 'welcome', say('gift-choice'), [apple, toy, book], gifts),
    speak('shop-request', 'welcome', say('ask-fruit'), say('toy-please'), { en: 'Ask what your child wants. Let them point or name it, then model “please” and swap roles.', zh: '问孩子想要什么，先接受指认或单词，再示范 please，最后交换角色。' }, 'my-gift'),
    home('home-shop', 'welcome', say('toy-shop'), say('book-please'), { en: 'Make two shelves for food and toys. Take turns requesting an item, handing it over and saying thank you.', zh: '分出水果和玩具两个货架，轮流请求、递物品、说谢谢。' }, { en: 'A few toys, books and fruit pictures', zh: '几个玩具、书和水果图片' }),
  ],
}

export const friends4: AdventureLesson = {
  id: 'friends-4', difficulty: 3, title: { en: 'A little problem, a kind reply', zh: '树屋小意外，怎么办？' }, goal: { en: 'Follow a short social story, repair a wrong order and choose a kind response.', zh: '理解一段社交小故事，改正配错的物品，并作出友善回应。' }, duration,
  steps: [
    story('start', 'oops', ['books-fall', 'oops', 'sorry-dialogue', 'puppy-helps']),
    discover('kind-review', 'welcome', [please, thanks, okay, welcome], 'meet-kind', true),
    listen('reply-thanks', 'welcome', say('reply-thanks'), [welcome, hello, sorry], 'youre-welcome', say('game-done')),
    sequence('accident-story', 'oops', say('story-order'), [sorry, okay, thanks], ['sorry', 'thats-ok', 'thank-you'], 'story'),
    pack('fix-order', 'welcome', say('pack-gifts'), [{ word: book, count: 1 }, { word: toy, count: 1 }], [book, toy, banana], false, ['banana', 'toy']),
    story('kind-exchange', 'welcome', ['kind-exchange']),
    sequence('polite-story', 'welcome', say('story-order'), [please, thanks, welcome], ['please', 'thank-you', 'youre-welcome'], 'story'),
    choose('help-gift', 'welcome', say('kind-choice'), [apple, toy, book], gifts),
    speak('kind-response', 'oops', say('reply-sorry'), okay.speech, { en: 'Use two toys to act out a little bump, then let your child choose a friendly response.', zh: '用两个玩具演一演轻轻碰到的情景，再让孩子选择一种友善回应。' }),
    home('tidy-together', 'welcome', say('tidy-family'), welcome.speech, { en: 'Ask for help putting books or toys away. Take turns using please, thank you and you’re welcome.', zh: '收书或收玩具时请对方帮忙，轮流使用 please、thank you、you’re welcome。' }, { en: 'Two toys and a couple of books', zh: '两个玩具和几本书' }),
  ],
}

export const friends5: AdventureLesson = {
  id: 'friends-5', difficulty: 3, title: { en: 'Our picnic party', zh: '我们一起办野餐会' }, goal: { en: 'Use fruit, actions and social language together to host a little party.', zh: '把水果、动作和社交表达放在一起，办一场自己的小派对。' }, duration: { en: '8–10 min + family play', zh: '8–10 分钟 + 亲子小游戏' },
  steps: [
    story('start', 'sharing', ['party-story', 'party-help', 'party-story-order']),
    discover('party-review', 'sharing', [apple, banana, toy, book], 'shop-mixed', true),
    listen('party-thanks', 'sharing', say('reply-thanks'), [welcome, hello, sorry], 'youre-welcome', say('game-done')),
    sort('party-tidy', 'sharing', say('sort-shop'), [...shopItems, { id: 'another-apple', word: apple, group: 'fruit' }, { id: 'another-book', word: book, group: 'toys' }]),
    pack('party-snacks', 'sharing', say('pack-three'), [{ word: apple, count: 2 }, { word: banana, count: 1 }], [apple, banana, orange, toy]),
    sequence('party-game', 'move', say('three-moves'), [head, nose, clap, jump], ['clap', 'head', 'jump']),
    choose('party-favorite', 'sharing', say('fruit-choice'), fruits, likes),
    speak('party-host', 'sharing', say('your-choice'), likes.apple, { en: 'Let your child tell a guest which fruit they like. Accept a word, then offer the phrase if wanted.', zh: '让孩子告诉一位客人自己喜欢什么水果，先接受一个词，想说句子时再示范。' }, 'party-favorite'),
    sequence('party-story', 'welcome', say('party-story-order'), [hello, please, thanks, bye], ['hello', 'please', 'thank-you', 'goodbye'], 'story'),
    home('real-party', 'sharing', say('party-family'), say('apple-please'), { en: 'Let your child welcome a guest, offer fruit and lead an action game. Help with one phrase at a time.', zh: '让孩子欢迎客人、分享水果、带大家做动作游戏。需要时一次只帮一句话。' }, { en: 'Fruit or pictures, a toy guest and a grown-up', zh: '水果或图片、一位玩具客人和家人' }),
  ],
}
