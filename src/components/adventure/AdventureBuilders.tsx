import { useState } from 'react'
import { useTranslation } from '@/stores/languageStore'
import { AdventureBuildStep, AdventureLocateStep } from '@/types/adventure'
import { Cue } from './AdventureAudio'
import { Complete, GameFooter, useGame } from './AdventureGames'
import AdventureWorldArt from './AdventureWorldArt'

export function AdventureBuildPicture({ step, placements, selected, onPlace, done = false }: { step: AdventureBuildStep; placements: Record<string, string>; selected?: string; onPlace?: (id: string) => void; done?: boolean }) {
  const { language } = useTranslation()
  return <div className="adventure-build-board" data-build-scene={step.scene}>
    <svg viewBox="0 0 600 400" aria-hidden="true">
      <rect width="600" height="400" rx="27" fill={step.scene === 'family' ? '#e8e4d7' : '#edf0df'} />
      {step.scene === 'family' ? <><rect x="17" y="16" width="566" height="368" rx="20" fill="#d8b88b" stroke="#b69b73" strokeWidth="6" /><rect x="33" y="32" width="534" height="336" rx="13" fill="#f8f0dc" /></> : step.scene === 'birthday' ? <><rect width="600" height="400" rx="27" fill="#f4e9d6" /><path d="M0 44Q300 133 600 44" stroke="#b7b48d" strokeWidth="4" fill="none" />{[44, 150, 256, 362, 468].map((x, i) => <path key={x} d={`M${x} ${63 + (2 - Math.abs(2 - i)) * 12}l25 35 25-29Z`} fill={['#dca08c', '#e2c582', '#a7c09a'][i % 3]} />)}<path d="M26 331H574V400H26Z" fill="#d6b88f" /><path d="M17 330H583" stroke="#b39670" strokeWidth="12" strokeLinecap="round" /></> : <><circle cx="527" cy="52" r="28" fill="#edd083" /><path d="M0 347Q145 295 300 344Q451 306 600 344V400H0Z" fill="#bed0a9" /><path d="M59 88q33-29 61-2 37-29 60 3" stroke="#fff9e8" strokeWidth="17" fill="none" strokeLinecap="round" /></>}
    </svg>
    {step.slots.map((slot, index) => {
      const word = step.options.find(option => option.id === placements[slot.id])
      const style = { left: `${slot.x}%`, top: `${slot.y}%`, width: `${slot.width}%`, height: `${slot.height}%` }
      const children = <>{word ? <img src={word.image} alt={word.name[language]} data-built-word={word.id} /> : <span aria-hidden="true">＋</span>}{onPlace && <small aria-hidden="true">{index + 1}</small>}</>
      return onPlace ? <button key={slot.id} data-build-space={slot.id} className={`adventure-build-space ${word ? 'is-filled' : ''} ${selected ? 'is-ready' : ''}`} style={style} disabled={done} aria-label={`${language === 'zh' ? '图片位置' : 'Picture space'} ${index + 1}${word ? `: ${word.name[language]}` : ''}`} onClick={() => onPlace(slot.id)}>{children}</button> : <div key={slot.id} className={`adventure-build-space is-readonly ${word ? 'is-filled' : ''}`} style={style}>{children}</div>
    })}
  </div>
}

function Locate({ step, complete }: { step: AdventureLocateStep; complete: Complete }) {
  const { language } = useTranslation()
  const game = useGame(step.guided)
  const [selected, setSelected] = useState<string>()
  const free = !step.target
  return <>
    <Cue speech={step.cue} audio={game.audio} />
    {game.modeled && step.target && <div className="adventure-game-example"><strong>{language === 'zh' ? '看清这个藏身处，再一起试试' : 'Look at this hiding place, then try it together'}</strong><img className="adventure-location-model" src={step.options.find(word => word.id === step.target)!.image} alt={step.options.find(word => word.id === step.target)!.name[language]} /></div>}
    <div className="adventure-location-stage"><AdventureWorldArt scene="positions" item={step.options.find(word => word.id === selected)} celebrate={game.done} /></div>
    <div className="adventure-game-bank adventure-location-options" style={{ gridTemplateColumns: `repeat(${step.options.length}, minmax(0, 1fr))` }}>
      {step.options.map(word => <button key={word.id} data-location-choice={word.id} aria-label={word.name[language]} aria-pressed={selected === word.id} disabled={game.done} className={`adventure-game-card ${selected === word.id ? 'is-selected' : ''}`} onClick={() => { setSelected(word.id); game.setFeedback(null); void game.audio.speak(step.replies[word.id]) }}><img src={word.image} alt="" />{selected === word.id && <span aria-hidden="true">✓</span>}</button>)}
    </div>
    {free ? <><div className="adventure-feedback" role="status">{selected ? step.replies[selected].text.en : (language === 'zh' ? '秘密位置由你决定。' : 'You decide the secret place.')}</div><div className="adventure-controls"><button className="adventure-primary" disabled={!selected} onClick={() => complete({ observation: 'participated', selected })}>{language === 'zh' ? '我藏好啦 →' : 'My hiding place is ready →'}</button></div></> : <GameFooter game={game} ready={!!selected} check={() => game.check(selected === step.target)} complete={result => complete({ ...result, selected })} help={() => { game.setModeled(true); void game.audio.speak(step.cue) }} reset={() => { setSelected(undefined); game.setFeedback(null) }} />}
  </>
}

function Build({ step, complete }: { step: AdventureBuildStep; complete: Complete }) {
  const { language } = useTranslation()
  const game = useGame(step.guided)
  const [selected, setSelected] = useState<string>()
  const [placements, setPlacements] = useState<Record<string, string>>({})
  const free = !step.target
  const place = (id: string) => {
    if (game.done) return
    if (selected) {
      setPlacements(previous => ({ ...previous, [id]: selected }))
      void game.audio.speak(step.options.find(word => word.id === selected)!.speech)
      setSelected(undefined)
    } else {
      setPlacements(previous => { const next = { ...previous }; delete next[id]; return next })
    }
    game.setFeedback(null)
  }
  const reset = () => { setPlacements({}); setSelected(undefined); game.setFeedback(null) }
  const correct = () => Object.keys(placements).length === Object.keys(step.target!).length && Object.entries(step.target!).every(([id, word]) => placements[id] === word)
  return <>
    <Cue speech={step.cue} audio={game.audio} />
    {game.modeled && step.target && <div className="adventure-game-example"><strong>{language === 'zh' ? '和小熊一起看看图画计划' : 'Look at the picture plan with Little Bear'}</strong><AdventureBuildPicture step={step} placements={step.target} /></div>}
    <div className="adventure-game-bank adventure-build-options" style={{ gridTemplateColumns: `repeat(${step.options.length}, minmax(0, 1fr))` }}>
      {step.options.map(word => <button key={word.id} data-build-word={word.id} aria-label={word.name[language]} aria-pressed={selected === word.id} disabled={game.done} className={`adventure-game-card ${selected === word.id ? 'is-selected' : ''}`} onClick={() => { setSelected(word.id); game.setFeedback(null); void game.audio.speak(word.speech) }}><img src={word.image} alt="" />{selected === word.id && <span aria-hidden="true">✓</span>}</button>)}
    </div>
    <AdventureBuildPicture step={step} placements={placements} selected={selected} onPlace={place} done={game.done} />
    {step.slots.some(slot => slot.id === 'window') && <div className="adventure-build-parts" aria-label={language === 'zh' ? '用大按钮选择小屋的位置' : 'Large buttons for our house picture'}>{step.slots.map((slot, index) => {
      const word = step.options.find(item => item.id === placements[slot.id])
      const label = ({ roof: { en: 'Top', zh: '屋顶' }, wall: { en: 'Middle', zh: '屋身' }, window: { en: 'Little window', zh: '小窗' } })[slot.id as 'roof' | 'wall' | 'window']
      return <button key={slot.id} data-build-target={slot.id} disabled={game.done} onClick={() => place(slot.id)} aria-label={`${language === 'zh' ? '图片位置' : 'Picture space'} ${index + 1}`}><span>{index + 1}</span>{word ? <img src={word.image} alt="" /> : <span aria-hidden="true">＋</span>}<strong>{label[language]}</strong></button>
    })}</div>}
    <p className="adventure-game-hint" role="status">{selected ? (language === 'zh' ? '选好啦，点一个位置放进去；也可以换张图片。' : 'Now tap a space. You can also choose a different picture.') : (language === 'zh' ? '先选一张图片，再点位置；直接点已放好的图片可以取回。' : 'Choose a picture, then a space. Tap a placed picture to take it back.')}</p>
    {free ? <><div className="adventure-controls"><button className="adventure-secondary" onClick={reset}>{language === 'zh' ? '换个样子再做做' : 'Make another picture'}</button><button className="adventure-primary" disabled={!Object.keys(placements).length} onClick={() => complete({ observation: 'participated', placements })}>{language === 'zh' ? '我的作品准备好啦 →' : 'My picture is ready →'}</button></div></> : <GameFooter game={game} ready={Object.keys(placements).length === Object.keys(step.target!).length} check={() => game.check(correct())} complete={result => complete({ ...result, placements })} help={() => { game.setModeled(true); void game.audio.speak(step.cue) }} reset={reset} />}
  </>
}

export default function AdventureBuilders({ step, complete }: { step: AdventureLocateStep | AdventureBuildStep; complete: Complete }) {
  return step.kind === 'locate' ? <Locate step={step} complete={complete} /> : <Build step={step} complete={complete} />
}
