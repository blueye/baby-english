import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LessonOption, LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface TapSpotProps {
    stage: LessonStage
    onComplete: (correct: boolean, attempts: number) => void
}

/**
 * TapSpot Component（点一点）
 *
 * - 一张大图上有几块点击区域（option.hotspot，按图片宽高的百分比），听指令（"Touch your nose!"）点对的位置
 * - 同一个答案可以有几块区域（两只眼睛），点中任意一块都算对
 * - 点对了区域亮起绿圈并读出 option 的音频，稍后进入下一关；点错了那块闪一下，只记次数
 * - 错到 hints.after 次后对的区域闪烁提示，错满 4 次自动通过
 */
const TapSpot: React.FC<TapSpotProps> = ({ stage, onComplete }) => {
    const [attempts, setAttempts] = useState(0)
    const [wrongId, setWrongId] = useState<string | null>(null)
    const [doneId, setDoneId] = useState<string | null>(null)
    const [portrait, setPortrait] = useState(false)
    const { play } = useClipPlayer()
    const { t, language } = useTranslation()

    const options = stage.options || []
    const promptText = getLocalizedText(stage.prompt, language)
    const showHint = !!stage.hints && attempts >= stage.hints.after && !doneId

    useEffect(() => {
        setAttempts(0)
        setWrongId(null)
        setDoneId(null)
    }, [stage.id])

    const finish = (option: LessonOption, correct: boolean, tries: number) => {
        setDoneId(option.id)
        const audio = option.audioUrl ?? stage.feedback.correct.audioUrl
        if (audio) play(audio)
        window.setTimeout(() => onComplete(correct, tries), 1600)
    }

    const handleTap = (option: LessonOption) => {
        if (doneId) return
        const tries = attempts + 1
        setAttempts(tries)
        if (option.correct) {
            finish(option, tries === 1, tries)
            return
        }
        setWrongId(option.id)
        window.setTimeout(() => setWrongId((id) => (id === option.id ? null : id)), 600)
        if (tries >= 4) {
            const answer = options.find((o) => o.correct)
            if (answer) finish(answer, false, tries)
        }
    }

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            <div className="text-center mb-4">
                {promptText && <h2 className="text-3xl font-bold mb-3">{promptText}</h2>}
                {stage.promptAudio && <AudioPlayer audioUrl={stage.promptAudio} autoPlay className="justify-center" />}
            </div>

            {/* 竖图按屏幕高度放大，横图按宽度放大，都一屏放下；点击区域按百分比跟着缩放 */}
            <div
                className={`relative rounded-3xl overflow-hidden border-4 border-info bg-white shadow-lg ${portrait ? 'inline-block' : 'w-full max-w-4xl'}`}
            >
                {stage.promptImage && (
                    <img
                        src={stage.promptImage}
                        alt=""
                        className={portrait ? 'block w-auto' : 'block w-full h-auto'}
                        style={portrait ? { height: 'max(360px, calc(100vh - 370px))' } : undefined}
                        onLoad={(e) => setPortrait(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth)}
                        draggable={false}
                    />
                )}
                {options.map((option) => {
                    if (!option.hotspot) return null
                    const { x, y, w, h } = option.hotspot
                    const isDone = doneId === option.id
                    const isWrong = wrongId === option.id
                    const isHinted = showHint && option.correct
                    return (
                        <motion.button
                            key={option.id}
                            onClick={() => handleTap(option)}
                            aria-label={option.value}
                            className={`
                absolute min-w-0 min-h-0 rounded-full touch-manipulation cursor-pointer border-4 transition-colors duration-300
                ${isDone ? 'border-success bg-green-300/30' : isWrong ? 'border-error bg-red-300/30' : isHinted ? 'border-yellow-400 bg-yellow-200/30' : 'border-transparent'}
              `}
                            style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
                            animate={isHinted ? { scale: [1, 1.12, 1] } : isDone ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                            transition={isHinted ? { duration: 0.8, repeat: Infinity } : { duration: 0.4 }}
                        />
                    )
                })}
            </div>

            <div className="mt-4 min-h-[44px] text-3xl font-bold text-center">
                {doneId && (
                    <motion.div className="text-success" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                        {getLocalizedText(stage.feedback.correct.message, language)}
                    </motion.div>
                )}
                {wrongId && !doneId && <div className="text-warning text-xl">{t('tryAgain')}</div>}
            </div>
        </div>
    )
}

export default TapSpot
