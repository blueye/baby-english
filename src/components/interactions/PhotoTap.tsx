import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { LessonOption, LessonStage } from '@/types'
import Button from '@/components/ui/Button'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface PhotoTapProps {
    stage: LessonStage
    onComplete: (correct: boolean, attempts: number) => void
}

/**
 * PhotoTap Component（全家福）
 *
 * - 一张大图上每个人是一个点击区域（option.hotspot，按图片宽高的百分比），点到谁就读出他的句子，头顶弹出名字
 * - 每个人都点过之后播放结束语（stage.finale），并出现"下一步"
 * - 本关不计对错
 */
const PhotoTap: React.FC<PhotoTapProps> = ({ stage, onComplete }) => {
    const [found, setFound] = useState<string[]>([])
    const [activeId, setActiveId] = useState<string | null>(null)
    const [showFinale, setShowFinale] = useState(false)
    // 结束语只播一次；点击里读到的是旧的 state，用 ref 记
    const finalePlayedRef = useRef(false)
    const { play, stop } = useClipPlayer()
    const { t, language } = useTranslation()

    const options = stage.options || []
    const promptText = getLocalizedText(stage.prompt, language)
    const allFound = options.length > 0 && found.length === options.length

    useEffect(() => {
        setFound([])
        setActiveId(null)
        setShowFinale(false)
        finalePlayedRef.current = false
    }, [stage.id])

    const handleTap = async (option: LessonOption) => {
        setActiveId(option.id)
        const next = found.includes(option.id) ? found : [...found, option.id]
        setFound(next)

        // 被下一次点击打断时不接着播结束语，等最后读完的那一下再播
        const finished = option.audioUrl ? await play(option.audioUrl) : true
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

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            {promptText && <h2 className="text-3xl font-bold mb-2 text-center">{promptText}</h2>}
            <div className="text-xl font-bold text-gray-600 mb-4">
                {t('heardCount')} {found.length} / {options.length}
            </div>

            <div className="relative w-full max-w-4xl rounded-3xl overflow-hidden border-4 border-info bg-white shadow-lg">
                {stage.promptImage && <img src={stage.promptImage} alt="" className="w-full h-auto block" draggable={false} />}

                {options.map((option) => {
                    if (!option.hotspot) return null
                    const { x, y, w, h } = option.hotspot
                    const isFound = found.includes(option.id)
                    const isActive = activeId === option.id
                    return (
                        <button
                            key={option.id}
                            onClick={() => handleTap(option)}
                            aria-label={option.value}
                            className={`
                absolute min-w-0 min-h-0 rounded-2xl touch-manipulation cursor-pointer transition-shadow duration-300
                ${isActive ? 'ring-4 ring-secondary bg-white/20' : 'hover:ring-4 hover:ring-white/70'}
              `}
                            style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
                        >
                            {isFound && (
                                <motion.span
                                    className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-base md:text-xl font-bold text-info shadow-md"
                                    initial={{ scale: 0, y: 10 }}
                                    animate={{ scale: isActive ? 1.15 : 1, y: 0 }}
                                    transition={{ type: 'spring', duration: 0.4 }}
                                >
                                    ⭐ {option.value}
                                </motion.span>
                            )}
                        </button>
                    )
                })}

                {showFinale && stage.finale && (
                    <motion.div
                        className="absolute inset-x-0 bottom-0 bg-white/90 py-3 text-center"
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        transition={{ type: 'spring', duration: 0.6 }}
                    >
                        <div className="text-3xl md:text-4xl font-bold text-secondary-dark">❤️ {stage.finale.text.en} ❤️</div>
                        <div className="text-lg text-gray-500 mt-1">{stage.finale.text.zh}</div>
                    </motion.div>
                )}
            </div>

            <div className="mt-6">
                {allFound ? (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Button onClick={handleNext} variant="success" size="large">
                            {t('nextStep')}
                        </Button>
                    </motion.div>
                ) : (
                    <div className="text-xl text-gray-500">{t('tapEveryone')}</div>
                )}
            </div>
        </div>
    )
}

export default PhotoTap
