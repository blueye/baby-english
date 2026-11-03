import { AdventureDressStep, AdventureScene, AdventureSpeech, AdventureTogetherStep, AdventureWord } from '@/types/adventure'
import { say, story } from './adventureContent'

type SpeechKey = Parameters<typeof say>[0]
const word = (id: string, en: string, zh: string, key: SpeechKey): AdventureWord => ({ id, name: { en, zh }, image: `/images/adventure/${id}.svg`, speech: say(key) })

export const sunny = word('sunny', 'sunny', '晴天', 'w-sunny')
export const rainy = word('rainy', 'rainy', '下雨的', 'w-rainy')
export const windy = word('windy', 'windy', '有风的', 'w-windy')
export const snowy = word('snowy', 'snowy', '下雪的', 'w-snowy')
export const weather = [sunny, rainy, windy, snowy]
export const weatherReplies: Record<string, AdventureSpeech> = { sunny: say('w-its-sunny'), rainy: say('w-its-rainy'), windy: say('w-its-windy'), snowy: say('w-its-snowy') }

export const hat = word('hat', 'hat', '帽子', 'd-hat')
export const coat = word('coat', 'coat', '外套', 'd-coat')
export const boots = word('boots', 'boots', '靴子', 'd-boots')
export const umbrella = word('umbrella', 'umbrella', '雨伞', 'd-umbrella')
export const clothes = [hat, coat, boots, umbrella]

export const wash = word('wash', 'wash hands', '洗手', 'r-wash')
export const brush = word('brush', 'brush teeth', '刷牙', 'r-brush')
export const eat = word('eat', 'eat', '吃东西', 'r-eat')
export const sleep = word('sleep', 'sleep', '睡觉', 'r-sleep')
export const dailyActions = [wash, eat, brush, sleep]
export const dailyCommands: Record<string, AdventureSpeech> = { wash: say('r-wash-command'), brush: say('r-brush-command'), eat: say('r-eat-command'), sleep: say('r-sleep-command') }

export function picturedStory(scene: AdventureScene, frames: { key: SpeechKey; word?: AdventureWord }[]) {
  return { ...story('start', scene, frames.map(frame => frame.key)), frames: frames.map(frame => ({ scene, speech: say(frame.key), item: frame.word })) }
}

export function dress(id: string, cue: AdventureSpeech, options = clothes, target?: string[], guided = false, initial?: string[]): AdventureDressStep {
  return { id, kind: 'dress', scene: 'wardrobe', cue, options, target, guided, initial, title: { en: target ? 'Help Little Bear get ready' : 'Little Bear’s dress-up studio', zh: target ? '帮小熊穿戴好' : '小熊穿搭，我来决定' }, instruction: { en: 'Tap a picture to put it on or take it off. The boots are one pair.', zh: '点图片给小熊穿戴，再点一次可以取下。靴子图片表示一双。' } }
}

export function tellOutfit(): AdventureTogetherStep {
  return { id: 'tell-outfit', kind: 'speak', scene: 'wardrobe', outfitFrom: 'my-outfit', title: { en: 'Show us your outfit', zh: '说说我的穿搭' }, instruction: { en: 'Point to a chosen item, name it, or ask for it. Your grown-up will listen.', zh: '指指选好的衣物，说个名字，或试着要一件，家人会听你的意思。' }, cue: say('d-tell'), model: hat.speech, modelImage: hat.image, parentTip: { en: 'First let your child show or name a chosen item. The optional model names their actual choices. In a short review, ask about any real item or use the hat model.', zh: '先等孩子指出或说出自己选的衣物，需要时再听示范。示范会读出这次实际选择的物品；短复习时可以拿一件真实衣物，或听帽子的示范。' } }
}

export function pretend(id: string, scene: AdventureScene, model: AdventureSpeech, parentTip: AdventureTogetherStep['parentTip']): AdventureTogetherStep {
  return { id, kind: 'act', scene, title: { en: 'Listen, then try the actions', zh: '听一听，用动作来回答' }, instruction: { en: 'Try first. Hear a model if you need one. You can play sitting down.', zh: '先试试看，需要时再听示范。也可以坐着做动作。' }, cue: model, model, parentTip }
}
