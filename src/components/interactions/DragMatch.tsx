import React, { useState, useEffect } from 'react'
import { motion, PanInfo } from 'framer-motion'
import { LessonStage } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { shuffleArray } from '@/utils/array'

interface DragMatchProps {
    stage: LessonStage
    onComplete: (correct: boolean, attempts: number) => void
}

interface DropZone {
    id: string
    image: string
    value: string
    matched: boolean
}

const DragMatch: React.FC<DragMatchProps> = ({ stage, onComplete }) => {
    const [attempts, setAttempts] = useState(0)
    const [dropZones, setDropZones] = useState<DropZone[]>([])
    const [dragItems, setDragItems] = useState<typeof stage.options>([])
    const [feedback, setFeedback] = useState<Record<string, 'correct' | 'incorrect'>>({})
    const [completedCount, setCompletedCount] = useState(0)

    const options = stage.options || []

    // Initialize drop zones and drag items
    useEffect(() => {
        // Reset state
        setAttempts(0)
        setFeedback({})
        setCompletedCount(0)

        // Create drop zones from correct options
        const zones = options
            .filter(opt => opt.correct)
            .map(opt => ({
                id: opt.id,
                image: opt.image || '',
                value: opt.value,
                matched: false,
            }))
        setDropZones(zones)

        // Shuffle drag items using shared utility
        setDragItems(shuffleArray(options))
    }, [stage.id])

    const handleDragEnd = (
        dragItemId: string,
        info: PanInfo,
        dragElement: HTMLElement
    ) => {
        const dragRect = dragElement.getBoundingClientRect()
        const dragCenter = {
            x: dragRect.left + dragRect.width / 2,
            y: dragRect.top + dragRect.height / 2,
        }

        // Find which drop zone (if any) the item was dropped on
        const dropZoneElements = document.querySelectorAll('[data-drop-zone]')
        let matchedZone: DropZone | null = null

        dropZoneElements.forEach((element) => {
            const rect = element.getBoundingClientRect()
            // Add 20px padding for forgiveness (child-friendly)
            const padding = 20
            if (
                dragCenter.x >= rect.left - padding &&
                dragCenter.x <= rect.right + padding &&
                dragCenter.y >= rect.top - padding &&
                dragCenter.y <= rect.bottom + padding
            ) {
                const zoneId = element.getAttribute('data-drop-zone-id')
                matchedZone = dropZones.find((z) => z.id === zoneId) || null
            }
        })

        if (matchedZone && !matchedZone.matched) {
            const dragItem = dragItems.find((item) => item.id === dragItemId)
            if (!dragItem) return

            const newAttempts = attempts + 1
            setAttempts(newAttempts)

            // Check if correct match
            const isCorrect = dragItem.value === matchedZone.value

            if (isCorrect) {
                // Correct match!
                setFeedback((prev) => ({ ...prev, [dragItemId]: 'correct' }))
                setDropZones((prev) =>
                    prev.map((zone) =>
                        zone.id === matchedZone.id ? { ...zone, matched: true } : zone
                    )
                )
                setCompletedCount((prev) => prev + 1)

                // Check if all matched
                if (completedCount + 1 >= dropZones.length) {
                    setTimeout(() => {
                        onComplete(true, newAttempts)
                    }, 1000)
                }
            } else {
                // Incorrect match
                setFeedback((prev) => ({ ...prev, [dragItemId]: 'incorrect' }))

                // Reset feedback after animation
                setTimeout(() => {
                    setFeedback((prev) => {
                        const newFeedback = { ...prev }
                        delete newFeedback[dragItemId]
                        return newFeedback
                    })
                }, 1000)

                // Auto-pass after too many errors
                if (newAttempts >= 8) {
                    setTimeout(() => {
                        onComplete(false, newAttempts)
                    }, 1500)
                }
            }
        }
    }

    const isItemMatched = (itemId: string) => {
        return feedback[itemId] === 'correct'
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-6">
            {/* Prompt */}
            <div className="mb-8 text-center">
                {stage.prompt && (
                    <h2 className="text-3xl font-bold mb-4">{stage.prompt}</h2>
                )}
                {stage.promptAudio && (
                    <AudioPlayer
                        audioUrl={stage.promptAudio}
                        autoPlay={true}
                        showControls={true}
                        className="justify-center"
                    />
                )}
            </div>

            <div className="w-full max-w-5xl">
                <div className="grid grid-cols-2 gap-12">
                    {/* Drop Zones (Images) */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-center mb-4">图片</h3>
                        {dropZones.map((zone) => (
                            <div
                                key={zone.id}
                                data-drop-zone
                                data-drop-zone-id={zone.id}
                                className={`
                  relative rounded-3xl border-4 p-6 min-h-[150px]
                  flex items-center justify-center
                  transition-all duration-300
                  ${zone.matched
                                        ? 'border-success bg-green-50'
                                        : 'border-dashed border-gray-300 bg-gray-50'
                                    }
                `}
                            >
                                {zone.image && (
                                    <img
                                        src={zone.image}
                                        alt={zone.value}
                                        className="w-24 h-24 object-contain"
                                    />
                                )}
                                {zone.matched && (
                                    <motion.div
                                        className="absolute top-2 right-2 text-4xl"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1, rotate: 360 }}
                                        transition={{ type: 'spring', duration: 0.5 }}
                                    >
                                        ✅
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Drag Items (Words) */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-center mb-4">单词卡片</h3>
                        <div className="space-y-4">
                            {dragItems.map((item) => {
                                const itemFeedback = feedback[item.id]
                                const matched = isItemMatched(item.id)

                                if (matched) {
                                    // Hide matched items
                                    return null
                                }

                                return (
                                    <motion.div
                                        key={item.id}
                                        drag
                                        dragElastic={0.1}
                                        dragConstraints={{ left: -400, right: 400, top: -300, bottom: 300 }}
                                        onDragEnd={(event, info) => {
                                            const element = event.currentTarget as HTMLElement
                                            handleDragEnd(item.id, info, element)
                                        }}
                                        whileDrag={{ scale: 1.1, cursor: 'grabbing', zIndex: 50 }}
                                        animate={
                                            itemFeedback === 'incorrect'
                                                ? { x: [0, -20, 20, -20, 20, 0], transition: { duration: 0.5 } }
                                                : { x: 0, y: 0 }
                                        }
                                        className={`
                      rounded-3xl border-4 p-6 min-h-[100px]
                      flex items-center justify-center
                      cursor-grab bg-white shadow-lg
                      transition-all duration-300
                      ${itemFeedback === 'incorrect' ? 'border-error' : 'border-primary'}
                    `}
                                    >
                                        <div className="text-2xl font-bold select-none">
                                            {item.text || item.value}
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Progress indicator */}
            <motion.div
                className="mt-8 text-xl font-bold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                已完成: {completedCount} / {dropZones.length}
            </motion.div>

            {/* Attempts counter */}
            <div className="mt-2 text-sm text-gray-500">
                尝试次数: {attempts}
            </div>
        </div>
    )
}

export default DragMatch
