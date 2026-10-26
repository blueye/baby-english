import { Routes, Route, Navigate, useParams } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import LearningMapPage from '@/pages/LearningMapPage'
import PhonicsMapPage from '@/pages/PhonicsMapPage'
import LessonPage from '@/pages/LessonPage'
import ThemePage from '@/pages/ThemePage'
import RewardPage from '@/pages/RewardPage'
import ReviewPage from '@/pages/ReviewPage'

// 从一课直接进入下一课时路由不变，按课程 id 重新挂载，避免沿用上一课的弹窗和关卡状态
const LessonRoute = () => {
    const { lessonId } = useParams<{ lessonId: string }>()
    return <LessonPage key={lessonId} />
}

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/map" element={<LearningMapPage />} />
            <Route path="/phonics" element={<PhonicsMapPage />} />
            <Route path="/theme/:themeId" element={<ThemePage />} />
            <Route path="/lesson/:lessonId" element={<LessonRoute />} />
            <Route path="/rewards" element={<RewardPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default AppRoutes
