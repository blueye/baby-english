import { AdventureTheme } from '@/types/adventure'
import { book, choose, discover, listen, say, toy } from './adventureContent'
import { sequence } from './adventureGames'
import { express, family, missing, thingRequests } from './adventureNewContent'
import { picturedStory, pretend } from './adventureDailyContent'
import { water } from './adventureKitchen'
import { angry, rhythm, feelingReplies, feelings, happy, sad, tired } from './adventureExpansionContent'

const myFeeling = (options = feelings) => choose('my-feeling', 'feelings', say('mood-choice'), options, feelingReplies)
const tellFeeling = () => express('tell-feeling', 'feelings', 'my-feeling', feelingReplies.happy, say('mood-tell'), { en: 'Listen to the feeling your child actually chooses. There is no correct personal feeling, and no need to change a sad or angry choice into happy. Gesture, home language, or one English word are welcome.', zh: '听孩子实际选择的感受，自己的心情没有标准答案，不要求把难过或生气改成开心。动作、母语或一个英语词都可以。' })
const supportReplies = { water: say('k-water-please'), book: thingRequests.book, toy: thingRequests.toy }
const support = () => choose('my-help', 'feelings', say('mood-support-choice'), [water, book, toy], supportReplies)
const tellSupport = () => express('tell-help', 'feelings', 'my-help', supportReplies.water, say('mood-support-tell'))
const home = (id: string, cue: Parameters<typeof say>[0], en: string, zh: string, tip: string, tipZh: string) => family(id, 'feelings', { en, zh }, say(cue), feelingReplies.sad, { en: 'Two toys and feeling pictures, or your own gestures', zh: '两个玩具、心情图片，也可以只做动作' }, { en: tip, zh: tipZh })

export const feelingsTheme: AdventureTheme = {
  id: 'feelings', difficulty: 1, scene: 'feelings', icon: 'feelings', color: '#a17b8a', title: { en: 'The feelings cottage', zh: '心情小屋' }, question: { en: 'How are you feeling today?', zh: '今天心情怎么样？' }, description: { en: 'Listen to a friend, name a feeling, choose a little comfort, and share a toy picnic.', zh: '听听朋友的感受，说说自己的心情，选一点需要的帮助，再玩一场心情野餐。' }, words: ['happy', 'sad', 'angry', 'tired'], challenge: { en: 'Two feelings → four → feelings and real choices', zh: '两种心情 → 四种感受 → 说感受，也说需要' }, lessons: [
    { id: 'feelings-1', difficulty: 1, title: { en: 'Little Bear’s tower and two feelings', zh: '积木塔和两种小心情' }, goal: { en: 'Meet happy and sad, then make a freely chosen feelings check-in.', zh: '认识开心和难过，再自由说说自己的感受。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('feelings', [{ key: 'mood-open', word: happy }, { key: 'mood-fall', word: sad }]), discover('two-feelings', 'feelings', [happy, sad], 'mood-meet-two'),
      listen('hear-happy', 'feelings', say('mood-find-happy'), [sad, happy], happy.id, feelingReplies.happy), listen('hear-sad', 'feelings', say('mood-find-sad'), [happy, sad], sad.id, feelingReplies.sad),
      myFeeling([happy, sad]), tellFeeling(), rhythm('feeling-hands', 'feelings', say('mood-rhyme'), { en: 'Move hands to the rhyme without asking your child to feel a particular way. A gesture counts as joining the game, not as independent speech.', zh: '跟着节奏动动手，不要求孩子产生某种心情。动作表示参与，不当作独立表达。' }),
      home('home-check-in', 'mood-home-check', 'Our little feelings check-in', '我们的小小心情签到', 'Let each toy say a different feeling. Then invite your child to share or simply listen. Reflect their actual answer before offering a model.', '让两个玩具分别说一种感受，再邀请孩子说说或只是听听。先回应孩子的真实感受，需要时才给英语示范。'),
    ] },
    { id: 'feelings-2', difficulty: 2, title: { en: 'Angry Puppy, sleepy Little Bear', zh: '小狗生气了，小熊有点累' }, goal: { en: 'Add angry and tired, revisit four feelings, and pause for a gentle action game.', zh: '加入生气和累了，复现四种感受，穿插轻松的伸手休息小游戏。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('feelings', [{ key: 'mood-angry-story', word: angry }, { key: 'mood-tired-story', word: tired }]), discover('more-feelings', 'feelings', [angry, tired], 'mood-meet-more'),
      listen('hear-angry', 'feelings', say('mood-find-angry'), [happy, angry, tired], angry.id, feelingReplies.angry), listen('hear-tired', 'feelings', say('mood-find-tired'), [sad, tired, angry], tired.id, feelingReplies.tired),
      missing('hiding-feeling', 'feelings', feelings, angry.id), myFeeling(), tellFeeling(), pretend('stretch-and-rest', 'feelings', say('mood-rest'), { en: 'Stretch gently, then rest your hands. Let your child choose to pause. Doing a pretend action does not tell us their real emotional state.', zh: '轻轻伸手，再把手放下休息。孩子可以选择暂停，做了假装动作不代表真实心情就是那样。' }),
      home('home-toy-feelings', 'mood-home-rest', 'Listen to a toy friend', '听听玩具朋友的心情', 'Use toy voices for angry and tired, then swap roles. Let the child tell you what the toy needs; a word or gesture is enough.', '用玩具的声音演 angry 和 tired，再交换角色。让孩子说说玩具需要什么，一个词或动作就够。'),
    ] },
    { id: 'feelings-3', difficulty: 2, title: { en: 'What would help right now?', zh: '现在，我想要什么？' }, goal: { en: 'Link a feelings conversation to a genuine choice of a familiar book, toy or water.', zh: '在心情交流里，用熟悉的书、玩具和水表达自己的需要。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('feelings', [{ key: 'mood-help-story', word: tired }, { key: 'mood-help-listen', word: book }]), discover('all-feelings', 'feelings', feelings, 'mood-meet-all', true),
      listen('a-tired-friend', 'feelings', say('mood-find-tired'), [angry, happy, tired], tired.id, feelingReplies.tired), support(), tellSupport(), myFeeling(), tellFeeling(),
      home('home-help-choice', 'mood-home-help', 'You choose, I listen', '你来选，我来听', 'Offer pictures of two familiar comforts and let the toy or child choose freely. No object is the single correct solution to a feeling. Respond to a request and swap roles.', '摆两张熟悉物品的图片，让玩具或孩子自由选择。某种心情并不只有一种正确解决物品；按孩子的请求回应，再交换角色。'),
    ] },
    { id: 'feelings-4', difficulty: 2, title: { en: 'A picnic for all our feelings', zh: '每种心情都能来野餐' }, goal: { en: 'Retell a specific toy story, listen to different feelings, and express a personal need.', zh: '讲回一个玩具故事，听见不同感受，再表达自己的需要。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('feelings', [{ key: 'mood-party-story', word: angry }, { key: 'mood-party-help', word: happy }]), discover('picnic-feelings', 'feelings', feelings, 'mood-meet-all', true), listen('listen-to-puppy', 'feelings', say('mood-find-angry'), [tired, sad, angry], angry.id, feelingReplies.angry),
      sequence('puppys-feeling-story', 'feelings', say('mood-order'), [happy, angry, tired], [angry.id, tired.id, happy.id], 'story'), support(), tellSupport(), myFeeling(), tellFeeling(),
      home('home-feeling-picnic', 'mood-home-picnic', 'All our toy friends can join', '带着不同心情一起玩', 'Let each toy choose a different feeling and a familiar object. The screen sequence is only Puppy’s story; do not require your child to follow it or finish happy.', '让每个玩具选不同感受和熟悉物品。屏幕顺序只属于小狗的故事，不要求孩子也按这个顺序变化或最后必须开心。'),
    ] },
  ],
}
