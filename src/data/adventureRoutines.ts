import { AdventureSequenceStep, AdventureTheme, AdventureTogetherStep } from '@/types/adventure'
import { choose, discover, listen, say } from './adventureContent'
import { sequence } from './adventureGames'
import { express, family, missing } from './adventureNewContent'
import { brush, dailyActions, dailyCommands, eat, picturedStory, pretend, sleep, wash } from './adventureDailyContent'

const chooseAction = (options = dailyActions) => choose('my-action', 'daily', say('r-choose'), options, dailyCommands)
const tellAction = () => express('tell-action', 'daily', 'my-action', dailyCommands.wash, say('r-tell'), { en: 'Pause before helping. Welcome a gesture, one word, or a short instruction. The model follows the action your child chose, rather than a fixed answer.', zh: '先等孩子自己尝试，动作、一个词或短口令都可以。需要时再听示范，示范会跟着孩子实际选的动作变化。' })
const actionOrder = (id: string, cue: Parameters<typeof sequence>[2], options: Parameters<typeof sequence>[3], order: string[], mode: AdventureSequenceStep['mode'] = 'actions'): AdventureSequenceStep => ({ ...sequence(id, 'daily', cue, options, order, mode), commands: mode === 'story' ? undefined : dailyCommands })
const ownPlan = (kind: 'act' | 'speak'): AdventureTogetherStep => ({ id: kind === 'act' ? 'act-my-day' : 'tell-my-day', kind, scene: 'daily', sequenceFrom: 'my-day', title: { en: kind === 'act' ? 'Your turn to lead the actions' : 'Tell us about your little day', zh: kind === 'act' ? '生活小动作，这次你带领' : '说说我的生活小计划' }, instruction: { en: 'Use the three pictures you chose. A gesture or one action word is welcome.', zh: '照着自己选的三张图片，做动作或说一个动作词都可以。' }, cue: say('r-follow'), model: dailyCommands.wash, modelImage: wash.image, parentTip: { en: 'Follow your child’s actual three-picture plan. In a short review without chosen pictures, try any familiar action. Wait before modeling; picture order and real actions are separate observations.', zh: '沿用孩子实际编好的三张图，可以假装做，也可以重复。短复习没有已选图片时，试一个熟悉的动作即可。先等孩子试，再按需要示范；图片排序和真实执行动作分开观察。' } })

export const routinesTheme: AdventureTheme = {
  id: 'routines', difficulty: 3, title: { en: 'Little Bear’s day', zh: '小熊的一天' }, question: { en: 'What shall we do next?', zh: '接下来，我们做什么？' }, description: { en: 'Wash, eat, brush and rest. Retell a little day, then be the one who makes the plan.', zh: '洗手、吃饭、刷牙、睡觉，讲回小熊的一天，再当小小计划员。' }, words: ['wash hands', 'eat', 'brush teeth', 'sleep'], icon: 'day', color: '#8e799e', scene: 'daily', challenge: { en: 'Two everyday actions → a story → your own plan', zh: '两个生活动作 → 三四步故事 → 自己编小计划' },
  lessons: [
    { id: 'routines-1', difficulty: 1, title: { en: 'Ready for breakfast', zh: '洗洗小手，吃早餐' }, goal: { en: 'Meet wash hands and eat; hear a short action rhyme and play with a grown-up.', zh: '认识洗手和吃东西，听动作儿歌节奏，和家人边说边做。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('daily', [{ key: 'r-morning-story', word: eat }, { key: 'r-wash-story', word: wash }]),
      discover('morning-actions', 'daily', [wash, eat], 'r-meet-two'),
      listen('wash-first', 'daily', dailyCommands.wash, [eat, wash], wash.id, wash.speech),
      actionOrder('wash-then-eat', say('r-wash-eat'), [wash, eat], [wash.id, eat.id]),
      chooseAction([wash, eat]), tellAction(),
      pretend('morning-rhyme', 'daily', say('r-rhyme'), { en: 'Tap a gentle beat and do pretend hand-washing and eating actions. Let your child join with movement or one repeated word; this is participation, not a pronunciation test.', zh: '轻轻打节奏，假装洗手、吃东西。孩子可以做动作或接一个重复词，不要求背诵，也不把跟读当成独立表达。' }),
      family('real-mealtime', 'daily', { en: 'A little English at our next meal', zh: '下一顿饭，用一点小英语' }, say('r-home-wash'), dailyCommands.wash, { en: 'Your next usual meal and hand-washing routine', zh: '下一次正常吃饭、洗手的生活机会' }, { en: 'At your usual time, say “Wash your hands” and later “Time to eat”. Let your child give you a familiar cue too. Record only what you actually observed, or come back another day.', zh: '在正常生活时机说 Wash your hands.，稍后再说 Time to eat!，也让孩子给你熟悉的口令。有实际观察才记录，也可以下次再玩。' }),
    ] },
    { id: 'routines-2', difficulty: 2, title: { en: 'Good night, Little Bear', zh: '刷刷牙，晚安小熊' }, goal: { en: 'Add brush teeth and sleep; act out the two bedtime actions in a toy story.', zh: '加入刷牙和睡觉，在玩具故事里试试两步睡前动作。' }, duration: { en: '5–7 min + family play', zh: '5–7 分钟 + 亲子小游戏' }, steps: [
      picturedStory('daily', [{ key: 'r-night-story', word: sleep }, { key: 'r-brush-story', word: brush }]),
      discover('bedtime-actions', 'daily', [brush, sleep], 'r-meet-night'),
      listen('brush-teeth', 'daily', dailyCommands.brush, [wash, sleep, brush], brush.id, brush.speech),
      actionOrder('brush-then-sleep', say('r-brush-sleep'), [brush, sleep], [brush.id, sleep.id]),
      chooseAction([brush, sleep]), tellAction(),
      pretend('bedtime-moves', 'daily', say('r-brush-sleep'), { en: 'Use pretend actions to help a toy get ready. Sitting down is fine. Give one action at a time before trying both and let your child be the storyteller.', zh: '用假装的动作帮玩具准备睡觉，坐着做也可以。先一次一个动作，再试两个；让孩子来当讲故事的人。' }),
      family('real-toy-bedtime', 'daily', { en: 'Put a toy to bed', zh: '送玩具朋友睡觉' }, say('r-home-night'), dailyCommands.sleep, { en: 'A toy and a cloth for its bed', zh: '一个玩具，一块当小被子的布' }, { en: 'Act out brushing, then put the toy to bed and say good night. At your next usual bedtime, reuse one familiar phrase. You do not need to change your family’s routine.', zh: '假装给玩具刷牙，再盖上小被子，说晚安。下一次正常睡前再用一句熟悉的话，不需要改变家里的生活安排。' }),
    ] },
    { id: 'routines-3', difficulty: 2, title: { en: 'The bedtime pictures got mixed up', zh: '睡前图片排排好' }, goal: { en: 'Recall three events from a specific story and notice a missing action picture.', zh: '按刚听过的故事排列三个事件，再发现藏起来的动作图片。' }, duration: { en: '6–8 min + family play', zh: '6–8 分钟 + 亲子小游戏' }, steps: [
      picturedStory('daily', [{ key: 'r-silly-story' }, { key: 'r-night-order', word: sleep }]),
      discover('familiar-actions', 'daily', dailyActions, 'r-meet-all', true),
      listen('sleepy-bear', 'daily', dailyCommands.sleep, [sleep, eat, wash], sleep.id, sleep.speech),
      actionOrder('bedtime-story', say('r-order-cue'), [brush, sleep, wash], [wash.id, brush.id, sleep.id], 'story'),
      missing('hiding-action', 'daily', [wash, brush, sleep], brush.id),
      chooseAction(), tellAction(),
      family('real-action-story', 'daily', { en: 'Tell your toy a little story', zh: '给玩具讲一个小故事' }, say('r-home-story'), dailyCommands.brush, { en: 'A toy and two or three hand-drawn action pictures', zh: '一个玩具，两三张自己画的动作图片' }, { en: 'Retell the screen story once, then invent a different toy story. Your child can move pictures, act, or name an action. The checked order belongs to that one story, not to every family’s day.', zh: '先讲回屏幕里的故事，再编一个不同的玩具故事。孩子可以挪图片、演动作或说一个词。屏幕检查的顺序只属于那一个故事，不是每个家庭都必须遵循的日程。' }),
    ] },
    { id: 'routines-4', difficulty: 3, title: { en: 'I can plan our little day', zh: '今天，我来当小小计划员' }, goal: { en: 'Retell four story events, then create and explain a freely chosen three-action plan.', zh: '先讲回四步故事，再自由编三步小计划，并用动作或语言表达。' }, duration: { en: '7–9 min + family play', zh: '7–9 分钟 + 亲子小游戏' }, steps: [
      picturedStory('daily', [{ key: 'r-day-story' }, { key: 'r-day-order', word: eat }]),
      discover('our-day-actions', 'daily', dailyActions, 'r-meet-all', true),
      listen('time-to-eat', 'daily', dailyCommands.eat, [brush, eat, sleep], eat.id, eat.speech),
      actionOrder('little-bear-day', say('r-day-cue'), [sleep, brush, wash, eat], [wash.id, eat.id, brush.id, sleep.id], 'story'),
      { ...actionOrder('my-day', say('r-make-day'), dailyActions, [wash.id, eat.id, sleep.id], 'create'), title: { en: 'Make your own pretend day', zh: '编一个自己的想象日' } },
      ownPlan('act'), ownPlan('speak'),
      family('real-little-plan', 'daily', { en: 'Your family’s little picture plan', zh: '我们家的小小图片计划' }, say('r-home-day'), dailyCommands.eat, { en: 'Three action pictures and a toy', zh: '三张动作图片和一个玩具' }, { en: 'Choose a few familiar actions together. Let your child arrange the pictures and direct a toy or a grown-up. It is a pretend plan with no single correct order; try a real familiar phrase later if a natural moment comes.', zh: '一起选几个熟悉动作，让孩子排图片、指挥玩具或家人。这是没有唯一顺序的想象计划；之后遇到自然生活时机，再试一句熟悉的英语。' }),
    ] },
  ],
}
