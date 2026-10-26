import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Grapheme, LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface BuildWordProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
}

interface Tile extends Grapheme {
    id: string
}

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u'])

/** 自己拼时检查错满这么多次就给出答案 */
const MAX_CHECKS = 3

/**
 * BuildWord Component（拼写）
 *
 * 上面是单词的图片，自动读出提示（promptAudio），点喇叭可以重听；中间一排格子，一格一个音，
 * blanks 以外的格子直接显示字母（可以只空出中间的元音）；下面是打乱的字母块（要填的字母 + stage.tiles 干扰项）。
 *
 * - 默认（跟我拼）：点字母块先听到它的音，是最左边空格要的就填进去，不是就晃一下记一次错，
 *   错到 hints.after 次后对的字母块闪烁。适合刚学的时候。
 * - 自己拼（mode: 'independent'）：先把词拆成音——依次点格子下面的圆点，每点一个读出一个音；
 *   再自由摆字母，点格子里的字母可以拿回来，摆满后点"检查"。检查不对的格子变红，记一次错，
 *   孩子自己改了再检查；错满 3 次给出答案。
 *
 * 拼好后读出 "p-i-n, pin"（stage.wordAudio），进入下一关。
 */
const BuildWord: React.FC<BuildWordProps> = ({ stage, onComplete }) => {
    const independent = stage.mode === 'independent'
    const graphemes = stage.graphemes || []
    const blanks = useMemo(() => stage.blanks ?? graphemes.map((_, index) => index), [stage.id])
    const [tiles, setTiles] = useState<Tile[]>([])
    // 每个要填的格子里放的字母块 id
    const [placed, setPlaced] = useState<Record<number, string>>({})
    const [segmented, setSegmented] = useState(0)
    const [wrongBoxes, setWrongBoxes] = useState<number[]>([])
    const [mistakes, setMistakes] = useState(0)
    const [shakingId, setShakingId] = useState<string | null>(null)
    const [done, setDone] = useState(false)
    const { play } = useClipPlayer()
    const { t, language } = useTranslation()

    const promptText = getLocalizedText(stage.prompt, language)
    const usedIds = Object.values(placed)
    const nextBlank = blanks.find((index) => !(index in placed))
    const ready = !independent || segmented >= graphemes.length
    const showHint = !independent && !!stage.hints && mistakes >= stage.hints.after && !done
    const tileOf = (id: string) => tiles.find((tile) => tile.id === id)

    useEffect(() => {
        const needed = blanks.map((index) => graphemes[index])
        const all = [...needed, ...(stage.tiles || [])].map((grapheme, index) => ({ ...grapheme, id: `tile-${index}` }))
        setTiles(shuffleArray(all))
        setPlaced({})
        setSegmented(0)
        setWrongBoxes([])
        setMistakes(0)
        setShakingId(null)
        setDone(false)
    }, [stage.id])

    const complete = async (count: number) => {
        setDone(true)
        if (stage.wordAudio) await play(stage.wordAudio)
        window.setTimeout(() => onComplete(count), 900)
    }

    const tapSegment = (index: number) => {
        if (index !== segmented && index >= segmented) return
        play(graphemes[index].audioUrl)
        if (index === segmented) setSegmented(segmented + 1)
    }

    const tapTile = async (tile: Tile) => {
        if (done || !ready || usedIds.includes(tile.id) || nextBlank === undefined) return
        if (independent) {
            setPlaced((prev) => ({ ...prev, [nextBlank]: tile.id }))
            play(tile.audioUrl)
            return
        }
        if (tile.text !== graphemes[nextBlank].text) {
            setMistakes((count) => count + 1)
            setShakingId(tile.id)
            window.setTimeout(() => setShakingId((id) => (id === tile.id ? null : id)), 500)
            play(tile.audioUrl)
            return
        }
        const nowPlaced = { ...placed, [nextBlank]: tile.id }
        setPlaced(nowPlaced)
        if (Object.keys(nowPlaced).length < blanks.length) {
            play(tile.audioUrl)
            return
        }
        await play(tile.audioUrl)
        complete(mistakes)
    }

    /** 自己拼时点格子里的字母，把它拿回字母块里 */
    const takeBack = (index: number) => {
        if (!independent || done || !(index in placed)) return
        setPlaced((prev) => {
            const next = { ...prev }
            delete next[index]
            return next
        })
        setWrongBoxes((prev) => prev.filter((box) => box !== index))
    }

    const check = () => {
        const wrong = blanks.filter((index) => tileOf(placed[index])?.text !== graphemes[index].text)
        if (!wrong.length) {
            complete(mistakes)
            return
        }
        const count = mistakes + 1
        setMistakes(count)
        setWrongBoxes(wrong)
        if (count < MAX_CHECKS) return
        // 给出答案：把每个格子换成对的字母
        const answer: Record<number, string> = {}
        for (const index of blanks) {
            const right = tiles.find((tile) => tile.text === graphemes[index].text && !Object.values(answer).includes(tile.id))
            if (right) answer[index] = right.id
        }
        setPlaced(answer)
        setWrongBoxes([])
        complete(count)
    }

    const full = nextBlank === undefined

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            <div className="text-center mb-3">
                {independent && <span className="inline-block px-4 py-1 mb-3 rounded-full text-lg font-bold text-white bg-primary">{t('onYourOwn')}</span>}
                {promptText && <h2 className="text-3xl font-bold mb-3">{promptText}</h2>}
                {stage.promptAudio && <AudioPlayer audioUrl={stage.promptAudio} autoPlay className="justify-center" />}
            </div>

            {stage.promptImage && (
                <div className="w-full max-w-xs aspect-[4/3] rounded-3xl border-4 border-info bg-white overflow-hidden mb-5">
                    <img src={stage.promptImage} alt="" className="w-full h-full object-contain" />
                </div>
            )}

            <div className="flex gap-3 md:gap-4">
                {graphemes.map((grapheme, index) => {
                    const given = !blanks.includes(index)
                    const tile = placed[index] ? tileOf(placed[index]) : undefined
                    const letter = given ? grapheme.text : tile?.text
                    const isNext = index === nextBlank && !done && ready
                    const isWrong = wrongBoxes.includes(index)
                    return (
                        <motion.button
                            key={index}
                            onClick={() => takeBack(index)}
                            className={`w-24 h-28 md:w-28 md:h-32 min-w-0 rounded-2xl border-4 flex items-center justify-center touch-manipulation ${
                                done
                                    ? 'border-success bg-green-50'
                                    : isWrong
                                      ? 'border-error bg-red-50'
                                      : given
                                        ? 'border-gray-300 bg-gray-50'
                                        : isNext
                                          ? 'border-yellow-400 border-dashed bg-yellow-50'
                                          : 'border-gray-300 border-dashed bg-white'
                            }`}
                            animate={done ? { y: [0, -12, 0] } : isWrong ? { x: [-6, 6, -6, 6, 0] } : { y: 0, x: 0 }}
                            transition={done ? { duration: 0.5, delay: index * 0.15 } : { duration: 0.4 }}
                        >
                            {letter && (
                                <motion.span
                                    key={letter + (tile?.id ?? '')}
                                    className={`font-letters text-7xl md:text-8xl font-bold leading-none ${VOWELS.has(letter) ? 'text-red-500' : 'text-blue-700'}`}
                                    initial={given ? false : { scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', duration: 0.4 }}
                                >
                                    {letter}
                                </motion.span>
                            )}
                        </motion.button>
                    )
                })}
            </div>

            {/* 自己拼的第一步：一格一个圆点，依次点出每个音 */}
            {independent && (
                <div className="flex gap-3 md:gap-4 mt-3">
                    {graphemes.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => tapSegment(index)}
                            aria-label={`${t('soundNumber')} ${index + 1}`}
                            className="w-24 md:w-28 min-w-0 min-h-0 h-10 flex items-center justify-center touch-manipulation"
                        >
                            <motion.span
                                className={`w-7 h-7 rounded-full border-4 ${index < segmented ? 'bg-yellow-400 border-yellow-500' : 'bg-white border-gray-400'}`}
                                animate={index === segmented ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                                transition={index === segmented ? { duration: 0.8, repeat: Infinity } : { duration: 0.2 }}
                            />
                        </button>
                    ))}
                </div>
            )}
            <div className="text-lg text-gray-500 mt-2 mb-4 min-h-[28px]">
                {independent && !ready ? t('tapEachDot') : independent && !done ? t('placeThenCheck') : ''}
            </div>

            <div className={`flex flex-wrap justify-center gap-3 md:gap-4 max-w-2xl transition-opacity duration-300 ${ready ? '' : 'opacity-30'}`}>
                {tiles.map((tile) => {
                    const used = usedIds.includes(tile.id)
                    const isHinted = showHint && nextBlank !== undefined && tile.text === graphemes[nextBlank].text && !used
                    return (
                        <motion.button
                            key={tile.id}
                            onClick={() => tapTile(tile)}
                            disabled={used || done || !ready}
                            className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border-4 bg-white shadow touch-manipulation font-letters text-5xl md:text-6xl font-bold transition-opacity duration-300 ${
                                used ? 'opacity-20 cursor-default' : 'cursor-pointer'
                            } ${isHinted ? 'border-yellow-400' : 'border-gray-200'} ${VOWELS.has(tile.text) ? 'text-red-500' : 'text-blue-700'}`}
                            animate={shakingId === tile.id ? { x: [-8, 8, -8, 8, 0] } : isHinted ? { scale: [1, 1.1, 1] } : { x: 0, scale: 1 }}
                            transition={isHinted ? { duration: 0.8, repeat: Infinity } : { duration: 0.4 }}
                            whileTap={used || done ? {} : { scale: 0.9 }}
                        >
                            {tile.text}
                        </motion.button>
                    )
                })}
            </div>

            {independent && !done && (
                <motion.button
                    onClick={check}
                    disabled={!full}
                    className={`mt-5 px-10 rounded-2xl text-2xl font-bold text-white touch-manipulation ${full ? 'bg-primary cursor-pointer' : 'bg-gray-300 cursor-default'}`}
                    animate={full ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                    transition={full ? { duration: 0.9, repeat: Infinity } : { duration: 0.2 }}
                >
                    {t('checkIt')}
                </motion.button>
            )}

            <div className="mt-4 min-h-[40px] text-2xl font-bold">
                {done && <span className="text-success">{getLocalizedText(stage.feedback.correct.message, language)}</span>}
                {!done && (shakingId || wrongBoxes.length > 0) && <span className="text-warning">{t('tryAgain')}</span>}
            </div>
        </div>
    )
}

export default BuildWord
