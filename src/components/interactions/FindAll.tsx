import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { LessonOption, LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'
import Button from '@/components/ui/Button'

interface FindAllProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
}

/**
 * FindAll Component（找一找）
 *
 * - 一堆卡片里有好几张是要找的（correct 为 true），把它们全部点出来
 * - 点对了卡片打勾并读出名字；点错了轻轻晃一下，只记次数
 * - 错到 hints.after 次后，还没找到的目标卡片闪烁提示
 * - labels 为 'quiet' 时图下写小字单词给陪着的大人看，上面有按钮可以遮住
 * - 全部找到后显示答对反馈，稍后进入下一关
 */
const FindAll: React.FC<FindAllProps> = ({ stage, onComplete }) => {
    const [tiles, setTiles] = useState<LessonOption[]>([])
    const [found, setFound] = useState<string[]>([])
    const [shakingId, setShakingId] = useState<string | null>(null)
    const [mistakes, setMistakes] = useState(0)
    const [hideWords, setHideWords] = useState(false)
    const doneRef = useRef(false)
    const { play } = useClipPlayer()
    const { t, language } = useTranslation()

    const options = stage.options || []
    const targetCount = options.filter((option) => option.correct).length
    const promptText = getLocalizedText(stage.prompt, language)
    const allFound = targetCount > 0 && found.length === targetCount
    const showHint = !!stage.hints && mistakes >= stage.hints.after
    // labels: 'quiet' 时图下有小字单词给大人看，可以遮住
    const labelled = stage.labels === 'quiet'

    useEffect(() => {
        setTiles(shuffleArray(options))
        setFound([])
        setShakingId(null)
        setMistakes(0)
        doneRef.current = false
    }, [stage.id])

    useEffect(() => {
        if (!allFound || doneRef.current) return
        doneRef.current = true
        const correctAudio = stage.feedback.correct.audioUrl
        const timers = [
            window.setTimeout(() => correctAudio && play(correctAudio), 700),
            window.setTimeout(() => onComplete(mistakes), 2400),
        ]
        return () => timers.forEach((id) => window.clearTimeout(id))
    }, [allFound])

    const handleTap = (option: LessonOption) => {
        if (allFound || found.includes(option.id)) return
        if (option.correct) {
            setFound((prev) => [...prev, option.id])
            if (option.audioUrl) play(option.audioUrl)
            return
        }
        setMistakes((n) => n + 1)
        setShakingId(option.id)
        window.setTimeout(() => setShakingId((id) => (id === option.id ? null : id)), 500)
    }

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            <div className="text-center mb-4">
                {promptText && <h2 className="text-3xl font-bold mb-3">{promptText}</h2>}
                {stage.promptAudio && <AudioPlayer audioUrl={stage.promptAudio} autoPlay className="justify-center" />}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
                <div className="text-xl font-bold text-gray-600">
                    {t('foundCount')} {found.length} / {targetCount}
                </div>
                {labelled && (
                    <Button
                        onClick={() => setHideWords((hidden) => !hidden)}
                        variant="outline"
                        size="small"
                        aria-pressed={hideWords}
                        className={hideWords ? '!bg-primary !text-white' : ''}
                    >
                        {t('hideWords')}
                    </Button>
                )}
            </div>

            <div className="grid grid-cols-4 md:grid-cols-6 gap-3 md:gap-4 w-full max-w-4xl">
                {tiles.map((option) => {
                    const isFound = found.includes(option.id)
                    const isHinted = showHint && option.correct && !isFound
                    return (
                        <motion.button
                            key={option.id}
                            onClick={() => handleTap(option)}
                            aria-label={option.value}
                            className={`
                relative aspect-square flex flex-col rounded-2xl border-4 bg-white touch-manipulation cursor-pointer transition-colors duration-300
                ${isFound ? 'border-success bg-green-50' : isHinted ? 'border-yellow-400' : 'border-transparent'}
              `}
                            animate={
                                shakingId === option.id
                                    ? { x: [-8, 8, -8, 8, 0] }
                                    : isHinted
                                      ? { scale: [1, 1.08, 1] }
                                      : { x: 0, scale: isFound ? 0.92 : 1 }
                            }
                            transition={isHinted ? { duration: 0.8, repeat: Infinity } : { duration: 0.4 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            {option.image && <img src={option.image} alt="" className="w-full flex-1 min-h-0 object-contain" draggable={false} />}
                            {labelled && !hideWords && <div className="text-sm md:text-base text-gray-500 leading-tight pb-1">{option.value}</div>}
                            {isFound && (
                                <motion.span
                                    className="absolute -top-2 -right-2 text-3xl"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', duration: 0.4 }}
                                >
                                    ✅
                                </motion.span>
                            )}
                        </motion.button>
                    )
                })}
            </div>

            <div className="mt-6 min-h-[48px] text-3xl font-bold text-center">
                {allFound && (
                    <motion.div className="text-success" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                        {getLocalizedText(stage.feedback.correct.message, language)}
                    </motion.div>
                )}
            </div>
        </div>
    )
}

export default FindAll
