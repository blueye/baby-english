import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface ListenTapProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
}

const ListenTap: React.FC<ListenTapProps> = ({ stage, onComplete }) => {
    const [attempts, setAttempts] = useState(0)
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
    const [showHint, setShowHint] = useState(false)
    const [shuffledOptions, setShuffledOptions] = useState<typeof stage.options>([]);
    const { t, language } = useTranslation()
    const { play } = useClipPlayer()

    const options = stage.options || []
    const correctOption = options.find((opt) => opt.correct)
    const threeInRow = options.length === 3

    // Get localized prompt text
    const promptText = getLocalizedText(stage.prompt, language)

    // Auto-play prompt audio on mount and shuffle options
    useEffect(() => {
        // Reset state when stage changes
        setAttempts(0)
        setSelectedId(null)
        setFeedback(null)
        setShowHint(false)
        // Shuffle options for randomization
        setShuffledOptions(shuffleArray(options))
    }, [stage.id])

    const handleOptionClick = (optionId: string) => {
        if (feedback) return // Already answered

        const option = options.find((opt) => opt.id === optionId)
        if (!option) return

        setSelectedId(optionId)
        const isCorrect = option.correct
        const newAttempts = attempts + 1
        setAttempts(newAttempts)

        if (isCorrect) {
            setFeedback('correct')
            // 答对后读出这个选项（单词、字母音），把声音和图对上；读完再进下一关
            const heard = option.audioUrl ? play(option.audioUrl) : Promise.resolve(true)
            const shown = new Promise((resolve) => setTimeout(resolve, 1500))
            Promise.all([heard, shown]).then(() => onComplete(newAttempts - 1))
        } else {
            setFeedback('incorrect')

            // Show hint after configured attempts
            if (stage.hints && newAttempts >= stage.hints.after) {
                setShowHint(true)
            }

            // Auto-pass after 4 errors (from requirements.md)
            if (newAttempts >= 4) {
                setTimeout(() => {
                    onComplete(newAttempts)
                }, 1500)
            } else {
                // Reset for retry
                setTimeout(() => {
                    setSelectedId(null)
                    setFeedback(null)
                }, 1000)
            }
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-6">
            {/* Prompt */}
            <div className="mb-8 text-center">
                {stage.promptImage && (
                    <div className="mb-6">
                        <img
                            src={stage.promptImage}
                            alt="Question"
                            className="w-48 h-48 object-contain mx-auto"
                        />
                    </div>
                )}
                {promptText && (
                    <h2 className="text-3xl font-bold mb-4">{promptText}</h2>
                )}
                {stage.promptAudio && (
                    <AudioPlayer
                        audioUrl={stage.promptAudio}
                        autoPlay={true}
                        showControls={true}
                        className="justify-center"
                    />
                )}
            </div>

            {/* Options Grid */}
            {/* 宽度随屏幕高度收放：选项连同题目一屏放下，笔记本上不用滚动也能看到全部选项；三个选项排一行，其余两两一行 */}
            <div
                className={`grid ${threeInRow ? 'grid-cols-3' : 'grid-cols-2'} gap-4 md:gap-6 w-full`}
                style={{
                    maxWidth: threeInRow
                        ? 'min(60rem, max(30rem, calc((100vh - 470px) * 2 + 48px)))'
                        : 'min(48rem, max(24rem, calc((100vh - 470px) * 4 / 3 + 24px)))',
                }}
            >
                {shuffledOptions.map((option) => {
                    const isSelected = selectedId === option.id
                    const isCorrectAnswer = option.correct && showHint

                    let borderColor = 'border-gray-300'
                    if (isSelected && feedback === 'correct') {
                        borderColor = 'border-success'
                    } else if (isSelected && feedback === 'incorrect') {
                        borderColor = 'border-error'
                    } else if (isCorrectAnswer) {
                        borderColor = 'border-yellow-400'
                    }

                    return (
                        <motion.button
                            key={option.id}
                            onClick={() => handleOptionClick(option.id)}
                            disabled={!!feedback}
                            className={`
                relative p-3 rounded-3xl border-4 ${borderColor}
                bg-white min-h-[160px] flex flex-col items-stretch justify-center
                transition-all duration-300 touch-manipulation
                ${feedback ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-xl active:scale-95'}
              `}
                            whileHover={feedback ? {} : { scale: 1.05, y: -5 }}
                            whileTap={feedback ? {} : { scale: 0.95 }}
                            animate={
                                isSelected && feedback === 'incorrect'
                                    ? { x: [-10, 10, -10, 10, 0], transition: { duration: 0.5 } }
                                    : {}
                            }
                        >
                            {/* Image */}
                            {/* 图片撑满卡片宽度，按 4:3 显示，避免小图周围大片留白 */}
                            {option.image && (
                                <img
                                    src={option.image}
                                    alt={option.value}
                                    className="w-full aspect-[4/3] object-contain rounded-2xl"
                                />
                            )}

                            {/* Text */}
                            {stage.labels !== 'hide' && (
                                <div className={stage.labels === 'quiet' ? 'mt-1 text-lg text-gray-400 text-center' : 'mt-2 text-2xl font-bold text-center'}>
                                    {option.value}
                                </div>
                            )}

                            {/* Hint Highlight */}
                            {isCorrectAnswer && showHint && (
                                <motion.div
                                    className="absolute inset-0 rounded-3xl border-4 border-yellow-400 pointer-events-none"
                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                />
                            )}

                            {/* Feedback Icon */}
                            {isSelected && feedback && (
                                <motion.div
                                    className="absolute top-2 right-2 text-5xl"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1, rotate: 360 }}
                                    transition={{ type: 'spring', duration: 0.5 }}
                                >
                                    {feedback === 'correct' ? '✅' : '❌'}
                                </motion.div>
                            )}
                        </motion.button>
                    )
                })}
            </div>

            {/* Feedback Message */}
            {feedback && (
                <motion.div
                    className="mt-8 text-2xl font-bold text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {feedback === 'correct' ? (
                        <span className="text-success">{t('excellent')}</span>
                    ) : (
                        <span className="text-warning">{t('tryAgain')}</span>
                    )}
                </motion.div>
            )}

            {/* Attempts counter (for debugging) */}
            <div className="mt-4 text-sm text-gray-500">
                {t('attempts')}: {attempts}
            </div>
        </div>
    )
}

export default ListenTap
