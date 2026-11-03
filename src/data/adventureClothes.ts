import { AdventureTheme } from '@/types/adventure'
import { book, discover, listen, say, toy } from './adventureContent'
import { pack } from './adventureGames'
import { cup, family, missing } from './adventureNewContent'
import { boots, clothes, coat, dress, hat, picturedStory, pretend, tellOutfit, umbrella } from './adventureDailyContent'

const freeOutfit = () => dress('my-outfit', say('d-free'))

export const clothesTheme: AdventureTheme = {
  id: 'clothes', difficulty: 2, title: { en: 'Little Bear’s dress-up house', zh: '穿衣小屋' }, question: { en: 'What shall Little Bear wear?', zh: '小熊今天穿什么？' }, description: { en: 'Try on a hat, put on boots, fix a mix-up, and make an outfit of your own.', zh: '试帽子、穿靴子，帮小熊改改拿错的衣物，再搭配自己的穿戴。' }, words: ['hat', 'coat', 'boots', 'umbrella'], icon: 'dress', color: '#a17064', scene: 'wardrobe', challenge: { en: 'Try one item → a pair of requests → your own outfit', zh: '穿戴一样 → 听两样请求 → 改错与自由搭配' },
  lessons: [
    { id: 'clothes-1', difficulty: 1, title: { en: 'A hat for Little Bear', zh: '给小熊戴上小帽子' }, goal: { en: 'Meet hat and coat; tap to put an item on or take it off.', zh: '先认识帽子和外套，点一点就能给小熊穿上或取下。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('wardrobe', [{ key: 'd-open' }, { key: 'd-hat-story', word: hat }]),
      discover('first-clothes', 'wardrobe', [hat, coat], 'd-meet-two'),
      listen('which-hat', 'wardrobe', say('d-hat-please'), [coat, hat], hat.id, hat.speech),
      dress('try-the-hat', say('d-first-dress'), [hat, coat], [hat.id], true),
      dress('my-outfit', say('d-free'), [hat, coat]), tellOutfit(),
      pretend('hat-and-coat-moves', 'wardrobe', say('d-put-on'), { en: 'Pretend together, or use comfortable clothes. After one model, let your child give you the next instruction. Name one item at a time if the two-step cue is too much.', zh: '一起做穿戴动作，也可以用舒服的衣物。示范一次后让孩子发口令；两步太多时，先一次说一样。' }),
      family('real-dress-up', 'wardrobe', { en: 'A little hat game at home', zh: '在家玩小小帽子游戏' }, say('d-home-hat'), say('d-hat-please'), { en: 'A comfortable hat or coat, or their pictures', zh: '一顶舒服的帽子、一件外套，或对应图片' }, { en: 'Offer two objects or pictures and ask “A hat, please”. Hand over what is requested, then let your child ask you. Dressing a toy or pointing is welcome.', zh: '摆出两样物品或图片，说 A hat, please.，递出要的物品，再让孩子来要。给玩具穿、指图片都可以，不要求孩子真的换衣服。' }),
    ] },
    { id: 'clothes-2', difficulty: 2, title: { en: 'Boots and an umbrella', zh: '靴子雨伞来帮忙' }, goal: { en: 'Add boots and umbrella, follow a two-item request, then make a free outfit.', zh: '加入靴子和雨伞，听懂两样请求，再自由搭配。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('wardrobe', [{ key: 'd-rain-story', word: umbrella }, { key: 'd-rain-list', word: boots }]),
      discover('rainy-day-things', 'wardrobe', [boots, umbrella], 'd-meet-more'),
      listen('which-boots', 'wardrobe', say('d-boots-please'), [hat, umbrella, boots], boots.id, boots.speech),
      dress('rainy-outfit', say('d-rain-list'), clothes, [boots.id, umbrella.id]),
      missing('hiding-umbrella', 'wardrobe', [coat, boots, umbrella], umbrella.id),
      freeOutfit(), tellOutfit(),
      pretend('boots-and-umbrella-moves', 'wardrobe', say('d-umbrella-act'), { en: 'Use pretend movements, including when seated. Boots go on the feet; an umbrella is carried. Let your child choose which instruction to give you next.', zh: '用假装的动作来玩，也可以坐着做。靴子穿在脚上，雨伞拿在手里；让孩子决定下一步给你哪条口令。' }),
      family('real-rainy-things', 'wardrobe', { en: 'What would you like to try?', zh: '你想试试哪一样？' }, say('d-home-rain'), say('d-umbrella-please'), { en: 'Clothes, a toy umbrella, or pictures', zh: '衣物、玩具雨伞，或对应图片' }, { en: 'Take turns asking for boots or an umbrella and giving the matching picture. If your child wants a real item, help them try it. A picture or gesture works too.', zh: '轮流要 boots 或 an umbrella，递出对应图片。孩子想试实物时再一起试，指图、做动作也可以；不需要真的等到雨天。' }),
    ] },
    { id: 'clothes-3', difficulty: 2, title: { en: 'Oops, a dress-up mix-up!', zh: '哎呀，拿错衣物啦' }, goal: { en: 'Repair an outfit against a spoken request and explain your own chosen clothes.', zh: '按小熊的请求纠正穿戴，再说说自己真正选的衣物。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('wardrobe', [{ key: 'd-fix-story', word: umbrella }, { key: 'd-fix-list', word: coat }]),
      discover('dress-up-friends', 'wardrobe', clothes, 'd-meet-all', true),
      listen('requested-coat', 'wardrobe', say('d-coat-please'), [boots, coat, umbrella], coat.id, coat.speech),
      dress('fix-the-outfit', say('d-fix-list'), clothes, [hat.id, coat.id], false, [umbrella.id]),
      pack('outing-things', 'wardrobe', say('t-outing-pack'), [{ word: book, count: 1 }, { word: cup, count: 1 }], [book, toy, cup]),
      missing('hiding-coat', 'wardrobe', clothes, coat.id),
      freeOutfit(), tellOutfit(),
      family('real-clothes-shop', 'wardrobe', { en: 'Our little dress-up shop', zh: '我们的穿戴小店' }, say('d-home-shop'), say('d-coat-please'), { en: 'Two clothes pictures and a toy customer', zh: '两张衣物图片，一位玩具客人' }, { en: 'Let the toy ask for one item. Deliberately offer a different picture and give your child time to correct you. Then let your child be the customer and choose freely.', zh: '让玩具客人要一样衣物，你可以故意递错一张，等孩子来纠正。再让孩子当客人自由选择；屏幕任务按明确请求判断，自由穿搭没有唯一答案。' }),
    ] },
  ],
}
