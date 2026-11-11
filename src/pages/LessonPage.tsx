import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useGameStore } from '@/stores/gameStore'
import { useUserStore } from '@/stores/userStore'
import { useTranslation, getLocalizedText, TranslationKey } from '@/stores/languageStore'
import { LessonConfig } from '@/types'
import ListenTap from '@/components/interactions/ListenTap'
import MultipleChoice from '@/components/interactions/MultipleChoice'
import DragMatch from '@/components/interactions/DragMatch'
import VoiceRepeat from '@/components/interactions/VoiceRepeat'
import AnimalIdentification from '@/components/interactions/AnimalIdentification'
import FlashCards from '@/components/interactions/FlashCards'
import MemoryMatch from '@/components/interactions/MemoryMatch'
import StoryPlayer from '@/components/interactions/StoryPlayer'
import PhotoTap from '@/components/interactions/PhotoTap'
import CountTap from '@/components/interactions/CountTap'
import FindAll from '@/components/interactions/FindAll'
import PaintIt from '@/components/interactions/PaintIt'
import TapSpot from '@/components/interactions/TapSpot'
import BlendWord from '@/components/interactions/BlendWord'
import BuildWord from '@/components/interactions/BuildWord'
import ShoppingList from '@/components/interactions/ShoppingList'
import Button from '@/components/ui/Button'
import ProgressBar from '@/components/ui/ProgressBar'
import Modal from '@/components/ui/Modal'
import { getLessonById, getLessonsByTheme } from '@/data/lessons'
import { LessonScore, scoreStage } from '@/utils/scoring'
import { practiceRecord } from '@/utils/practice'

const LessonPage: React.FC = () => {
    const { lessonId } = useParams<{ lessonId: string }>()
    const navigate = useNavigate()
    const [lesson, setLesson] = useState<LessonConfig | null>(null)
    const [showCompleteModal, setShowCompleteModal] = useState(false)
    const [finalResults, setFinalResults] = useState<LessonScore | null>(null)
    const isProcessingCompletionRef = useRef(false)
    const { t, language } = useTranslation()

    const { gameState, startLesson, nextStage, recordStageResult, endLesson, resetGame } = useGameStore()
    const { updateProgress, recordPractice, addSticker, checkAndAwardBadges } = useUserStore()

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
            isProcessingCompletionRef.current = false
        }
    }, [lessonId])

    const handleStageComplete = (mistakes: number, hints = 0) => {
        if (!gameState || !lesson) return

        // Prevent duplicate calls
        if (isProcessingCompletionRef.current) {
            console.log('[LessonPage] Already processing completion, ignoring duplicate call')
            return
        }

        isProcessingCompletionRef.current = true

        // Get current stage index before any state changes
        const currentStageIndex = gameState.currentStageIndex
        const currentStage = lesson.stages[currentStageIndex]

        if (!currentStage) {
            console.error('[LessonPage] Current stage not found:', currentStageIndex)
            isProcessingCompletionRef.current = false
            return
        }

        console.log('[LessonPage] Stage completed:', {
            stageId: currentStage.id,
            currentIndex: currentStageIndex,
            totalStages: lesson.stages.length,
            mistakes,
            hints
        })

        recordStageResult({
            stageId: currentStage.id,
            mistakes,
            hints,
            score: scoreStage(currentStage, mistakes, hints),
        })

        // Check if lesson is complete
        if (currentStageIndex >= lesson.stages.length - 1) {
            // Lesson complete!
            console.log('[LessonPage] Lesson complete!')
            const results = endLesson()
            setFinalResults(results)

            // Update user progress
            updateProgress({
                lessonId: lesson.id,
                completed: true,
                stars: results.stars,
                coins: results.coins,
                errors: results.mistakes,
                completedAt: new Date().toISOString(),
            })

            // 这一关的结果刚写进 store，组件里的 gameState 还是旧的，所以直接从 store 读
            const record = practiceRecord(lesson.id, lesson.stages, useGameStore.getState().gameState?.stageResults ?? [])
            if (record) recordPractice(record)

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
            console.log('[LessonPage] Moving to next stage:', currentStageIndex + 1)
            nextStage()
            // Reset the flag after a short delay to allow the next stage to process
            setTimeout(() => {
                isProcessingCompletionRef.current = false
            }, 500)
        }
    }

    const themeId = lesson?.theme.toLowerCase() ?? ''
    const nextLesson = lesson
        ? getLessonsByTheme(lesson.theme).find((item) => item.order > lesson.order)
        : undefined

    const goToLessonList = () => {
        setShowCompleteModal(false)
        navigate(`/theme/${themeId}`)
    }

    const goToNextLesson = () => {
        if (!nextLesson) return
        setShowCompleteModal(false)
        navigate(`/lesson/${nextLesson.id}`)
    }

    if (!lesson || !gameState) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-3xl">{t('loading')}</div>
            </div>
        )
    }

    const currentStage = lesson.stages[gameState.currentStageIndex]

    // If currentStage is undefined, something went wrong
    if (!currentStage) {
        console.error('[LessonPage] Invalid stage index:', gameState.currentStageIndex, 'Total stages:', lesson.stages.length)
        // This shouldn't happen in normal flow, but if it does, reset to first stage
        if (gameState.currentStageIndex > 0) {
            console.log('[LessonPage] Resetting to stage 0')
            startLesson(lesson.id)
        }
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-3xl">{t('loading')}</div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-3 sm:p-6">
            <div className="max-w-7xl mx-auto">
                {/* Top Bar */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <Button
                        onClick={() => {
                            resetGame()
                            navigate(`/theme/${themeId}`)
                        }}
                        variant="outline"
                        size="small"
                    >
                        {t('exit')}
                    </Button>

                    <div className="order-3 w-full sm:order-none sm:w-auto sm:flex-1 sm:mx-8">
                        <ProgressBar
                            current={gameState.currentStageIndex + 1}
                            total={lesson.stages.length}
                            size="large"
                            color="primary"
                        />
                    </div>

                    <div className="max-w-full text-lg sm:text-xl font-bold bg-white px-3 sm:px-6 py-3 rounded-2xl shadow">
                        {getLocalizedText(lesson.title, language)}
                    </div>
                </div>

                {/* Stage Content */}
                <div className="bg-white rounded-3xl shadow-2xl p-3 sm:p-8">
                    {currentStage.type === 'listen-tap' && (
                        <ListenTap
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'multiple-choice' && (
                        <MultipleChoice
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'drag-match' && (
                        <DragMatch
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'voice-repeat' && (
                        <VoiceRepeat
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'animal-identification' && (
                        <AnimalIdentification
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'flash-cards' && (
                        <FlashCards
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'memory-match' && (
                        <MemoryMatch
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'story' && (
                        <StoryPlayer
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'photo-tap' && (
                        <PhotoTap
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'count-tap' && (
                        <CountTap
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'find-all' && (
                        <FindAll
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'paint' && (
                        <PaintIt
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'tap-spot' && (
                        <TapSpot
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'blend' && (
                        <BlendWord
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'build-word' && (
                        <BuildWord
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}

                    {currentStage.type === 'shopping-list' && (
                        <ShoppingList
                            key={currentStage.id}
                            stage={currentStage}
                            onComplete={handleStageComplete}
                        />
                    )}
                </div>
            </div>

            {/* Completion Modal */}
            <Modal
                isOpen={showCompleteModal}
                onClose={goToLessonList}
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

                    {finalResults && (
                        <h2 className="text-5xl font-bold mb-6">{t(`result.${finalResults.stars}` as TranslationKey)}</h2>
                    )}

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

                            {finalResults.scored > 0 && (
                                <motion.div
                                    className="text-2xl text-gray-600"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.9 }}
                                >
                                    {t('perfectRounds')} {finalResults.perfect} / {finalResults.scored}
                                    {finalResults.stars < 3 && (
                                        <div className="mt-2 text-xl font-bold text-secondary-dark">
                                            {t(`result.hint.${finalResults.stars}` as TranslationKey)}
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {/* Coins */}
                            <motion.div
                                className="text-3xl font-bold"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                            >
                                {t('earned')} {finalResults.coins} {t('coins')} 🪙
                            </motion.div>
                        </div>
                    )}

                    {nextLesson ? (
                        <div className="flex flex-col gap-4">
                            <Button onClick={goToNextLesson} variant="success" size="large" fullWidth>
                                {t('nextLesson')} {getLocalizedText(nextLesson.title, language)}
                            </Button>
                            <Button onClick={goToLessonList} variant="outline" size="medium" fullWidth>
                                {t('lessonList')}
                            </Button>
                        </div>
                    ) : (
                        <Button onClick={goToLessonList} variant="success" size="large" fullWidth>
                            {t('lessonList')}
                        </Button>
                    )}
                </div>
            </Modal>
        </div>
    )
}

export default LessonPage
