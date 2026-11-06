import { AdventureTheme } from '@/types/adventure'
import { book, choose, discover, listen, say, toy } from './adventureContent'
import { pack, sequence } from './adventureGames'
import { cup, express, family, missing } from './adventureNewContent'
import { picturedStory } from './adventureDailyContent'
import { rhythm, bike, bus, car, rideReplies, rides, train } from './adventureExpansionContent'

const chooseRide = (options = rides) => choose('my-ride', 'transport', say('ride-choice'), options, rideReplies)
const tellRide = () => express('tell-ride', 'transport', 'my-ride', rideReplies.bus, say('ride-tell'))
const home = (id: string, en: string, zh: string, tip: string, tipZh: string) => family(id, 'transport', { en, zh }, say('ride-home'), rideReplies.bus, { en: 'Toy vehicles or pictures and a toy passenger', zh: '玩具车或图片，以及一位玩具乘客' }, { en: tip, zh: tipZh })

export const transportTheme: AdventureTheme = {
  id: 'transport', difficulty: 2, scene: 'transport', icon: 'ride', color: '#789d99', title: { en: 'The little travel station', zh: '交通小站' }, question: { en: 'How shall our pretend trip begin?', zh: '这次想象旅行，怎么出发？' }, description: { en: 'Choose a ride, pack for a visit, remember the arrivals, and welcome your travelling friends.', zh: '选一种车，装好做客小篮，记住朋友到来的顺序，再欢迎出行伙伴。' }, words: ['car', 'bus', 'bike', 'train'], challenge: { en: 'Car and bus → bike and train → a little travel story', zh: '汽车和公交 → 自行车和火车 → 自己选择出行故事' }, lessons: [
    { id: 'transport-1', difficulty: 1, title: { en: 'A car or a bus for our visit?', zh: '小汽车和公交车来接朋友' }, goal: { en: 'Meet car and bus, pack familiar objects, and choose a pretend ride.', zh: '认识汽车和公交，装好熟悉物品，再选择自己的想象座驾。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('transport', [{ key: 'ride-open', word: car }, { key: 'ride-window', word: bus }]), discover('first-rides', 'transport', [car, bus], 'ride-meet-two'), listen('find-car', 'transport', say('ride-find-car'), [bus, car], car.id, car.speech), listen('find-bus', 'transport', say('ride-find-bus'), [car, bus], bus.id, bus.speech), pack('first-trip-basket', 'transport', say('ride-travel-list'), [{ word: book, count: 1 }, { word: cup, count: 1 }], [book, cup]), chooseRide([car, bus]), tellRide(),
      home('home-first-trip', 'A pretend trip to see a friend', '坐上想象车，去看朋友', 'Arrange chairs or pictures for a car or bus. Ask which ride your child wants, then take the toy to visit another toy. Reuse hello, please and thank you.', '用椅子或图片变出汽车或公交，问孩子想选哪种，再带玩具去看朋友。复用 hello、please 和 thank you。'),
    ] },
    { id: 'transport-2', difficulty: 2, title: { en: 'Bike bells and a little train', zh: '自行车叮铃，火车呜呜' }, goal: { en: 'Add bike and train and revisit all four rides in memory and pretend sound play.', zh: '加入自行车和火车，在记忆和声音游戏里复现四种出行伙伴。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('transport', [{ key: 'ride-more-story', word: bike }, { key: 'ride-pack-story', word: train }]), discover('new-rides', 'transport', [bike, train], 'ride-meet-more'), listen('find-bike', 'transport', say('ride-find-bike'), [bike, bus, car], bike.id, bike.speech), listen('find-train', 'transport', say('ride-find-train'), [bus, train, bike], train.id, train.speech), missing('hiding-ride', 'transport', rides, train.id), chooseRide(), tellRide(), rhythm('ride-sound-rhyme', 'transport', say('ride-rhyme'), { en: 'Make pretend vehicle sounds or move a toy. Sound imitation is playful participation and hands-on understanding, not English listening evidence.', zh: '模仿车声或让玩具移动；声音模仿是参与和动手理解，不作为英语听懂的证据。' }),
      home('home-vehicle-story', 'Our toy travel station', '玩具车站开门啦', 'Let your child choose which ride comes next and name or point to it. Use any familiar toy or drawing; real vehicles and actual travel are not needed.', '让孩子选择下一种来的是哪种车，说个名字或指一指。用熟悉玩具或画图就能玩，不需要真实车辆和出行。'),
    ] },
    { id: 'transport-3', difficulty: 2, title: { en: 'Welcome, travelling friends!', zh: '欢迎出行朋友来野餐' }, goal: { en: 'Retell three vehicle arrivals, prepare a picnic basket, and choose the next ride.', zh: '讲回三种车到来的顺序，准备野餐篮，再选择下一段旅程。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('transport', [{ key: 'ride-party-story', word: bus }, { key: 'ride-party-help', word: bike }]), discover('all-rides', 'transport', rides, 'ride-meet-all', true), listen('bus-arrives', 'transport', say('ride-find-bus'), [train, bike, bus], bus.id, bus.speech), sequence('arrival-story', 'transport', say('ride-order'), [bike, bus, train], [bus.id, train.id, bike.id], 'story'), pack('welcome-picnic', 'transport', say('ride-picnic-list'), [{ word: book, count: 1 }, { word: toy, count: 1 }], [cup, toy, book]), chooseRide(), tellRide(),
      home('home-travel-picnic', 'Choose the next chapter of our trip', '下一段旅程，你来决定', 'Retell the screen arrivals once, then invent your own. Let the child choose rides and bring a requested picnic object. A gesture or one word can direct the whole story.', '先讲回屏幕里到来的顺序，再编自己的版本。让孩子选车、带一样点名的野餐物品；动作或一个词也可以推动整个故事。'),
    ] },
  ],
}
