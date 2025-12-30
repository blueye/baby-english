import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useGameStore } from '@/stores/gameStore'
import { useUserStore } from '@/stores/userStore'
import { LessonConfig, StageResult } from '@/types'
import ListenTap from '@/components/interactions/ListenTap'
import MultipleChoice from '@/components/interactions/MultipleChoice'
import DragMatch from '@/components/interactions/DragMatch'
import VoiceRepeat from '@/components/interactions/VoiceRepeat'
import AnimalIdentification from '@/components/interactions/AnimalIdentification'
import Button from '@/components/ui/Button'
import ProgressBar from '@/components/ui/ProgressBar'
import Modal from '@/components/ui/Modal'
import { getLessonById } from '@/data/lessons'

const LessonPage: React.FC = () => {
    const { lessonId } = useParams<{ lessonId: string }>()
    const navigate = useNavigate()
    const [lesson, setLesson] = useState<LessonConfig | null>(null)
    const [showCompleteModal, setShowCompleteModal] = useState(false)
    const [finalResults, setFinalResults] = useState<{ stars: number; coins: number } | null>(null)

    const { gameState, startLesson, nextStage, recordStageResult, addError, endLesson, resetGame } = useGameStore()
    const { updateProgress, addSticker, checkAndAwardBadges } = useUserStore()

    // Load lesson data
    useEffect(() => {
        console.log('[LessonPage] Loading lesson:', lessonId)
        
        if (lessonId) {
            const lessonData = getLessonById(lessonId)
            console.log('[LessonPage] Lesson data:', lessonData ? { id: lessonData.id, title: lessonData.title, stages: lessonData.stages.length } : 'NOT FOUND')
            
            if (lessonData) {
                setLesson(lessonData)
                startLesson(lessonId)
            } else {
                // Lesson not found, redirect back
                console.error('[LessonPage] Lesson not found, redirecting to map')
                navigate('/map')
            }
        }

        return () => {
            // Cleanup on unmount
            resetGame()
        }
    }, [lessonId])

    const handleStageComplete = (correct: boolean, attempts: number) => {
        if (!gameState || !lesson) return

        const currentStage = lesson.stages[gameState.currentStageIndex]

        // Record result
        const stageResult: StageResult = {
            stageId: currentStage.id,
            correct,
            attempts,
            timeSpent: 0, // TODO: Track actual time
        }

        recordStageResult(stageResult)

        // Add errors if incorrect
        if (!correct) {
            for (let i = 0; i < attempts - 1; i++) {
                addError()
            }
        }

        // Check if lesson is complete
        if (gameState.currentStageIndex >= lesson.stages.length - 1) {
            // Lesson complete!
            const results = endLesson()
            setFinalResults(results)

            // Update user progress
            updateProgress({
                lessonId: lesson.id,
                completed: true,
                stars: results.stars,
                coins: results.coins,
                attempts: gameState.stageResults.length,
                errors: gameState.totalErrors,
                voiceCompleted: false,
                completedAt: new Date(),
            })

            // Add stickers from lesson rewards
            if (lesson.reward.stickers) {
                lesson.reward.stickers.forEach((stickerId) => {
                    addSticker(stickerId)
                })
            }

            // Check and award badges
            checkAndAwardBadges()

            setShowCompleteModal(true)
        } else {
            // Move to next stage
            nextStage()
        }
    }

    const handleContinue = () => {
        setShowCompleteModal(false)
        navigate('/map')
    }

    if (!lesson || !gameState) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-3xl">加载中...</div>
            </div>
        )
    }

    const currentStage = lesson.stages[gameState.currentStageIndex]

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Top Bar */}
                <div className="mb-6 flex items-center justify-between">
                    <Button
                        onClick={() => {
                            resetGame()
                            navigate('/map')
                        }}
                        variant="outline"
                        size="small"
                    >
                        ← 退出
                    </Button>

                    <div className="flex-1 mx-8">
                        <ProgressBar
                            current={gameState.currentStageIndex + 1}
                            total={lesson.stages.length}
                            size="large"
                            color="primary"
                        />
                    </div>

                    <div className="text-xl font-bold bg-white px-6 py-3 rounded-2xl shadow">
                        {lesson.title}
                    </div>
                </div>

                {/* Stage Content */}
                <div className="bg-white rounded-3xl shadow-2xl p-8">
                    {currentStage.type === 'listen-tap' && (
                        <ListenTap
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'multiple-choice' && (
                        <MultipleChoice
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'drag-match' && (
                        <DragMatch
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'voice-repeat' && (
                        <VoiceRepeat
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'animal-identification' && (
                        <AnimalIdentification
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}
                </div>
            </div>

            {/* Completion Modal */}
            <Modal
                isOpen={showCompleteModal}
                onClose={handleContinue}
                showCloseButton={false}
                size="medium"
            >
                <div className="text-center py-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1, rotate: 360 }}
                        transition={{ type: 'spring', duration: 0.8 }}
                        className="text-9xl mb-6"
                    >
                        🎉
                    </motion.div>

                    <h2 className="text-5xl font-bold mb-6">太棒了!</h2>

                    {finalResults && (
                        <div className="space-y-6 mb-8">
                            {/* Stars */}
                            <div className="flex items-center justify-center gap-4">
                                {[...Array(3)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="text-7xl"
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{
                                            opacity: i < finalResults.stars ? 1 : 0.3,
                                            scale: i < finalResults.stars ? 1 : 0.8
                                        }}
                                        transition={{ delay: i * 0.2 + 0.3 }}
                                    >
                                        ⭐
                                    </motion.div>
                                ))}
                            </div>

                            {/* Coins */}
                            <motion.div
                                className="text-3xl font-bold"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                            >
                                获得 {finalResults.coins} 金币 🪙
                            </motion.div>
                        </div>
                    )}

                    <Button
                        onClick={handleContinue}
                        variant="success"
                        size="large"
                        fullWidth
                    >
                        继续探险
                    </Button>
                </div>
            </Modal>
        </div>
    )
}

export default LessonPage
