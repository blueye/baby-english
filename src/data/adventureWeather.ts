import { AdventureTheme } from '@/types/adventure'
import { book, choose, discover, listen, say, toy } from './adventureContent'
import { pack, sequence } from './adventureGames'
import { cup, express, family, missing } from './adventureNewContent'
import { picturedStory, pretend, rainy, snowy, sunny, weather, weatherReplies, windy } from './adventureDailyContent'

const chooseWeather = (options = weather) => choose('my-weather', 'weather', say('w-choice'), options, weatherReplies)
const tellWeather = () => express('tell-weather', 'weather', 'my-weather', weatherReplies.sunny, say('w-tell'), { en: 'This is pretend weather, so every choice is welcome. Wait for a gesture, a word, or “It’s rainy”. Respond to the weather your child actually chose.', zh: '这里选的是想象中的天气，每种选择都可以。先等孩子用动作、单词或 It’s rainy. 回应，再根据孩子实际选择的天气接话。' })

export const weatherTheme: AdventureTheme = {
  id: 'weather', difficulty: 1, title: { en: 'The weather window', zh: '天气观察站' }, question: { en: 'What is it like outside?', zh: '窗外的天气怎么样？' }, description: { en: 'Meet sunshine and raindrops, move like the wind, and plan a little day together.', zh: '认识阳光和雨点，变成风和雪花，再一起安排一个小小天气日。' }, words: ['sunny', 'rainy', 'windy', 'snowy'], icon: 'weather', color: '#9c7a38', scene: 'weather', challenge: { en: 'Two kinds of weather → four → a little plan', zh: '两种天气 → 四种天气 → 听天气做小安排' },
  lessons: [
    { id: 'weather-1', difficulty: 1, title: { en: 'Sunshine or raindrops?', zh: '阳光来了，雨点来了' }, goal: { en: 'Meet sunny and rainy, choose pretend weather, and answer with a word or a move.', zh: '先认识晴天和雨天，选一种想象天气，用词或动作来回应。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('weather', [{ key: 'w-open' }, { key: 'w-look', word: sunny }]),
      discover('first-weather', 'weather', [sunny, rainy], 'w-meet-two'),
      listen('find-sunshine', 'weather', say('w-find-sunny'), [rainy, sunny], sunny.id, weatherReplies.sunny),
      listen('find-raindrops', 'weather', say('w-find-rainy'), [sunny, rainy], rainy.id, weatherReplies.rainy),
      chooseWeather([sunny, rainy]), tellWeather(),
      pretend('weather-moves', 'weather', say('w-rain-dance'), { en: 'Call one familiar weather word at a time. Invite your child to stretch for sunny or tap fingers for rainy, then let your child call the weather for you.', zh: '先一次说一个熟悉的天气词，晴天伸伸手，雨天点点手指；再让孩子发口令，让你来做。记录动作观察，不要求开口。' }),
      family('real-weather', 'weather', { en: 'Our real weather window', zh: '看看今天真正的天气' }, say('w-home-window'), weatherReplies.sunny, { en: 'A view outside, or a weather picture', zh: '窗外的景象，也可以用一张天气图片' }, { en: 'Look outside together and describe what is actually there. If it is neither clearly sunny nor rainy, use a picture. Let your child point or say a word before you model.', zh: '一起看看真正的天气，再说实际看见的情况。如果没有明显晴天或下雨，可以用图片。先等孩子指一指或说个词，再按需要示范。' }),
    ] },
    { id: 'weather-2', difficulty: 2, title: { en: 'A windy day, a snowy day', zh: '风儿吹，雪花飘' }, goal: { en: 'Add windy and snowy; retell the two days in Little Bear’s story.', zh: '加入有风和下雪，用图片讲回小熊故事里的两天。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('weather', [{ key: 'w-wind-story', word: windy }, { key: 'w-snow-story', word: snowy }]),
      discover('more-weather', 'weather', [windy, snowy], 'w-meet-more'),
      listen('find-wind', 'weather', say('w-find-windy'), [sunny, windy, rainy], windy.id, weatherReplies.windy),
      listen('find-snow', 'weather', say('w-find-snowy'), [snowy, rainy, windy], snowy.id, weatherReplies.snowy),
      sequence('two-story-days', 'weather', say('w-order'), [snowy, windy], [windy.id, snowy.id], 'story'),
      chooseWeather(), tellWeather(),
      pretend('wind-and-snow', 'weather', say('w-weather-act'), { en: 'Sway or move hands while seated. Say one weather word first, then try both. Your child can invent another movement and lead you.', zh: '可以坐着摆身体、动双手。先一次说一个天气词，熟悉后再试两个；让孩子发明另一个动作，带你一起做。' }),
      family('real-weather-game', 'weather', { en: 'Be the weather caller', zh: '我来当天气小老师' }, say('w-home-move'), weatherReplies.windy, { en: 'Weather pictures, or just your hands', zh: '天气图片，也可以只用双手' }, { en: 'Take turns calling sunny, rainy, windy or snowy and making a movement. No real wind or snow is needed. The two-day order belongs only to the screen story.', zh: '轮流说 sunny、rainy、windy 或 snowy，用动作回应，不需要真正的风雪。屏幕上的先后顺序只属于刚才的两天故事，不是天气变化的固定规律。' }),
    ] },
    { id: 'weather-3', difficulty: 2, title: { en: 'A little rainy-day plan', zh: '雨天也有好玩的安排' }, goal: { en: 'Reuse four weather words and familiar objects to prepare a story-time basket.', zh: '复现四种天气，用熟悉的书和杯子准备一个故事篮。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('weather', [{ key: 'w-plan-story', word: rainy }, { key: 'w-plan-list', word: book }]),
      discover('weather-friends', 'weather', weather, 'w-meet-all', true),
      listen('story-weather', 'weather', say('w-find-rainy'), [sunny, snowy, rainy], rainy.id, weatherReplies.rainy),
      pack('rainy-story-basket', 'weather', say('w-plan-list'), [{ word: book, count: 1 }, { word: cup, count: 1 }], [toy, cup, book]),
      missing('hiding-weather', 'weather', weather, snowy.id),
      chooseWeather(), tellWeather(),
      family('real-day-plan', 'weather', { en: 'Make a plan for today', zh: '一起安排今天的小活动' }, say('w-home-plan'), say('t-book-please'), { en: 'A book, a cup, a toy, or pictures', zh: '书、杯子、玩具，也可以用图片' }, { en: 'Notice today’s weather, then let your child choose a real indoor or outdoor activity with you. Ask for one familiar object and swap roles. An indoor reading plan is one option, not the only rainy-day activity.', zh: '看看今天的天气，再让孩子和你一起决定一个真实活动。用熟悉的词要一样物品，再交换角色；下雨时读书只是其中一种安排，不是唯一答案。' }),
    ] },
  ],
}
