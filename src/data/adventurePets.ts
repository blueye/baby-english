import { AdventureTheme } from '@/types/adventure'
import { choose, discover, listen, say, story } from './adventureContent'
import { sequence, sort } from './adventureGames'
import { bird, cat, dog, express, family, fish, missing, petLikes, pets, search } from './adventureNewContent'

const favorite = (options = pets) => choose('favorite', 'pets', say('p-choice'), options, petLikes)
const tellFavorite = () => express('my-animal', 'pets', 'favorite', petLikes.dog, say('p-speak'))
const homes = (id: string, guided = false) => sort(id, 'pets', say('p-sort-homes'), [{ id: 'bird', word: bird, group: 'nest' }, { id: 'fish', word: fish, group: 'pond' }], [{ id: 'nest', name: { en: 'Bird’s nest', zh: '小鸟的窝' }, image: '/images/phonics/nest.svg', speech: say('p-nest') }, { id: 'pond', name: { en: 'Fish’s pond', zh: '小鱼的池塘' }, image: '/images/adventure/pond.svg', speech: say('p-pond') }], guided)

export const petsTheme: AdventureTheme = {
  id: 'pets', title: { en: 'The animal friends garden', zh: '小动物伙伴园' }, question: { en: 'Who is our new friend?', zh: '今天，谁来做我们的朋友？' },
  description: { en: 'Meet four animal friends, find them in the garden, then plan a pretend picnic.', zh: '认识四位动物朋友，在园子里玩捉迷藏，再一起办玩具动物野餐。' }, words: ['dog', 'cat', 'bird', 'fish'], icon: 'leaf', color: '#648e70', scene: 'pets', difficulty: 2, challenge: { en: 'Two friends → four friends → a picnic story', zh: '两位朋友 → 四位朋友 → 合作完成野餐故事' },
  lessons: [
    { id: 'pets-1', difficulty: 1, title: { en: 'Puppy’s new friend', zh: '小狗的新朋友' }, goal: { en: 'Meet dog and cat; find a friend and share a preference.', zh: '认识狗和猫，找到朋友，说说自己的喜好。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      story('start', 'pets', ['p-open', 'p-dog-cat-story']),
      discover('first-friends', 'pets', [dog, cat], 'p-meet-two'),
      listen('dog', 'pets', say('p-find-dog'), [cat, dog], dog.id, dog.speech),
      search('garden-dog', 'pets', say('p-search-dog'), [dog, cat], [dog.id]),
      favorite([dog, cat]), tellFavorite(),
      family('real-animal-hunt', 'pets', { en: 'Find a picture friend', zh: '到书和玩具里找朋友' }, say('p-home-hunt'), petLikes.dog, { en: 'An animal picture book or toy dog and cat', zh: '动物绘本，或小狗、小猫玩具与图片' }, { en: 'Find a dog and a cat in pictures. Name one for your child to find, then let your child choose which animal you should find.', zh: '在图里找狗和猫。你说一个名字让孩子找，再换孩子决定你来找谁。可以指一指、说词或 I like dogs.，不需要家里养宠物。' }),
    ] },
    { id: 'pets-2', difficulty: 1, title: { en: 'Hello, Bird and Fish!', zh: '你好，小鸟和小鱼' }, goal: { en: 'Add bird and fish, then match the two friends to their story places.', zh: '加入鸟和鱼，把故事里的两位朋友送回各自的位置。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      story('start', 'pets', ['p-pond-story', 'p-bird-fish-story']),
      discover('new-friends', 'pets', [bird, fish], 'p-meet-new'),
      listen('fish', 'pets', say('p-find-fish'), [bird, fish], fish.id, fish.speech),
      search('garden-fish', 'pets', say('p-find-fish'), [cat, bird, fish], [fish.id]),
      homes('story-homes', true),
      favorite(), tellFavorite(),
      family('real-animal-moves', 'pets', { en: 'Move like a friend', zh: '变成一只小动物' }, say('p-home-move'), fish.speech, { en: 'You and a grown-up; animal pictures if helpful', zh: '你和一位家人，需要时用动物图片' }, { en: 'Pretend to be Bird or Fish. The other person points to a picture or guesses bird / fish. Swap roles; gestures are welcome.', zh: '扮演故事里的小鸟或小鱼，另一人指图或猜 bird / fish。交换角色，单词和动作都可以参与；不用背诵长句。' }),
    ] },
    { id: 'pets-3', difficulty: 2, title: { en: 'Animal hide-and-seek', zh: '动物朋友捉迷藏' }, goal: { en: 'Find two familiar animals and notice who is hiding.', zh: '复现四种动物，听叫声配对，再找出两位朋友和藏起来的伙伴。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      story('start', 'pets', ['p-hide-story', 'p-hide-help']),
      discover('all-friends', 'pets', pets, 'p-meet-four', true),
      listen('cat', 'pets', say('p-find-cat'), [bird, cat, dog], cat.id, cat.speech),
      { ...listen('animal-voice', 'pets', say('p-meow'), [dog, cat, bird], cat.id, cat.speech, 'understanding'), title: { en: 'Whose voice?', zh: '这是谁的叫声？' }, instruction: { en: 'Listen to the pretend animal voice and choose a friend.', zh: '听听模仿的动物叫声，选一位朋友。' } },
      search('two-friends', 'pets', say('p-find-dog-cat'), pets, [dog.id, cat.id]),
      missing('hidden-cat', 'pets', [dog, cat, bird], cat.id),
      favorite(), tellFavorite(),
      family('real-animal-hide', 'pets', { en: 'Animal hide-and-seek at home', zh: '在家和动物玩捉迷藏' }, say('p-home-hide'), cat.speech, { en: 'Two or three animal toys or pictures', zh: '两三个动物玩具或动物图片' }, { en: 'Look at the animals, then hide one. Ask who is missing. Name it, point, or make its sound. Swap roles and let your child hide it next.', zh: '先一起看动物，再藏起一个。问问谁不见了，说名称、指图或模仿叫声都可以；接着让孩子来藏。叫声配对和记忆游戏不当作英语听懂证据。' }),
    ] },
    { id: 'pets-4', difficulty: 2, title: { en: 'A picnic for animal friends', zh: '动物朋友的野餐会' }, goal: { en: 'Find, match and remember friends; retell their arrival order from a short story.', zh: '综合寻找、配对和记忆，再排出小故事里朋友到来的顺序。' }, duration: { en: '8–10 min + family play', zh: '8–10 分钟 + 亲子小游戏' }, steps: [
      story('start', 'pets', ['p-party-story', 'p-party-order']),
      discover('picnic-friends', 'pets', pets, 'p-meet-four', true),
      listen('bird', 'pets', bird.speech, [dog, fish, bird], bird.id, bird.speech),
      search('picnic-search', 'pets', say('p-find-bird-fish'), pets, [bird.id, fish.id]),
      homes('picnic-homes'),
      missing('hidden-friend', 'pets', pets, fish.id),
      sequence('arrival-story', 'pets', say('p-order-cue'), [cat, bird, dog], [dog.id, cat.id, bird.id], 'story'),
      favorite(), tellFavorite(),
      family('real-animal-picnic', 'pets', { en: 'A picnic for your toy animals', zh: '和玩具动物办野餐' }, say('p-home-party'), petLikes.bird, { en: 'Animal toys or pictures and a cloth', zh: '动物玩具或图片，一块布' }, { en: 'Let your child choose the guests. Take turns naming the next guest and welcoming them. Invent your own order; this is your picnic story.', zh: '让孩子选客人，轮流说下一位动物的名字、欢迎它来。自己决定到来的顺序，这是你们自己的野餐故事；一个词或指一指就可以。' }),
    ] },
  ],
}
