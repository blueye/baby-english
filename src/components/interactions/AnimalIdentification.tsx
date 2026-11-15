import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface AnimalIdentificationProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
}

/**
 * AnimalIdentification Component
 * 
 * New interaction type for S1-Animals:
 * - Shows an animal image with question "What's this animal?"
 * - Provides 3 audio answer options with full sentences ("It's a hamster", etc.)
 * - Children tap buttons to hear options and select the correct one
 * - Encourages sentence-level comprehension vs. single-word recognition
 * 
 * UX Requirements (from requirements.md):
 * - Button size: ≥56dp minimum
 * - Animation: 300-600ms
 * - Border radius: ≥12px
 * - Forgiving error handling with hints after 2 attempts
 */
const AnimalIdentification: React.FC<AnimalIdentificationProps> = ({ stage, onComplete }) => {
    const [attempts, setAttempts] = useState(0)
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
    const [showHint, setShowHint] = useState(false)
    const [playingAudioId, setPlayingAudioId] = useState<string | null>(null)
    const [shuffledOptions, setShuffledOptions] = useState<typeof stage.options>([]);
    const { play } = useClipPlayer()
    const { t, language } = useTranslation()

    // Get localized prompt text
    const promptText = getLocalizedText(stage.prompt, language)

    const options = stage.options || []

    // Reset state when stage changes and shuffle options
    useEffect(() => {
        setAttempts(0)
        setSelectedId(null)
        setFeedback(null)
        setShowHint(false)
        setPlayingAudioId(null)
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
            // Show feedback animation then complete
            setTimeout(() => {
                onComplete(newAttempts - 1)
            }, 1500)
        } else {
            setFeedback('incorrect')

            // Show hint after configured attempts (from requirements.md §7.1)
            if (stage.hints && newAttempts >= stage.hints.after) {
                setShowHint(true)
            }

            // Auto-pass after 4 errors (from requirements.md §7.1)
            if (newAttempts >= 4) {
                setTimeout(() => {
                    onComplete(newAttempts)
                }, 1500)
                return
            }

            // Reset for next attempt
            setTimeout(() => {
                setFeedback(null)
                setSelectedId(null)
            }, 1200)
        }
    }

    const handlePlayAudio = (audioUrl: string, optionId: string) => {
        setPlayingAudioId(optionId)
        // 换听另一个选项时，被打断的这次不清掉新选项的高亮
        play(audioUrl).then(() => setPlayingAudioId((id) => (id === optionId ? null : id)))
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] bg-gradient-to-b from-blue-50 to-purple-50 p-6">
            {/* Question prompt with audio */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">{promptText}</h2>
                {stage.promptAudio && (
                    <AudioPlayer
                        audioUrl={stage.promptAudio}
                        autoPlay
                        className="mx-auto"
                    />
                )}
            </div>

            {/* 宽屏时图片在左、选项在右，题目连同三个选项一屏放下 */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full">
                {/* Animal image display */}
                {stage.promptImage && (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        className="bg-white rounded-3xl p-3 shadow-lg max-w-full"
                    >
                        {/* 按 4:3 放大显示，减少图片四周的留白 */}
                        <img
                            src={stage.promptImage}
                            alt="Animal to identify"
                            className="w-96 max-w-full aspect-[4/3] object-contain rounded-2xl"
                        />
                    </motion.div>
                )}

                {/* Audio answer options */}
                <div className="grid grid-cols-1 gap-4 w-full max-w-md">
                    {(shuffledOptions || []).map((option) => {
                        const isSelected = selectedId === option.id
                        const isCorrect = feedback === 'correct' && isSelected
                        const isIncorrect = feedback === 'incorrect' && isSelected
                        const shouldHighlight = showHint && option.correct
                        const isPlaying = playingAudioId === option.id

                        return (
                            <motion.div
                                key={option.id}
                                whileHover={{ scale: feedback ? 1 : 1.02 }}
                                whileTap={{ scale: feedback ? 1 : 0.98 }}
                                animate={
                                    isIncorrect
                                        ? {
                                            x: [0, -10, 10, -10, 10, 0],
                                            transition: { duration: 0.5 },
                                        }
                                        : {}
                                }
                                className={`
                    relative flex items-stretch min-h-[80px] rounded-2xl overflow-hidden
                    transition-all duration-300
                    ${isCorrect
                                        ? 'bg-green-500 text-white shadow-lg'
                                        : isIncorrect
                                            ? 'bg-red-400 text-white'
                                            : shouldHighlight
                                                ? 'bg-yellow-200 border-4 border-yellow-400 text-gray-800 animate-pulse'
                                                : 'bg-white text-gray-800 shadow-md'
                                    }
                  `}
                            >
                                {/* 喇叭单独占左边整行高的一块正方形，和答案分开，小手听选项时不容易误选 */}
                                <button
                                    type="button"
                                    onClick={() => option.audioUrl && handlePlayAudio(option.audioUrl, option.id)}
                                    aria-label={t('listenOption')}
                                    className={`
                        flex items-center justify-center w-20 shrink-0
                        border-r-4 border-white touch-manipulation
                        transition-colors duration-300
                        ${isPlaying
                                            ? 'bg-blue-500 text-white'
                                            : isCorrect
                                                ? 'bg-green-600 text-white'
                                                : isIncorrect
                                                    ? 'bg-red-600 text-white'
                                                    : 'bg-blue-100 hover:bg-blue-200'
                                        }
                      `}
                                >
                                    <span className={`text-4xl ${isPlaying ? 'animate-pulse' : ''}`}>🔊</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleOptionClick(option.id)}
                                    disabled={feedback !== null}
                                    className={`
                        flex flex-1 items-center gap-3 px-5 py-4
                        text-lg font-semibold text-left touch-manipulation
                        ${feedback ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-blue-50/60'}
                      `}
                                >
                                    {/* Option text：数字这类很短的答案放大显示 */}
                                    <span className={`flex-1 ${(option.text?.length ?? 0) <= 2 ? 'text-4xl font-bold text-center' : ''}`}>
                                        {option.text}
                                    </span>

                                    {/* Feedback icons */}
                                    {isCorrect && (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="text-2xl"
                                        >
                                            ✓
                                        </motion.span>
                                    )}
                                    {isIncorrect && (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="text-2xl"
                                        >
                                            ✗
                                        </motion.span>
                                    )}
                                </button>
                            </motion.div>
                        )
                    })}
                </div>
            </div>

            {/* Feedback message */}
            {feedback && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-center"
                >
                    <p
                        className={`text-2xl font-bold ${feedback === 'correct' ? 'text-green-600' : 'text-orange-600'
                            }`}
                    >
                        {feedback === 'correct'
                            ? getLocalizedText(stage.feedback.correct.message, language)
                            : getLocalizedText(stage.feedback.incorrect.message, language)}
                    </p>

                    {/* Play feedback audio */}
                    {feedback === 'correct' && stage.feedback.correct.audioUrl && (
                        <AudioPlayer
                            audioUrl={stage.feedback.correct.audioUrl}
                            autoPlay
                            className="hidden"
                        />
                    )}
                    {feedback === 'incorrect' && stage.feedback.incorrect.audioUrl && (
                        <AudioPlayer
                            audioUrl={stage.feedback.incorrect.audioUrl}
                            autoPlay
                            className="hidden"
                        />
                    )}
                </motion.div>
            )}

            {/* Hint message */}
            {showHint && feedback !== 'correct' && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 text-center text-orange-600 font-medium"
                >
                    {t('checkFlashingOption')}
                </motion.div>
            )}
        </div>
    )
}

export default AnimalIdentification
