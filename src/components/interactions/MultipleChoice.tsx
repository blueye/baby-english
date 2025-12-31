import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface MultipleChoiceProps {
    stage: LessonStage
    onComplete: (correct: boolean, attempts: number) => void
}

const MultipleChoice: React.FC<MultipleChoiceProps> = ({ stage, onComplete }) => {
    const [attempts, setAttempts] = useState(0)
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
    const [showHint, setShowHint] = useState(false)
    const [shuffledOptions, setShuffledOptions] = useState<typeof stage.options>([]);
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const { t, language } = useTranslation()

    const options = stage.options || []
    const correctOption = options.find((opt) => opt.correct)

    // Get localized prompt text
    const promptText = getLocalizedText(stage.prompt, language)

    // Reset state when stage changes and shuffle options
    useEffect(() => {
        setAttempts(0)
        setSelectedId(null)
        setFeedback(null)
        setShowHint(false)
        // Shuffle options for randomization
        setShuffledOptions(shuffleArray(options))
    }, [stage.id])

    const playOptionAudio = (audioUrl: string, e: React.MouseEvent) => {
        e.stopPropagation() // Prevent option selection
        if (audioRef.current) {
            audioRef.current.pause()
        }
        audioRef.current = new Audio(audioUrl)
        audioRef.current.play().catch(console.error)
    }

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
            // Show feedback animation then complete
            setTimeout(() => {
                onComplete(true, newAttempts)
            }, 1500)
        } else {
            setFeedback('incorrect')

            // Show hint after configured attempts
            if (stage.hints && newAttempts >= stage.hints.after) {
                setShowHint(true)
            }

            // Auto-pass after 4 errors (from requirements.md)
            if (newAttempts >= 4) {
                setTimeout(() => {
                    onComplete(false, newAttempts)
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

            {/* Options */}
            <div className="grid grid-cols-1 gap-4 max-w-2xl w-full">
                {shuffledOptions.map((option) => {
                    const isSelected = selectedId === option.id
                    const isCorrectAnswer = option.correct && showHint

                    let borderColor = 'border-gray-300'
                    let bgColor = 'bg-white'

                    if (isSelected && feedback === 'correct') {
                        borderColor = 'border-success'
                        bgColor = 'bg-green-50'
                    } else if (isSelected && feedback === 'incorrect') {
                        borderColor = 'border-error'
                        bgColor = 'bg-red-50'
                    } else if (isCorrectAnswer) {
                        borderColor = 'border-yellow-400'
                        bgColor = 'bg-yellow-50'
                    }

                    return (
                        <motion.button
                            key={option.id}
                            onClick={() => handleOptionClick(option.id)}
                            disabled={!!feedback}
                            className={`
                relative p-6 rounded-3xl border-4 ${borderColor} ${bgColor}
                min-h-[100px] flex items-center gap-6
                transition-all duration-300 touch-manipulation
                ${feedback ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-xl active:scale-95'}
              `}
                            whileHover={feedback ? {} : { scale: 1.02, x: 5 }}
                            whileTap={feedback ? {} : { scale: 0.98 }}
                            animate={
                                isSelected && feedback === 'incorrect'
                                    ? { x: [-10, 10, -10, 10, 0], transition: { duration: 0.5 } }
                                    : {}
                            }
                        >
                            {/* Audio Play Button (if option has audio) */}
                            {option.audioUrl && (
                                <button
                                    onClick={(e) => playOptionAudio(option.audioUrl!, e)}
                                    className="flex-shrink-0 w-14 h-14 rounded-full bg-blue-100 hover:bg-blue-200 flex items-center justify-center text-2xl transition-colors"
                                    disabled={!!feedback}
                                >
                                    🔊
                                </button>
                            )}

                            {/* Image (if provided) */}
                            {option.image && (
                                <div className="flex-shrink-0">
                                    <img
                                        src={option.image}
                                        alt={option.value}
                                        className="w-20 h-20 object-contain"
                                    />
                                </div>
                            )}

                            {/* Text */}
                            <div className="flex-1 text-left">
                                <div className="text-2xl font-bold">{option.text || option.value}</div>
                            </div>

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
                                    className="flex-shrink-0 text-5xl"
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

            {/* Attempts counter */}
            <div className="mt-4 text-sm text-gray-500">
                {t('attempts')}: {attempts}
            </div>
        </div>
    )
}

export default MultipleChoice
