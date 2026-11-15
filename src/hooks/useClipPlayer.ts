import { useCallback, useEffect, useRef } from 'react'

interface Clip {
    url: string
    promise: Promise<boolean>
    finish: (ok: boolean) => void
}

/**
 * 在一个 audio 元素上顺序播放短音频（单词读音、提示音）。
 * 新的播放会打断上一段，被打断的那次 play() 以 false 结束，调用方据此中止后续流程。
 * 正在播的这一段又被要求播放时（连点、误触）不从头重播，返回正在播的那次的结果。
 */
export function useClipPlayer() {
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const clipRef = useRef<Clip | null>(null)

    useEffect(() => {
        audioRef.current = new Audio()
        return () => {
            clipRef.current?.finish(false)
            audioRef.current?.pause()
        }
    }, [])

    const play = useCallback((url: string) => {
        if (clipRef.current?.url === url) return clipRef.current.promise
        clipRef.current?.finish(false)
        const audio = audioRef.current
        if (!audio) return Promise.resolve(false)

        let resolve: (ok: boolean) => void = () => {}
        const promise = new Promise<boolean>((r) => {
            resolve = r
        })
        const clip: Clip = {
            url,
            promise,
            finish: (ok) => {
                // 已经结束或被下一段顶掉的，后到的 ended / error / play() 失败都不再算数
                if (clipRef.current !== clip) return
                clipRef.current = null
                resolve(ok)
            },
        }
        clipRef.current = clip
        audio.onended = () => clip.finish(true)
        audio.onerror = () => clip.finish(false)
        audio.src = url
        audio.play().catch(() => clip.finish(false))
        return promise
    }, [])

    const stop = useCallback(() => {
        clipRef.current?.finish(false)
        audioRef.current?.pause()
    }, [])

    return { play, stop }
}
