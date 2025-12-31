import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useUserStore } from '@/stores/userStore'

// Placeholder for lesson map data
const S1_THEMES = [
    { id: 'numbers', name: '数字', icon: '🔢', lessons: 4 },
    { id: 'colors', name: '颜色', icon: '🎨', lessons: 3 },
    { id: 'animals', name: '动物', icon: '🐱', lessons: 4 },
    { id: 'farm', name: '农场', icon: '🚜', lessons: 3 },
    { id: 'fruits', name: '水果', icon: '🍎', lessons: 4 },
    { id: 'social', name: '社交', icon: '👋', lessons: 3 },
    { id: 'body', name: '身体', icon: '💪', lessons: 3 },
    { id: 'family', name: '家人', icon: '👨‍👩‍👧‍👦', lessons: 2 },
]

const LearningMapPage: React.FC = () => {
    const navigate = useNavigate()
    const { profile } = useUserStore()

    const handleThemeClick = (themeId: string) => {
        console.log('[LearningMapPage] Theme clicked:', themeId)

        const theme = S1_THEMES.find(t => t.id === themeId)
        if (!theme) return

        // Find first incomplete lesson
        let targetLesson = 1
        if (profile?.lessons) {
            console.log('[LearningMapPage] Profile lessons:', profile.lessons)
            // Check lessons 1 to N
            for (let i = 1; i <= theme.lessons; i++) {
                const lessonId = `s1-${themeId}-${i}`
                console.log('[LearningMapPage] Checking lesson:', lessonId, 'completed:', profile.lessons[lessonId]?.completed)
                if (!profile.lessons[lessonId]?.completed) {
                    targetLesson = i
                    break
                }
            }
            // If all completed (loop finished without finding incomplete), targetLesson remains 1 (review)
            // Or we could set it to the last lesson? 
            // If I finished all 4, and I click, maybe I want to play lesson 1 again.
        }

        const finalLessonId = `s1-${themeId}-${targetLesson}`
        console.log('[LearningMapPage] Navigating to lesson:', finalLessonId)
        navigate(`/lesson/${finalLessonId}`)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <Button
                        onClick={() => navigate('/')}
                        variant="outline"
                        size="medium"
                        icon={<span className="text-2xl">🏠</span>}
                    >
                        返回首页
                    </Button>

                    <h1 className="text-4xl font-bold text-center">
                        S1 学习地图
                    </h1>

                    <div className="w-40" /> {/* Spacer for centering */}
                </div>

                {/* Theme Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {S1_THEMES.map((theme, index) => {
                        // Check if theme is unlocked (first theme always unlocked)
                        const isUnlocked = index === 0 || (profile?.lessons &&
                            Object.keys(profile.lessons).some(key => key.includes(S1_THEMES[index - 1].id)))

                        const completedLessons = profile?.lessons
                            ? Object.keys(profile.lessons).filter(key =>
                                key.includes(theme.id) && profile.lessons[key].completed
                            ).length
                            : 0

                        return (
                            <motion.div
                                key={theme.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card
                                    variant="lesson"
                                    locked={!isUnlocked}
                                    completed={completedLessons === theme.lessons}
                                    onClick={() => isUnlocked && handleThemeClick(theme.id)}
                                    className="h-64 flex flex-col items-center justify-center relative"
                                >
                                    <div className="text-8xl mb-4">{theme.icon}</div>
                                    <h3 className="text-3xl font-bold mb-2">{theme.name}</h3>
                                    <p className="text-lg text-gray-600">
                                        {completedLessons} / {theme.lessons} 完成
                                    </p>

                                    {/* Progress indicator */}
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-success rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(completedLessons / theme.lessons) * 100}%` }}
                                                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                                            />
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Coming Soon */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    <p className="text-2xl text-gray-500">
                        更多主题即将推出... 🚀
                    </p>
                </motion.div>
            </div>
        </div>
    )
}

export default LearningMapPage
