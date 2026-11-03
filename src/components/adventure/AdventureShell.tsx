import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from '@/stores/languageStore'
import './adventure.css'
import AdventureIcon from './AdventureIcon'

export default function AdventureShell({ children, lesson = false }: { children: ReactNode; lesson?: boolean }) {
  const navigate = useNavigate()
  const { language, setLanguage } = useTranslation()
  return (
    <div className="adventure-shell">
      <div className="adventure-container">
        <nav className="adventure-nav" aria-label={language === 'zh' ? '课程导航' : 'Course navigation'}>
          <button className="adventure-back" onClick={() => navigate(lesson ? '/play' : '/')}>
            <span aria-hidden="true">←</span> {language === 'zh' ? (lesson ? '回到生活岛' : '回到首页') : (lesson ? 'Life island' : 'Home')}
          </button>
          <span className="adventure-wordmark"><AdventureIcon name="leaf" /> {language === 'zh' ? '小熊生活岛' : "Little Bear's Life Island"}</span>
          <button className="adventure-back" aria-label={language === 'zh' ? 'Switch to English' : '切换到中文'} onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}><AdventureIcon name="language" /> {language === 'zh' ? '中' : 'EN'}</button>
        </nav>
        {children}
      </div>
    </div>
  )
}
