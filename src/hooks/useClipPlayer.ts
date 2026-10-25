import { useCallback, useEffect, useRef } from 'react'

/**
 * 在一个 audio 元素上顺序播放短音频（单词读音、提示音）。
 * 新的播放会打断上一段，被打断的那次 play() 以 false 结束，调用方据此中止后续流程。
 */
export function useClipPlayer() {
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const finishRef = useRef<((ok: boolean) => void) | null>(null)

    useEffect(() => {
        audioRef.current = new Audio()
        return () => {
            finishRef.current?.(false)
            audioRef.current?.pause()
        }
    }, [])

    const play = useCallback((url: string) => {
        finishRef.current?.(false)
        return new Promise<boolean>((resolve) => {
            const audio = audioRef.current
            if (!audio) {
                resolve(false)
                return
            }
            let done = false
            const finish = (ok: boolean) => {
                if (done) return
                done = true
                if (finishRef.current === finish) finishRef.current = null
                resolve(ok)
            }
            finishRef.current = finish
            audio.onended = () => finish(true)
            audio.onerror = () => finish(false)
            audio.src = url
            audio.play().catch(() => finish(false))
        })
    }, [])

    const stop = useCallback(() => {
        finishRef.current?.(false)
        audioRef.current?.pause()
    }, [])

    return { play, stop }
}
