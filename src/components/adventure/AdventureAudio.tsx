import { useCallback, useEffect, useRef, useState } from 'react'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { useTranslation } from '@/stores/languageStore'
import { AdventureSpeech } from '@/types/adventure'
import AdventureIcon from './AdventureIcon'

export function useNarration() {
  const { play, stop } = useClipPlayer()
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const run = useRef(0)
  const speakSequence = useCallback(async (speeches: AdventureSpeech[]) => {
    const current = ++run.current
    setPlaying(true)
    setFailed(false)
    for (const speech of speeches) {
      const okay = await play(speech.audioUrl)
      if (run.current !== current) return false
      if (!okay) {
        setPlaying(false)
        setFailed(true)
        return false
      }
    }
    setPlaying(false)
    return true
  }, [play])
  const speak = useCallback((speech: AdventureSpeech) => speakSequence([speech]), [speakSequence])
  useEffect(() => () => {
    run.current++
    stop()
  }, [stop])
  const cancel = useCallback(() => {
    run.current++
    stop()
    setPlaying(false)
  }, [stop])
  return { speak, speakSequence, playing, failed, cancel }
}

export type Narration = ReturnType<typeof useNarration>

export function Cue({ speech, audio, disabled = false }: { speech: AdventureSpeech; audio: Narration; disabled?: boolean }) {
  const { language } = useTranslation()
  const speak = audio.speak
  useEffect(() => {
    const frame = requestAnimationFrame(() => { void speak(speech) })
    return () => cancelAnimationFrame(frame)
  }, [speech, speak])
  return (
    <div className="adventure-speech">
      <p>{speech.text.en}</p>
      <button className={`adventure-audio-button ${audio.playing ? 'is-playing' : ''}`} disabled={disabled} onClick={() => void audio.speak(speech)}>
        <AdventureIcon name="sound" /> {language === 'zh' ? '再听一遍' : 'Listen again'}
      </button>
      {audio.failed && <div role="status" className="adventure-audio-error">{language === 'zh' ? '可以点按钮重听，也可以请家人读上面这句话。' : 'Try the sound again, or ask your grown-up to read the line.'}</div>}
    </div>
  )
}
