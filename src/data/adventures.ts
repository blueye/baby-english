import { AdventureLesson, AdventureStep, AdventureTheme } from '@/types/adventure'
import { apple, banana, body, book, bye, choose, clap, discover, fruits, hands, head, hello, jump, likes, line, listen, nose, okay, orange, please, requests, say, sorry, story, thanks, toy, welcome } from './adventureContent'
import { moveGroups, pack, sequence, sort } from './adventureGames'
import { friends3, friends4, friends5, move3, move4, picnic3 } from './adventureExtensions'
import { colorsTheme } from './adventureColors'
import { toysTheme } from './adventureToys'
import { petsTheme } from './adventurePets'
import { weatherTheme } from './adventureWeather'
import { clothesTheme } from './adventureClothes'
import { routinesTheme } from './adventureRoutines'
import { kitchenTheme } from './adventureKitchen'
import { EXPANSION_THEMES } from './adventureExpansion'

export { say } from './adventureContent'

const picnic1: AdventureLesson = {
  id: 'picnic-1', difficulty: 1, title: { en: "Little Bear's picnic", zh: '帮小熊准备野餐' }, goal: { en: 'Find three fruits and share what you like.', zh: '听懂三种水果，表达自己的喜好。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' },
  steps: [
    story('start', 'picnic', ['hello', 'hungry', 'pack']),
    discover('fruit-words', 'picnic', fruits, 'meet-fruit'),
    listen('apple', 'picnic', say('apple-please'), [apple, banana], 'apple', thanks.speech),
    listen('banana', 'picnic', say('banana-please'), [orange, apple, banana], 'banana', thanks.speech),
    pack('first-basket', 'picnic', say('apple-please'), [{ word: apple, count: 1 }], [apple, banana], true),
    choose('favorite', 'picnic', say('fruit-choice'), fruits, likes),
    { id: 'my-favorite', kind: 'speak', scene: 'picnic', title: { en: 'Tell Little Bear', zh: '告诉小熊你的选择' }, instruction: { en: 'Point, say a word, or tell Little Bear what you like.', zh: '指一指，说一个词，或告诉小熊你喜欢什么。' }, cue: say('your-choice'), model: likes.apple, choiceFrom: 'favorite', parentTip: { en: 'Wait for your child. Accept a point or one word. Play the model only if they need it.', zh: '先等孩子回应。指一指、说一个词都可以，需要时再听示范。' } },
    { id: 'real-fruit', kind: 'transfer', scene: 'picnic', title: { en: 'A real fruit hunt', zh: '去找一个真的水果' }, instruction: { en: 'Leave the screen together. Find a fruit at home.', zh: '和家人离开屏幕，找找家里的水果。' }, cue: say('find-real-fruit'), model: say('apple-please'), image: '/images/fruits/stall.svg', materials: { en: 'A fruit, a toy fruit, or a picture', zh: '一个水果、玩具水果或水果图片' }, parentTip: { en: 'Ask for a fruit, then swap roles. Let your child name it or point. End with “Thank you!”', zh: '先请孩子递水果，再交换角色。孩子可以说名称或指给你看，最后说声 Thank you！' } },
  ],
}

const picnic2: AdventureLesson = {
  id: 'picnic-2', difficulty: 1, title: { en: 'A picnic for two', zh: '和小狗分享水果' }, goal: { en: 'Ask for familiar fruit and take turns sharing.', zh: '复用熟悉的水果，说出请求并轮流分享。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' },
  steps: [
    story('start', 'sharing', ['friend-hungry', 'share']),
    discover('remember-fruit', 'sharing', fruits, 'meet-fruit', true),
    listen('orange', 'sharing', say('orange-please'), [banana, orange], 'orange', thanks.speech),
    listen('apple', 'sharing', say('apple-please'), [orange, banana, apple], 'apple', welcome.speech),
    pack('sharing-basket', 'sharing', say('pack-share'), [{ word: apple, count: 1 }, { word: orange, count: 1 }]),
    choose('gift', 'sharing', say('friend-choice'), fruits, requests),
    { id: 'my-request', kind: 'speak', scene: 'sharing', title: { en: 'Now you ask', zh: '现在轮到你来要' }, instruction: { en: 'Tell your grown-up which fruit you want.', zh: '告诉家人，你想要哪种水果。' }, cue: say('ask-fruit'), model: requests.apple, choiceFrom: 'gift', parentTip: { en: 'Offer two real choices. Accept “apple”, a point, or “An apple, please.” Give the chosen fruit.', zh: '给孩子两个真实选择。指一指、说 apple 或 An apple, please. 都可以，再递给孩子选的水果。' } },
    { id: 'fruit-shop', kind: 'transfer', scene: 'sharing', title: { en: 'Open your fruit shop', zh: '开一家水果店' }, instruction: { en: 'Make a shop with real fruit. Swap shopper and shopkeeper.', zh: '用真的水果开店，轮流当客人和店员。' }, cue: say('fruit-shop'), model: say('banana-please'), materials: { en: 'Two familiar fruits or fruit pictures', zh: '两种熟悉的水果或图片' }, parentTip: { en: 'Use “A banana, please”, “Here you are”, and “Thank you”. Your child can join with a word or gesture.', zh: '用 A banana, please.、Here you are.、Thank you. 轮流交流，孩子可以用单词或动作参与。' } },
  ],
}

const body1: AdventureLesson = {
  id: 'move-1', difficulty: 1, title: { en: 'Copy Little Bear', zh: '和小熊玩身体游戏' }, goal: { en: 'Recognise four body parts and follow simple actions.', zh: '认识四个身体部位，听口令做动作。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' },
  steps: [
    story('start', 'move', ['body-game', 'bear-ready']),
    discover('body-words', 'move', body, 'meet-body'),
    listen('nose', 'move', nose.speech, [head, nose], 'nose', line('This is my nose.', '这是我的鼻子。', '/audio/s1/body/this-is-nose.mp3')),
    { id: 'touch-head', kind: 'act', scene: 'move', title: { en: 'Listen & move', zh: '听口令，动一动' }, instruction: { en: 'Listen first. Can you do it on your own body?', zh: '先听一听，在自己身上做动作。' }, cue: say('touch-head'), model: say('touch-head'), modelImage: head.image, parentTip: { en: 'Try the spoken cue before pointing. If needed, show the picture and do it together.', zh: '先只说口令，不指答案。孩子需要帮助时，再看图片、一起做。' } },
    sequence('first-relay', 'move', say('head-nose'), [head, nose], ['head', 'nose'], 'actions', true),
    choose('my-part', 'move', say('body-choice'), [head, nose, hands], { head: say('touch-head'), nose: say('touch-nose'), hand: say('touch-hands') }),
    { id: 'my-command', kind: 'speak', scene: 'move', title: { en: 'Be the leader', zh: '你来当小老师' }, instruction: { en: 'Say a body word or give a command. Your grown-up follows!', zh: '说一个身体词或一句口令，让家人跟着做！' }, cue: say('your-command'), model: say('touch-head'), choiceFrom: 'my-part', parentTip: { en: 'Accept “nose” or “Touch your nose”. Follow your child’s chosen command so their words have an effect.', zh: '说 nose 或 Touch your nose. 都可以。按孩子的口令做，让孩子感受到语言有作用。' } },
    { id: 'mirror', kind: 'transfer', scene: 'move', title: { en: 'The mirror game', zh: '离开屏幕，玩照镜子' }, instruction: { en: 'Stand together. Take turns giving a body command.', zh: '和家人面对面站好，轮流说口令、做动作。' }, cue: say('mirror'), model: say('touch-nose'), materials: { en: 'Just you and a grown-up', zh: '你和一位家人' }, parentTip: { en: 'Start with head and nose. Swap leaders. A gesture is also a way to join in.', zh: '先用 head 和 nose，轮流当小老师。暂时不想说，也可以用动作参与。' } },
  ],
}

const body2: AdventureLesson = {
  id: 'move-2', difficulty: 2, title: { en: 'Lead the action game', zh: '你来指挥动一动' }, goal: { en: 'Revisit hands and head; learn clap and jump.', zh: '复习手和头，学习拍手和跳一跳。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' },
  steps: [
    story('start', 'move', ['move-story', 'move-model']),
    discover('move-words', 'move', [hands, head, clap, jump], 'meet-moves', true),
    listen('clap', 'move', say('clap'), [jump, clap], 'clap', say('clap')),
    { id: 'jump', kind: 'act', scene: 'move', title: { en: 'Your whole body!', zh: '用身体回答' }, instruction: { en: 'Listen, then try the action.', zh: '听一听，再试试这个动作。' }, cue: say('jump'), model: say('jump'), modelImage: jump.image, parentTip: { en: 'Let your child try before showing the model. Join in, then have a little rest.', zh: '先让孩子自己试，再按需要看示范。一起做完，休息一下。' } },
    sort('hands-or-feet', 'move', say('sort-moves'), [{ id: 'clap', word: clap, group: 'hands' }, { id: 'jump', word: jump, group: 'feet' }], moveGroups, true),
    choose('my-action', 'move', say('move-choice'), [clap, jump], { clap: say('clap'), jump: say('jump') }),
    { id: 'lead', kind: 'speak', scene: 'move', title: { en: 'You are the leader', zh: '小老师，轮到你啦' }, instruction: { en: 'Tell your family which action to do.', zh: '告诉家人做什么动作。' }, cue: say('your-move'), model: say('clap'), choiceFrom: 'my-action', parentTip: { en: '“Clap” or “Jump” is enough. Follow their command, then let them copy yours.', zh: '说 Clap 或 Jump 就够了。按孩子的口令做，再交换角色。' } },
    { id: 'family-actions', kind: 'transfer', scene: 'move', title: { en: 'Family action circle', zh: '全家轮流动一动' }, instruction: { en: 'Put the screen down and play three turns together.', zh: '放下屏幕，和家人轮流玩三轮。' }, cue: say('move-family'), model: say('clap'), materials: { en: 'A little space to move', zh: '一小块可以活动的地方' }, parentTip: { en: 'Mix clap, jump and touch your head. Let your child choose the order. Finish by sharing a fruit.', zh: '把拍手、跳、摸头混着玩，让孩子决定顺序。结束后分享一个水果，复用上一主题。' } },
  ],
}

const friends1: AdventureLesson = {
  id: 'friends-1', difficulty: 1, title: { en: 'Hello, new friend!', zh: '你好，新朋友' }, goal: { en: 'Greet a friend, ask politely and say thank you.', zh: '向朋友问好，礼貌请求并道谢。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' },
  steps: [
    story('start', 'welcome', ['new-friend', 'toy-please', 'here-you-are', 'friend-thanks', 'friend-goodbye']),
    discover('greeting-words', 'welcome', [hello, please, thanks, bye], 'meet-greetings'),
    listen('hello', 'welcome', say('find-hello'), [bye, hello], 'hello', hello.speech),
    listen('thank-you', 'welcome', say('find-thanks'), [thanks, please], 'thank-you', welcome.speech),
    sequence('first-story-order', 'welcome', say('story-order'), [hello, thanks, bye], ['hello', 'thank-you', 'goodbye'], 'story', true),
    choose('gift', 'welcome', say('gift-choice'), [apple, toy, book], { apple: say('apple-please'), toy: say('toy-please'), book: line('book', '书', '/audio/s1/things/word-book.mp3') }),
    { id: 'say-thanks', kind: 'speak', scene: 'welcome', title: { en: 'Puppy gives you a gift', zh: '小狗送你一份礼物' }, instruction: { en: 'What would you say? You can wave, smile, or speak.', zh: '你会怎么回应？挥手、微笑或说一说都可以。' }, cue: say('say-thanks'), model: thanks.speech, parentTip: { en: 'Offer a real object and wait. Model “Thank you” only after giving your child a chance.', zh: '递给孩子一件真实物品，先等一等，有需要时再示范 Thank you。' } },
    { id: 'toy-shop', kind: 'transfer', scene: 'welcome', title: { en: 'A shop for friends', zh: '和家人开玩具店' }, instruction: { en: 'Find a toy. Take turns giving and receiving it.', zh: '找一个玩具，和家人轮流递给对方。' }, cue: say('toy-shop'), model: say('toy-please'), materials: { en: 'A toy or book; fruit works too', zh: '玩具或书，也可以用水果' }, parentTip: { en: 'Use hello, please, thank you and goodbye in the game. Let your child speak one word at a time.', zh: '把 hello、please、thank you、goodbye 放进游戏，孩子每次说一个词也可以。' } },
  ],
}

const friends2: AdventureLesson = {
  id: 'friends-2', difficulty: 2, title: { en: 'Kind little friends', zh: '朋友之间，温柔回应' }, goal: { en: 'Respond to a little accident and practise taking turns.', zh: '理解道歉和回应，在轮流游戏里使用。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' },
  steps: [
    story('start', 'oops', ['oops', 'sorry-dialogue']),
    discover('kind-words', 'oops', [sorry, okay, welcome], 'meet-kind'),
    listen('sorry', 'oops', say('find-sorry'), [hello, sorry], 'sorry', okay.speech),
    sequence('sorry-story', 'oops', say('story-order'), [sorry, okay], ['sorry', 'thats-ok'], 'story'),
    choose('share', 'sharing', say('kind-choice'), [apple, banana, toy], { apple: say('apple-please'), banana: say('banana-please'), toy: say('toy-please') }),
    { id: 'kind-reply', kind: 'speak', scene: 'oops', title: { en: 'Puppy says sorry', zh: '小狗说了对不起' }, instruction: { en: 'Give Puppy a kind reply. A smile or a word is welcome.', zh: '温柔地回应小狗，微笑或说一说都可以。' }, cue: say('reply-sorry'), model: okay.speech, parentTip: { en: 'Pretend two toys bump. Model “Sorry / That’s OK” without requiring an apology from your child.', zh: '让两个玩具轻轻碰到，演示 Sorry / That’s OK，不要求孩子为了过关道歉。' } },
    { id: 'take-turns', kind: 'transfer', scene: 'sharing', title: { en: 'Take turns together', zh: '和家人轮流玩' }, instruction: { en: 'Play with a toy together. Swap roles after each turn.', zh: '一起玩一个玩具，每轮交换角色。' }, cue: say('kind-family'), model: welcome.speech, materials: { en: 'Two toys, or fruit pictures', zh: '两个玩具或水果图片' }, parentTip: { en: 'Try please / thank you / you’re welcome when passing a toy. Revisit hello and goodbye too.', zh: '传玩具时试试 please / thank you / you’re welcome，再复习 hello 和 goodbye。' } },
  ],
}

export const ADVENTURE_THEMES: AdventureTheme[] = [
  { id: 'picnic', difficulty: 1, challenge: { en: 'Name a fruit → pack a short list', zh: '从认水果，到按数量装一小篮' }, title: { en: 'Picnic meadow', zh: '水果野餐地' }, question: { en: 'What shall we pack?', zh: '野餐带什么？' }, description: { en: 'Find fruit, choose your favourite and share.', zh: '认识水果，说出喜好，一起分享。' }, words: ['apple', 'banana', 'orange'], icon: '🍎', color: '#e49b66', scene: 'picnic', lessons: [picnic1, picnic2, picnic3] },
  colorsTheme,
  weatherTheme,
  ...EXPANSION_THEMES.filter(theme => theme.difficulty === 1),
  kitchenTheme,
  toysTheme,
  petsTheme,
  { id: 'move', difficulty: 2, challenge: { en: 'One move → a two- or three-move game', zh: '从一个动作，到两三步口令和自己编游戏' }, title: { en: 'Wiggle garden', zh: '身体游戏园' }, question: { en: 'Can you lead the game?', zh: '你能当小老师吗？' }, description: { en: 'Listen with your ears. Answer with your whole body.', zh: '用耳朵听，用身体回答，轮流当老师。' }, words: ['head', 'hand', 'nose', 'foot', 'clap', 'jump'], icon: '🌿', color: '#77a986', scene: 'move', lessons: [body1, body2, move3, move4] },
  clothesTheme,
  ...EXPANSION_THEMES.filter(theme => theme.difficulty === 2),
  routinesTheme,
  ...EXPANSION_THEMES.filter(theme => theme.difficulty === 3),
  { id: 'friends', difficulty: 3, challenge: { en: 'Short greetings → stories, a shop and a party', zh: '从一句问候，到商店、故事排序和办派对' }, title: { en: 'Friendship treehouse', zh: '朋友小树屋' }, question: { en: 'How can we play together?', zh: '怎样和朋友一起玩？' }, description: { en: 'Say hello, take turns and be kind.', zh: '打招呼、轮流玩，温柔地回应朋友。' }, words: ['hello', 'please', 'thank you', 'goodbye', 'sorry', "that's OK", "you're welcome"], icon: '🏡', color: '#9a91be', scene: 'welcome', lessons: [friends1, friends2, friends3, friends4, friends5] },
]

export function findAdventure(lessonId: string) {
  for (const theme of ADVENTURE_THEMES) {
    const lesson = theme.lessons.find(item => item.id === lessonId)
    if (lesson) return { theme, lesson }
  }
  return undefined
}

export function adventureSteps(lesson: AdventureLesson, review: boolean): AdventureStep[] {
  if (!review) return lesson.steps
  let gameIncluded = false
  return lesson.steps.filter(step => {
    if (step.kind === 'pack' || step.kind === 'sort' || step.kind === 'sequence' || step.kind === 'paint' || step.kind === 'search' || step.kind === 'missing' || step.kind === 'dress' || step.kind === 'serve' || step.kind === 'locate' || step.kind === 'build') {
      if (step.guided || gameIncluded || (step.kind === 'sequence' && step.mode === 'create') || ((step.kind === 'paint' || step.kind === 'dress' || step.kind === 'locate' || step.kind === 'build') && !step.target) || (step.kind === 'serve' && !step.requests)) return false
      gameIncluded = true
      return true
    }
    return ['listen', 'speak', 'act', 'transfer'].includes(step.kind)
  })
}
