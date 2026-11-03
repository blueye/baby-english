import { BilingualText } from '@/types'
import { AdventureMissingStep, AdventurePaintStep, AdventureScene, AdventureSearchStep, AdventureSpeech, AdventureTogetherStep, AdventureWord } from '@/types/adventure'
import { book, line, say, toy } from './adventureContent'

export const colorNames = ['red', 'yellow', 'blue', 'green'] as const
const colorLabels = ['红色', '黄色', '蓝色', '绿色']
export const colors: AdventurePaintStep['colors'] = colorNames.map((id, index) => ({
  word: { id, name: { en: id, zh: colorLabels[index] }, image: `/images/colors/${id}.svg`, speech: line(id, colorLabels[index], `/audio/s1/colors/word-${id}.mp3`) },
  hex: ['#e75c51', '#f3cf61', '#619bc9', '#80ac72'][index],
  reply: line(`It's ${id}.`, `它是${colorLabels[index]}的。`, `/audio/s1/colors/its-${id}.mp3`),
}))
export const [red, yellow, blue, green] = colors.map(color => color.word)
const colored = (id: string, en: string, zh: string, speech: AdventureSpeech): AdventureWord => ({ id, name: { en, zh }, image: `/images/colors/item-${id.split('-').reverse().join('-')}.svg`, speech })
export const redBalloon = colored('red-balloon', 'red balloon', '红色气球', say('c-red-balloon-word'))
export const blueBalloon = colored('blue-balloon', 'blue balloon', '蓝色气球', say('c-blue-balloon-word'))
export const redCar = colored('red-car', 'red car', '红色小汽车', say('c-red-car-word'))
export const blueCar = colored('blue-car', 'blue car', '蓝色小汽车', say('c-blue-car'))
export const yellowFlower = colored('yellow-flower', 'yellow flower', '黄色小花', say('c-yellow-flower-word'))
export const greenFlower = colored('green-flower', 'green flower', '绿色小花', say('c-green-flower-word'))

const thing = (id: string, zh: string): AdventureWord => ({ id, name: { en: id, zh }, image: `/images/things/${id}.svg`, speech: line(id, zh, `/audio/s1/things/word-${id}.mp3`) })
export const bag = thing('bag', '包')
export const cup = thing('cup', '杯子')
export const things = [toy, book, bag, cup]
export const thingRequests: Record<string, AdventureSpeech> = { toy: say('t-toy-please'), book: say('t-book-please'), bag: say('t-bag-please'), cup: say('t-cup-please') }

const animal = (id: string, zh: string): AdventureWord => ({ id, name: { en: id, zh }, image: `/images/pet/${id}.svg`, speech: line(id, zh, `/audio/s1/pet/word-${id}.mp3`) })
export const dog = animal('dog', '小狗')
export const cat = animal('cat', '小猫')
export const bird = animal('bird', '小鸟')
export const fish = animal('fish', '小鱼')
export const pets = [dog, cat, bird, fish]
export const petLikes: Record<string, AdventureSpeech> = { dog: say('p-like-dog'), cat: say('p-like-cat'), bird: say('p-like-bird'), fish: say('p-like-fish') }

export function paint(id: string, cue: AdventureSpeech, object: AdventurePaintStep['object'], palette = colors, target?: string, guided = false): AdventurePaintStep {
  return { id, kind: 'paint', scene: 'workshop', cue, object, colors: palette, target, guided, title: { en: target ? 'A little painting job' : 'Your colors, your picture', zh: target ? '帮小熊涂一涂' : '我的颜色，我来涂' }, instruction: { en: 'Choose a paint, then tap the big picture. You can paint it again.', zh: '先选一种颜料，再点大图片涂色；还可以换一种颜色。' } }
}

const roomSpots = [[14, 55, 21, 34], [41, 26, 22, 32], [73, 53, 22, 37], [68, 9, 19, 30]]
const petSpots = [[10, 48, 22, 41], [35, 43, 21, 42], [62, 10, 22, 36], [73, 56, 23, 31]]
export function search(id: string, scene: 'room' | 'pets', cue: AdventureSpeech, options: AdventureWord[], targets: string[], guided = false): AdventureSearchStep {
  const all = scene === 'room' ? things : pets
  const positions = scene === 'room' ? roomSpots : petSpots
  return { id, kind: 'search', scene, cue, targets, guided, spots: options.map(word => {
    const [x, y, width, height] = positions[all.findIndex(item => item.id === word.id)]
    return { word, x, y, width, height }
  }), title: { en: 'Look around & find it', zh: '到场景里找一找' }, instruction: { en: 'Listen, then tap the things you need in the picture.', zh: '先听一听，再点场景里要找的小伙伴。' } }
}

export function missing(id: string, scene: AdventureScene, options: AdventureWord[], hidden: string): AdventureMissingStep {
  return { id, kind: 'missing', scene, options, missing: hidden, cue: say('t-remember'), title: { en: 'Who is hiding?', zh: '谁藏起来了？' }, instruction: { en: 'Look as long as you like. Hide one picture, then find the missing one.', zh: '慢慢看，不用抢时间。记好后藏一个，再找找谁不见了。' } }
}

export function express(id: string, scene: AdventureScene, choiceFrom: string, model: AdventureSpeech, cue: AdventureSpeech, parentTip?: BilingualText): AdventureTogetherStep {
  return { id, kind: 'speak', scene, choiceFrom, model, cue, title: { en: 'Tell me your choice', zh: '说说你的选择' }, instruction: { en: 'Point, say a word, or try a little sentence. Your grown-up will listen.', zh: '指一指、说一个词，或试试短句，家人会听你的选择。' }, parentTip: parentTip ?? { en: 'Wait first. Accept a word or a gesture. If your child wants help, hear the model, then swap roles.', zh: '先等孩子回应，单词或动作都可以。需要帮助时再听示范，之后交换角色。' } }
}

export function family(id: string, scene: AdventureScene, title: BilingualText, cue: AdventureSpeech, model: AdventureSpeech, materials: BilingualText, parentTip: BilingualText): AdventureTogetherStep {
  return { id, kind: 'transfer', scene, title, cue, model, instruction: { en: 'Leave the screen and play together. You can come back later.', zh: '离开屏幕，和家人一起玩；也可以改天再来。' }, materials, parentTip }
}
