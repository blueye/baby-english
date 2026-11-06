import { AdventureSequenceStep, AdventureTheme } from '@/types/adventure'
import { choose, discover, listen, say } from './adventureContent'
import { sequence } from './adventureGames'
import { express, family } from './adventureNewContent'
import { picturedStory, pretend } from './adventureDailyContent'
import { leadOwnGame, rhythm, parkCommands, parkWords, run, slide, stop, swing } from './adventureExpansionContent'

const chooseGame = (options = parkWords) => choose('my-park-game', 'park', say('park-choice'), options, parkCommands)
const tellGame = () => express('tell-game', 'park', 'my-park-game', parkCommands.swing, say('park-tell'))
const relay = (id: string, key: Parameters<typeof say>[0], options: typeof parkWords, order: string[], guided = false): AdventureSequenceStep => ({ ...sequence(id, 'park', say(key), options, order, 'actions', guided), commands: parkCommands })
const home = (id: string, en: string, zh: string, tip: string, tipZh: string) => family(id, 'park', { en, zh }, say('park-home'), parkCommands.stop, { en: 'Two toy friends and room for gestures or seated play', zh: '两位玩具朋友，以及做动作或坐着玩的空间' }, { en: tip, zh: tipZh })

export const parkTheme: AdventureTheme = {
  id: 'park', difficulty: 2, scene: 'park', icon: 'move', color: '#7f9d77', title: { en: 'The little playground', zh: '公园游乐场' }, question: { en: 'Can you lead our park game?', zh: '这次公园游戏，你来带领？' }, description: { en: 'Take turns on a pretend swing and slide, play run and stop, then invent a game for friends.', zh: '轮流荡想象秋千、滑滑梯，玩跑跑停停，再为朋友编一个游戏。' }, words: ['swing', 'slide', 'run', 'stop'], challenge: { en: 'Two play places → two actions → your own three-step game', zh: '两种设施 → 跑跑停停 → 自己编三步游戏' }, lessons: [
    { id: 'park-1', difficulty: 1, title: { en: 'A turn for Puppy, a turn for Bear', zh: '你玩一轮，我玩一轮' }, goal: { en: 'Meet swing and slide and practise taking turns with pretend actions.', zh: '认识秋千和滑梯，用假装动作练习轮流玩。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('park', [{ key: 'park-open', word: swing }, { key: 'park-turns', word: slide }]), discover('first-park-games', 'park', [swing, slide], 'park-meet-two'), listen('find-swing', 'park', say('park-find-swing'), [slide, swing], swing.id, swing.speech), listen('find-slide', 'park', say('park-find-slide'), [swing, slide], slide.id, slide.speech), relay('first-park-relay', 'park-first-relay', [swing, slide], [swing.id, slide.id], true), chooseGame([swing, slide]), tellGame(), pretend('pretend-swing', 'park', parkCommands.swing, { en: 'Sway gently while seated, then offer Puppy a turn. Your child can direct a toy instead of moving.', zh: '坐着轻轻摆一摆，再让小狗玩一轮。孩子也可以只指挥玩具来做。' }),
      home('home-turn-taking', 'Our turn-taking playground', '我们轮流玩的游乐场', 'Use two toys and imaginary equipment. Let one toy choose swing or slide, then swap turns and roles. Do not require access to real playground equipment.', '用两个玩具和想象设施来玩，让一位选 swing 或 slide，再交换轮次和角色。不需要真的有秋千滑梯。'),
    ] },
    { id: 'park-2', difficulty: 2, title: { en: 'Run, stop, little statues!', zh: '跑跑停停，小雕像游戏' }, goal: { en: 'Add run and stop and follow a two-action cue through movement or gestures.', zh: '加入跑和停，通过身体或手势听做两步口令。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('park', [{ key: 'park-run-story', word: run }, { key: 'park-stop-story', word: stop }]), discover('new-park-actions', 'park', [run, stop], 'park-meet-more'), listen('hear-run', 'park', parkCommands.run, [stop, run, slide], run.id, run.speech), listen('hear-stop', 'park', parkCommands.stop, [swing, stop, run], stop.id, stop.speech), relay('run-then-stop', 'park-relay', [run, stop], [run.id, stop.id]), chooseGame(), tellGame(), rhythm('park-action-rhyme', 'park', say('park-rhyme'), { en: 'Move arms, step on the spot, or use a toy. Pause like a statue for stop. Rhythm and imitation are participation, while real instruction following can be observed separately.', zh: '摆手臂、原地走步，或让玩具动；听到 stop 就静一静。节奏模仿表示参与，真实听口令的表现另行观察。' }),
      home('home-stop-game', 'You call, I move', '你发口令，我来做', 'Start with one cue, then try run followed by stop. Let your child call the cues. All actions can be gestures or seated movements; no speed or timer is used.', '先一次一个口令，再试 run 接 stop。接着让孩子来发口令；都可以改成手势或坐着做，不比速度、不计时。'),
    ] },
    { id: 'park-3', difficulty: 3, title: { en: 'My park play day', zh: '公园游戏日，我来安排' }, goal: { en: 'Retell a play-day story, then freely create and explain three park actions.', zh: '讲回游戏日故事，再自由编排、演出并介绍三个公园动作。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('park', [{ key: 'park-party-story', word: swing }, { key: 'park-turns', word: slide }]), discover('all-park-games', 'park', parkWords, 'park-meet-all', true), listen('ready-to-stop', 'park', parkCommands.stop, [slide, run, stop], stop.id, stop.speech), sequence('play-day-story', 'park', say('park-story-order'), [slide, stop, swing], [swing.id, slide.id, stop.id], 'story'),
      { ...sequence('my-park-plan', 'park', say('park-create'), parkWords, [swing.id, run.id, stop.id], 'create'), commands: parkCommands }, leadOwnGame('park', 'my-park-plan', parkCommands.swing, 'act'), leadOwnGame('park', 'my-park-plan', parkCommands.swing, 'speak'),
      home('home-park-plan', 'Let your toy follow your plan', '让玩具照着我的安排玩', 'Choose three familiar park pictures, including repeats, and let your child lead you or a toy. Change the order freely. The earlier checked order was only the narrated play day.', '选三张熟悉的公园图，可以重复，让孩子指挥你或玩具来玩。顺序可以自由改变；之前检查的顺序只属于那段游戏日故事。'),
    ] },
  ],
}
