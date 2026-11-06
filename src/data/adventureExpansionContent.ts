import { AdventureBuildStep, AdventureLocateStep, AdventureScene, AdventureSpeech, AdventureTogetherStep, AdventureWord } from '@/types/adventure'
import { say } from './adventureContent'
import { pretend } from './adventureDailyContent'

export const rhythm = (...args: Parameters<typeof pretend>): AdventureTogetherStep => ({ ...pretend(...args), skill: 'understanding' })

export const newWord = (id: string, en: string, zh: string, key: Parameters<typeof say>[0], image = `/images/adventure/${id}.svg`): AdventureWord => ({ id, name: { en, zh }, image, speech: say(key) })
export const happy = newWord('happy', 'happy', '开心的', 'mood-happy')
export const sad = newWord('sad', 'sad', '难过的', 'mood-sad')
export const angry = newWord('angry', 'angry', '生气的', 'mood-angry')
export const tired = newWord('tired', 'tired', '累的', 'mood-tired')
export const feelings = [happy, sad, angry, tired]
export const feelingReplies: Record<string, AdventureSpeech> = { happy: say('mood-im-happy'), sad: say('mood-im-sad'), angry: say('mood-im-angry'), tired: say('mood-im-tired') }
export const inside = newWord('in', 'in', '在盒子里', 'pos-in')
export const on = newWord('on', 'on', '在盒子上', 'pos-on')
export const under = newWord('under', 'under', '在桌子下', 'pos-under')
export const behind = newWord('behind', 'behind', '在盒子后', 'pos-behind')
export const positions = [inside, on, under, behind]
export const positionReplies: Record<string, AdventureSpeech> = { in: say('pos-in-reply'), on: say('pos-on-reply'), under: say('pos-under-reply'), behind: say('pos-behind-reply') }
export const positionCommands: Record<string, AdventureSpeech> = { in: say('pos-put-in'), on: say('pos-put-on'), under: say('pos-put-under'), behind: say('pos-put-behind') }
export const mom = newWord('mom', 'Mom', '妈妈', 'album-mom', '/images/family/mom.svg')
export const dad = newWord('dad', 'Dad', '爸爸', 'album-dad', '/images/family/dad.svg')
export const grandma = newWord('grandma', 'Grandma', '奶奶或外婆', 'album-grandma', '/images/family/grandma.svg')
export const grandpa = newWord('grandpa', 'Grandpa', '爷爷或外公', 'album-grandpa', '/images/family/grandpa.svg')
export const familyPeople = [mom, dad, grandma, grandpa]
export const familyReplies: Record<string, AdventureSpeech> = { mom: say('album-mom-reply'), dad: say('album-dad-reply'), grandma: say('album-grandma-reply'), grandpa: say('album-grandpa-reply') }
export const swing = newWord('swing', 'swing', '秋千', 'park-swing')
export const slide = newWord('slide', 'slide', '滑梯', 'park-slide')
export const run = newWord('run', 'run', '跑', 'park-run')
export const stop = newWord('stop', 'stop', '停下来', 'park-stop')
export const parkWords = [swing, slide, run, stop]
export const parkCommands: Record<string, AdventureSpeech> = { swing: say('park-swing-command'), slide: say('park-slide-command'), run: say('park-run-command'), stop: say('park-stop-command') }
export const car = newWord('car', 'car', '小汽车', 'ride-car')
export const bus = newWord('bus', 'bus', '公交车', 'ride-bus')
export const bike = newWord('bike', 'bike', '自行车', 'ride-bike')
export const train = newWord('train', 'train', '火车', 'ride-train')
export const rides = [car, bus, bike, train]
export const rideReplies: Record<string, AdventureSpeech> = { car: say('ride-car-reply'), bus: say('ride-bus-reply'), bike: say('ride-bike-reply'), train: say('ride-train-reply') }
export const cake = newWord('cake', 'cake', '蛋糕', 'party-cake')
export const gift = newWord('gift', 'gift', '礼物', 'party-gift')
export const candle = newWord('candle', 'candle', '蜡烛', 'party-candle')
export const balloon = newWord('balloon', 'balloon', '气球', 'party-balloon')
export const partyWords = [cake, gift, candle, balloon]
export const partyReplies: Record<string, AdventureSpeech> = { cake: say('party-cake-reply'), gift: say('party-gift-reply'), candle: say('party-candle-reply'), balloon: say('party-balloon-reply') }
export const circle = newWord('circle', 'circle', '圆形', 'shape-circle')
export const square = newWord('square', 'square', '正方形', 'shape-square')
export const triangle = newWord('triangle', 'triangle', '三角形', 'shape-triangle')
export const shapes = [circle, square, triangle]
export const shapeReplies: Record<string, AdventureSpeech> = { circle: say('shape-circle-reply'), square: say('shape-square-reply'), triangle: say('shape-triangle-reply') }
export const redCircle = newWord('red-circle', 'red circle', '红色圆形', 'shape-red-circle', circle.image)
export const blueCircle = newWord('blue-circle', 'blue circle', '蓝色圆形', 'shape-blue-circle')
export const redSquare = newWord('red-square', 'red square', '红色正方形', 'shape-red-square')
export const colorShapes = [redCircle, blueCircle, redSquare]
export const colorShapeReplies: Record<string, AdventureSpeech> = { 'red-circle': say('shape-red-circle-reply'), 'blue-circle': say('shape-blue-circle-reply'), 'red-square': say('shape-red-square-reply') }

export const photoSlots: AdventureBuildStep['slots'] = [{ id: 'a', x: 9, y: 12, width: 37, height: 34 }, { id: 'b', x: 54, y: 12, width: 37, height: 34 }, { id: 'c', x: 9, y: 54, width: 37, height: 34 }, { id: 'd', x: 54, y: 54, width: 37, height: 34 }]
export const pairSlots: AdventureBuildStep['slots'] = [{ id: 'first', x: 14, y: 23, width: 30, height: 54 }, { id: 'next', x: 56, y: 23, width: 30, height: 54 }]
export const houseSlots: AdventureBuildStep['slots'] = [{ id: 'roof', x: 32, y: 4, width: 36, height: 36 }, { id: 'wall', x: 31, y: 42, width: 38, height: 55 }, { id: 'window', x: 43.5, y: 60, width: 13, height: 20 }]
export const partySlots: AdventureBuildStep['slots'] = [{ id: 'cake', x: 34, y: 49, width: 32, height: 37 }, { id: 'candle', x: 42, y: 14, width: 16, height: 32 }, { id: 'gift', x: 4, y: 48, width: 26, height: 35 }, { id: 'balloon', x: 73, y: 13, width: 22, height: 45 }]

export function locate(id: string, cue: AdventureSpeech, options = positions, target?: string, guided = false): AdventureLocateStep {
  return { id, kind: 'locate', scene: 'positions', cue, options, target, guided, replies: positionReplies, title: { en: target ? 'Move the little toy' : 'My secret hiding place', zh: target ? '让小玩具换个位置' : '我的秘密藏身处' }, instruction: { en: 'Choose a place picture and watch the toy move. You can change your choice.', zh: '点一张位置图片，看看玩具搬到哪里，还可以换个地方。' } }
}

export function build(id: string, scene: AdventureBuildStep['scene'], cue: AdventureSpeech, options: AdventureWord[], slots: AdventureBuildStep['slots'], replies: Record<string, AdventureSpeech>, target?: Record<string, string>, guided = false): AdventureBuildStep {
  return { id, kind: 'build', scene, cue, options, slots, replies, target, guided, title: { en: scene === 'family' ? 'Your storybook photo studio' : scene === 'birthday' ? 'Decorate the little party' : 'Our shape picture workshop', zh: scene === 'family' ? '故事合照，我来拍' : scene === 'birthday' ? '我来布置小派对' : '形状小工坊，动手拼一拼' }, instruction: { en: 'Choose a picture, then tap a space. Choose another picture to replace it, or tap a placed picture to take it back.', zh: '先选图片，再点一个位置。选别的图片可以替换；直接点已放好的图片可以取回。' } }
}

export function tellBuild(scene: AdventureBuildStep['scene'], buildFrom: string, word: AdventureWord, model: AdventureSpeech): AdventureTogetherStep {
  return { id: 'tell-picture', kind: 'speak', scene, buildFrom, cue: say('x-tell-build'), model, modelImage: word.image, title: { en: 'Tell us about your picture', zh: '介绍我的小作品' }, instruction: { en: 'Point to something you placed, say a word, or try a short sentence.', zh: '指指自己放的图片，说个词，或试试短句。' }, parentTip: { en: 'Follow the actual picture your child made. Wait before using a model and accept a gesture or one word. In a short review, use a familiar picture or a real object of your child’s choice.', zh: '沿用孩子实际做的作品，先等孩子试，再按需要示范；动作或一个词都可以。短复习没有作品时，可以用孩子自选的熟悉图片或实物。' } }
}

export function leadOwnGame(scene: AdventureScene, sequenceFrom: string, model: AdventureSpeech, kind: 'act' | 'speak'): AdventureTogetherStep {
  return { id: kind === 'act' ? 'act-my-game' : 'tell-my-game', kind, skill: kind === 'act' ? 'understanding' : 'speaking', scene, sequenceFrom, cue: say('park-lead'), model, title: { en: kind === 'act' ? 'You lead, we follow' : 'Tell us your game', zh: kind === 'act' ? '你来带领，我们跟着玩' : '说说我编的小游戏' }, instruction: { en: 'Follow your own three-picture plan. A gesture or one word is welcome.', zh: '沿用自己编的三张图，做动作或说一个词都可以。' }, parentTip: { en: 'Follow the child’s chosen order, including repeats. A short review can use any familiar action. Picture order, real movement and speech are separate observations; adapt every action for seated play if needed. Leading a self-made plan does not show understanding of a new spoken instruction.', zh: '按孩子实际选择的顺序来玩，可以重复。短复习试一个熟悉动作即可；排图、真实动作和表达分开观察，每个动作也都可以改成坐着做。演出自己的计划不代表独立听懂新的英语口令。' } }
}
