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
    // 声音真正响起（onplay）前 isPlaying 还是 false，连点两下会叠着播两遍，所以一调用 play 就记上
    const playingRef = useRef(false)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const finished = () => {
            playingRef.current = false
            setIsPlaying(false)
        }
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
                finished()
                if (onEnd) onEnd()
            },
            onpause: finished,
            onstop: finished,
            onplayerror: finished,
            onloaderror: finished,
        })

        return () => {
            playingRef.current = false
            if (soundRef.current) {
                soundRef.current.unload()
            }
        }
    }, [audioUrl, autoPlay, onEnd])

    const play = () => {
        if (soundRef.current && !playingRef.current) {
            playingRef.current = true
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
