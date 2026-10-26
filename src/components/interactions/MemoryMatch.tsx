import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { LessonStage } from '@/types'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface MemoryMatchProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
}

interface MemoryCard {
    key: string
    optionId: string
    image?: string
    value: string
    /** 卡片下方的文字，为空时不显示 */
    label: string
    audioUrl?: string
}

/**
 * MemoryMatch Component（翻一翻）
 *
 * - 每个选项生成两张卡片，背面朝上打乱摆放；选项带 pair 时第二张换成 pair 的画面（如数字和数量、大写和小写）
 * - 翻开时读出单词；两张相同就留在正面，不同则 1.5 秒后翻回去
 * - 翻错是游戏的一部分，不计为错误
 */
const MemoryMatch: React.FC<MemoryMatchProps> = ({ stage, onComplete }) => {
    const [deck, setDeck] = useState<MemoryCard[]>([])
    const [openKeys, setOpenKeys] = useState<string[]>([])
    const [matched, setMatched] = useState<string[]>([])
    const [busy, setBusy] = useState(false)
    const [misses, setMisses] = useState(0)
    const timersRef = useRef<number[]>([])
    const { play } = useClipPlayer()
    const { t, language } = useTranslation()

    const options = stage.options || []
    const promptText = getLocalizedText(stage.prompt, language)
    const allMatched = options.length > 0 && matched.length === options.length

    const later = (fn: () => void, ms: number) => {
        timersRef.current.push(window.setTimeout(fn, ms))
    }

    useEffect(() => {
        const cards = options.flatMap((option) =>
            ['a', 'b'].map((copy) => {
                const pair = copy === 'b' ? option.pair : undefined
                return {
                    key: `${option.id}-${copy}`,
                    optionId: option.id,
                    image: pair ? pair.image : option.image,
                    value: option.value,
                    label: pair ? (pair.text ?? '') : stage.labels === 'hide' ? '' : option.value,
                    audioUrl: option.audioUrl,
                }
            })
        )
        setDeck(shuffleArray(cards))
        setOpenKeys([])
        setMatched([])
        setBusy(false)
        setMisses(0)
        return () => {
            timersRef.current.forEach((id) => window.clearTimeout(id))
            timersRef.current = []
        }
    }, [stage.id])

    useEffect(() => {
        if (!allMatched) return
        const correctAudio = stage.feedback.correct.audioUrl
        later(() => {
            if (correctAudio) play(correctAudio)
        }, 700)
        later(() => onComplete(misses), 3000)
    }, [allMatched])

    const handleCardClick = (card: MemoryCard) => {
        if (busy || openKeys.includes(card.key) || matched.includes(card.optionId)) return
        if (card.audioUrl) play(card.audioUrl)

        if (openKeys.length === 0) {
            setOpenKeys([card.key])
            return
        }

        const first = deck.find((c) => c.key === openKeys[0])
        setOpenKeys([openKeys[0], card.key])
        setBusy(true)

        if (first && first.optionId === card.optionId) {
            later(() => {
                setMatched((prev) => [...prev, card.optionId])
                setOpenKeys([])
                setBusy(false)
            }, 600)
        } else {
            setMisses((count) => count + 1)
            later(() => {
                setOpenKeys([])
                setBusy(false)
            }, 1500)
        }
    }

    return (
        <div className="flex flex-col items-center p-6">
            {promptText && <h2 className="text-3xl font-bold mb-6 text-center">{promptText}</h2>}

            <div className="grid grid-cols-4 gap-3 md:gap-4 w-full max-w-2xl">
                {deck.map((card, index) => {
                    const isMatched = matched.includes(card.optionId)
                    const faceUp = isMatched || openKeys.includes(card.key)

                    return (
                        <button
                            key={card.key}
                            onClick={() => handleCardClick(card)}
                            aria-label={faceUp ? card.value : `${t('cardNumber')} ${index + 1}`}
                            className="relative aspect-[3/4] touch-manipulation cursor-pointer"
                            style={{ perspective: 800 }}
                        >
                            <motion.div
                                className="absolute inset-0"
                                style={{ transformStyle: 'preserve-3d' }}
                                animate={{ rotateY: faceUp ? 180 : 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                {/* Back */}
                                <div
                                    className="absolute inset-0 flex items-center justify-center rounded-2xl border-4 border-blue-700 bg-info text-white text-5xl font-bold"
                                    style={{ backfaceVisibility: 'hidden' }}
                                >
                                    ?
                                </div>

                                {/* Front */}
                                <div
                                    className={`absolute inset-0 flex flex-col overflow-hidden rounded-2xl border-4 bg-white ${isMatched ? 'border-success' : 'border-info'}`}
                                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                                >
                                    {card.image && (
                                        <img
                                            src={card.image}
                                            alt=""
                                            className="w-full flex-1 min-h-0 object-cover"
                                        />
                                    )}
                                    {card.label && (
                                        <div className="py-1 text-sm md:text-lg font-bold text-center">{card.label}</div>
                                    )}
                                    {isMatched && (
                                        <div className="absolute top-1 right-1 text-xl md:text-2xl">✅</div>
                                    )}
                                </div>
                            </motion.div>
                        </button>
                    )
                })}
            </div>

            {allMatched && (
                <motion.div
                    className="mt-8 text-3xl font-bold text-success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {t('allMatched')}
                </motion.div>
            )}
        </div>
    )
}

export default MemoryMatch
