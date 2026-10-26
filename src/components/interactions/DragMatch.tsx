import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, PanInfo } from 'framer-motion'
import { LessonStage, LessonOption } from '@/types'
import AudioPlayer from '@/components/AudioPlayer'
import { shuffleArray } from '@/utils/array'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface DragMatchProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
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
    const [dragItems, setDragItems] = useState<LessonOption[]>([])
    const [feedback, setFeedback] = useState<Record<string, 'correct' | 'incorrect'>>({})
    const [completedCount, setCompletedCount] = useState(0)
    const [successMessage, setSuccessMessage] = useState<string>('')
    const isCompletedRef = useRef(false)
    const { t, language } = useTranslation()

    const options = stage.options || []

    // Get localized prompt text
    const promptText = getLocalizedText(stage.prompt, language)

    // Initialize drop zones and drag items
    useEffect(() => {
        console.log('[DragMatch] Initializing stage:', stage.id)
        console.log('[DragMatch] Options:', options)

        // Reset state
        setAttempts(0)
        setFeedback({})
        setCompletedCount(0)
        isCompletedRef.current = false

        // Create drop zones from correct options with zone- prefix
        const zones = options
            .filter(opt => opt.correct)
            .map(opt => ({
                id: `zone-${opt.id}`,  // Prefix to distinguish from drag items
                image: opt.image || '',
                value: opt.value,
                matched: false,
            }))
        setDropZones(zones)

        // Shuffle drag items using shared utility - keep original IDs for drag items
        const shuffled = shuffleArray(options)
        setDragItems(shuffled)

        console.log('[DragMatch] Drop zones:', zones)
        console.log('[DragMatch] Shuffled drag items:', shuffled)
    }, [stage.id, options.length])

    const handleDragEnd = (
        dragItemId: string,
        _info: PanInfo,
        event: MouseEvent | TouchEvent | PointerEvent
    ) => {
        // Calculate viewport coordinates correctly from the event
        let clientX = 0
        let clientY = 0

        if ('changedTouches' in event) {
            const touchEvent = event as TouchEvent
            if (touchEvent.changedTouches.length > 0) {
                clientX = touchEvent.changedTouches[0].clientX
                clientY = touchEvent.changedTouches[0].clientY
            }
        } else {
            const mouseEvent = event as MouseEvent
            clientX = mouseEvent.clientX
            clientY = mouseEvent.clientY
        }

        // Get the element at the drop position using viewport coordinates
        const dropPoint = { x: clientX, y: clientY }

        // Use elementsFromPoint to find the drop zone even if something is covering it
        const elementsAtPoint = document.elementsFromPoint(dropPoint.x, dropPoint.y)

        // Walk through elements to find a drop zone
        let matchedZone: DropZone | undefined

        for (const element of elementsAtPoint) {
            // Check the element itself and its parents up to a certain depth
            let currentElement: Element | null = element
            let depth = 0
            const maxDepth = 5

            while (currentElement && depth < maxDepth) {
                const zoneId = currentElement.getAttribute('data-drop-zone-id')
                if (zoneId) {
                    matchedZone = dropZones.find((z) => z.id === zoneId)
                    console.log(`[DragMatch] Found drop zone in stack: ${zoneId}`, matchedZone)
                    break
                }
                currentElement = currentElement.parentElement
                depth++
            }
            if (matchedZone) break
        }

        // If no zone found using elementsFromPoint, fall back to distance-based detection
        if (!matchedZone) {
            console.log('[DragMatch] No zone found via elementFromPoint, trying distance-based detection')
            const dropZoneElements = document.querySelectorAll('[data-drop-zone]')
            let closestDistance = Infinity
            let closestZone: DropZone | undefined

            for (const element of Array.from(dropZoneElements)) {
                const rect = element.getBoundingClientRect()
                const zoneId = element.getAttribute('data-drop-zone-id')
                const zone = dropZones.find((z) => z.id === zoneId)

                if (!zone || zone.matched) continue

                // Check if point is inside the rectangle with generous padding
                const padding = 40 // 40px padding for child-friendly touch
                const isInside =
                    dropPoint.x >= rect.left - padding &&
                    dropPoint.x <= rect.right + padding &&
                    dropPoint.y >= rect.top - padding &&
                    dropPoint.y <= rect.bottom + padding

                if (isInside) {
                    // Calculate distance to center for tiebreaking
                    const centerX = rect.left + rect.width / 2
                    const centerY = rect.top + rect.height / 2
                    const distance = Math.sqrt(
                        Math.pow(dropPoint.x - centerX, 2) +
                        Math.pow(dropPoint.y - centerY, 2)
                    )

                    console.log(`[DragMatch] Zone ${zoneId} is within bounds, distance: ${distance}px`)

                    if (distance < closestDistance) {
                        closestDistance = distance
                        closestZone = zone
                    }
                }
            }

            matchedZone = closestZone
            if (matchedZone) {
                console.log(`[DragMatch] Found zone via distance detection: ${matchedZone.id} (distance: ${closestDistance}px)`)
            }
        }

        console.log('[DragMatch] Final matched zone:', matchedZone)

        // Check if we have a valid, unmatched zone
        if (!matchedZone) {
            console.log('[DragMatch] No zone matched - resetting position')
            return
        }

        if (matchedZone.matched) {
            console.log('[DragMatch] Zone already matched - resetting position')
            return
        }

        // At this point matchedZone is definitely not null and not matched
        const targetZone: DropZone = matchedZone
        const dragItem = dragItems.find((item) => item.id === dragItemId)

        console.log('[DragMatch] Drag item details:', dragItem)
        console.log('[DragMatch] Target zone details:', targetZone)

        if (!dragItem) {
            console.log('[DragMatch] ✗ Drag item not found with id:', dragItemId)
            return
        }

        const newAttempts = attempts + 1
        setAttempts(newAttempts)

        // Check if correct match (case-insensitive)
        const isCorrect = dragItem.value.toLowerCase() === targetZone.value.toLowerCase()

        console.log('[DragMatch] Checking match:', {
            dragItemId: dragItem.id,
            dragItemValue: dragItem.value,
            targetZoneId: targetZone.id,
            targetZoneValue: targetZone.value,
            isCorrect,
            attempts: newAttempts
        })

        if (isCorrect) {
            // Correct match!
            console.log('[DragMatch] ✓ Correct match!')
            setFeedback((prev) => ({ ...prev, [dragItemId]: 'correct' }))
            setDropZones((prev) =>
                prev.map((zone) =>
                    zone.id === targetZone.id ? { ...zone, matched: true } : zone
                )
            )

            // Show success message
            const message = stage.feedback?.correct?.message
            setSuccessMessage(message ? getLocalizedText(message, language) : t('perfectMatch'))
            setTimeout(() => setSuccessMessage(''), 2000)

            // Play success sound if available
            if (stage.feedback?.correct?.audioUrl) {
                const audio = new Audio(stage.feedback.correct.audioUrl)
                audio.play().catch(e => console.log('[DragMatch] Audio play failed:', e))
            }

            setCompletedCount((prev) => {
                const newCount = prev + 1
                console.log('[DragMatch] Completed count:', newCount, '/', dropZones.length)

                // Check if all matched
                if (newCount >= dropZones.length && !isCompletedRef.current) {
                    console.log('[DragMatch] All items matched! Calling onComplete...')
                    isCompletedRef.current = true
                    setTimeout(() => {
                        onComplete(newAttempts - dropZones.length)
                    }, 1000)
                }

                return newCount
            })
        } else {
            // Incorrect match - show feedback and allow retry
            console.log('[DragMatch] ✗ Incorrect match - will reset position')
            setFeedback((prev) => ({ ...prev, [dragItemId]: 'incorrect' }))

            // Reset feedback after animation to allow new attempt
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
                    onComplete(newAttempts - completedCount)
                }, 1500)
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
                {promptText && (
                    <h2 className="text-3xl font-bold mb-4">{promptText}</h2>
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
                        <h3 className="text-2xl font-bold text-center mb-4">{t('images')}</h3>
                        {dropZones.map((zone) => (
                            <div
                                key={zone.id}
                                data-drop-zone
                                data-drop-zone-id={zone.id}
                                className={`
                  relative rounded-3xl border-4 p-6 min-h-[150px]
                  flex flex-col items-center justify-center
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
                        <h3 className="text-2xl font-bold text-center mb-4">{t('wordCards')}</h3>
                        <div className="space-y-4">
                            <AnimatePresence mode="popLayout">
                                {dragItems?.map((item) => {
                                    const itemFeedback = feedback[item.id]
                                    const matched = isItemMatched(item.id)

                                    if (matched) {
                                        // Hide matched items with exit animation
                                        return null
                                    }

                                    return (
                                        <motion.div
                                            key={item.id}
                                            id={item.id}
                                            layout
                                            initial={{ opacity: 1, scale: 1 }}
                                            exit={{
                                                opacity: 0,
                                                scale: 0.5,
                                                y: -20,
                                                transition: {
                                                    duration: 0.4,
                                                    ease: "easeOut"
                                                }
                                            }}
                                            drag
                                            dragElastic={0.2}
                                            dragMomentum={false}
                                            dragSnapToOrigin={true}
                                            whileDrag={{ scale: 1.1, cursor: 'grabbing', zIndex: 50 }}
                                            animate={
                                                itemFeedback === 'incorrect'
                                                    ? { x: [0, -20, 20, -20, 20, 0], y: 0, transition: { duration: 0.5 } }
                                                    : { x: 0, y: 0, opacity: 1, scale: 1 }
                                            }
                                            transition={{
                                                type: 'spring',
                                                stiffness: 300,
                                                damping: 30,
                                                layout: { duration: 0.3 }
                                            }}
                                            className={`
                          relative rounded-2xl border-4 px-6 py-4 min-h-[80px]
                          flex items-center justify-center
                          cursor-grab bg-white shadow-lg
                          touch-none
                          ${itemFeedback === 'incorrect' ? 'border-red-500 bg-red-50' : 'border-blue-500 bg-blue-50'}
                        `}
                                            onDragEnd={(event, info) => {
                                                handleDragEnd(item.id, info, event)
                                            }}
                                        >
                                            <div className="text-xl font-bold select-none pointer-events-none">
                                                {item.text || item.value}
                                            </div>
                                        </motion.div>
                                    )
                                })}
                            </AnimatePresence>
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
                {t('completedCount')}: {completedCount} / {dropZones.length}
            </motion.div>

            {/* Success message */}
            {successMessage && (
                <motion.div
                    className="mt-4 text-2xl font-bold text-green-600"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                >
                    ✓ {successMessage}
                </motion.div>
            )}

            {/* Attempts counter */}
            <div className="mt-2 text-sm text-gray-500">
                {t('attempts')}: {attempts}
            </div>
        </div>
    )
}

export default DragMatch
