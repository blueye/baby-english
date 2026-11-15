import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { LessonOption, LessonStage } from '@/types'
import Button from '@/components/ui/Button'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface FlashCardsProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
}

/** 宽屏每行几张卡；Tailwind 只认完整写出的类名，所以列出来 */
const ROW_CLASS: Record<number, string> = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-5' }

/**
 * FlashCards Component（认一认）
 *
 * - 把本关的单词卡全部摆出来，点卡片听读音，听过的卡片右上角亮星
 * - "全部读一遍"按顺序朗读并高亮当前卡片
 * - "遮住单词"让家长先让孩子说，再点卡片核对
 * - 每张卡都听过后才出现"下一步"；本关不计对错
 */
const FlashCards: React.FC<FlashCardsProps> = ({ stage, onComplete }) => {
    const [heard, setHeard] = useState<string[]>([])
    const [revealed, setRevealed] = useState<string[]>([])
    const [activeId, setActiveId] = useState<string | null>(null)
    const [playingAll, setPlayingAll] = useState(false)
    const [hideWords, setHideWords] = useState(false)
    // 每次打断"全部读一遍"都递增，正在进行的朗读循环看到变化就退出
    const runRef = useRef(0)
    const playAllStartedRef = useRef(0)
    const { play, stop } = useClipPlayer()
    const { t, language } = useTranslation()

    const options = stage.options || []
    const promptText = getLocalizedText(stage.prompt, language)
    const allHeard = options.length > 0 && heard.length === options.length

    useEffect(() => {
        setHeard([])
        setRevealed([])
        setActiveId(null)
        setPlayingAll(false)
        setHideWords(false)
        return () => {
            runRef.current++
        }
    }, [stage.id])

    const markHeard = (id: string) => {
        setHeard((prev) => (prev.includes(id) ? prev : [...prev, id]))
        setRevealed((prev) => (prev.includes(id) ? prev : [...prev, id]))
    }

    const cancelPlayAll = () => {
        runRef.current++
        setPlayingAll(false)
        setActiveId(null)
    }

    const handleCardClick = (option: LessonOption) => {
        cancelPlayAll()
        markHeard(option.id)
        if (option.audioUrl) play(option.audioUrl)
    }

    const handlePlayAll = async () => {
        if (playingAll) {
            // 刚开始读就又点到，多半是连点，不当作"停止"
            if (Date.now() - playAllStartedRef.current < 800) return
            cancelPlayAll()
            stop()
            return
        }
        const run = ++runRef.current
        playAllStartedRef.current = Date.now()
        setPlayingAll(true)
        for (const option of options) {
            if (runRef.current !== run) return
            setActiveId(option.id)
            markHeard(option.id)
            const finished = option.audioUrl ? await play(option.audioUrl) : true
            if (!finished || runRef.current !== run) return
            await new Promise((resolve) => setTimeout(resolve, 400))
        }
        if (runRef.current === run) {
            setActiveId(null)
            setPlayingAll(false)
        }
    }

    const handleNext = () => {
        cancelPlayAll()
        stop()
        onComplete(0)
    }

    const toggleHideWords = () => {
        setHideWords((prev) => !prev)
        setRevealed([])
    }

    return (
        <div className="flex flex-col items-center p-6">
            {promptText && <h2 className="text-3xl font-bold mb-6 text-center">{promptText}</h2>}

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
                <Button onClick={handlePlayAll} variant="secondary" size="small">
                    {playingAll ? `⏹ ${t('stopPlaying')}` : `🔊 ${t('playAll')}`}
                </Button>
                <Button
                    onClick={toggleHideWords}
                    variant="outline"
                    size="small"
                    aria-pressed={hideWords}
                    className={hideWords ? '!bg-primary !text-white' : ''}
                >
                    {t('hideWords')}
                </Button>
                <div className="text-xl font-bold text-gray-600">
                    {t('heardCount')} {heard.length} / {options.length}
                </div>
            </div>

            {/* Cards */}
            <div className={`grid grid-cols-2 ${ROW_CLASS[stage.rowOf ?? 5] ?? ROW_CLASS[5]} gap-4 w-full max-w-6xl`}>
                {options.map((option) => {
                    const isHeard = heard.includes(option.id)
                    const isActive = activeId === option.id
                    const showWord = !hideWords || revealed.includes(option.id)

                    return (
                        <motion.button
                            key={option.id}
                            onClick={() => handleCardClick(option)}
                            className={`
                relative flex flex-col items-stretch overflow-hidden rounded-3xl border-4 bg-white
                touch-manipulation cursor-pointer transition-shadow duration-300
                ${isActive ? 'border-secondary ring-4 ring-secondary' : 'border-info'}
              `}
                            animate={isActive ? { scale: 1.05 } : { scale: 1 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                        >
                            {option.image && (
                                <img
                                    src={option.image}
                                    alt={showWord ? option.value : ''}
                                    className="w-full aspect-[4/3] object-cover"
                                />
                            )}
                            <div className="border-t-4 border-info py-3 text-2xl font-bold text-center">
                                {showWord ? option.value : <span className="text-gray-300">???</span>}
                            </div>

                            {isHeard && (
                                <motion.div
                                    className="absolute top-2 right-2 text-3xl"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', duration: 0.4 }}
                                >
                                    ⭐
                                </motion.div>
                            )}
                        </motion.button>
                    )
                })}
            </div>

            {/* Next */}
            <div className="mt-8">
                {allHeard ? (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Button onClick={handleNext} variant="success" size="large">
                            {t('nextStep')}
                        </Button>
                    </motion.div>
                ) : (
                    <div className="text-xl text-gray-500">{t('tapEveryCard')}</div>
                )}
            </div>
        </div>
    )
}

export default FlashCards
