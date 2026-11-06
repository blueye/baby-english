import { AdventureTheme } from '@/types/adventure'
import { discover, listen, say } from './adventureContent'
import { sequence } from './adventureGames'
import { express, family, missing } from './adventureNewContent'
import { picturedStory } from './adventureDailyContent'
import { behind, rhythm, inside, locate, on, positionCommands, positionReplies, positions, under } from './adventureExpansionContent'

const myPlace = (options = positions) => locate('my-hiding-place', say('pos-free'), options)
const tellPlace = () => express('tell-place', 'positions', 'my-hiding-place', positionReplies.in, say('pos-tell'), { en: 'Use the actual place your child chose. Point, say in or on, or try a full sentence. In review, put a real toy somewhere first. Listen before modeling.', zh: '沿用孩子实际选的位置。指一指，说 in 或 on，或试试完整句。短复习时可以先把实物玩具放好，再等孩子回应。' })
const home = (id: string, key: Parameters<typeof say>[0], en: string, zh: string, tip: string, tipZh: string) => family(id, 'positions', { en, zh }, say(key), positionReplies.in, { en: 'A toy, a box, and a table or chair', zh: '一个玩具、一个盒子和桌子或椅子' }, { en: tip, zh: tipZh })
const moveRhyme = () => rhythm('position-hands', 'positions', say('pos-rhyme'), { en: 'Use hands or a small toy while sitting. Keep under tied to the table and the other words tied to the box, as in the pictures.', zh: '坐着用双手或小玩具演一演。和图片保持一致：under 对应桌子下面，其余位置围绕盒子。' })

export const positionsTheme: AdventureTheme = {
  id: 'positions', difficulty: 2, scene: 'positions', icon: 'locate', color: '#93815d', title: { en: 'The hiding-place adventure', zh: '位置捉迷藏' }, question: { en: 'Where did the little toy go?', zh: '小玩具躲到哪里啦？' }, description: { en: 'Move a toy in, on, under and behind. Hide it yourself and give a grown-up the clues.', zh: '让玩具搬到里面、上面、下面或后面，再自己藏起来，给家人线索。' }, words: ['in', 'on', 'under', 'behind'], challenge: { en: 'Two places → four → stories and your own treasure hunt', zh: '两个位置 → 四个藏身处 → 故事与自己的寻宝' }, lessons: [
    { id: 'positions-1', difficulty: 1, title: { en: 'In the box or on the box?', zh: '盒子里，还是盒子上？' }, goal: { en: 'Meet in and on and see the toy move to the place you choose.', zh: '认识里面和上面，看看玩具随选择搬家。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('positions', [{ key: 'pos-open', word: inside }, { key: 'pos-on-story', word: on }]), discover('first-places', 'positions', [inside, on], 'pos-meet-two'), listen('hear-in', 'positions', positionCommands.in, [on, inside], inside.id, positionReplies.in), listen('hear-on', 'positions', positionCommands.on, [inside, on], on.id, positionReplies.on),
      locate('first-move', positionCommands.in, [inside, on], inside.id, true), myPlace([inside, on]), tellPlace(), home('home-in-on', 'pos-home-two', 'A real little box game', '真的玩一玩盒子游戏', 'Model in and on with a toy, then let your child direct you. Use the same box for both places and accept a point or a single word.', '先用玩具示范 in 和 on，再让孩子指挥你。同一个盒子对比两个位置，指一指或说一个词都可以。'),
    ] },
    { id: 'positions-2', difficulty: 2, title: { en: 'Under the table, behind the box', zh: '桌子下面，盒子后面' }, goal: { en: 'Add under and behind and notice a hiding toy that is partly covered.', zh: '加入下面和后面，找找被遮住一部分的小玩具。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('positions', [{ key: 'pos-under-story', word: under }, { key: 'pos-behind-story', word: behind }]), discover('more-places', 'positions', [under, behind], 'pos-meet-more'), listen('hear-under', 'positions', positionCommands.under, [inside, under, on], under.id, positionReplies.under), locate('behind-the-box', positionCommands.behind, positions, behind.id), missing('missing-place', 'positions', positions, behind.id), myPlace(), tellPlace(), moveRhyme(),
      home('home-hide', 'pos-home-hide', 'I hide, you find', '你来藏，我来找', 'Hide the toy under a table or behind a box with part of it visible. Say the position, then swap roles. Name the reference object as well as the position.', '把玩具藏到桌子下或盒子后，先露一点让孩子看懂。说说位置，再交换角色；位置和参照物一起说清。'),
    ] },
    { id: 'positions-3', difficulty: 2, title: { en: 'Oops, the wrong hiding place!', zh: '哎呀，藏错地方啦' }, goal: { en: 'Follow a spoken place instruction and retell three positions from a story.', zh: '听位置口令来搬家，再讲回故事里的三个位置。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('positions', [{ key: 'pos-mix-story', word: inside }, { key: 'pos-story-order', word: under }]), discover('familiar-places', 'positions', positions, 'pos-meet-all', true), listen('requested-place', 'positions', positionCommands.on, [under, on, inside], on.id, positionReplies.on), locate('move-it-on', positionCommands.on, positions, on.id), sequence('hiding-story', 'positions', say('pos-order'), [under, inside, on], [inside.id, on.id, under.id], 'story'), myPlace(), tellPlace(),
      home('home-teacher', 'pos-home-teacher', 'Little hiding-place teacher', '藏身处小老师', 'Ask for on the box, then deliberately put the toy in it. Pause for your child to correct you, with a gesture or words. Let your child choose the next instruction.', '说要 on the box，再故意放进盒子里，等孩子用动作或语言纠正你。下一条口令由孩子决定。'),
    ] },
    { id: 'positions-4', difficulty: 3, title: { en: 'My own little treasure hunt', zh: '我来设计小小寻宝' }, goal: { en: 'Use four familiar positions to hide, remember, explain and play a real little hunt.', zh: '用四个熟悉位置藏、记、说，再一起玩真实的小寻宝。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('positions', [{ key: 'pos-hunt-story' }, { key: 'pos-hunt-cue', word: behind }]), discover('treasure-places', 'positions', positions, 'pos-meet-all', true), listen('hear-behind', 'positions', positionCommands.behind, [inside, behind, under], behind.id, positionReplies.behind), locate('treasure-clue', positionCommands.behind, positions, behind.id), missing('hiding-clue', 'positions', positions, inside.id), myPlace(), tellPlace(), moveRhyme(),
      home('home-treasure', 'pos-home-hunt', 'Our family treasure hunt', '我们家的小寻宝', 'Begin with two places and one toy. Give a real clue, let the child find or point, then let the child hide it and direct you. Add more places only when the first two are familiar.', '先用两个位置和一个玩具，给一条真实线索，让孩子找或指给你看；再让孩子藏、指挥你。熟悉两个位置后再增加。'),
    ] },
  ],
}
