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
 * rate 是播放倍速，浏览器变速时保持音高；改了倍速，正在播的这一段也立即生效。
 */
export function useClipPlayer(rate = 1) {
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const clipRef = useRef<Clip | null>(null)
    const rateRef = useRef(rate)

    useEffect(() => {
        rateRef.current = rate
        if (audioRef.current) audioRef.current.playbackRate = rate
    }, [rate])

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
        // 换 src 会把倍速重置成 defaultPlaybackRate，所以两个都要设
        audio.defaultPlaybackRate = rateRef.current
        audio.playbackRate = rateRef.current
        audio.play().catch(() => clip.finish(false))
        return promise
    }, [])

    const stop = useCallback(() => {
        clipRef.current?.finish(false)
        audioRef.current?.pause()
    }, [])

    /** 正在播的这一段播到了第几秒，没有在播时为 null */
    const time = useCallback(() => (clipRef.current ? audioRef.current?.currentTime ?? null : null), [])

    return { play, stop, time }
}
