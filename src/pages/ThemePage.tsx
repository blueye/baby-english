import React from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import LanguageSwitch from '@/components/ui/LanguageSwitch'
import { useUserStore } from '@/stores/userStore'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'
import { getThemeById, mapPathOf } from '@/data/themes'
import { getLessonsByTheme } from '@/data/lessons'

/**
 * 主题下的课程列表：孩子或家长自己选学哪一课。
 * 第一个没完成的课标为"接下来"，已完成的课显示得到的星星。
 */
const ThemePage: React.FC = () => {
    const { themeId = '' } = useParams<{ themeId: string }>()
    const navigate = useNavigate()
    const { profile } = useUserStore()
    const { t, language } = useTranslation()

    const theme = getThemeById(themeId)
    if (!theme) {
        return <Navigate to="/map" replace />
    }

    const lessons = getLessonsByTheme(themeId)
    const progress = profile?.lessons ?? {}
    const upNextId = lessons.find((lesson) => !progress[lesson.id]?.completed)?.id

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <Button onClick={() => navigate(mapPathOf(themeId))} variant="outline" size="medium">
                        {mapPathOf(themeId) === '/phonics' ? t('backToPhonics') : t('backToMap')}
                    </Button>
                    <h1 className="order-3 w-full min-w-0 text-3xl md:order-none md:w-auto md:text-4xl font-bold flex items-center gap-3">
                        <span>{theme.icon}</span>
                        {t(theme.nameKey)}
                    </h1>
                    <LanguageSwitch compact />
                </div>

                {/* Lessons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {lessons.map((lesson, index) => {
                        const result = progress[lesson.id]
                        const done = !!result?.completed
                        const isNext = lesson.id === upNextId
                        const startsUnit = lesson.unit !== undefined && lesson.unit !== lessons[index - 1]?.unit

                        let border = 'border-blue-300'
                        if (isNext) border = 'border-secondary ring-4 ring-secondary-light'
                        else if (done) border = 'border-success'

                        return (
                            <React.Fragment key={lesson.id}>
                                {startsUnit && (
                                    <h2 className="md:col-span-2 text-2xl font-bold text-gray-800">
                                        {language === 'zh' ? `第 ${lesson.unit} 单元` : `Unit ${lesson.unit}`}
                                    </h2>
                                )}
                                <motion.button
                                    onClick={() => navigate(`/lesson/${lesson.id}`)}
                                    className={`
                  flex items-center gap-5 min-h-[140px] p-6 rounded-3xl border-4 bg-white text-left shadow-xl
                  touch-manipulation cursor-pointer transition-shadow duration-300 hover:shadow-2xl ${border}
                `}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.08 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    <div
                                        className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold text-white ${done ? 'bg-success' : 'bg-info'}`}
                                    >
                                        {lesson.order}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-2xl font-bold">{getLocalizedText(lesson.title, language)}</div>
                                        {lesson.description && (
                                            <div className="text-lg text-gray-600 mt-1">
                                                {getLocalizedText(lesson.description, language)}
                                            </div>
                                        )}
                                        {done && (
                                            <div className="mt-2 text-2xl">
                                                {[0, 1, 2].map((i) => (
                                                    <span key={i} className={i < result.stars ? '' : 'opacity-25'}>
                                                        ⭐
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        {isNext && (
                                            <div className="mt-2 text-xl font-bold text-secondary-dark">{t('upNext')}</div>
                                        )}
                                    </div>
                                </motion.button>
                            </React.Fragment>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default ThemePage
