import { useState } from 'react'
import { useTranslation } from '@/stores/languageStore'
import { AdventureServeStep } from '@/types/adventure'
import { packIsCorrect } from '@/utils/adventureGames'
import { Cue } from './AdventureAudio'
import { Complete, GameFooter, useGame } from './AdventureGames'
import AdventureIcon from './AdventureIcon'
import AdventureKitchenArt from './AdventureKitchenArt'

export default function AdventureServe({ step, complete }: { step: AdventureServeStep; complete: Complete }) {
  const { language } = useTranslation()
  const game = useGame(step.guided)
  const [meal, setMeal] = useState<string[]>(step.initial ?? [])
  const free = !step.requests
  const capacity = free ? step.options.length : Math.max(4, step.requests!.reduce((total, request) => total + request.count, 0) + 2)
  const words = meal.map(id => step.options.find(word => word.id === id)!)
  const add = (id: string) => {
    if (game.done || meal.length >= capacity || (free && meal.includes(id))) return
    setMeal(previous => previous.length >= capacity || (free && previous.includes(id)) ? previous : [...previous, id])
    game.setFeedback(null)
    void game.audio.speak(step.options.find(word => word.id === id)!.speech)
  }
  const reset = () => { setMeal([]); game.setFeedback(null) }
  const guestName = step.guest === 'puppy' ? { en: 'Puppy’s tray', zh: '小狗的餐盘' } : step.guest === 'cat' ? { en: 'Cat’s tray', zh: '小猫的餐盘' } : { en: free ? 'My breakfast order' : 'Little Bear’s tray', zh: free ? '我点的早餐' : '小熊的餐盘' }
  return <>
    <Cue speech={step.cue} audio={game.audio} />
    {game.modeled && step.requests && <div className="adventure-game-example" aria-label={language === 'zh' ? '早餐点单示范' : 'Breakfast order model'}>
      <strong>{language === 'zh' ? '看看朋友这次点了哪几份' : 'These are the servings our friend asked for'}</strong>
      <div className="adventure-recipe">{step.requests.map(request => <div className="adventure-recipe-item" key={request.word.id}>{Array.from({ length: request.count }, (_, index) => <img key={index} src={request.word.image} alt={request.word.name[language]} />)}</div>)}</div>
    </div>}
    <div className="adventure-kitchen-stage"><AdventureKitchenArt meal={words} guest={step.guest} celebrate={game.done} /></div>
    <div className="adventure-game-bank adventure-menu" style={{ gridTemplateColumns: `repeat(${step.options.length}, minmax(0, 1fr))` }}>
      {step.options.map(word => <button key={word.id} data-serve={word.id} className={`adventure-game-card ${free && meal.includes(word.id) ? 'is-selected' : ''}`} aria-label={`${language === 'zh' ? '放一份' : 'Add'} ${word.name[language]}`} aria-pressed={meal.includes(word.id)} disabled={game.done || meal.length >= capacity || (free && meal.includes(word.id))} onClick={() => add(word.id)}><img src={word.image} alt="" /><span aria-hidden="true">{free && meal.includes(word.id) ? '✓' : '＋'}</span></button>)}
    </div>
    <div className={`adventure-meal-board ${game.done ? 'is-complete' : ''}`} aria-label={guestName[language]}>
      <div className="adventure-meal-heading"><AdventureIcon name="serve" />{guestName[language]}<span>{meal.length}</span></div>
      <div className="adventure-meal-items">
        {!words.length && <p>{language === 'zh' ? '点上面的图片，把餐点放进来。' : 'Tap a picture above to add a serving.'}</p>}
        {words.map((word, index) => <button key={`${word.id}-${index}`} data-unserve={index} className="adventure-packed-item" disabled={game.done} aria-label={`${language === 'zh' ? '取回' : 'Take back'} ${word.name[language]}`} onClick={() => { setMeal(previous => previous.filter((_, position) => position !== index)); game.setFeedback(null) }}><img src={word.image} alt="" /><span aria-hidden="true">−</span></button>)}
      </div>
    </div>
    {free ? <>
      <div className="adventure-feedback" role="status">{language === 'zh' ? '这是你的点单，每一种组合都可以。' : 'This is your order. Every combination is welcome.'}</div>
      <div className="adventure-controls"><button className="adventure-secondary" onClick={reset}>{language === 'zh' ? '重新点一份' : 'Choose another order'}</button><button className="adventure-primary" disabled={!meal.length} onClick={() => complete({ observation: 'participated', meal })}>{language === 'zh' ? '我点好餐啦 →' : 'My order is ready →'}</button></div>
    </> : <GameFooter game={game} ready={meal.length > 0} check={() => game.check(packIsCorrect(step.requests!, meal))} complete={result => complete({ ...result, meal })} help={() => { game.setModeled(true); void game.audio.speak(step.cue) }} reset={reset} />}
  </>
}
