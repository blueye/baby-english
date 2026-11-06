import { useEffect, useRef, useState } from 'react'
import { useTranslation } from '@/stores/languageStore'
import { shuffleArray } from '@/utils/array'
import { gameObservation, packIsCorrect, sequenceIsCorrect, sortIsCorrect } from '@/utils/adventureGames'
import { AdventureGameStep, AdventurePackStep, AdventureResponse, AdventureSequenceStep, AdventureSortStep, AdventureWord } from '@/types/adventure'
import { say } from '@/data/adventureContent'
import AdventureArt from './AdventureArt'
import AdventureIcon from './AdventureIcon'
import { Cue, useNarration } from './AdventureAudio'

export type Complete = (result: Omit<AdventureResponse, 'stepId' | 'kind'>) => void

export function useGame(guided = false) {
  const audio = useNarration()
  const [modeled, setModeled] = useState(guided)
  const [mistakes, setMistakes] = useState(0)
  const [done, setDone] = useState(false)
  const [feedback, setFeedback] = useState<'correct' | 'again' | null>(null)
  const check = (correct: boolean) => {
    if (done) return
    setFeedback(correct ? 'correct' : 'again')
    if (correct) {
      setDone(true)
      void audio.speak(say('game-done'))
    } else {
      setMistakes(value => value + 1)
      void audio.speak(say('listen-again'))
    }
  }
  return { audio, modeled, setModeled, mistakes, done, feedback, setFeedback, check }
}

type Game = ReturnType<typeof useGame>

export function GameFooter({ game, check, complete, ready, help, reset, sequence, autoCheck = false }: { game: Game; check: () => void; complete: Complete; ready: boolean; help: () => void; reset: () => void; sequence?: string[]; autoCheck?: boolean }) {
  const { language } = useTranslation()
  return (
    <>
      <div className="adventure-feedback" role="status">{game.feedback === 'correct' ? (language === 'zh' ? '准备好啦，小熊收到你的帮助！' : 'Ready! You helped Little Bear!') : game.feedback === 'again' ? (autoCheck ? (language === 'zh' ? '这位还不是要找的，再听听要找谁。' : 'That is another friend. Listen again to find who we need.') : (language === 'zh' ? '看看有没有漏掉或多放的，还可以改一改。' : 'Have another look. You can change your answer.')) : ''}</div>
      <div className="adventure-controls">
        {!game.done && <>
          <button className="adventure-secondary" onClick={help}><AdventureIcon name="help" />{language === 'zh' ? '看看示范' : 'Show me how'}</button>
          <button className="adventure-secondary" onClick={reset}>{autoCheck ? (language === 'zh' ? '重新找一找' : 'Start searching again') : (language === 'zh' ? '重新摆一摆' : 'Start arranging again')}</button>
          {!autoCheck && <button className="adventure-primary" disabled={!ready} onClick={check}>{language === 'zh' ? '摆好啦，检查一下' : 'Ready! Let’s check'}</button>}
        </>}
        {game.done && <button className="adventure-primary" onClick={() => complete({ skill: 'understanding', observation: gameObservation(false, game.modeled, game.mistakes), mistakes: game.mistakes, modeled: game.modeled, ...(sequence ? { sequence } : {}) })}>{language === 'zh' ? '继续故事 →' : 'Keep playing →'}</button>}
      </div>
    </>
  )
}

function Pack({ step, complete }: { step: AdventurePackStep; complete: Complete }) {
  const game = useGame(step.guided)
  const { language } = useTranslation()
  const [items, setItems] = useState<string[]>(step.initial ?? [])
  const capacity = Math.max(6, step.requests.reduce((total, item) => total + item.count, 0) + 2)
  const add = (word: AdventureWord) => {
    if (game.done || items.length >= capacity) return
    setItems(previous => previous.length >= capacity ? previous : [...previous, word.id])
    game.setFeedback(null)
    void game.audio.speak(word.speech)
  }
  return (
    <>
      <Cue speech={step.cue} audio={game.audio} />
      {game.modeled && <div className="adventure-game-example" aria-label={language === 'zh' ? '装篮清单示范' : 'Packing list model'}>
        <strong>{language === 'zh' ? '照着这张小清单' : 'A little list to follow'}</strong>
        <div className="adventure-recipe">{step.requests.map(request => <div key={request.word.id} className="adventure-recipe-item">{Array.from({ length: request.count }, (_, index) => <img key={index} src={request.word.image} alt={request.word.name[language]} />)}</div>)}</div>
      </div>}
      <div className="adventure-game-bank" style={{ gridTemplateColumns: `repeat(${step.options.length}, minmax(0, 1fr))` }}>
        {step.options.map(word => <button className="adventure-game-card" key={word.id} data-pack={word.id} aria-label={`${language === 'zh' ? '装入' : 'Add'} ${word.name[language]}`} disabled={game.done || items.length >= capacity} onClick={() => add(word)}><img src={word.image} alt="" /><span aria-hidden="true">＋</span></button>)}
      </div>
      <div className={`adventure-basket-board ${game.done ? 'is-complete' : ''}`} aria-label={language === 'zh' ? '我的篮子' : 'My basket'}>
        <div className="adventure-basket-heading"><AdventureIcon name="choose" /> {language === 'zh' ? '我的篮子' : 'My basket'} <span>{items.length}</span></div>
        <div className="adventure-basket-items">
          {!items.length && <p>{language === 'zh' ? '点上面的物品，装进来吧。' : 'Tap a picture above to put it here.'}</p>}
          {items.map((id, index) => {
            const word = step.options.find(option => option.id === id)!
            return <button key={`${id}-${index}`} className="adventure-packed-item" data-remove={index} disabled={game.done} aria-label={`${language === 'zh' ? '取回' : 'Take out'} ${word.name[language]}`} onClick={() => { setItems(previous => previous.filter((_, position) => position !== index)); game.setFeedback(null) }}><img src={word.image} alt="" /><span aria-hidden="true">−</span></button>
          })}
        </div>
      </div>
      <GameFooter game={game} ready={items.length > 0} check={() => game.check(packIsCorrect(step.requests, items))} complete={complete} help={() => { game.setModeled(true); void game.audio.speak(say('look-list')) }} reset={() => { setItems([]); game.setFeedback(null) }} />
    </>
  )
}

function Sort({ step, complete }: { step: AdventureSortStep; complete: Complete }) {
  const game = useGame(step.guided)
  const { language } = useTranslation()
  const [items] = useState(() => shuffleArray(step.items))
  const [placements, setPlacements] = useState<Record<string, string>>({})
  const [selected, setSelected] = useState<string>()
  const place = (id: string | undefined, group: string) => {
    const item = step.items.find(entry => entry.id === id)
    if (!item || game.done || !step.groups.some(entry => entry.id === group)) return
    setPlacements(previous => ({ ...previous, [item.id]: group }))
    setSelected(undefined)
    game.setFeedback(null)
    void game.audio.speak(item.word.speech)
  }
  const pick = (id: string) => {
    if (game.done) return
    setSelected(id)
    void game.audio.speak(step.items.find(item => item.id === id)!.word.speech)
  }
  return (
    <>
      <Cue speech={step.cue} audio={game.audio} />
      {game.modeled && <div className="adventure-game-example"><strong>{language === 'zh' ? '看看它们各自的家' : 'See where each picture belongs'}</strong><div className="adventure-sort-example">{step.groups.map(group => <div key={group.id}><img src={group.image} alt="" /><span>←</span>{step.items.filter(item => item.group === group.id).map(item => <img key={item.id} src={item.word.image} alt={item.word.name[language]} />)}</div>)}</div></div>}
      <div className="adventure-game-bank adventure-sort-bank">
        {items.filter(item => !placements[item.id]).map(item => <button className={`adventure-game-card ${selected === item.id ? 'is-selected' : ''}`} key={item.id} data-sort-item={item.id} draggable={!game.done} onDragStart={event => { event.dataTransfer.setData('text/plain', item.id); setSelected(item.id) }} aria-label={item.word.name[language]} aria-pressed={selected === item.id} onClick={() => pick(item.id)}><img src={item.word.image} alt="" /></button>)}
        {Object.keys(placements).length === items.length && <p className="adventure-bank-empty">{language === 'zh' ? '都找到位置了，可以检查，也可以挪一挪。' : 'Every picture has a place. Check it or move one again.'}</p>}
      </div>
      <div className="adventure-sort-bins">
        {step.groups.map(group => <div key={group.id} className={`adventure-sort-bin ${selected ? 'is-ready' : ''}`} onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); place(event.dataTransfer.getData('text/plain'), group.id) }}>
          <button className="adventure-sort-target" data-group={group.id} disabled={game.done} onClick={() => selected ? place(selected, group.id) : void game.audio.speak(group.speech)}><img src={group.image} alt="" /><span>{group.name[language]}</span><span aria-hidden="true">＋</span></button>
          <div className="adventure-sorted-items">{items.filter(item => placements[item.id] === group.id).map(item => <button key={item.id} className="adventure-sorted-item" data-placed={item.id} draggable={!game.done} disabled={game.done} onDragStart={event => event.dataTransfer.setData('text/plain', item.id)} aria-label={`${language === 'zh' ? '取回' : 'Take back'} ${item.word.name[language]}`} onClick={() => { setPlacements(previous => { const next = { ...previous }; delete next[item.id]; return next }); setSelected(item.id); game.setFeedback(null) }}><img src={item.word.image} alt="" /></button>)}</div>
        </div>)}
      </div>
      <GameFooter game={game} ready={Object.keys(placements).length === items.length} check={() => game.check(sortIsCorrect(step.items, placements))} complete={complete} help={() => { game.setModeled(true); void game.audio.speak(say('look-list')) }} reset={() => { setPlacements({}); setSelected(undefined); game.setFeedback(null) }} />
    </>
  )
}

function Sequence({ step, complete }: { step: AdventureSequenceStep; complete: Complete }) {
  const game = useGame(step.guided)
  const { language } = useTranslation()
  const [options] = useState(() => shuffleArray(step.options))
  const [answer, setAnswer] = useState<string[]>([])
  const [active, setActive] = useState<AdventureWord>()
  const [performing, setPerforming] = useState(false)
  const [performed, setPerformed] = useState(false)
  const performance = useRef(0)
  useEffect(() => () => { performance.current++ }, [])
  const create = step.mode === 'create'
  const speechFor = (word: AdventureWord) => step.commands?.[word.id] ?? word.speech
  const perform = async (ids: string[]) => {
    const current = ++performance.current
    setPerforming(true)
    for (const id of ids) {
      if (performance.current !== current) return
      const word = step.options.find(item => item.id === id)!
      setActive(word)
      const okay = await game.audio.speak(speechFor(word))
      if (!okay) break
    }
    if (performance.current === current) {
      setPerforming(false)
      setPerformed(true)
    }
  }
  const pick = (word: AdventureWord) => {
    if (game.done || performing || answer.length >= step.order.length || (step.mode === 'story' && answer.includes(word.id))) return
    setAnswer(previous => previous.length >= step.order.length || (step.mode === 'story' && previous.includes(word.id)) ? previous : [...previous, word.id])
    setActive(word)
    setPerformed(false)
    game.setFeedback(null)
    void game.audio.speak(speechFor(word))
  }
  const reset = () => { performance.current++; game.audio.cancel(); setPerforming(false); setAnswer([]); setActive(undefined); setPerformed(false); game.setFeedback(null) }
  return (
    <>
      <Cue speech={step.cue} audio={game.audio} disabled={performing} />
      {game.modeled && <div className="adventure-game-example"><strong>{language === 'zh' ? (create ? '这是一种玩法，你可以换个顺序' : '和小熊一起按这个顺序试试') : (create ? 'One example; your order can be different' : 'Try this order with Little Bear')}</strong><div className="adventure-sequence-example">{step.order.map((id, index) => <div key={index}><span>{index + 1}</span><img src={step.options.find(word => word.id === id)!.image} alt={step.options.find(word => word.id === id)!.name[language]} /></div>)}</div></div>}
      <div className="adventure-performance" aria-live="polite">{step.mode === 'story' && active ? <img src={active.image} alt={active.name[language]} /> : <AdventureArt scene={step.mode === 'story' || step.scene === 'daily' || step.scene === 'park' || step.scene === 'shapes' ? step.scene : 'move'} item={active} celebrate={game.done} />}</div>
      <div className="adventure-sequence-slots" style={{ gridTemplateColumns: `repeat(${step.order.length}, minmax(0, 1fr))` }} aria-label={language === 'zh' ? '我排的顺序' : 'My order'}>
        {step.order.map((_, index) => {
          const word = step.options.find(item => item.id === answer[index])
          return <button key={index} className={`adventure-sequence-slot ${word ? 'is-filled' : ''}`} data-slot={index} disabled={!word || game.done || performing} aria-label={word ? `${language === 'zh' ? '取回第' : 'Take back position'} ${index + 1}` : `${language === 'zh' ? '第' : 'Position'} ${index + 1}`} onClick={() => { setAnswer(previous => previous.filter((_, position) => position !== index)); setPerformed(false); game.setFeedback(null) }}><span>{index + 1}</span>{word ? <img src={word.image} alt={word.name[language]} /> : <span aria-hidden="true">＋</span>}</button>
        })}
      </div>
      <div className="adventure-game-bank" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map(word => <button key={word.id} data-sequence={word.id} className="adventure-game-card" disabled={game.done || performing || answer.length >= step.order.length || (step.mode === 'story' && answer.includes(word.id))} aria-label={word.name[language]} onClick={() => pick(word)}><img src={word.image} alt="" /></button>)}
      </div>
      {answer.length > 0 && <div className="adventure-controls"><button className="adventure-secondary" disabled={performing} onClick={() => void perform(answer)}><AdventureIcon name="sound" />{language === 'zh' ? (create ? '让小熊照着做' : '听听我排的顺序') : (create ? 'Let Little Bear follow me' : 'Hear my order')}</button></div>}
      {create ? <><div className="adventure-feedback" role="status">{performed ? (language === 'zh' ? '这是你编的游戏！家人也可以跟着做。' : 'Your very own game! Your family can follow you too.') : (language === 'zh' ? '每种顺序都可以，动作也可以重复。' : 'Every order is welcome. Moves can repeat.')}</div><div className="adventure-controls"><button className="adventure-secondary" disabled={performing} onClick={reset}>{language === 'zh' ? '换一种玩法' : 'Try another routine'}</button><button className="adventure-primary" disabled={answer.length !== step.order.length || !performed || performing} onClick={() => complete({ observation: 'participated', sequence: answer })}>{language === 'zh' ? '我的游戏编好啦 →' : 'My game is ready →'}</button></div></> : <GameFooter game={game} ready={answer.length === step.order.length && !performing} check={() => game.check(sequenceIsCorrect(step.order, answer))} complete={complete} help={() => { game.setModeled(true); void perform(step.order) }} reset={reset} sequence={answer} />}
    </>
  )
}

export default function AdventureGames({ step, complete }: { step: AdventureGameStep; complete: Complete }) {
  if (step.kind === 'pack') return <Pack step={step} complete={complete} />
  if (step.kind === 'sort') return <Sort step={step} complete={complete} />
  return <Sequence step={step} complete={complete} />
}
