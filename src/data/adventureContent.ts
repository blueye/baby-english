import baseSpeech from './adventureSpeech.json'
import expansionSpeech from './adventureExpansionSpeech.json'
import { AdventureListenStep, AdventureSpeech, AdventureStep, AdventureStoryStep, AdventureTheme, AdventureWord } from '@/types/adventure'

const speech = { ...baseSpeech, ...expansionSpeech }

export const say = (key: keyof typeof speech): AdventureSpeech => ({ text: speech[key], audioUrl: `/audio/adventure/${key}.mp3` })
export const line = (en: string, zh: string, audioUrl: string): AdventureSpeech => ({ text: { en, zh }, audioUrl })
const fruit = (id: string, en: string, zh: string): AdventureWord => ({ id, name: { en, zh }, image: id === 'banana' ? '/images/adventure/banana.svg' : `/images/fruits/${id}.svg`, speech: line(en, zh, `/audio/s1/fruits/word-${id}.mp3`) })
const part = (id: string, en: string, zh: string): AdventureWord => ({ id, name: { en, zh }, image: `/images/body/${id}.svg`, speech: line(en, zh, `/audio/s1/body/word-${id}.mp3`) })
const social = (id: string, en: string, zh: string): AdventureWord => ({ id, name: { en, zh }, image: `/images/social/${id}.svg`, speech: line(en, zh, `/audio/s1/social/bear-${id}.mp3`) })

export const apple = fruit('apple', 'apple', '苹果')
export const banana = fruit('banana', 'banana', '香蕉')
export const orange = fruit('orange', 'orange', '橙子')
export const fruits = [apple, banana, orange]
export const likes: Record<string, AdventureSpeech> = Object.fromEntries(fruits.map(word => [word.id, line(`I like ${word.id}s.`, `我喜欢${word.name.zh}。`, `/audio/s1/fruits/like-${word.id}.mp3`)]))
export const requests: Record<string, AdventureSpeech> = { apple: say('apple-please'), banana: say('banana-please'), orange: say('orange-please') }
export const head = part('head', 'head', '头')
export const hands = part('hand', 'hand', '手')
export const nose = part('nose', 'nose', '鼻子')
export const feet = part('foot', 'foot', '脚')
export const body = [head, hands, nose, feet]
export const clap: AdventureWord = { id: 'clap', name: { en: 'clap', zh: '拍手' }, image: '/images/bingo/clap.svg', speech: say('clap') }
export const jump: AdventureWord = { id: 'jump', name: { en: 'jump', zh: '跳' }, image: '/images/bingo/jump.svg', speech: say('jump') }
export const hello = social('hello', 'Hello!', '你好！')
export const please = social('please', 'Please!', '请！')
export const thanks = social('thank-you', 'Thank you!', '谢谢！')
export const bye = social('goodbye', 'Goodbye!', '再见！')
export const sorry = social('sorry', 'Sorry!', '对不起！')
export const okay = social('thats-ok', "That's OK!", '没关系！')
export const welcome = social('youre-welcome', "You're welcome!", '不客气！')
export const toy: AdventureWord = { id: 'toy', name: { en: 'toy', zh: '玩具' }, image: '/images/things/toy.svg', speech: line('toy', '玩具', '/audio/s1/things/word-toy.mp3') }
export const book: AdventureWord = { id: 'book', name: { en: 'book', zh: '书' }, image: '/images/things/book.svg', speech: line('book', '书', '/audio/s1/things/word-book.mp3') }
export const commands: Record<string, AdventureSpeech> = { head: say('touch-head'), nose: say('touch-nose'), hand: say('touch-hands'), clap: say('clap'), jump: say('jump') }

export const story = (id: string, scene: AdventureTheme['scene'], keys: (keyof typeof speech)[]): AdventureStoryStep => ({ id, kind: 'story', scene, title: { en: 'A little story', zh: '故事开始啦' }, instruction: { en: 'Listen, then help Little Bear.', zh: '听一听，再帮帮小熊。' }, cue: say(keys[0]), frames: keys.map(key => ({ scene, speech: say(key) })) })
export const discover = (id: string, scene: AdventureTheme['scene'], words: AdventureWord[], key: keyof typeof speech, review = false): AdventureStep => ({ id, kind: 'discover', scene, title: { en: review ? 'Old friends, new games' : 'Meet our words', zh: review ? '老朋友，新玩法' : '认识几个小伙伴' }, instruction: { en: 'Tap a picture to listen. Join in if you like.', zh: '点图片听一听，想说就跟着说。' }, cue: say(key), words, review })
export const listen = (id: string, scene: AdventureTheme['scene'], cue: AdventureSpeech, options: AdventureWord[], target: string, success: AdventureSpeech, skill?: AdventureListenStep['skill']): AdventureListenStep => ({ id, kind: 'listen', scene, title: { en: 'Listen & help', zh: '听一听，帮帮忙' }, instruction: { en: 'Listen, then choose a picture.', zh: '听小熊说，再选一张图。' }, cue, options, target, success, skill })
export const choose = (id: string, scene: AdventureTheme['scene'], cue: AdventureSpeech, words: AdventureWord[], replies: Record<string, AdventureSpeech>): AdventureStep => ({ id, kind: 'choose', scene, title: { en: 'You choose!', zh: '你来决定' }, instruction: { en: 'Every choice is welcome. Little Bear will listen.', zh: '选你喜欢的，每个选择都可以。' }, cue, options: words.map(word => ({ word, reply: replies[word.id] })) })
