import { useState } from 'react'
import { useTranslation } from '@/stores/languageStore'
import { shuffleArray } from '@/utils/array'
import { AdventureMissingStep, AdventureNewGameStep, AdventurePaintStep, AdventureSearchStep } from '@/types/adventure'
import { say } from '@/data/adventureContent'
import { Cue } from './AdventureAudio'
import { Complete, GameFooter, useGame } from './AdventureGames'
import AdventureIcon from './AdventureIcon'
import AdventureNewArt, { AdventureSearchPicture } from './AdventureNewArt'

const missingCue = say('t-missing')

function PaintPicture({ object, fill }: { object: AdventurePaintStep['object']; fill: string }) {
  return <svg viewBox="0 0 300 220" aria-hidden="true">
    <ellipse cx="150" cy="199" rx="92" ry="9" fill="#e5e9d6" />
    {object === 'balloon' && <>
      <path d="M149 154Q174 173 152 188Q138 198 151 209" stroke="#a9b5a2" strokeWidth="3" fill="none" />
      <path d="m141 154 9-13 9 13Z" fill={fill} stroke="#879580" strokeWidth="3" />
      <ellipse cx="150" cy="89" rx="58" ry="68" fill={fill} stroke="#879580" strokeWidth="3" />
      <ellipse cx="129" cy="64" rx="13" ry="23" fill="#fffdf2" opacity=".5" transform="rotate(25 129 64)" />
    </>}
    {object === 'car' && <>
      <path d="M55 127 81 118 105 74H184L214 120 244 130V170H55Z" fill={fill} stroke="#879580" strokeWidth="3" strokeLinejoin="round" />
      <path d="m114 86-18 34h45V86Zm40 0v34h45l-23-34Z" fill="#f3f2df" stroke="#879580" strokeWidth="2" />
      <rect x="204" y="137" width="31" height="10" rx="4" fill="#fff1bd" /><path d="M65 138H80M160 135H173" stroke="#fbf4df" strokeWidth="5" strokeLinecap="round" />
      {[95, 204].map(x => <g key={x}><circle cx={x} cy="173" r="22" fill="#647665" /><circle cx={x} cy="173" r="11" fill="#dedcc4" /></g>)}
    </>}
    {object === 'flower' && <>
      <path d="M150 111V197" stroke="#86a575" strokeWidth="8" strokeLinecap="round" />
      <path d="M149 180Q104 176 110 148Q144 145 149 180ZM154 164Q157 131 188 134Q192 164 154 164Z" fill="#a3bd87" stroke="#7e9e6d" strokeWidth="2" />
      {[0, 60, 120, 180, 240, 300].map(angle => <ellipse key={angle} cx="150" cy="57" rx="24" ry="36" transform={`rotate(${angle} 150 93)`} fill={fill} stroke="#879580" strokeWidth="2" />)}
      <circle cx="150" cy="93" r="23" fill="#f8dc91" stroke="#c8ab68" strokeWidth="2" /><circle cx="143" cy="89" r="2.5" fill="#8a794e" /><circle cx="158" cy="89" r="2.5" fill="#8a794e" /><path d="M145 100Q150 105 155 100" stroke="#8a794e" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>}
  </svg>
}

function Paint({ step, complete }: { step: AdventurePaintStep; complete: Complete }) {
  const game = useGame(step.guided)
  const { language } = useTranslation()
  const [selected, setSelected] = useState<string>()
  const [applied, setApplied] = useState<string>()
  const painted = step.colors.find(color => color.word.id === applied)
  const free = !step.target
  const ready = !!painted && selected === applied
  const reset = () => { setSelected(undefined); setApplied(undefined); game.setFeedback(null) }
  return <>
    <Cue speech={step.cue} audio={game.audio} />
    {game.modeled && step.target && <div className="adventure-game-example"><strong>{language === 'zh' ? '选这个颜色，再点大图片试试' : 'Choose this paint, then tap the big picture'}</strong><img className="adventure-paint-model" src={`/images/colors/item-${step.object}-${step.target}.svg`} alt={step.colors.find(color => color.word.id === step.target)!.word.name[language]} /></div>}
    <div className="adventure-paint-palette" aria-label={language === 'zh' ? '选一种颜料' : 'Choose a paint'}>
      {step.colors.map(color => <button key={color.word.id} data-paint-color={color.word.id} className={`adventure-paint-pot ${game.modeled && step.target === color.word.id ? 'is-hinted' : ''}`} aria-label={color.word.name[language]} aria-pressed={selected === color.word.id} disabled={game.done} onClick={() => { setSelected(color.word.id); game.setFeedback(null); void game.audio.speak(color.word.speech) }}>
        <svg viewBox="0 0 80 75" aria-hidden="true"><path d="M14 22H66L60 65Q40 74 20 65Z" fill={color.hex} stroke="#a49b7d" strokeWidth="2" /><ellipse cx="40" cy="22" rx="26" ry="9" fill={color.hex} stroke="#a49b7d" strokeWidth="2" /><path d="M25 36V53" stroke="#fff9eb" strokeWidth="5" strokeLinecap="round" opacity=".5" /></svg>
        <span aria-hidden="true">{selected === color.word.id ? '✓' : '＋'}</span>
      </button>)}
    </div>
    <button className={`adventure-paint-canvas ${applied ? 'is-painted' : ''}`} data-paint-canvas aria-label={language === 'zh' ? '点图片涂上选好的颜色' : 'Tap the picture to apply your paint'} disabled={!selected || game.done} onClick={() => {
      if (!selected) return
      setApplied(selected)
      game.setFeedback(null)
      void game.audio.speak(step.colors.find(color => color.word.id === selected)!.reply)
    }}><PaintPicture object={step.object} fill={painted?.hex ?? '#f7f3e7'} /><span>{!selected ? (language === 'zh' ? '① 先选一种颜料' : '① Choose a paint first') : selected !== applied ? (language === 'zh' ? '② 点我涂上颜色' : '② Tap me to paint') : (language === 'zh' ? '还可以换个颜色涂一涂' : 'You can try another color')}</span></button>
    {free ? <>
      <div className="adventure-feedback" role="status">{painted ? painted.reply.text.en : (language === 'zh' ? '这是你的作品，每种颜色都可以。' : 'Your picture, your colors. Every choice is welcome.')}</div>
      <div className="adventure-controls"><button className="adventure-secondary" onClick={reset}>{language === 'zh' ? '重新涂一涂' : 'Paint again'}</button><button className="adventure-primary" disabled={!ready} onClick={() => complete({ observation: 'participated', selected: applied })}>{language === 'zh' ? '我的作品画好啦 →' : 'My picture is ready →'}</button></div>
    </> : <GameFooter game={game} ready={ready} check={() => game.check(applied === step.target)} complete={result => complete({ ...result, selected: applied })} help={() => { game.setModeled(true); void game.audio.speak(step.cue) }} reset={reset} />}
  </>
}

function Search({ step, complete }: { step: AdventureSearchStep; complete: Complete }) {
  const game = useGame(step.guided)
  const { language } = useTranslation()
  const [found, setFound] = useState<string[]>([])
  const pick = (id: string) => {
    if (game.done || found.includes(id)) return
    if (!step.targets.includes(id)) {
      game.check(false)
      return
    }
    const next = [...found, id]
    setFound(next)
    if (next.length === step.targets.length) game.check(true)
    else {
      game.setFeedback(null)
      void game.audio.speak(step.spots.find(spot => spot.word.id === id)!.word.speech)
    }
  }
  return <>
    <Cue speech={step.cue} audio={game.audio} />
    <div className="adventure-search-board" aria-label={language === 'zh' ? '寻物场景' : 'Our search picture'}>
      <AdventureNewArt scene={step.scene === 'room' ? 'room' : 'pets'} empty />
      {step.spots.map(spot => <button key={spot.word.id} data-search={spot.word.id} className={`adventure-search-spot ${found.includes(spot.word.id) ? 'is-found' : ''} ${game.modeled && step.targets.includes(spot.word.id) ? 'is-hinted' : ''}`} style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.width}%`, height: `${spot.height}%` }} disabled={game.done || found.includes(spot.word.id)} aria-label={spot.word.name[language]} onClick={() => pick(spot.word.id)}><AdventureSearchPicture word={spot.word} /><span aria-hidden="true">{found.includes(spot.word.id) ? '✓' : ''}</span></button>)}
    </div>
    <div className="adventure-search-progress" aria-label={language === 'zh' ? '已经找到的小伙伴' : 'Friends we have found'}>{step.targets.map((_, index) => {
      const word = step.spots.find(spot => spot.word.id === found[index])?.word
      return <div key={index}>{word ? <img src={word.image} alt={word.name[language]} /> : <AdventureIcon name="search" size={28} />}<span>{word ? '✓' : index + 1}</span></div>
    })}</div>
    {game.modeled && <p className="adventure-game-hint">{language === 'zh' ? '跟着虚线圈一起找找看。' : 'Follow the dotted circles to find them together.'}</p>}
    <GameFooter game={game} ready={false} autoCheck check={() => {}} complete={complete} help={() => { game.setModeled(true); void game.audio.speak(step.cue) }} reset={() => { setFound([]); game.setFeedback(null) }} />
  </>
}

function Missing({ step, complete }: { step: AdventureMissingStep; complete: Complete }) {
  const game = useGame(step.guided)
  const { language } = useTranslation()
  const [hidden, setHidden] = useState(false)
  const [options] = useState(() => shuffleArray(step.options))
  const target = step.options.find(word => word.id === step.missing)!
  return <>
    <Cue speech={hidden ? missingCue : step.cue} audio={game.audio} />
    <div className="adventure-memory-shelf" style={{ gridTemplateColumns: `repeat(${step.options.length}, minmax(0, 1fr))` }} aria-label={language === 'zh' ? '看看这些小伙伴' : 'Look at these friends'}>
      {step.options.map(word => <div key={word.id} className={hidden && word.id === step.missing ? 'is-hidden' : ''}>{hidden && word.id === step.missing ? <span aria-label={language === 'zh' ? '藏起一张图片' : 'One picture is hiding'}>?</span> : <img src={word.image} alt={word.name[language]} />}</div>)}
    </div>
    {!hidden ? <>
      <p className="adventure-game-hint">{language === 'zh' ? '慢慢看，不用抢时间。记好后自己点按钮。' : 'Take your time. Tap the button when you are ready.'}</p>
      <div className="adventure-controls"><button className="adventure-primary" data-hide onClick={() => setHidden(true)}>{language === 'zh' ? '记好啦，藏一个 →' : 'Ready! Hide one →'}</button></div>
    </> : <>
      <div className="adventure-game-bank" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map(word => <button key={word.id} className={`adventure-game-card ${game.modeled && word.id === step.missing ? 'is-hinted' : ''} ${game.done && word.id === step.missing ? 'is-selected' : ''}`} data-missing={word.id} aria-label={word.name[language]} disabled={game.done} onClick={() => {
          if (word.id === step.missing) game.check(true)
          else game.check(false)
        }}><img src={word.image} alt="" />{game.done && word.id === step.missing && <span aria-hidden="true">✓</span>}</button>)}
      </div>
      {game.modeled && <p className="adventure-game-hint">{language === 'zh' ? '看看虚线圈里的小伙伴，再和上面比一比。' : 'Look at the circled friend and compare with the shelf.'}</p>}
      <div className="adventure-feedback" role="status">{game.done ? (language === 'zh' ? '找到藏起来的小伙伴啦！' : 'You found our hiding friend!') : game.feedback === 'again' ? (language === 'zh' ? '再比一比：谁还在上面，谁不见了？' : 'Look again. Who is still on the shelf? Who is missing?') : ''}</div>
      <div className="adventure-controls">
        {!game.done && <><button className="adventure-secondary" onClick={() => { game.setModeled(true); void game.audio.speak(target.speech) }}>{language === 'zh' ? '一起找一找' : 'Find it together'}</button><button className="adventure-secondary" data-memory-again onClick={() => { game.setModeled(true); setHidden(false); game.setFeedback(null) }}>{language === 'zh' ? '再看看全部' : 'See them all again'}</button></>}
        {game.done && <button className="adventure-primary" onClick={() => complete({ skill: 'understanding', observation: game.mistakes === 0 && !game.modeled ? 'independent' : 'supported', mistakes: game.mistakes, modeled: game.modeled })}>{language === 'zh' ? '继续故事 →' : 'Keep playing →'}</button>}
      </div>
    </>}
  </>
}

export default function AdventureNewGames({ step, complete }: { step: AdventureNewGameStep; complete: Complete }) {
  if (step.kind === 'paint') return <Paint step={step} complete={complete} />
  if (step.kind === 'search') return <Search step={step} complete={complete} />
  return <Missing step={step} complete={complete} />
}
