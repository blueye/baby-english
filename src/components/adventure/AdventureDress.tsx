import { useState } from 'react'
import { useTranslation } from '@/stores/languageStore'
import { AdventureDressStep } from '@/types/adventure'
import { outfitIsCorrect } from '@/utils/adventureGames'
import { Cue } from './AdventureAudio'
import AdventureDailyArt from './AdventureDailyArt'
import { Complete, GameFooter, useGame } from './AdventureGames'

export default function AdventureDress({ step, complete }: { step: AdventureDressStep; complete: Complete }) {
  const { language } = useTranslation()
  const game = useGame(step.guided)
  const [outfit, setOutfit] = useState<string[]>(step.initial ?? [])
  const free = !step.target
  const toggle = (id: string) => {
    if (game.done) return
    setOutfit(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])
    game.setFeedback(null)
    void game.audio.speak(step.options.find(word => word.id === id)!.speech)
  }
  const reset = () => { setOutfit([]); game.setFeedback(null) }
  return <>
    <Cue speech={step.cue} audio={game.audio} />
    {game.modeled && step.target && <div className="adventure-game-example" aria-label={language === 'zh' ? '穿戴清单示范' : 'Outfit request model'}>
      <strong>{language === 'zh' ? '看看小熊这次想要哪几样' : 'These are the things Little Bear asked for'}</strong>
      <div className="adventure-recipe">{step.target.map(id => {
        const word = step.options.find(item => item.id === id)!
        return <img key={id} src={word.image} alt={word.name[language]} />
      })}</div>
    </div>}
    <div className="adventure-dress-stage" aria-label={language === 'zh' ? '小熊现在的穿戴' : 'Little Bear’s current outfit'}>
      <AdventureDailyArt scene="wardrobe" outfit={outfit} celebrate={game.done} />
    </div>
    <div className="adventure-game-bank adventure-dress-options" style={{ gridTemplateColumns: `repeat(${step.options.length}, minmax(0, 1fr))` }}>
      {step.options.map(word => <button key={word.id} data-dress={word.id} className={`adventure-game-card ${outfit.includes(word.id) ? 'is-selected' : ''} ${game.modeled && step.target?.includes(word.id) ? 'is-hinted' : ''}`} disabled={game.done} aria-label={word.name[language]} aria-pressed={outfit.includes(word.id)} onClick={() => toggle(word.id)}>
        <img src={word.image} alt="" /><span aria-hidden="true">{outfit.includes(word.id) ? '✓' : '＋'}</span>
      </button>)}
    </div>
    {free ? <>
      <div className="adventure-feedback" role="status">{language === 'zh' ? '这是你的小熊穿搭，每一种搭配都可以。' : 'Your Little Bear, your outfit. Every combination is welcome.'}</div>
      <div className="adventure-controls">
        <button className="adventure-secondary" onClick={reset}>{language === 'zh' ? '重新搭配' : 'Try another outfit'}</button>
        <button className="adventure-primary" disabled={!outfit.length} onClick={() => complete({ observation: 'participated', outfit })}>{language === 'zh' ? '我的穿搭准备好啦 →' : 'My outfit is ready →'}</button>
      </div>
    </> : <GameFooter game={game} ready={outfit.length > 0} check={() => game.check(outfitIsCorrect(step.target!, outfit))} complete={result => complete({ ...result, outfit })} help={() => { game.setModeled(true); void game.audio.speak(step.cue) }} reset={reset} />}
  </>
}
