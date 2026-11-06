import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import AdventureActivity from '@/components/adventure/AdventureActivity'
import AdventureArt from '@/components/adventure/AdventureArt'
import AdventureShell from '@/components/adventure/AdventureShell'
import AdventureIcon, { AdventureIconName } from '@/components/adventure/AdventureIcon'
import { ADVENTURE_THEMES, adventureSteps, findAdventure } from '@/data/adventures'
import { useTranslation } from '@/stores/languageStore'
import { useUserStore } from '@/stores/userStore'
import { AdventureRecord, AdventureResponse } from '@/types/adventure'
import { adventureSummary } from '@/utils/adventure'

const THEME_ICONS: Record<string, AdventureIconName> = { picnic: 'choose', colors: 'paint', weather: 'weather', kitchen: 'kitchen', toys: 'search', pets: 'leaf', move: 'move', clothes: 'dress', routines: 'day', friends: 'talk', feelings: 'feelings', positions: 'locate', family: 'photo', park: 'move', transport: 'ride', birthday: 'party', shapes: 'build' }

export default function AdventureLessonPage() {
  const { lessonId = '' } = useParams<{ lessonId: string }>()
  const [search] = useSearchParams()
  const navigate = useNavigate()
  const { language } = useTranslation()
  const { profile, initializeUser, recordAdventure } = useUserStore()
  const [index, setIndex] = useState(0)
  const [run, setRun] = useState(0)
  const [responses, setResponses] = useState<AdventureResponse[]>([])
  const [record, setRecord] = useState<AdventureRecord | null>(null)
  const saved = useRef(false)
  useEffect(() => {
    if (!profile) initializeUser('小宝贝')
  }, [profile, initializeUser])
  useEffect(() => { window.scrollTo(0, 0) }, [index, record])
  const found = findAdventure(lessonId)
  if (!found) return <Navigate to="/play" replace />
  const { lesson, theme } = found
  const review = search.get('review') === '1'
  const steps = adventureSteps(lesson, review)
  const step = steps[index]
  const text = (en: string, zh: string) => language === 'zh' ? zh : en
  const complete = (response: AdventureResponse) => {
    if (saved.current) return
    const nextResponses = [...responses, response]
    setResponses(nextResponses)
    if (index + 1 < steps.length) {
      setIndex(index + 1)
      return
    }
    saved.current = true
    const finished: AdventureRecord = { lessonId: lesson.id, themeId: theme.id, completedAt: new Date().toISOString(), mode: review ? 'review' : 'lesson', responses: nextResponses }
    recordAdventure(finished)
    setRecord(finished)
  }
  const repeat = () => {
    saved.current = false
    setResponses([])
    setIndex(0)
    setRecord(null)
    setRun(value => value + 1)
  }

  if (record) {
    const all = ADVENTURE_THEMES.flatMap(item => item.lessons)
    const next = all[all.findIndex(item => item.id === lesson.id) + 1]
    return (
      <AdventureShell lesson>
        <section className="adventure-success">
          <AdventureArt scene={theme.scene} celebrate />
          <h1>{text('You helped Little Bear!', '你帮到小熊啦！')}</h1>
          <p>{text('A little listening, a little doing, a little sharing. Thank you for playing together.', '听一听，动一动，分享一点自己的想法。谢谢你和小熊一起玩。')}</p>
          <div className="adventure-tags justify-center"><span className="adventure-tag"><AdventureIcon name="leaf" size={16} /> {text('Story played together', '一起玩过的故事 +1')}</span><span className="adventure-tag">{text('Come back another day', '改天再和小熊见面')}</span></div>
          <div className="adventure-controls"><button className="adventure-primary" onClick={() => navigate('/play')}>{text('Back to our island →', '回到生活岛 →')}</button><button className="adventure-secondary" onClick={repeat}>{text('Play this story again', '再玩这个故事')}</button></div>
          {next && !review && <div className="adventure-controls"><button className="adventure-secondary" onClick={() => navigate(`/play/lesson/${next.id}`)}>{text('Another day:', '下次还可以玩：')} {next.title[language]} →</button></div>}
          <details className="adventure-parent text-left">
            <summary>{text('For grown-ups · this little step', '给陪伴的大人 · 这次的小进步')}</summary>
            <div><p>{text('These are game responses and your observations. Unrecorded speech or action stays unrecorded; finishing a story records participation.', '这些记录来自小游戏回答和家长观察。未观察的表达、动作保持未记录，玩完故事只记录参与。')}</p>
              <div className="adventure-skill-grid">{adventureSummary(record.responses).map(item => <div className="adventure-skill" key={item.skill}>
                <h3>{({ listening: text('Listening', '听懂'), understanding: text('Hands-on tasks', '动手理解'), speaking: text('Speaking', '表达'), transfer: text('Real life', '生活使用') })[item.skill]}</h3>
                <p>{text('Independent attempts', '独立尝试')}：{item.independent}</p><p>{text('With support', '一起尝试')}：{item.supported}</p><p>{text('Gesture / participation', '动作参与')}：{item.participated}</p><p>{text('Not observed', '暂未记录')}：{item.unobserved}</p>{item.later > 0 && <p>{text('Try another day', '下次再玩')}：{item.later}</p>}
              </div>)}</div>
              <p>{text('Next time, try familiar words with a different object or picture. Let your child try before you model.', '下次换一个实物或图片，再听听熟悉的词。先让孩子试试，再按需要示范。')}</p>
            </div>
          </details>
        </section>
      </AdventureShell>
    )
  }

  const previousChoice = 'choiceFrom' in step ? lesson.steps.find(item => item.id === step.choiceFrom) : undefined
  const selectedId = responses.find(response => response.stepId === previousChoice?.id)?.selected
  const selected = previousChoice?.kind === 'choose' ? previousChoice.options.find(option => option.word.id === selectedId)
    : previousChoice?.kind === 'paint' ? previousChoice.colors.find(color => color.word.id === selectedId)
      : previousChoice?.kind === 'locate' ? previousChoice.options.map(word => ({ word, reply: previousChoice.replies[word.id] })).find(option => option.word.id === selectedId) : undefined
  const previousRoutine = 'sequenceFrom' in step ? lesson.steps.find(item => item.id === step.sequenceFrom) : undefined
  const routine = previousRoutine?.kind === 'sequence' ? responses.find(response => response.stepId === previousRoutine.id)?.sequence?.map(id => {
    const word = previousRoutine.options.find(item => item.id === id)!
    return { word, speech: previousRoutine.commands?.[id] ?? word.speech }
  }) : undefined
  const previousOutfit = 'outfitFrom' in step ? lesson.steps.find(item => item.id === step.outfitFrom) : undefined
  const outfit = previousOutfit?.kind === 'dress' ? responses.find(response => response.stepId === previousOutfit.id)?.outfit?.map(id => {
    const word = previousOutfit.options.find(item => item.id === id)!
    return { word, speech: word.speech }
  }) : undefined
  const previousMeal = 'mealFrom' in step ? lesson.steps.find(item => item.id === step.mealFrom) : undefined
  const meal = previousMeal?.kind === 'serve' ? responses.find(response => response.stepId === previousMeal.id)?.meal?.map(id => {
    const word = previousMeal.options.find(item => item.id === id)!
    return { word, speech: previousMeal.replies[id] ?? word.speech }
  }) : undefined
  const previousBuild = 'buildFrom' in step ? lesson.steps.find(item => item.id === step.buildFrom) : undefined
  const placements = responses.find(response => response.stepId === previousBuild?.id)?.placements
  const creation = previousBuild?.kind === 'build' && placements ? { step: previousBuild, placements } : undefined
  return (
    <AdventureShell lesson>
      <header className="adventure-lesson-header">
        <div className="adventure-lesson-heading"><h1>{lesson.title[language]}</h1><span className="adventure-tag">{review ? text('Short review', '短复习') : <AdventureIcon name={THEME_ICONS[theme.id] ?? 'talk'} />}</span></div>
        <div className="adventure-progress" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={index + 1} aria-label={text('Story progress', '故事进度')}>
          {steps.map((item, position) => <span key={item.id} className={`adventure-progress-dot ${position < index ? 'is-past' : position === index ? 'is-current' : ''}`} />)}<span className="adventure-progress-label">{index + 1} / {steps.length}</span>
        </div>
      </header>
      <AdventureActivity key={`${run}:${index}`} step={step} onComplete={complete} choice={selected} routine={routine} outfit={outfit} meal={meal} creation={creation} />
    </AdventureShell>
  )
}
