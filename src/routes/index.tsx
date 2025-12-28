import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import LearningMapPage from '@/pages/LearningMapPage'
import LessonPage from '@/pages/LessonPage'
import RewardPage from '@/pages/RewardPage'
import ReviewPage from '@/pages/ReviewPage'

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/map" element={<LearningMapPage />} />
            <Route path="/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/rewards" element={<RewardPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default AppRoutes
