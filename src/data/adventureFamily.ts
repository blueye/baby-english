import { AdventureTheme } from '@/types/adventure'
import { book, choose, discover, listen, say, toy } from './adventureContent'
import { pack, sequence } from './adventureGames'
import { cup, express, family, missing } from './adventureNewContent'
import { picturedStory, pretend } from './adventureDailyContent'
import { build, dad, familyPeople, familyReplies, grandma, grandpa, mom, photoSlots, tellBuild } from './adventureExpansionContent'

const photo = () => build('my-photo', 'family', say('x-free-build'), familyPeople, photoSlots, familyReplies)
const introducePhoto = () => tellBuild('family', 'my-photo', mom, familyReplies.mom)
const home = (id: string, en: string, zh: string, tip: string, tipZh: string) => family(id, 'family', { en, zh }, say('album-home'), familyReplies.mom, { en: 'Storybook family pictures, drawings, or photos you choose', zh: '故事家庭图片、自己画的人物，或自选照片' }, { en: tip, zh: tipZh })
const visitorBasket = () => pack('visiting-basket', 'family', say('album-visit-list'), [{ word: book, count: 1 }, { word: cup, count: 1 }], [toy, cup, book])

export const familyTheme: AdventureTheme = {
  id: 'family', difficulty: 1, scene: 'family', icon: 'photo', color: '#ad8a65', title: { en: 'The storybook family album', zh: '家庭相册' }, question: { en: 'Who is in our storybook picture?', zh: '故事相册里有谁？' }, description: { en: 'Meet a storybook family, welcome visitors, and make a photo page of your own.', zh: '认识故事里的一家人，欢迎客人，再做一页自己的合照。' }, words: ['mom', 'dad', 'grandma', 'grandpa'], challenge: { en: 'Two people → visitors → your own photo story', zh: '两位家人 → 欢迎客人 → 自己拍合照、讲故事' }, lessons: [
    { id: 'family-1', difficulty: 1, title: { en: 'Hello, storybook Mom and Dad!', zh: '故事里的爸爸妈妈，你们好' }, goal: { en: 'Meet Mom and Dad in a fictional album, then introduce a chosen picture.', zh: '认识虚构相册里的爸爸妈妈，再介绍自己选的人物。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('family', [{ key: 'album-open', word: mom }, { key: 'album-dad-story', word: dad }]), discover('first-people', 'family', [mom, dad], 'album-meet-two'), listen('find-mom', 'family', say('album-find-mom'), [dad, mom], mom.id, familyReplies.mom), listen('find-dad', 'family', say('album-find-dad'), [mom, dad], dad.id, familyReplies.dad),
      choose('my-person', 'family', say('album-choice'), [mom, dad], familyReplies), express('introduce-person', 'family', 'my-person', familyReplies.mom, say('album-tell')), pretend('family-waves', 'family', say('album-wave'), { en: 'Wave hello and goodbye to the story pictures. Use a toy voice and let the child choose whom to greet next.', zh: '和故事图片挥手问好、说再见，用玩具声音来玩，下一位和谁打招呼由孩子选。' }),
      home('home-first-album', 'Our first little story album', '第一本故事小相册', 'Use the fictional pictures or any people your family chooses. Model a role name without testing who lives in the child’s home. Pointing or using a preferred name is welcome.', '可以用虚构人物，也可以用家人自选照片。示范称呼，不测试孩子家里必须有谁；指图或用自己习惯的称呼都可以。'),
    ] },
    { id: 'family-2', difficulty: 2, title: { en: 'Grandma and Grandpa come to visit', zh: '相册里又来两位客人' }, goal: { en: 'Add Grandma and Grandpa, prepare a visiting basket, and choose people for a photo.', zh: '加入祖辈称呼，准备做客小篮，再自由选择合照人物。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('family', [{ key: 'album-grandparents', word: grandma }, { key: 'album-tea', word: grandpa }]), discover('visitors', 'family', [grandma, grandpa], 'album-meet-more'), listen('find-grandma', 'family', say('album-find-grandma'), [mom, grandma, dad], grandma.id, familyReplies.grandma), listen('find-grandpa', 'family', say('album-find-grandpa'), [grandpa, dad, grandma], grandpa.id, familyReplies.grandpa),
      missing('hiding-visitor', 'family', familyPeople, grandpa.id), visitorBasket(), photo(), introducePhoto(),
      home('home-visitors', 'A pretend family visit', '玩一次想象做客', 'Let story characters visit a toy home. Offer a book or cup, greet a visitor, and introduce a picture. Any fictional family can be used; no matching household structure is needed.', '让故事人物到玩具家做客，递书或杯子、打招呼、介绍照片。可以任选虚构家庭，不需要和自己家的成员结构相同。'),
    ] },
    { id: 'family-3', difficulty: 2, title: { en: 'I am the photo storyteller', zh: '今天我来拍合照、讲故事' }, goal: { en: 'Recall a four-person arrival story and arrange a personal storybook photo page.', zh: '讲回四个人到来的故事，再排出自己的故事合照页。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('family', [{ key: 'album-photo-story' }, { key: 'album-arrival-story', word: grandpa }]), discover('photo-people', 'family', familyPeople, 'album-meet-all', true), listen('dad-in-the-story', 'family', say('album-find-dad'), [grandma, dad, mom], dad.id, familyReplies.dad), sequence('story-arrivals', 'family', say('album-order'), familyPeople, [mom.id, grandma.id, dad.id, grandpa.id], 'story'), missing('hiding-photo', 'family', familyPeople, mom.id), visitorBasket(), photo(), introducePhoto(),
      home('home-photo-story', 'Your own photo story', '自己编一页合照故事', 'Arrange two to four pictures and introduce any one. Invent a new arrival order together. Repeated pictures and any cast are welcome; the checked screen order belongs only to its fictional story.', '摆两到四张图片，任选一张介绍，再一起编新的到来顺序。图片可重复、人物任选；屏幕检查的顺序只属于刚才的虚构故事。'),
    ] },
  ],
}
