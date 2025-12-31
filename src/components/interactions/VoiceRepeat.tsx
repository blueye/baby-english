import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import Button from '@/components/ui/Button'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface VoiceRepeatProps {
    stage: LessonStage
    onComplete: (correct: boolean, attempts: number) => void
}

const VoiceRepeat: React.FC<VoiceRepeatProps> = ({ stage, onComplete }) => {
    const [isListening, setIsListening] = useState(false)
    const [transcript, setTranscript] = useState('')
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
    const [attempts, setAttempts] = useState(0)
    const [permissionDenied, setPermissionDenied] = useState(false)
    const { t, language } = useTranslation()

    // Get localized prompt text
    const promptText = getLocalizedText(stage.prompt, language)

    const recognitionRef = useRef<any>(null)

    // Initialize Web Speech API
    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
            recognitionRef.current = new SpeechRecognition()
            recognitionRef.current.continuous = false
            recognitionRef.current.interimResults = false
            recognitionRef.current.lang = 'en-US'

            recognitionRef.current.onresult = (event: any) => {
                const result = event.results[0][0].transcript.toLowerCase().trim()
                setTranscript(result)
                checkAnswer(result)
            }

            recognitionRef.current.onerror = (event: any) => {
                console.error('Speech recognition error:', event.error)
                setIsListening(false)

                if (event.error === 'not-allowed' || event.error === 'permission-denied') {
                    setPermissionDenied(true)
                }
            }

            recognitionRef.current.onend = () => {
                setIsListening(false)
            }
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop()
            }
        }
    }, [])

    const checkAnswer = (spokenText: string) => {
        const targetWords = stage.targetWords || []
        const newAttempts = attempts + 1
        setAttempts(newAttempts)

        // Lenient matching - check if any target word is in the spoken text
        const isCorrect = targetWords.some(word =>
            spokenText.includes(word.toLowerCase())
        )

        if (isCorrect) {
            setFeedback('correct')
            setTimeout(() => {
                onComplete(true, newAttempts)
            }, 2000)
        } else {
            setFeedback('incorrect')

            // Give participation points even if incorrect (lenient for voice)
            if (newAttempts >= 3) {
                setTimeout(() => {
                    onComplete(false, newAttempts)
                }, 2000)
            } else {
                // Allow retry
                setTimeout(() => {
                    setFeedback(null)
                    setTranscript('')
                }, 2000)
            }
        }
    }

    const startListening = () => {
        if (!recognitionRef.current) {
            alert(t('browserNotSupported'))
            return
        }

        setTranscript('')
        setFeedback(null)
        setIsListening(true)

        try {
            recognitionRef.current.start()
        } catch (error) {
            console.error('Failed to start recognition:', error)
            setIsListening(false)
        }
    }

    const handleSkip = () => {
        // Voice stages are optional, give base completion
        onComplete(false, 0)
    }

    if (permissionDenied) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[600px] p-6">
                <div className="text-center max-w-2xl">
                    <div className="text-8xl mb-6">🎤</div>
                    <h2 className="text-3xl font-bold mb-4">{t('micPermissionNeeded')}</h2>
                    <p className="text-xl text-gray-600 mb-8">
                        {t('micPermissionMessage')}
                    </p>
                    <Button
                        onClick={handleSkip}
                        variant="outline"
                        size="large"
                    >
                        {t('skipThisLevel')}
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-6">
            {/* Prompt */}
            <div className="mb-8 text-center">
                {promptText && (
                    <h2 className="text-3xl font-bold mb-4">{promptText}</h2>
                )}
                {stage.promptAudio && (
                    <AudioPlayer
                        audioUrl={stage.promptAudio}
                        autoPlay={true}
                        showControls={true}
                        className="justify-center mb-6"
                    />
                )}
                <p className="text-xl text-gray-600">
                    {t('listenAndRepeat')}
                </p>
            </div>

            {/* Microphone Button */}
            <motion.div
                className="mb-8"
                animate={isListening ? { scale: [1, 1.1, 1] } : {}}
                transition={isListening ? { repeat: Infinity, duration: 1.5 } : {}}
            >
                <Button
                    onClick={startListening}
                    disabled={isListening || !!feedback}
                    size="large"
                    variant={isListening ? 'warning' : 'primary'}
                    className="w-48 h-48 rounded-full"
                >
                    <span className="text-8xl">{isListening ? '🎙️' : '🎤'}</span>
                </Button>
            </motion.div>

            {/* Status */}
            <div className="text-center mb-6">
                {isListening && (
                    <motion.p
                        className="text-2xl font-bold text-primary"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        {t('listening')}
                    </motion.p>
                )}
                {transcript && !feedback && (
                    <p className="text-xl text-gray-600">
                        {t('recognized')}: "{transcript}"
                    </p>
                )}
            </div>

            {/* Feedback */}
            {feedback && (
                <motion.div
                    className="text-center mb-8"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    {feedback === 'correct' ? (
                        <>
                            <div className="text-8xl mb-4">🎉</div>
                            <p className="text-3xl font-bold text-success">{t('greatPronunciation')}</p>
                            <p className="text-xl text-gray-600 mt-2">{t('recognized')}: "{transcript}"</p>
                        </>
                    ) : (
                        <>
                            <div className="text-8xl mb-4">😊</div>
                            <p className="text-3xl font-bold text-warning">{t('keepItUp')}</p>
                            <p className="text-xl text-gray-600 mt-2">{t('recognized')}: "{transcript}"</p>
                        </>
                    )}
                </motion.div>
            )}

            {/* Skip Button */}
            {!feedback && (
                <Button
                    onClick={handleSkip}
                    variant="outline"
                    size="medium"
                >
                    {t('skipThisLevel')} →
                </Button>
            )}

            {/* Attempts counter */}
            <div className="mt-4 text-sm text-gray-500">
                {t('attempts')}: {attempts}
            </div>

            {/* Helper text */}
            <div className="mt-6 text-center text-sm text-gray-500 max-w-md">
                <p>{t('voiceTip')}</p>
                <p className="mt-2">{t('speakClearly')}</p>
            </div>
        </div>
    )
}

export default VoiceRepeat
