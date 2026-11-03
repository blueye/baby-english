import { AdventureTheme } from '@/types/adventure'
import { discover, listen, say, story } from './adventureContent'
import { pack, sort } from './adventureGames'
import { blue, blueBalloon, blueCar, colors, express, family, green, greenFlower, paint, red, redBalloon, redCar, yellow, yellowFlower } from './adventureNewContent'

const colorGroups = [red, blue].map(word => ({ id: word.id, name: word.name, image: word.image, speech: word.speech }))
const sortColors = (id: string) => sort(id, 'workshop', say('c-sort-two'), [
  { id: 'balloon-red', word: redBalloon, group: 'red' }, { id: 'car-blue', word: blueCar, group: 'blue' },
  { id: 'car-red', word: redCar, group: 'red' }, { id: 'balloon-blue', word: blueBalloon, group: 'blue' },
], colorGroups)

export const colorsTheme: AdventureTheme = {
  id: 'colors', title: { en: 'The color workshop', zh: '颜色工坊' }, question: { en: 'What color shall we paint?', zh: '今天，给什么穿上颜色？' },
  description: { en: 'Paint a balloon, sort colorful things, then decorate your own garden party.', zh: '给气球涂色，帮彩色小物找位置，再装饰自己的花园派对。' }, words: ['red', 'yellow', 'blue', 'green'], icon: 'paint', color: '#a57456', scene: 'workshop', difficulty: 1, challenge: { en: 'Two colors → four colors → color + object', zh: '两种颜色 → 四种颜色 → 颜色与物品组合' },
  lessons: [
    { id: 'colors-1', difficulty: 1, title: { en: 'A balloon needs a color', zh: '给气球穿上颜色' }, goal: { en: 'Meet red and yellow; choose a color and show what you made.', zh: '先认识红和黄，选颜色涂一涂，说说自己的作品。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      story('start', 'workshop', ['c-open', 'c-balloon-story']),
      discover('first-colors', 'workshop', [red, yellow], 'c-meet-two'),
      listen('find-red', 'workshop', say('c-red-please'), [yellow, red], red.id, colors[0].reply),
      paint('first-paint', say('c-paint-red'), 'balloon', colors.slice(0, 2), 'red', true),
      paint('my-balloon', say('c-you-paint'), 'balloon', colors.slice(0, 2)),
      express('tell-color', 'workshop', 'my-balloon', colors[0].reply, say('c-tell-color')),
      family('real-colors', 'workshop', { en: 'A color hunt at home', zh: '家里的颜色寻宝' }, say('c-home-hunt'), colors[0].reply, { en: 'Two red or yellow objects, or pictures', zh: '两件红色或黄色的物品，也可以用图片' }, { en: 'Ask for red or yellow and let your child bring or point to it. Then let your child choose a color for you to find.', zh: '说 red 或 yellow，请孩子找来或指给你看。再让孩子选颜色，由你去找；不需要说完整句。' }),
    ] },
    { id: 'colors-2', difficulty: 2, title: { en: 'Little cars, big colors', zh: '小汽车也来涂一涂' }, goal: { en: 'Add blue and green; combine a familiar color with a familiar object.', zh: '加入蓝和绿，把颜色与气球、小汽车组合起来。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      story('start', 'workshop', ['c-car-story', 'c-new-paints']),
      discover('more-colors', 'workshop', [blue, green], 'c-new-paints'),
      discover('color-things', 'workshop', [redBalloon, blueBalloon, redCar, blueCar], 'c-meet-four'),
      listen('which-balloon', 'workshop', say('c-red-balloon'), [redCar, blueBalloon, redBalloon], redBalloon.id, redBalloon.speech),
      sortColors('color-homes'),
      paint('blue-car', say('c-paint-blue'), 'car', colors, 'blue'),
      paint('my-car', say('c-you-paint'), 'car'),
      express('tell-car', 'workshop', 'my-car', colors[2].reply, say('c-tell-color')),
      family('real-sort', 'workshop', { en: 'Sort two colors together', zh: '给家里的颜色分分组' }, say('c-home-sort'), colors[2].reply, { en: 'Red and blue blocks, clothes, or pictures', zh: '红色和蓝色的积木、衣物或图片' }, { en: 'Make two color groups. Say red or blue as you place each object, then let your child be the color caller.', zh: '分出红、蓝两组，边放边说 red 或 blue。再请孩子发颜色口令，让你来放；也可以用指一指参与。' }),
    ] },
    { id: 'colors-3', difficulty: 2, title: { en: 'Our colorful garden party', zh: '布置彩色花园派对' }, goal: { en: 'Use color and quantity together, then make a freely chosen decoration.', zh: '组合颜色、物品和少量数量，再自由创作一件派对装饰。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      story('start', 'workshop', ['c-party-story', 'c-party-help']),
      discover('party-things', 'workshop', [redBalloon, blueCar, yellowFlower, greenFlower], 'c-meet-four', true),
      listen('green', 'workshop', say('c-find-green'), [yellow, blue, green], green.id, colors[3].reply),
      pack('party-basket', 'workshop', say('c-party-list'), [{ word: redBalloon, count: 2 }, { word: blueCar, count: 1 }], [redBalloon, blueCar, blueBalloon]),
      sortColors('decorate-baskets'),
      paint('my-flower', say('c-garden-paint'), 'flower'),
      express('tell-flower', 'workshop', 'my-flower', colors[1].reply, say('c-tell-color')),
      family('color-party', 'workshop', { en: 'Your own color party', zh: '办一个自己的颜色派对' }, say('c-home-party'), redBalloon.speech, { en: 'Colorful blocks, paper, or toy cars', zh: '彩色积木、纸或玩具小汽车' }, { en: 'Let your child pick decorations and direct you with red, blue or a short phrase. Ask about a chosen color and swap roles.', zh: '让孩子挑装饰，用 red、blue 或短语指挥你来布置。问问作品的颜色，再交换角色；选什么颜色都可以。' }),
    ] },
  ],
}
