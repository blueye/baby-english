import { AdventureServeStep, AdventureSpeech, AdventureTheme, AdventureTogetherStep, AdventureWord } from '@/types/adventure'
import { choose, discover, listen, say } from './adventureContent'
import { sort } from './adventureGames'
import { picturedStory, pretend } from './adventureDailyContent'
import { express, family, missing } from './adventureNewContent'

const food = (id: string, zh: string, key: Parameters<typeof say>[0]): AdventureWord => ({ id, name: { en: id, zh }, image: `/images/adventure/${id}.svg`, speech: say(key) })
export const bread = food('bread', '面包', 'k-bread')
export const milk = food('milk', '牛奶', 'k-milk')
export const egg = food('egg', '鸡蛋', 'k-egg')
export const water = food('water', '水', 'k-water')
const menu = [bread, milk, egg, water]
const foodRequests: Record<string, AdventureSpeech> = { bread: say('k-bread-please'), milk: say('k-milk-please'), egg: say('k-egg-please'), water: say('k-water-please') }

function serve(id: string, cue: AdventureSpeech, requests?: AdventureServeStep['requests'], guest: AdventureServeStep['guest'] = 'bear', options = menu, guided = false, initial?: string[]): AdventureServeStep {
  return { id, kind: 'serve', scene: 'kitchen', cue, requests, replies: foodRequests, guest, options, guided, initial, title: { en: requests ? initial?.length ? 'Oops, let’s fix this order' : 'Breakfast for our friend' : 'My own little breakfast order', zh: requests ? initial?.length ? '帮朋友改改这份点单' : '给朋友端上早餐' : '我的早餐，我来点' }, instruction: { en: requests ? 'Tap to add a serving. Tap a picture in the tray to take it back. Each bread picture is one slice; each drink is one glass.' : 'Choose any things you like, one of each. Tap a picture in the tray to take it back.', zh: requests ? '点图片放一份，点餐盘里的图片可以取回。每张面包图是一片，每张饮品图是一杯。' : '想要什么就选什么，每种选一份。点餐盘里的图片可以取回。' } }
}

const myOrder = () => serve('my-order', say('k-free-meal'))
const tellOrder = (): AdventureTogetherStep => ({ id: 'tell-order', kind: 'speak', scene: 'kitchen', mealFrom: 'my-order', title: { en: 'Tell Little Bear your order', zh: '告诉小熊，我想要什么' }, instruction: { en: 'Point to a chosen item, name it, or ask for it. A single word is welcome.', zh: '指指选好的餐点，说一个词，或试着要一样。一个词也可以。' }, cue: say('k-tell-meal'), model: foodRequests.bread, modelImage: bread.image, parentTip: { en: 'Wait for your child’s own request. The optional model follows their actual tray. In a short review, use a food picture or pretend item of their choice. Naming one item is enough; eating is not required.', zh: '先等孩子自己表达，指图或说一个词就可以。需要时再听示范，示范会沿用实际餐盘；短复习时可以用自选食物图片或玩具。说一样就够，不要求真的吃下食物。' } })

export const kitchenTheme: AdventureTheme = {
  id: 'kitchen', difficulty: 2, title: { en: 'Little Bear’s kitchen', zh: '小熊厨房' }, question: { en: 'What would you like for breakfast?', zh: '今天想要什么早餐？' }, description: { en: 'Prepare a tray, choose your breakfast, fix a mixed-up order, and open a cafe for friends.', zh: '准备早餐、自由点餐，改改拿错的餐点，再开一家朋友早餐店。' }, words: ['bread', 'milk', 'egg', 'water'], icon: 'kitchen', color: '#ab7954', scene: 'kitchen', challenge: { en: 'Two breakfast words → four choices → a cafe for friends', zh: '两种早餐 → 四样自由选择 → 按数量配餐与开小店' },
  lessons: [
    { id: 'kitchen-1', difficulty: 1, title: { en: 'Breakfast is ready!', zh: '小熊的第一份早餐' }, goal: { en: 'Meet bread and milk, prepare one of each, and ask for a freely chosen item.', zh: '先认识面包和牛奶，准备各一份，再说说自己想先要哪一样。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('kitchen', [{ key: 'k-open' }, { key: 'k-first-story', word: bread }]),
      discover('first-breakfast', 'kitchen', [bread, milk], 'k-meet-two'),
      listen('find-bread', 'kitchen', foodRequests.bread, [milk, bread], bread.id, bread.speech),
      listen('find-milk', 'kitchen', foodRequests.milk, [bread, milk], milk.id, milk.speech),
      serve('first-tray', say('k-bread-milk-order'), [{ word: bread, count: 1 }, { word: milk, count: 1 }], 'bear', [bread, milk], true),
      choose('first-choice', 'kitchen', say('k-first-choice'), [bread, milk], foodRequests),
      express('tell-first-choice', 'kitchen', 'first-choice', foodRequests.bread, say('k-tell-first'), { en: 'Offer the picture your child chose. Wait for a point, a word, or a request, then hand it over. Hear a model only if helpful, and swap roles.', zh: '拿出孩子实际选择的图片，先等孩子指一指、说一个词或发出请求，再递给孩子。需要时才听示范，之后交换角色。' }),
      pretend('breakfast-rhyme', 'kitchen', say('k-breakfast-rhyme'), { en: 'Tap a gentle beat and pretend to set out bread and milk. Join with gestures or repeated words; this is playful participation rather than proof of independent speech.', zh: '轻轻打节奏，假装摆面包、端牛奶。做动作或接一个重复词都可以；跟着节奏参与不当作独立表达的证明。' }),
      family('real-toy-breakfast', 'kitchen', { en: 'Breakfast for a toy', zh: '给玩具朋友做早餐' }, say('k-home-breakfast'), foodRequests.milk, { en: 'A toy, a tray or cloth, and food toys or pictures', zh: '一个玩具、一只餐盘或一块布、食物玩具或图片' }, { en: 'Let the toy ask for bread or milk. Give the requested picture and say thank you. Then let your child choose and ask. Reuse “Wash your hands” if it is already familiar.', zh: '让玩具要 bread 或 milk，递出图片后说 Thank you.。再让孩子自由选择、提出请求。熟悉洗手口令时，也可以复用 Wash your hands.。' }),
    ] },
    { id: 'kitchen-2', difficulty: 2, title: { en: 'What would you like?', zh: '今天想吃哪一样？' }, goal: { en: 'Add egg and water, follow a two-item order, and make your own breakfast choices.', zh: '加入鸡蛋和水，听懂两样点单，再自由组合自己的早餐。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('kitchen', [{ key: 'k-egg-water-story', word: egg }, { key: 'k-egg-water-order', word: water }]),
      discover('more-breakfast', 'kitchen', [egg, water], 'k-meet-more'),
      listen('find-egg', 'kitchen', foodRequests.egg, [bread, egg, milk], egg.id, egg.speech),
      listen('find-water', 'kitchen', foodRequests.water, [water, milk, bread], water.id, water.speech),
      serve('egg-and-water', say('k-egg-water-order'), [{ word: egg, count: 1 }, { word: water, count: 1 }]),
      missing('hiding-egg', 'kitchen', menu, egg.id),
      myOrder(), tellOrder(),
      family('real-food-choice', 'kitchen', { en: 'You choose, I serve', zh: '你来点，我来端' }, say('k-home-choice'), foodRequests.water, { en: 'Two to four food pictures or pretend foods', zh: '两到四张食物图片或玩具食物' }, { en: 'Offer two choices first, then more when familiar. Let your child ask with a point, a word, or “Some water, please”. Respond to the actual choice and swap roles. Any pretend order is welcome.', zh: '先给两个选择，熟悉后再增加。孩子可以指图、说一个词或 Some water, please.，你按实际选择回应，再交换角色；想象点餐的每种组合都可以。' }),
    ] },
    { id: 'kitchen-3', difficulty: 2, title: { en: 'Oops, a breakfast mix-up!', zh: '哎呀，早餐拿错啦' }, goal: { en: 'Repair an order with exact quantities, sort food and drinks, then make your own request.', zh: '按数量修正点单，区分食物和饮品，再表达自己的请求。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('kitchen', [{ key: 'k-mixup-story', word: milk }, { key: 'k-big-order', word: bread }]),
      discover('familiar-menu', 'kitchen', menu, 'k-meet-all', true),
      listen('milk-request', 'kitchen', foodRequests.milk, [egg, water, milk], milk.id, milk.speech),
      serve('fix-puppys-order', say('k-big-order'), [{ word: bread, count: 2 }, { word: egg, count: 1 }], 'puppy', menu, false, [bread.id, milk.id]),
      sort('kitchen-shelves', 'kitchen', say('k-sort'), [{ id: 'bread-food', word: bread, group: 'food' }, { id: 'milk-drink', word: milk, group: 'drinks' }, { id: 'egg-food', word: egg, group: 'food' }, { id: 'water-drink', word: water, group: 'drinks' }], [{ id: 'food', name: { en: 'Food', zh: '食物' }, image: bread.image, speech: say('k-food-group') }, { id: 'drinks', name: { en: 'Drinks', zh: '饮品' }, image: water.image, speech: say('k-drinks-group') }]),
      myOrder(), tellOrder(),
      family('real-order-repair', 'kitchen', { en: 'Let me check your order', zh: '我来核对这份点单' }, say('k-home-order'), foodRequests.egg, { en: 'Food pictures, including two separate bread pictures', zh: '食物图片，其中面包准备两张独立图片' }, { en: 'Start with one item. Offer the wrong picture and pause so your child can correct you. Try the two-slice bread order only when ready. Correcting with a gesture is welcome.', zh: '先从一样开始。你可以递错图片，停一下让孩子纠正；熟悉后再试两片面包的清单。用动作纠正也可以，之后让孩子当客人。' }),
    ] },
    { id: 'kitchen-4', difficulty: 3, title: { en: 'Our little breakfast cafe', zh: '开一家小小早餐店' }, goal: { en: 'Listen to two friends’ different orders, fix a tray, and take turns as customer and chef.', zh: '听懂两位朋友的不同点单，改改餐盘，再轮流当客人和小厨师。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('kitchen', [{ key: 'k-cafe-story' }, { key: 'k-puppy-order', word: bread }, { key: 'k-cat-order', word: egg }]),
      discover('cafe-menu', 'kitchen', menu, 'k-meet-all', true),
      listen('cafe-water', 'kitchen', foodRequests.water, [milk, water, egg], water.id, water.speech),
      serve('puppys-breakfast', say('k-puppy-order'), [{ word: bread, count: 1 }, { word: water, count: 1 }], 'puppy'),
      serve('cats-breakfast', say('k-cat-order'), [{ word: egg, count: 1 }, { word: milk, count: 1 }], 'cat', menu, false, [bread.id, water.id]),
      myOrder(), tellOrder(),
      family('real-family-cafe', 'kitchen', { en: 'Your family’s pretend cafe', zh: '我们家的想象早餐店' }, say('k-home-cafe'), foodRequests.bread, { en: 'A toy guest, food pictures, and a tray', zh: '一位玩具客人、食物图片和餐盘' }, { en: 'Take one customer’s order at a time. Use familiar requests, hand over the matching pictures, and respond with thank you. Let your child choose the menu and lead you next; one word or a gesture is enough.', zh: '一次听一位客人的点单，用熟悉的请求递出对应图片，再说 Thank you.。接着让孩子决定菜单、指挥你来端餐；一个词或一个动作就可以。' }),
    ] },
  ],
}
