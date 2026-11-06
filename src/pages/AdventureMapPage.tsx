import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdventureArt from '@/components/adventure/AdventureArt'
import AdventureShell from '@/components/adventure/AdventureShell'
import AdventureIcon from '@/components/adventure/AdventureIcon'
import { ADVENTURE_THEMES, findAdventure } from '@/data/adventures'
import { useTranslation } from '@/stores/languageStore'
import { useUserStore } from '@/stores/userStore'
import { adventureReviews, adventureSummary } from '@/utils/adventure'

export default function AdventureMapPage() {
  const navigate = useNavigate()
  const { language } = useTranslation()
  const { profile, initializeUser } = useUserStore()
  const [level, setLevel] = useState<number | null>(null)
  useEffect(() => {
    if (!profile) initializeUser('小宝贝')
  }, [profile, initializeUser])
  const text = (en: string, zh: string) => language === 'zh' ? zh : en
  const records = profile?.adventures ?? []
  const completed = new Set([...(profile?.adventureCompleted ?? []), ...records.filter(record => record.mode === 'lesson').map(record => record.lessonId)])
  const lessons = ADVENTURE_THEMES.flatMap(theme => theme.lessons)
  const next = lessons.find(lesson => !completed.has(lesson.id)) ?? lessons[0]
  const reviews = adventureReviews(ADVENTURE_THEMES, records)
  const recent = records.slice(-5).reverse()
  const visibleThemes = ADVENTURE_THEMES.filter(theme => level === null || theme.difficulty === level)

  return (
    <AdventureShell>
      <section className="adventure-hero">
        <div>
          <span className="adventure-eyebrow">{text('A little English. A real little adventure.', '听一听，动一动，用英语一起玩。')}</span>
          <h1>{text('Little moments,', '和小熊一起，')}<br />{text('big adventures.', '把英语玩进生活。')}</h1>
          <p>{text(`Hide a toy. Build a little house. Make breakfast, meet family friends and decorate a party. ${ADVENTURE_THEMES.length} little places to listen, choose, move and talk together.`, `藏一个玩具，拼一座小屋，准备早餐，拍张合照，再布置一场派对。在 ${ADVENTURE_THEMES.length} 个小天地里听懂、行动，慢慢说出自己的意思。`)}</p>
          <button className="adventure-primary" onClick={() => navigate(`/play/lesson/${next.id}`)}>{completed.size ? text('Continue our story', '继续我们的故事') : text("Let's visit Little Bear", '去找小熊玩')} <span aria-hidden="true">→</span></button>
          <div className="adventure-tags"><span className="adventure-tag">{text('Ages 4–5 · with a grown-up', '4–5 岁 · 家人一起玩')}</span><span className="adventure-tag">{text(`${lessons.length} short stories`, `${lessons.length} 节生活小故事`)}</span><span className="adventure-tag">{text('A word or a gesture counts', '单词、动作都能参与')}</span></div>
        </div>
        <div className="adventure-hero-art"><AdventureArt scene="sharing" celebrate decorative /></div>
      </section>

      {reviews.length > 0 && <section className="adventure-note adventure-review" aria-label={text('A little review', '今天的小复习')}>
        <div><h2><AdventureIcon name="leaf" /> {text('Hello again, old friends!', '老朋友，该见面啦')}</h2><p>{reviews[0].lesson.title[language]} · {text('A few familiar tasks before a new story.', '先玩几个熟悉的小任务，再开始新故事。')}</p></div>
        <button className="adventure-secondary" onClick={() => navigate(`/play/lesson/${reviews[0].lesson.id}?review=1`)}>{text('Play a short review →', '开始短复习 →')}</button>
      </section>}

      <div className="adventure-journey" aria-label={text('Growing adventures', '从简单到难的学习路径')}>
        {([1, 2, 3] as const).map(rank => {
          const themes = ADVENTURE_THEMES.filter(theme => theme.difficulty === rank)
          return <button className="adventure-journey-stop" key={rank} aria-pressed={level === rank} onClick={() => setLevel(previous => previous === rank ? null : rank)}><span>{rank}</span><div><strong>{({ 1: text('First discoveries', '先认识'), 2: text('Put things together', '会组合'), 3: text('A little challenge', '小挑战') })[rank]}</strong><small>{({ 1: text('One word, one choice, one small action', '从一个词、一个选择和一个小动作开始'), 2: text('Find, sort, remember, and follow a short list', '寻找、分类、记忆，再试试小清单'), 3: text('Use familiar words to plan and play together', '用熟悉的词合作，把小故事玩完整') })[rank]}<br />{themes.length} {text('places', '个主题')} · {themes.reduce((total, theme) => total + theme.lessons.length, 0)} {text('stories', '节故事')}</small></div></button>
        })}
      </div>
      <div className="adventure-section-title"><h2>{text('Where shall we play?', '今天去哪里玩？')}</h2>{level !== null ? <button className="adventure-filter-all" onClick={() => setLevel(null)}>{text(`Show all ${ADVENTURE_THEMES.length} places`, `看看全部 ${ADVENTURE_THEMES.length} 个主题`)} →</button> : <p>{text('Start small, then explore richer stories. Every place is open.', '从简单任务开始，慢慢挑战更丰富的故事；每个主题都可以进。')}</p>}</div>
      <div className="adventure-theme-grid">
        {visibleThemes.map(theme => (
          <section className="adventure-theme" key={theme.id} data-theme={theme.id}>
            <div className="adventure-cover"><AdventureArt scene={theme.scene} decorative /><span className="adventure-cover-count">{theme.lessons.filter(lesson => completed.has(lesson.id)).length} / {theme.lessons.length} {text('played', '已玩')}</span></div>
            <div className="adventure-theme-content">
              <span className="adventure-eyebrow" style={{ color: theme.color }}>{theme.question[language]}</span>
              <h3>{theme.title[language]}</h3><p className="adventure-theme-description">{theme.description[language]}</p>
              <div className="adventure-theme-level"><span className="adventure-level-dots" aria-hidden="true">{[1, 2, 3].map(level => <i key={level} className={level <= theme.difficulty ? 'is-lit' : ''} />)}</span><span>{({ 1: text('Starter', '入门'), 2: text('Growing', '进阶'), 3: text('Challenge', '挑战') })[theme.difficulty]} · {theme.lessons.length} {text('stories', '节故事')}</span></div>
              <p className="adventure-theme-challenge">{theme.challenge[language]}</p>
              {theme.lessons.map((lesson, index) => (
                <button className="adventure-lesson-link" key={lesson.id} onClick={() => navigate(`/play/lesson/${lesson.id}`)}>
                  <span className="adventure-lesson-number" aria-label={completed.has(lesson.id) ? text('Already played', '已经玩过') : undefined}>{completed.has(lesson.id) ? '✓' : index + 1}</span>
                  <span className="flex-1"><strong>{lesson.title[language]}</strong><small><span className="adventure-lesson-level">{({ 1: text('Discover', '初遇'), 2: text('Combine', '组合'), 3: text('Challenge', '挑战') })[lesson.difficulty]}</span> · {lesson.duration[language]}</small></span><span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <details className="adventure-parent">
        <summary>{text('For grown-ups · how to play together', '给陪伴的大人 · 怎样一起玩')}</summary>
        <div><p>{text('Each story brings back a few useful words, then a listening task, a real choice, a chance to speak, and a game away from the screen. Pause whenever your child needs a break.', '每节故事只围绕少量常用词，穿插听懂任务、真实选择、表达机会和屏幕外小游戏。孩子想休息时，随时停一停。')}</p><p>{text('Start with one item or two colors. Then try finding things, remembering a missing picture, sorting, short lists and story order. Free painting and making up a routine welcome every choice.', '先从一样物品或两种颜色开始，再试寻物、记忆、分类、数量清单和故事排序。自由涂色和自己编游戏，每种选择都可以。')}</p><p>{text('Give your child a little time before helping. A point, a gesture or one word is a welcome response. Model a phrase when it helps, and swap roles.', '先给孩子一点回应时间，再按需要示范。指一指、做动作、说一个词都可以，也请让孩子当一次小老师。')}</p><p>{text('Played stories record participation. Listening, hands-on tasks and your observations are recorded separately. Familiar tasks return after 1, 3 and 7 days of spaced play.', '玩过故事只记录参与；听懂、动手理解和家长观察分别记录。熟悉内容会按间隔 1、3、7 天的节奏提示复习。')}</p></div>
      </details>

      <details className="adventure-parent">
        <summary>{text('For grown-ups · recent little steps', '给陪伴的大人 · 最近的小进步')} {records.length > 0 && `(${records.length})`}</summary>
        <div>
          <p>{text('Game responses and grown-up observations describe a particular attempt. They do not certify mastery.', '下面记录小游戏中的回答和家长实际观察，仅表示这一次的尝试。')}</p>
          {!recent.length && <p>{text('Play a story together to begin your record.', '一起玩完一节故事后，这里会留下记录。')}</p>}
          <div className="adventure-record-list">{recent.map((record, index) => {
            const match = findAdventure(record.lessonId)
            return <div className="adventure-record-item" key={`${record.completedAt}-${index}`}>
              <strong>{match?.lesson.title[language] ?? record.lessonId}</strong><small>{new Date(record.completedAt).toLocaleDateString(language === 'zh' ? 'zh-CN' : 'en-US')} · {record.mode === 'review' ? text('Short review', '短复习') : text('Story time', '生活故事')}</small>
              <div className="adventure-record-skills">{adventureSummary(record.responses).map(item => <span key={item.skill}>{({ listening: text('Listening', '听懂'), understanding: text('Hands-on tasks', '动手理解'), speaking: text('Speaking', '表达'), transfer: text('Real life', '生活使用') })[item.skill]}: {item.independent > 0 ? text(`${item.independent} independent`, `${item.independent} 次独立尝试`) : item.supported > 0 ? text('With support', '一起尝试过') : item.participated > 0 ? text('Joined in', '用动作参与') : item.later > 0 ? text('Try later', '下次再玩') : text('Not recorded', '暂未记录')}</span>)}</div>
            </div>
          })}</div>
        </div>
      </details>
    </AdventureShell>
  )
}
