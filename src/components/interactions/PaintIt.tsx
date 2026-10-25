import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LessonOption, LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface PaintItProps {
    stage: LessonStage
    onComplete: (correct: boolean, attempts: number) => void
}

/**
 * PaintIt Component（涂一涂）
 *
 * - 中间是一张还没上色的图（promptImage），下面一排颜料罐；听指令（"Paint the apple red!"）选对颜色
 * - 选对了图片换成上好色的样子（revealImage），读出结束语（stage.finale）后进入下一关
 * - 选错了颜料罐晃一下；错到 hints.after 次后对的颜料罐闪烁提示，错满 4 次自动通过
 */
const PaintIt: React.FC<PaintItProps> = ({ stage, onComplete }) => {
    const [pots, setPots] = useState<LessonOption[]>([])
    const [attempts, setAttempts] = useState(0)
    const [shakingId, setShakingId] = useState<string | null>(null)
    const [painted, setPainted] = useState(false)
    const { play } = useClipPlayer()
    const { t, language } = useTranslation()

    const promptText = getLocalizedText(stage.prompt, language)
    const showHint = !!stage.hints && attempts >= stage.hints.after && !painted

    useEffect(() => {
        setPots(shuffleArray(stage.options || []))
        setAttempts(0)
        setShakingId(null)
        setPainted(false)
    }, [stage.id])

    const finish = async (correct: boolean, tries: number) => {
        setPainted(true)
        if (stage.finale) await play(stage.finale.audioUrl)
        window.setTimeout(() => onComplete(correct, tries), 900)
    }

    const handleTap = (option: LessonOption) => {
        if (painted) return
        const tries = attempts + 1
        setAttempts(tries)
        if (option.correct) {
            finish(tries === 1, tries)
            return
        }
        setShakingId(option.id)
        window.setTimeout(() => setShakingId((id) => (id === option.id ? null : id)), 500)
        if (tries >= 4) finish(false, tries)
    }

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            <div className="text-center mb-4">
                {promptText && <h2 className="text-3xl font-bold mb-3">{promptText}</h2>}
                {stage.promptAudio && <AudioPlayer audioUrl={stage.promptAudio} autoPlay className="justify-center" />}
            </div>

            <div className="relative w-full max-w-md aspect-[4/3] rounded-3xl border-4 border-info bg-white shadow-lg overflow-hidden">
                {stage.promptImage && <img src={stage.promptImage} alt="" className="absolute inset-0 w-full h-full object-contain" />}
                <AnimatePresence>
                    {painted && stage.revealImage && (
                        <motion.img
                            key="painted"
                            src={stage.revealImage}
                            alt=""
                            className="absolute inset-0 w-full h-full object-contain"
                            initial={{ clipPath: 'inset(0 100% 0 0)' }}
                            animate={{ clipPath: 'inset(0 0% 0 0)' }}
                            transition={{ duration: 0.9, ease: 'easeInOut' }}
                        />
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-4 min-h-[72px] text-center">
                {painted && stage.finale && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                        <div className="text-3xl font-bold text-success">{stage.finale.text.en}</div>
                        <div className="text-lg text-gray-500">{stage.finale.text.zh}</div>
                    </motion.div>
                )}
            </div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-2">
                {pots.map((option) => {
                    const isHinted = showHint && option.correct
                    return (
                        <motion.button
                            key={option.id}
                            onClick={() => handleTap(option)}
                            disabled={painted}
                            aria-label={option.value}
                            className={`
                w-24 h-24 md:w-28 md:h-28 rounded-3xl border-4 bg-white touch-manipulation transition-colors duration-300
                ${isHinted ? 'border-yellow-400' : 'border-gray-200'} ${painted ? 'cursor-default' : 'cursor-pointer'}
              `}
                            animate={
                                shakingId === option.id ? { x: [-8, 8, -8, 8, 0] } : isHinted ? { scale: [1, 1.1, 1] } : { x: 0, scale: 1 }
                            }
                            transition={isHinted ? { duration: 0.8, repeat: Infinity } : { duration: 0.4 }}
                            whileTap={painted ? {} : { scale: 0.9 }}
                        >
                            {option.image && <img src={option.image} alt="" className="w-full h-full object-contain p-1" draggable={false} />}
                        </motion.button>
                    )
                })}
            </div>
            {shakingId && <div className="mt-3 text-xl font-bold text-warning">{t('tryAgain')}</div>}
        </div>
    )
}

export default PaintIt
