import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { LessonOption, LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import Button from '@/components/ui/Button'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface CountTapProps {
    stage: LessonStage
    onComplete: (correct: boolean, attempts: number) => void
}

/**
 * CountTap Component（数一数）
 *
 * - 要数的东西摆成一排，点一个就读出下一个数，并在它身上标出数字；先点哪个都行
 * - 第 k 次点击读 options[k-1] 的音频，所以选项的音频按 one, two, three... 排列
 * - 都数完后显示总数、播放结束语（stage.finale，如 "Five fish!"），出现"下一步"和"再数一遍"
 * - 本关不计对错
 */
const CountTap: React.FC<CountTapProps> = ({ stage, onComplete }) => {
    // 按点击顺序记下的选项 id，下标 + 1 就是它被数到的数
    const [counted, setCounted] = useState<string[]>([])
    const [activeId, setActiveId] = useState<string | null>(null)
    const [showFinale, setShowFinale] = useState(false)
    // 点击里读到的是旧的 state，结束语是否播过用 ref 记
    const finalePlayedRef = useRef(false)
    const { play, stop } = useClipPlayer()
    const { t, language } = useTranslation()

    const options = stage.options || []
    const promptText = getLocalizedText(stage.prompt, language)
    const allCounted = options.length > 0 && counted.length === options.length

    const reset = () => {
        setCounted([])
        setActiveId(null)
        setShowFinale(false)
        finalePlayedRef.current = false
    }

    useEffect(reset, [stage.id])

    const handleTap = async (option: LessonOption) => {
        const already = counted.indexOf(option.id)
        // 数过的再点一下只重读它的数
        if (already >= 0) {
            setActiveId(option.id)
            const audio = options[already].audioUrl
            if (audio) await play(audio)
            return
        }

        const next = [...counted, option.id]
        setCounted(next)
        setActiveId(option.id)
        const audio = options[next.length - 1].audioUrl
        const finished = audio ? await play(audio) : true
        if (!finished) return
        setActiveId(null)
        if (next.length === options.length && stage.finale && !finalePlayedRef.current) {
            finalePlayedRef.current = true
            setShowFinale(true)
            await play(stage.finale.audioUrl)
        }
    }

    const handleNext = () => {
        stop()
        onComplete(true, 1)
    }

    const handleAgain = () => {
        stop()
        reset()
    }

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            <div className="text-center mb-6">
                {promptText && <h2 className="text-3xl font-bold mb-3">{promptText}</h2>}
                {stage.promptAudio && <AudioPlayer audioUrl={stage.promptAudio} autoPlay className="justify-center" />}
            </div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6 w-full max-w-4xl">
                {options.map((option) => {
                    const index = counted.indexOf(option.id)
                    const isCounted = index >= 0
                    const isActive = activeId === option.id
                    return (
                        <motion.button
                            key={option.id}
                            onClick={() => handleTap(option)}
                            aria-label={isCounted ? `${index + 1}` : option.value}
                            className={`
                relative w-24 h-24 md:w-32 md:h-32 rounded-3xl border-4 bg-white touch-manipulation cursor-pointer
                transition-colors duration-300 ${isCounted ? 'border-success' : 'border-gray-200'}
              `}
                            animate={isActive ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                            whileTap={{ scale: 0.92 }}
                            transition={{ duration: 0.4 }}
                        >
                            {option.image && <img src={option.image} alt="" className="w-full h-full object-contain p-2" draggable={false} />}
                            {isCounted && (
                                <motion.span
                                    className="absolute -top-3 -right-3 w-11 h-11 md:w-12 md:h-12 rounded-full bg-secondary text-white text-2xl font-bold flex items-center justify-center shadow-md"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', duration: 0.4 }}
                                >
                                    {index + 1}
                                </motion.span>
                            )}
                        </motion.button>
                    )
                })}
            </div>

            <div className="mt-8 min-h-[140px] flex flex-col items-center">
                {showFinale && stage.finale && (
                    <motion.div
                        className="flex items-center gap-5"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                    >
                        <div className="w-24 h-24 rounded-full bg-secondary text-white text-6xl font-bold flex items-center justify-center shadow-lg">
                            {options.length}
                        </div>
                        <div>
                            <div className="text-4xl font-bold">{stage.finale.text.en}</div>
                            <div className="text-xl text-gray-500 mt-1">{stage.finale.text.zh}</div>
                        </div>
                    </motion.div>
                )}
                {allCounted ? (
                    <motion.div className="flex flex-wrap justify-center gap-4 mt-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Button onClick={handleAgain} variant="outline" size="large">
                            {t('countAgain')}
                        </Button>
                        <Button onClick={handleNext} variant="success" size="large">
                            {t('nextStep')}
                        </Button>
                    </motion.div>
                ) : (
                    <div className="text-xl text-gray-500">{t('tapToCount')}</div>
                )}
            </div>
        </div>
    )
}

export default CountTap
