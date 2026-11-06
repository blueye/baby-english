import { CSSProperties, useEffect, useRef, useState } from 'react'
import { useTranslation } from '@/stores/languageStore'
import { shuffleArray } from '@/utils/array'
import { say } from '@/data/adventureContent'
import { AdventureChooseStep, AdventureCreation, AdventureDiscoverStep, AdventureListenStep, AdventureObservation, AdventureResponse, AdventureRoutine, AdventureStep, AdventureStoryStep, AdventureTogetherStep, AdventureWord } from '@/types/adventure'
import AdventureArt from './AdventureArt'
import AdventureIcon from './AdventureIcon'
import { Cue, useNarration } from './AdventureAudio'
import AdventureGames from './AdventureGames'
import AdventureNewGames from './AdventureNewGames'
import AdventureDress from './AdventureDress'
import AdventureServe from './AdventureServe'
import AdventureBuilders, { AdventureBuildPicture } from './AdventureBuilders'

type ActivityResult = Omit<AdventureResponse, 'stepId' | 'kind'>
type Complete = (result: ActivityResult) => void

function Pictures({ words, onPick, selected, hinted, labels = false, heard = [], disabled = false }: { words: AdventureWord[]; onPick: (word: AdventureWord) => void; selected?: string; hinted?: string; labels?: boolean; heard?: string[]; disabled?: boolean }) {
  const { language } = useTranslation()
  const layout: CSSProperties = { gridTemplateColumns: `repeat(${Math.min(words.length, 4)}, minmax(0, 1fr))` }
  return (
    <div className="adventure-options" style={layout}>
      {words.map(word => (
        <button key={word.id} data-choice={word.id} aria-label={`${word.name[language]} / ${word.name.en}`} aria-pressed={selected === word.id} disabled={disabled} className={`adventure-option ${selected === word.id ? 'is-selected' : ''} ${hinted === word.id ? 'is-hinted' : ''}`} onClick={() => onPick(word)}>
          <img src={word.image} alt="" draggable={false} />
          {labels && <span>{word.name.en}</span>}
          {(selected === word.id || heard.includes(word.id)) && <span className="adventure-selected-mark" aria-hidden="true">✓</span>}
        </button>
      ))}
    </div>
  )
}

function Story({ step, complete }: { step: AdventureStoryStep; complete: Complete }) {
  const [frame, setFrame] = useState(0)
  const audio = useNarration()
  const { language } = useTranslation()
  const current = step.frames[frame]
  return (
    <>
      <div className="adventure-stage"><AdventureArt scene={current.scene} item={current.item} decorative /></div>
      <Cue speech={current.speech} audio={audio} />
      <div className="adventure-story-pages" aria-label={`${frame + 1} / ${step.frames.length}`}>
        {step.frames.map((_, index) => <span key={index} className={index === frame ? 'is-active' : ''} />)}
      </div>
      <div className="adventure-controls">
        {frame > 0 && <button className="adventure-secondary" onClick={() => setFrame(frame - 1)}>{language === 'zh' ? '上一页' : 'Back'}</button>}
        <button className="adventure-primary" onClick={() => frame + 1 < step.frames.length ? setFrame(frame + 1) : complete({ observation: 'participated' })}>
          {language === 'zh' ? (frame + 1 < step.frames.length ? '接着听 →' : '去帮帮小熊 →') : (frame + 1 < step.frames.length ? 'Next page →' : "Let's help! →")}
        </button>
      </div>
    </>
  )
}

function Discover({ step, complete }: { step: AdventureDiscoverStep; complete: Complete }) {
  const audio = useNarration()
  const { language } = useTranslation()
  const [heard, setHeard] = useState<string[]>([])
  const [active, setActive] = useState<string>()
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => { alive.current = false }
  }, [])
  const pick = async (word: AdventureWord) => {
    setActive(word.id)
    const okay = await audio.speak(word.speech)
    if (okay && alive.current) setHeard(previous => [...new Set([...previous, word.id])])
  }
  return (
    <>
      <Cue speech={step.cue} audio={audio} />
      <Pictures words={step.words} onPick={word => void pick(word)} selected={active} heard={heard} labels />
      <div className="adventure-controls"><button className="adventure-primary" onClick={() => complete({ observation: 'participated' })}>{language === 'zh' ? '一起玩游戏 →' : "Let's play! →"}</button></div>
    </>
  )
}

function Listen({ step, complete }: { step: AdventureListenStep; complete: Complete }) {
  const audio = useNarration()
  const { language } = useTranslation()
  const [options] = useState(() => shuffleArray(step.options))
  const [mistakes, setMistakes] = useState(0)
  const [helped, setHelped] = useState(false)
  const [done, setDone] = useState(false)
  const target = step.options.find(word => word.id === step.target)!
  const pick = (word: AdventureWord) => {
    if (done) return
    if (word.id === step.target) {
      setDone(true)
      void audio.speak(step.success)
    } else {
      setMistakes(value => value + 1)
      void audio.speak(say('listen-again'))
    }
  }
  return (
    <>
      <div className="adventure-stage"><AdventureArt scene={step.scene} item={done ? target : undefined} celebrate={done} /></div>
      <Cue speech={step.cue} audio={audio} />
      <Pictures words={options} onPick={pick} selected={done ? target.id : undefined} hinted={helped && !done ? target.id : undefined} disabled={done} />
      <div className="adventure-feedback" role="status">{done ? (language === 'zh' ? '小熊收到啦，谢谢你！' : 'You helped Little Bear. Thank you!') : mistakes > 0 ? (language === 'zh' ? '我们再听听，也可以一起找。' : "Let's listen again. We can find it together.") : ''}</div>
      <div className="adventure-controls">
        {!done && <button className="adventure-secondary" onClick={() => { setHelped(true); void audio.speak(target.speech) }}><AdventureIcon name="help" />{language === 'zh' ? '一起找' : 'Help me find it'}</button>}
        {done && <button className="adventure-primary" onClick={() => complete({ skill: step.skill ?? 'listening', observation: mistakes === 0 && !helped ? 'independent' : 'supported', mistakes, modeled: helped })}>{language === 'zh' ? '继续故事 →' : 'Keep playing →'}</button>}
      </div>
    </>
  )
}

function Choose({ step, complete }: { step: AdventureChooseStep; complete: Complete }) {
  const audio = useNarration()
  const { language } = useTranslation()
  const [selected, setSelected] = useState<string>()
  const option = step.options.find(item => item.word.id === selected)
  return (
    <>
      <div className="adventure-stage"><AdventureArt key={selected} scene={step.scene} item={option?.word} celebrate={!!option} /></div>
      <Cue speech={step.cue} audio={audio} />
      <Pictures words={step.options.map(item => item.word)} selected={selected} onPick={word => { setSelected(word.id); void audio.speak(step.options.find(item => item.word.id === word.id)!.reply) }} />
      <div className="adventure-feedback" role="status">{option ? option.reply.text.en : (language === 'zh' ? '每个选择都可以。' : 'Every choice is welcome.')}</div>
      <div className="adventure-controls"><button className="adventure-primary" disabled={!option} onClick={() => complete({ observation: 'participated', selected })}>{language === 'zh' ? '就选这个 →' : 'This one! →'}</button></div>
    </>
  )
}

function Together({ step, complete, choice, routine, outfit, meal, creation }: { step: AdventureTogetherStep; complete: Complete; choice?: AdventureChooseStep['options'][number]; routine?: AdventureRoutine; outfit?: AdventureRoutine; meal?: AdventureRoutine; creation?: AdventureCreation }) {
  const audio = useNarration()
  const { language } = useTranslation()
  const [modeled, setModeled] = useState(false)
  const [observation, setObservation] = useState<AdventureObservation>('unobserved')
  const model = choice?.reply ?? step.model
  const creationModels = creation?.step.slots.flatMap(slot => {
    const word = creation.step.options.find(item => item.id === creation.placements[slot.id])
    return word ? [creation.step.replies[word.id] ?? word.speech] : []
  })
  const models = creationModels?.length ? creationModels : meal?.length ? meal.map(item => item.speech) : outfit?.length ? outfit.map(item => item.speech) : routine?.length ? routine.map(item => item.speech) : [model]
  const skill = step.skill ?? (step.kind === 'act' ? 'listening' : step.kind === 'speak' ? 'speaking' : 'transfer')
  const showModel = () => {
    setModeled(true)
    if (observation === 'independent') setObservation('supported')
    void audio.speakSequence(models)
  }
  const observe = (value: AdventureObservation) => setObservation(value === 'independent' && modeled ? 'supported' : value)
  const finish = (later = false) => complete({ skill, observation: later ? 'later' : observation, modeled })
  const options: { value: AdventureObservation; en: string; zh: string }[] = [
    { value: 'independent', en: step.kind === 'speak' ? 'Said it independently' : 'Did it independently', zh: step.kind === 'speak' ? '自己说了' : '自己完成了' },
    { value: 'supported', en: step.kind === 'speak' ? 'Joined in after a model' : 'Did it with help', zh: step.kind === 'speak' ? '跟着说了' : '一起完成了' },
    { value: 'participated', en: 'Joined with a gesture', zh: '用动作参与了' },
    { value: 'unobserved', en: 'Not recorded', zh: '暂不记录' },
  ]
  return (
    <>
      {creation ? <div className="adventure-created-picture" aria-label={language === 'zh' ? '我刚做的作品' : 'My own picture'}><AdventureBuildPicture step={creation.step} placements={creation.placements} /></div> : <div className="adventure-stage"><AdventureArt scene={step.scene} item={choice?.word} outfit={outfit?.map(item => item.word.id)} meal={meal?.map(item => item.word)} /></div>}
      <Cue speech={step.cue} audio={audio} />
      {step.kind === 'transfer' && <div className="adventure-offline"><AdventureIcon name="home" size={42} /><p>{step.materials?.[language]}</p><p>{step.parentTip[language]}</p></div>}
      {choice && step.kind === 'speak' && <img className="adventure-model-image" src={choice.word.image} alt={choice.word.name[language]} />}
      {routine && <div className="adventure-sequence-example adventure-own-routine" aria-label={language === 'zh' ? '我编的动作串' : 'My own routine'}>{routine.map((item, index) => <div key={index}><span>{index + 1}</span><img src={item.word.image} alt={item.word.name[language]} /></div>)}</div>}
      {outfit && <div className="adventure-outfit-chosen" aria-label={language === 'zh' ? '我选的衣物' : 'My chosen clothes'}>{outfit.map(item => <img key={item.word.id} src={item.word.image} alt={item.word.name[language]} />)}</div>}
      {meal && <div className="adventure-meal-chosen" aria-label={language === 'zh' ? '我点的餐点' : 'My chosen breakfast'}>{meal.map((item, index) => <img key={index} src={item.word.image} alt={item.word.name[language]} />)}</div>}
      {modeled && <div className="adventure-speech" role="status"><p>{models.map(item => item.text.en).join(' ')}</p>{step.modelImage && !outfit?.length && !meal?.length && !creation && <img className="adventure-model-image" src={step.modelImage} alt={language === 'zh' ? '一起做的示范' : 'A model to try together'} />}</div>}
      <div className="adventure-controls"><button className="adventure-secondary" onClick={showModel}><AdventureIcon name="sound" />{language === 'zh' ? '听一句示范' : 'Hear a model'}</button></div>
      <details className="adventure-parent">
        <summary>{language === 'zh' ? '给陪伴的大人 · 提示与观察' : 'For your grown-up · tips & observations'}</summary>
        <div>
          <p>{step.parentTip[language]}</p>
          <p>{language === 'zh' ? '有观察到时再记录，不影响继续游戏。' : 'Record only what you observed. Every child can continue.'}</p>
          <div className="adventure-observations">
            {options.map(item => <button key={item.value} className="adventure-observation" aria-pressed={observation === item.value} onClick={() => observe(item.value)}>{item[language]}</button>)}
          </div>
          {modeled && <p>{language === 'zh' ? '这次听过示范，记录为一起完成或参与。' : 'A model was used this time; record supported practice or participation.'}</p>}
        </div>
      </details>
      <div className="adventure-controls">
        {step.kind === 'transfer' && <button className="adventure-secondary" onClick={() => finish(true)}>{language === 'zh' ? '下次再玩' : 'Try this later'}</button>}
        <button className="adventure-primary" onClick={() => finish()}>{language === 'zh' ? (step.kind === 'transfer' ? '我们玩好啦 →' : '一起继续 →') : (step.kind === 'transfer' ? 'We played together →' : 'Keep playing →')}</button>
      </div>
    </>
  )
}

export default function AdventureActivity({ step, onComplete, choice, routine, outfit, meal, creation }: { step: AdventureStep; onComplete: (response: AdventureResponse) => void; choice?: AdventureChooseStep['options'][number]; routine?: AdventureRoutine; outfit?: AdventureRoutine; meal?: AdventureRoutine; creation?: AdventureCreation }) {
  const { language } = useTranslation()
  const instruction = 'sequenceFrom' in step && step.sequenceFrom && !routine ? (language === 'zh' ? '试试故事里一个熟悉的动作，指一指、做一做、说一个词都可以。' : 'Try a familiar action from this story. You can point, move, or say a word.') : 'buildFrom' in step && step.buildFrom && !creation ? (language === 'zh' ? '选一个熟悉的图片或实物，指一指、说一个词或试试短句。' : 'Use a familiar picture or object. Point, say a word, or try a short sentence.') : step.instruction[language]
  const completed = useRef(false)
  const complete: Complete = result => {
    if (completed.current) return
    completed.current = true
    onComplete({ stepId: step.id, kind: step.kind, ...result })
  }
  return (
    <section className="adventure-activity" aria-label={step.title[language]} data-step={step.id} data-kind={step.kind}>
      <div className="adventure-activity-head"><span className="adventure-eyebrow"><AdventureIcon name={step.kind === 'discover' ? 'leaf' : step.kind === 'listen' ? 'listen' : step.kind === 'act' ? 'move' : step.kind === 'speak' ? 'talk' : step.kind === 'transfer' ? 'home' : step.kind === 'pack' ? 'choose' : step.kind === 'sequence' ? 'order' : step.kind} /></span><h2>{step.title[language]}</h2><p>{instruction}</p></div>
      {step.kind === 'story' && <Story step={step} complete={complete} />}
      {step.kind === 'discover' && <Discover step={step} complete={complete} />}
      {step.kind === 'listen' && <Listen step={step} complete={complete} />}
      {step.kind === 'choose' && <Choose step={step} complete={complete} />}
      {(step.kind === 'pack' || step.kind === 'sort' || step.kind === 'sequence') && <AdventureGames step={step} complete={complete} />}
      {(step.kind === 'paint' || step.kind === 'search' || step.kind === 'missing') && <AdventureNewGames step={step} complete={complete} />}
      {step.kind === 'dress' && <AdventureDress step={step} complete={complete} />}
      {step.kind === 'serve' && <AdventureServe step={step} complete={complete} />}
      {(step.kind === 'locate' || step.kind === 'build') && <AdventureBuilders step={step} complete={complete} />}
      {(step.kind === 'act' || step.kind === 'speak' || step.kind === 'transfer') && <Together step={step} complete={complete} choice={choice} routine={routine} outfit={outfit} meal={meal} creation={creation} />}
    </section>
  )
}
