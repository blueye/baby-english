import { AdventureTheme } from '@/types/adventure'
import { choose, discover, listen, say } from './adventureContent'
import { pack } from './adventureGames'
import { express, family, missing } from './adventureNewContent'
import { picturedStory } from './adventureDailyContent'
import { rhythm, balloon, build, cake, candle, gift, partyReplies, partySlots, partyWords, tellBuild } from './adventureExpansionContent'

const chooseParty = (options = partyWords) => choose('my-party-thing', 'birthday', say('party-choice'), options, partyReplies)
const tellParty = () => express('tell-party-choice', 'birthday', 'my-party-thing', partyReplies.gift, say('party-tell'))
const candleBasket = () => pack('candles-and-gift', 'birthday', say('party-candle-list'), [{ word: candle, count: 3 }, { word: gift, count: 1 }], [balloon, candle, gift])
const home = (id: string, en: string, zh: string, tip: string, tipZh: string) => family(id, 'birthday', { en, zh }, say('party-home'), partyReplies.gift, { en: 'A toy, paper party pictures, and a pretend gift', zh: '一个玩具、纸画的派对物品和一份想象礼物' }, { en: tip, zh: tipZh })

export const birthdayTheme: AdventureTheme = {
  id: 'birthday', difficulty: 2, scene: 'birthday', icon: 'party', color: '#b38772', title: { en: 'The little birthday party', zh: '生日小派对' }, question: { en: 'Shall we make a party for Puppy?', zh: '给小狗办一场小派对？' }, description: { en: 'Give a gift, count single candles, decorate a party, and let your toy friends join in.', zh: '送一份礼物，数单支蜡烛，布置派对，再请玩具朋友一起来。' }, words: ['cake', 'gift', 'candle', 'balloon'], challenge: { en: 'Cake and gift → count and choose → your own party picture', zh: '蛋糕和礼物 → 数一数、选一选 → 自己布置派对' }, lessons: [
    { id: 'birthday-1', difficulty: 1, title: { en: 'A little gift for Puppy', zh: '送小狗一份小礼物' }, goal: { en: 'Meet cake and gift and practise giving, choosing and saying thank you.', zh: '认识蛋糕和礼物，练习送出、选择和说谢谢。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('birthday', [{ key: 'party-open', word: cake }, { key: 'party-give-story', word: gift }]), discover('first-party-things', 'birthday', [cake, gift], 'party-meet-two'), listen('find-cake', 'birthday', say('party-find-cake'), [gift, cake], cake.id, cake.speech), listen('find-gift', 'birthday', say('party-find-gift'), [cake, gift], gift.id, gift.speech), chooseParty([cake, gift]), tellParty(), rhythm('birthday-claps', 'birthday', say('party-rhyme'), { en: 'Clap or tap gently and wave to a toy. Joining a rhyme is participation; a word or gesture is welcome without memorising the line.', zh: '轻轻拍手或点一点，向玩具挥手。跟节奏表示参与，不要求背整句；接一个词或做动作都可以。' }),
      home('home-toy-birthday', 'A birthday for a toy friend', '玩具朋友过生日', 'Let the toy choose a cake or gift picture. Take turns giving it and saying thank you. This is pretend play, so any day and any chosen guest can work.', '让玩具选蛋糕或礼物图片，轮流送给对方并说谢谢。这是想象游戏，哪一天玩、邀请谁都可以。'),
    ] },
    { id: 'birthday-2', difficulty: 2, title: { en: 'Candles, balloons and birthday cheers', zh: '蜡烛气球，热闹起来啦' }, goal: { en: 'Add candle and balloon, follow a small quantity list, and choose a party item.', zh: '加入蜡烛和气球，按少量数量装篮，再自由选择派对物品。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('birthday', [{ key: 'party-decor-story', word: balloon }, { key: 'party-count-story', word: candle }]), discover('more-party-things', 'birthday', [candle, balloon], 'party-meet-more'), listen('hear-candle', 'birthday', candle.speech, [gift, candle, balloon], candle.id, candle.speech), candleBasket(), missing('hiding-balloon', 'birthday', partyWords, balloon.id), chooseParty(), tellParty(), rhythm('birthday-rhythm', 'birthday', say('party-rhyme'), { en: 'Use claps, taps or toy movements. Take turns leading the rhythm. Repeated words and gestures are enough.', zh: '拍手、轻点或让玩具动一动，轮流带节奏。重复一个词或做动作就够。' }),
      home('home-party-count', 'Get the paper party ready', '一起准备纸上派对', 'Draw three separate candles and one gift. Request them one at a time, then try the short list. Let the child check your basket and choose a party decoration next.', '画三张单支蜡烛和一份礼物，先一次要一个，再试短清单。让孩子核对你的篮子，接着自由选派对装饰。'),
    ] },
    { id: 'birthday-3', difficulty: 3, title: { en: 'My party decorating studio', zh: '派对布置师就是我' }, goal: { en: 'Follow a picture plan, then decorate a freely chosen party and explain one item.', zh: '先跟图画计划布置，再自由设计派对，介绍其中一样。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('birthday', [{ key: 'party-plan-story' }, { key: 'party-give-story', word: gift }]), discover('party-friends', 'birthday', partyWords, 'party-meet-all', true), listen('gift-for-puppy', 'birthday', say('party-find-gift'), [balloon, gift, candle], gift.id, gift.speech), candleBasket(),
      build('party-plan', 'birthday', say('party-build-plan'), partyWords, partySlots, partyReplies, { cake: cake.id, candle: candle.id, gift: gift.id, balloon: balloon.id }, true), build('my-party-picture', 'birthday', say('party-build-free'), partyWords, partySlots, partyReplies), tellBuild('birthday', 'my-party-picture', gift, partyReplies.gift),
      home('home-party-studio', 'Your toy’s very own party', '玩具自己的小派对', 'Let your child choose decorations and guests, then ask about one chosen item. Any free arrangement is welcome; the earlier guided plan was just one example.', '让孩子自由选装饰和客人，再问问其中一样。自由布置没有唯一答案，之前跟着图做的计划只是一种示例。'),
    ] },
  ],
}
