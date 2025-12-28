import React, { useRef, useEffect, useState } from 'react'
import { Howl } from 'howler'
import Button from '@/components/ui/Button'

interface AudioPlayerProps {
    audioUrl: string
    autoPlay?: boolean
    onEnd?: () => void
    showControls?: boolean
    icon?: string
    className?: string
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({
    audioUrl,
    autoPlay = false,
    onEnd,
    showControls = true,
    icon = '🔊',
    className = '',
}) => {
    const soundRef = useRef<Howl | null>(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Initialize Howler sound
        soundRef.current = new Howl({
            src: [audioUrl],
            html5: true,
            onload: () => {
                setIsLoading(false)
                if (autoPlay) {
                    play()
                }
            },
            onplay: () => setIsPlaying(true),
            onend: () => {
                setIsPlaying(false)
                if (onEnd) onEnd()
            },
            onpause: () => setIsPlaying(false),
            onstop: () => setIsPlaying(false),
        })

        return () => {
            if (soundRef.current) {
                soundRef.current.unload()
            }
        }
    }, [audioUrl, autoPlay, onEnd])

    const play = () => {
        if (soundRef.current && !isPlaying) {
            soundRef.current.play()
        }
    }

    const stop = () => {
        if (soundRef.current) {
            soundRef.current.stop()
        }
    }

    if (!showControls) {
        return null
    }

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <Button
                onClick={play}
                disabled={isLoading || isPlaying}
                variant="secondary"
                size="medium"
                className="min-w-[80px]"
            >
                <span className="text-2xl">{icon}</span>
            </Button>
            {isPlaying && (
                <div className="flex gap-1">
                    <div className="w-1 h-8 bg-secondary animate-bounce" style={{ animationDelay: '0s' }} />
                    <div className="w-1 h-8 bg-secondary animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-1 h-8 bg-secondary animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
            )}
        </div>
    )
}

export default AudioPlayer
