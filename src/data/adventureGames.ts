import { AdventurePackStep, AdventureSequenceStep, AdventureSortStep, AdventureSpeech, AdventureWord } from '@/types/adventure'
import { apple, commands, feet, fruits, hands, say, toy } from './adventureContent'

type Scene = AdventurePackStep['scene']

export const pack = (id: string, scene: Scene, cue: AdventureSpeech, requests: AdventurePackStep['requests'], options = fruits, guided = false, initial?: string[]): AdventurePackStep => ({ id, kind: 'pack', scene, cue, requests, options, guided, initial, title: { en: initial?.length ? 'Fix the basket' : 'Pack the basket', zh: initial?.length ? '帮小熊改改篮子' : '装一装野餐篮' }, instruction: { en: 'Tap to add. Tap an item in the basket to take it out.', zh: '点物品装进去，点篮子里的物品可以取出来。' } })

export const shopGroups: AdventureSortStep['groups'] = [
  { id: 'fruit', name: { en: 'Fruit', zh: '水果篮' }, image: apple.image, speech: say('fruit-group') },
  { id: 'toys', name: { en: 'Toys & books', zh: '玩具和书' }, image: toy.image, speech: say('toys-group') },
]
export const moveGroups: AdventureSortStep['groups'] = [
  { id: 'hands', name: { en: 'Hands', zh: '和小手有关' }, image: hands.image, speech: say('hands-group') },
  { id: 'feet', name: { en: 'Feet', zh: '和小脚有关' }, image: feet.image, speech: say('feet-group') },
]

export const sort = (id: string, scene: Scene, cue: AdventureSpeech, items: AdventureSortStep['items'], groups = shopGroups, guided = false): AdventureSortStep => ({ id, kind: 'sort', scene, cue, items, groups, guided, title: { en: 'Find their homes', zh: '分一分，送回家' }, instruction: { en: 'Choose a picture, then tap its basket. You can move it again.', zh: '先选一张图，再点它的篮子；放好后还可以挪一挪。' } })

export const sequence = (id: string, scene: Scene, cue: AdventureSpeech, options: AdventureWord[], order: string[], mode: AdventureSequenceStep['mode'] = 'actions', guided = false): AdventureSequenceStep => ({ id, kind: 'sequence', scene, cue, options, order, mode, guided, commands: mode === 'story' ? undefined : commands, title: { en: mode === 'create' ? 'Make your own game' : mode === 'story' ? 'Put the story in order' : 'Action relay', zh: mode === 'create' ? '编一个自己的游戏' : mode === 'story' ? '排一排小故事' : '听口令，动作接力' }, instruction: { en: mode === 'create' ? 'Choose three moves. Repeats are welcome. Little Bear will follow you!' : mode === 'story' ? 'Retell the story you just heard. Tap the pictures in order.' : 'Listen to the whole cue, then choose the moves in order. Try the actions too!', zh: mode === 'create' ? '选三个动作，可以重复，让小熊照着你的安排来做！' : mode === 'story' ? '按刚才听到的故事，依次点图片排一排。' : '先听完整口令，再按顺序选动作，也和家人一起做做看！' } })
