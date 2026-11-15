import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LessonStage } from '@/types'
import Button from '@/components/ui/Button'
import { STORY_SCENES } from '@/components/story'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface StoryPlayerProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
}

/** 每幕至少停留的时长，给动画留出演完的时间 */
const MIN_SCENE_MS = 4200
/** 旁白读完后再停留的时长 */
const AFTER_LINE_MS = 1300

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function highlightWord(sentence: string, word: string): React.ReactNode {
    return sentence.split(new RegExp(`(${word})`, 'i')).map((part, index) =>
        part.toLowerCase() === word.toLowerCase() ? (
            <span key={index} className="text-info underline decoration-secondary decoration-4 underline-offset-8">
                {part}
            </span>
        ) : (
            part
        )
    )
}

/**
 * StoryPlayer Component（看故事）
 *
 * - 一幕一句台词，把本单元的目标词串成小故事；每幕是一段 SVG 动画（src/components/story）
 * - 自动连播：旁白读完再停留片刻进入下一幕；底部单词按钮可跳到任意一幕继续播
 * - 每幕在左上角弹出该词的课本单词卡，把故事和卡片对应起来
 * - 浏览器要求先有一次点击才能出声，所以开始前盖一层"播放故事"按钮
 * - 本关不计对错，看完一遍后出现"下一步"
 */
const StoryPlayer: React.FC<StoryPlayerProps> = ({ stage, onComplete }) => {
    const [index, setIndex] = useState(0)
    // 每进入一幕加一，作为动画的 key，重播同一幕时 SMIL 动画也能从头开始
    const [sceneRun, setSceneRun] = useState(0)
    const [started, setStarted] = useState(false)
    const [finished, setFinished] = useState(false)
    // 每次跳转或离开都递增，正在进行的连播循环看到变化就退出
    const runRef = useRef(0)
    // 正在读台词的那一幕；这时再点它的按钮多半是连点，重播会让动画从头开始而声音接着往下读
    const readingRef = useRef<number | null>(null)
    const { play, stop } = useClipPlayer()
    const { t, language } = useTranslation()

    const scenes = stage.scenes || []
    const scene = scenes[index]
    const promptText = getLocalizedText(stage.prompt, language)
    const SceneArt = scene ? STORY_SCENES[scene.id] : undefined

    useEffect(() => {
        setIndex(0)
        setStarted(false)
        setFinished(false)
        readingRef.current = null
        return () => {
            runRef.current++
        }
    }, [stage.id])

    const playFrom = async (start: number) => {
        const run = ++runRef.current
        setStarted(true)
        setFinished(false)
        for (let i = start; i < scenes.length; i++) {
            if (runRef.current !== run) return
            setIndex(i)
            setSceneRun((n) => n + 1)
            const startedAt = Date.now()
            readingRef.current = i
            // 音频失败时 play 也会返回，照常按最短时长往下播
            await play(scenes[i].audioUrl)
            if (runRef.current !== run) return
            readingRef.current = null
            const elapsed = Date.now() - startedAt
            await sleep(Math.max(AFTER_LINE_MS, MIN_SCENE_MS - elapsed))
        }
        if (runRef.current === run) setFinished(true)
    }

    const handleNext = () => {
        runRef.current++
        stop()
        onComplete(0)
    }

    if (!scene) return null

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            {promptText && <h2 className="text-3xl font-bold mb-4 text-center">{promptText}</h2>}

            {/* Stage */}
            <div className="relative w-full max-w-4xl aspect-[16/9] rounded-3xl overflow-hidden border-4 border-info bg-white shadow-lg">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={sceneRun}
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {SceneArt ? (
                            <SceneArt />
                        ) : (
                            scene.image && <img src={scene.image} alt="" className="w-full h-full object-contain" />
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Word card from the textbook */}
                {started && scene.image && (
                    <motion.div
                        key={`card-${sceneRun}`}
                        className="absolute top-3 left-3 w-24 md:w-32 rounded-2xl border-4 border-info bg-white overflow-hidden shadow-lg"
                        initial={{ scale: 0, rotate: -12 }}
                        animate={{ scale: 1, rotate: -4 }}
                        transition={{ delay: 0.5, type: 'spring', duration: 0.5 }}
                    >
                        <img src={scene.image} alt="" className="w-full aspect-[4/3] object-cover" />
                        <div className="border-t-4 border-info py-1 text-center text-base md:text-xl font-bold">
                            {scene.word}
                        </div>
                    </motion.div>
                )}

                {!started && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <Button onClick={() => playFrom(0)} variant="secondary" size="large">
                            {t('playStory')}
                        </Button>
                    </div>
                )}
            </div>

            {/* Subtitle */}
            <div className="mt-6 min-h-[96px] text-center">
                {started && (
                    <>
                        <div className="text-3xl md:text-4xl font-bold">{highlightWord(scene.text.en, scene.word)}</div>
                        <div className="text-xl text-gray-500 mt-3">{scene.text.zh}</div>
                    </>
                )}
            </div>

            {/* Scene picker: one button per target word */}
            <div className="flex flex-wrap justify-center gap-3 mt-2 max-w-4xl">
                {scenes.map((item, i) => (
                    <button
                        key={item.id}
                        onClick={() => readingRef.current !== i && playFrom(i)}
                        className={`
              min-h-[56px] px-5 rounded-2xl border-4 text-xl font-bold touch-manipulation transition-colors duration-300
              ${started && i === index ? 'bg-info border-info text-white' : 'bg-white border-gray-200 text-gray-700'}
            `}
                    >
                        {item.word}
                    </button>
                ))}
            </div>

            {finished && (
                <motion.div
                    className="flex flex-wrap justify-center gap-4 mt-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Button onClick={() => playFrom(0)} variant="outline" size="large">
                        {t('watchAgain')}
                    </Button>
                    <Button onClick={handleNext} variant="success" size="large">
                        {t('nextStep')}
                    </Button>
                </motion.div>
            )}
        </div>
    )
}

export default StoryPlayer
