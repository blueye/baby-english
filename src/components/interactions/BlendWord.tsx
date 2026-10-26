import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LessonOption, LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface BlendWordProps {
    stage: LessonStage
    onComplete: (mistakes: number, hints?: number) => void
}

/** 元音用红色，和拼读课本的习惯一致，孩子一眼看出每个词中间的那个音 */
const VOWELS = new Set(['a', 'e', 'i', 'o', 'u'])

/** 错满这么多次自动通过 */
const MAX_MISTAKES = 3

/**
 * BlendWord Component（拼一拼）
 *
 * 单词拆开显示，每个字母下面一个圆点（拼读课的 sound button），点字母听它的音。
 *
 * - 跟我练（mode: 'guided'）：下一个该点的字母跳动；字母都点过后点箭头，字母合拢，
 *   读出"慢读 + 正常读"（stage.wordAudio），然后出现图片（stage.options）让孩子选。不计分。
 * - 自己试（默认）：图片一开始就在，孩子自己拼、自己选；整词读音要点"听一听"才播放，
 *   算一次提示（onComplete 的 hints）。选对或错满 3 次后才揭示读音。
 *
 * 选错的图片晃一下，错到 hints.after 次后对的图片闪烁。
 */
const BlendWord: React.FC<BlendWordProps> = ({ stage, onComplete }) => {
    const guided = stage.mode === 'guided'
    const [heard, setHeard] = useState<number[]>([])
    const [activeIndex, setActiveIndex] = useState<number | null>(null)
    const [blending, setBlending] = useState(false)
    const [blended, setBlended] = useState(false)
    const [pictures, setPictures] = useState<LessonOption[]>([])
    const [mistakes, setMistakes] = useState(0)
    const [hints, setHints] = useState(0)
    const [shakingId, setShakingId] = useState<string | null>(null)
    const [doneId, setDoneId] = useState<string | null>(null)
    const { play, stop } = useClipPlayer()
    const { t, language } = useTranslation()

    const graphemes = stage.graphemes || []
    const promptText = getLocalizedText(stage.prompt, language)
    const nextIndex = graphemes.findIndex((_, index) => !heard.includes(index))
    const allHeard = nextIndex < 0
    const showPictures = !guided || blended
    const showHint = !!stage.hints && mistakes >= stage.hints.after && !doneId

    useEffect(() => {
        setHeard([])
        setActiveIndex(null)
        setBlending(false)
        setBlended(false)
        setPictures(shuffleArray(stage.options || []))
        setMistakes(0)
        setHints(0)
        setShakingId(null)
        setDoneId(null)
    }, [stage.id])

    const tapLetter = async (index: number) => {
        if (blending || doneId) return
        setActiveIndex(index)
        setHeard((prev) => (prev.includes(index) ? prev : [...prev, index]))
        await play(graphemes[index].audioUrl)
        setActiveIndex((current) => (current === index ? null : current))
    }

    /** 字母合拢、读出整词；返回读完与否 */
    const sayWord = async () => {
        if (!stage.wordAudio) return true
        setBlending(true)
        setBlended(true)
        const finished = await play(stage.wordAudio)
        setBlending(false)
        return finished
    }

    const blendGuided = () => {
        if (!blending) sayWord()
    }

    const askForHelp = () => {
        if (blending || doneId) return
        setHints((count) => count + 1)
        sayWord()
    }

    const finish = async (option: LessonOption, count: number) => {
        setDoneId(option.id)
        // 跟我练已经听过整词，读一遍词就行；自己试到这时才揭示读音
        if (!guided) await sayWord()
        else if (option.audioUrl) await play(option.audioUrl)
        window.setTimeout(() => {
            stop()
            onComplete(count, hints)
        }, 700)
    }

    const pickPicture = (option: LessonOption) => {
        if (doneId || blending) return
        if (option.correct) {
            finish(option, mistakes)
            return
        }
        const count = mistakes + 1
        setMistakes(count)
        setShakingId(option.id)
        window.setTimeout(() => setShakingId((id) => (id === option.id ? null : id)), 500)
        if (count >= MAX_MISTAKES) {
            const answer = pictures.find((picture) => picture.correct)
            if (answer) finish(answer, count)
        }
    }

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            <div className="text-center mb-4">
                <span className={`inline-block px-4 py-1 mb-3 rounded-full text-lg font-bold text-white ${guided ? 'bg-info' : 'bg-primary'}`}>
                    {guided ? t('withMe') : t('onYourOwn')}
                </span>
                {promptText && <h2 className="text-3xl font-bold mb-3">{promptText}</h2>}
                {stage.promptAudio && <AudioPlayer audioUrl={stage.promptAudio} autoPlay className="justify-center" />}
            </div>

            {/* 拼读前字母分开，拼读时合拢成一个词 */}
            <motion.div className="flex items-end justify-center" animate={{ gap: blended ? '0.25rem' : '2.5rem' }} transition={{ duration: 0.8 }}>
                {graphemes.map((grapheme, index) => {
                    const isNext = guided && !blended && index === nextIndex && activeIndex === null
                    const lit = activeIndex === index || blending
                    return (
                        <motion.button
                            key={index}
                            onClick={() => tapLetter(index)}
                            className="flex flex-col items-center min-w-0 min-h-0 px-1 touch-manipulation cursor-pointer"
                            animate={isNext ? { y: [0, -10, 0] } : { y: 0 }}
                            transition={isNext ? { duration: 0.9, repeat: Infinity } : { duration: 0.3 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <motion.span
                                className={`font-letters text-8xl md:text-9xl font-bold leading-none ${VOWELS.has(grapheme.text) ? 'text-red-500' : 'text-blue-700'}`}
                                animate={{ scale: lit ? 1.15 : 1 }}
                                transition={blending ? { duration: 0.4, delay: index * 0.35 } : { duration: 0.2 }}
                            >
                                {grapheme.text}
                            </motion.span>
                            <span
                                className={`mt-3 w-6 h-6 rounded-full border-4 transition-colors duration-300 ${
                                    heard.includes(index) ? 'bg-yellow-400 border-yellow-500' : 'bg-white border-gray-400'
                                }`}
                            />
                        </motion.button>
                    )
                })}
            </motion.div>

            {guided ? (
                <>
                    <motion.button
                        onClick={blendGuided}
                        aria-label={t('blendIt')}
                        className={`mt-4 w-72 max-w-full min-h-0 rounded-full touch-manipulation ${allHeard ? 'cursor-pointer' : 'cursor-default opacity-40'}`}
                        animate={allHeard && !blended ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                        transition={allHeard && !blended ? { duration: 0.9, repeat: Infinity } : { duration: 0.3 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <svg viewBox="0 0 300 50" className="w-full" aria-hidden="true">
                            <path d="M 10 25 H 262" stroke="#D1D5DB" strokeWidth={10} strokeLinecap="round" />
                            {blending && (
                                <path d="M 10 25 H 262" stroke="#F59E0B" strokeWidth={10} strokeLinecap="round" strokeDasharray="252" strokeDashoffset="252">
                                    <animate attributeName="stroke-dashoffset" from="252" to="0" dur="1.6s" fill="freeze" />
                                </path>
                            )}
                            <path d="M 250 8 L 290 25 L 250 42 Z" fill={allHeard ? '#F59E0B' : '#D1D5DB'} />
                        </svg>
                    </motion.button>
                    <div className="text-lg text-gray-500 mt-1">{allHeard ? t('blendIt') : t('tapEachSound')}</div>
                </>
            ) : (
                <div className="mt-4 flex flex-col items-center">
                    <div className="text-lg text-gray-500 mb-2">{t('readItYourself')}</div>
                    <button
                        onClick={askForHelp}
                        disabled={!!doneId}
                        className="px-5 rounded-2xl border-4 border-gray-200 bg-white text-lg font-bold text-gray-600 touch-manipulation"
                    >
                        🔊 {t('hearTheWord')}
                    </button>
                </div>
            )}

            {showPictures && (
                <motion.div
                    className="w-full flex flex-col items-center mt-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: guided ? 1.2 : 0 }}
                >
                    <div className="text-2xl font-bold mb-3">{t('whichPicture')}</div>
                    <div className="grid grid-cols-3 gap-3 md:gap-5 w-full max-w-2xl">
                        {pictures.map((option) => {
                            const isDone = doneId === option.id
                            const isHinted = showHint && option.correct
                            return (
                                <motion.button
                                    key={option.id}
                                    onClick={() => pickPicture(option)}
                                    aria-label={option.value}
                                    className={`relative rounded-3xl border-4 bg-white p-2 touch-manipulation transition-colors duration-300 ${
                                        isDone ? 'border-success bg-green-50' : isHinted ? 'border-yellow-400' : 'border-gray-200'
                                    }`}
                                    animate={
                                        shakingId === option.id ? { x: [-8, 8, -8, 8, 0] } : isHinted ? { scale: [1, 1.06, 1] } : { x: 0, scale: 1 }
                                    }
                                    transition={isHinted ? { duration: 0.8, repeat: Infinity } : { duration: 0.4 }}
                                    whileTap={doneId ? {} : { scale: 0.92 }}
                                >
                                    {option.image && <img src={option.image} alt="" className="w-full aspect-[4/3] object-contain" draggable={false} />}
                                    {isDone && (
                                        <motion.span className="absolute -top-3 -right-3 text-4xl" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                            ✅
                                        </motion.span>
                                    )}
                                </motion.button>
                            )
                        })}
                    </div>
                    <div className="mt-3 min-h-[36px] text-2xl font-bold">
                        {doneId && <span className="text-success">{getLocalizedText(stage.feedback.correct.message, language)}</span>}
                        {shakingId && !doneId && <span className="text-warning">{t('tryAgain')}</span>}
                    </div>
                </motion.div>
            )}
        </div>
    )
}

export default BlendWord
