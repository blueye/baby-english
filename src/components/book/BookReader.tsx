import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Book, BookCount, BookFlap, BookLine, BookPage, BookWordTimes } from '@/types/book'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { getLocalizedText, useTranslation } from '@/stores/languageStore'
import { READING_RATES, useBookSettings } from '@/stores/bookSettingsStore'
import { BookArt, CountItem, FlapPanel, Panel, PullPanel, TapPanel, landedRect, mirrorAtHinge } from './bookKit'

const W = 800
const H = 450
/** 翻页动画走完再开始读 */
const PAGE_SETTLE_MS = 700
/** 折页翻开到能看清下面的内容再读 */
const FLAP_OPEN_MS = 550
const LINE_GAP_MS = 450
/** 折页动画期间再点不算数，免得连点时开了又合上 */
const TOGGLE_GUARD_MS = 700
const SWIPE_PX = 60

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

interface Box {
    x: number
    y: number
    w: number
    h: number
}

const CANVAS: Box = { x: 0, y: 0, w: W, h: H }

/** index.css 给所有按钮设了最小尺寸，画面里的折页和文字要按画布比例缩放，不能被撑大 */
const NO_MIN_SIZE: React.CSSProperties = { minWidth: 0, minHeight: 0 }

function boxStyle({ x, y, w, h }: Box, within: Box = CANVAS): React.CSSProperties {
    return {
        position: 'absolute',
        left: `${((x - within.x) / within.w) * 100}%`,
        top: `${((y - within.y) / within.h) * 100}%`,
        width: `${(w / within.w) * 100}%`,
        height: `${(h / within.h) * 100}%`,
    }
}

/** 一句话，正在读的词加底色；within 是它所在的盖片，坐标换算到盖片里 */
function LineText({ line, ink, word, onTap, within = CANVAS }: { line: BookLine; ink: string; word: number | null; onTap: () => void; within?: Box }) {
    const [x, y, w] = line.at
    const size = line.size ?? 18
    return (
        <div
            role="button"
            onClick={(event) => {
                event.stopPropagation()
                onTap()
            }}
            className="pointer-events-auto cursor-pointer font-bold leading-snug"
            style={{
                ...NO_MIN_SIZE,
                position: 'absolute',
                left: `${((x - within.x) / within.w) * 100}%`,
                top: `${((y - within.y) / within.h) * 100}%`,
                width: `${(w / within.w) * 100}%`,
                fontSize: `${size / 8}cqw`,
                color: line.color ?? (line.bubble ? '#1F2A4D' : ink),
                textAlign: line.align ?? 'left',
                ...(line.bubble ? { background: line.tint ?? 'rgba(255,255,255,0.92)', padding: '0.3em 0.55em', borderRadius: '0.7em', boxShadow: '0 2px 6px rgba(0,0,0,0.15)' } : {}),
            }}
        >
            {line.en.split(' ').map((token, i) => (
                <React.Fragment key={i}>
                    {i > 0 && ' '}
                    <span className="rounded transition-colors duration-150" style={word === i ? { background: 'rgba(255, 214, 0, 0.6)', color: '#1F2A4D' } : undefined}>
                        {token}
                    </span>
                </React.Fragment>
            ))}
        </div>
    )
}

function PanelView({ panel, open, hint, onTap, children }: { panel: FlapPanel; open: boolean; hint: boolean; onTap: () => void; children?: React.ReactNode }) {
    const { x, y, w, h, hinge, Front, back } = panel
    const { language } = useTranslation()
    const label = getLocalizedText(panel.label, language)
    const keyboard = label ? {
        'aria-label': label,
        tabIndex: 0,
        onKeyDown: (event: React.KeyboardEvent) => {
            if (event.key !== 'Enter' && event.key !== ' ') return
            event.preventDefault()
            if (!event.repeat) onTap()
        },
    } : {}
    const axis = hinge === 'left' || hinge === 'right' ? 'rotateY' : 'rotateX'
    // 左、下合页取负角，各边都朝读者翻起来
    const sign = hinge === 'left' || hinge === 'bottom' ? -1 : 1
    const origin = { left: 'left center', right: 'right center', top: 'center top', bottom: 'center bottom' }[hinge]
    const animate = open ? { [axis]: sign * (panel.angle ?? 180) } : hint ? { [axis]: [0, sign * 24, 0, sign * 12, 0] } : { [axis]: 0 }
    const transition = !open && hint ? { duration: 1.4, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' } : { type: 'spring', stiffness: 70, damping: 14 }
    const landed = landedRect(panel)
    const Back = typeof back === 'string' ? null : back
    const face: React.CSSProperties = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
    // 浏览器把 3D 旋转的层按低分辨率栅格化，放大后边缘有锯齿；接近摊平的盖片翻完后换成不旋转的背面
    const [flat, setFlat] = useState(false)
    const canFlatten = (panel.angle ?? 180) >= 150
    useEffect(() => {
        if (!open) setFlat(false)
    }, [open])
    const backArt = (
        <svg viewBox={`${landed.x} ${landed.y} ${landed.w} ${landed.h}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            {Back ? <Back /> : <path d={panel.shape ?? `M${x} ${y}h${w}v${h}h${-w}Z`} fill={back as string} transform={mirrorAtHinge(panel)} />}
        </svg>
    )

    return (
        <>
            {flat && (
                <div role="button" aria-pressed onClick={onTap} {...keyboard} className="cursor-pointer touch-manipulation" style={{ ...boxStyle(landed), ...NO_MIN_SIZE, zIndex: 25 }}>
                    {backArt}
                </div>
            )}
            <motion.div
                role="button"
                aria-pressed={open}
                aria-hidden={flat}
                {...keyboard}
                onClick={onTap}
                className="cursor-pointer touch-manipulation"
                style={{ ...boxStyle(panel), ...NO_MIN_SIZE, transformOrigin: origin, transformStyle: 'preserve-3d', zIndex: open ? 25 : 20, visibility: flat ? 'hidden' : 'visible' }}
                animate={animate}
                transition={transition}
                onAnimationComplete={() => {
                    if (open && canFlatten) setFlat(true)
                }}
            >
                <div className="absolute inset-0" style={face}>
                    <svg viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                        <Front />
                    </svg>
                    {children}
                </div>
                <div className="absolute inset-0" style={{ ...face, transform: `${axis}(180deg)` }}>
                    {backArt}
                </div>
            </motion.div>
        </>
    )
}

/** 拉过来盖住的盖片（被子）：没拉时从 hinge 那边露出一截，拉开后整块盖在矩形上，矩形外的部分剪掉 */
function PullView({ panel, open, hint, onTap }: { panel: PullPanel; open: boolean; hint: boolean; onTap: () => void }) {
    const { x, y, w, h, hinge, Front, peek = 0.14 } = panel
    const axis = hinge === 'left' || hinge === 'right' ? 'x' : 'y'
    const sign = hinge === 'right' || hinge === 'bottom' ? 1 : -1
    const away = `${sign * (1 - peek) * 100}%`
    const tug = `${sign * (1 - peek - 0.07) * 100}%`
    const animate = open ? { [axis]: '0%' } : hint ? { [axis]: [away, tug, away] } : { [axis]: away }
    const transition = !open && hint ? { duration: 1.2, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' } : { type: 'spring', stiffness: 60, damping: 15 }
    return (
        <div role="button" aria-pressed={open} onClick={onTap} className="cursor-pointer touch-manipulation overflow-hidden" style={{ ...boxStyle(panel), ...NO_MIN_SIZE, zIndex: 20 }}>
            <motion.div className="absolute inset-0" initial={false} animate={animate} transition={transition}>
                <svg viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                    <Front />
                </svg>
            </motion.div>
        </div>
    )
}

function TapView({ panel, open, onTap }: { panel: TapPanel; open: boolean; onTap: () => void }) {
    const { x, y, w, h, Art, label } = panel
    const { language } = useTranslation()
    return (
        <button
            type="button"
            aria-label={getLocalizedText(label, language)}
            aria-pressed={open}
            onClick={onTap}
            className="cursor-pointer touch-manipulation rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-700"
            style={{ ...boxStyle(panel), ...NO_MIN_SIZE, zIndex: 20 }}
        >
            <svg aria-hidden="true" viewBox={`${x} ${y} ${w} ${h}`} className="pointer-events-none absolute inset-0 w-full h-full">
                <Art open={open} />
            </svg>
        </button>
    )
}

/** 点着数的一样东西：点一下跳一下，数过的在右上角标上数到几 */
function CountItemView({ item, number, onTap }: { item: CountItem; number: number | null; onTap: () => void }) {
    const { x, y, w, h, Art } = item
    const [taps, setTaps] = useState(0)
    return (
        <div
            role="button"
            aria-pressed={number !== null}
            onClick={() => {
                setTaps((n) => n + 1)
                onTap()
            }}
            className="cursor-pointer touch-manipulation"
            style={{ ...boxStyle(item), ...NO_MIN_SIZE, zIndex: 20 }}
        >
            <motion.div key={taps} className="absolute inset-0" initial={{ y: '0%', scale: 1 }} animate={taps ? { y: ['0%', '-14%', '0%'], scale: [1, 1.12, 1] } : undefined} transition={{ duration: 0.35 }}>
                <svg viewBox={`${x} ${y} ${w} ${h}`} className="absolute inset-0 w-full h-full overflow-visible">
                    <Art />
                </svg>
            </motion.div>
            {number !== null && (
                <motion.div
                    className="absolute flex items-center justify-center rounded-full bg-[#7B2D8E] text-white font-bold shadow-md pointer-events-none"
                    style={{ right: '-1.2cqw', top: '-1.2cqw', width: '3.6cqw', height: '3.6cqw', fontSize: '2.1cqw', border: '0.3cqw solid #FFFFFF' }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                >
                    {number}
                </motion.div>
            )}
        </div>
    )
}

/** 数完的一组是题目要找的那组时，把它圈出来 */
function FoundRing({ items }: { items: CountItem[] }) {
    const pad = 10
    const left = Math.min(...items.map((item) => item.x)) - pad
    const top = Math.min(...items.map((item) => item.y)) - pad
    const right = Math.max(...items.map((item) => item.x + item.w)) + pad
    const bottom = Math.max(...items.map((item) => item.y + item.h)) + pad
    return (
        <motion.div
            className="pointer-events-none"
            style={{ ...boxStyle({ x: left, y: top, w: right - left, h: bottom - top }), zIndex: 22, border: '0.6cqw solid #43A047', borderRadius: '2.5cqw', boxShadow: '0 0 2cqw rgba(67,160,71,0.6)' }}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
        />
    )
}

/** 进页时读的句子：等数完再读的不在里面 */
const openingLines = (page: BookPage) => page.lines.filter((line) => !line.count)

const isCovered = (line: BookLine, open: Record<string, boolean>) => !!line.coveredBy && open[line.coveredBy]

/** 提示手指放的位置：翻折页指中间，被子指露出来的那一截 */
function hintPoint(panel: Panel) {
    if (panel.kind !== 'pull') return { x: panel.x + panel.w / 2, y: panel.y + panel.h / 2 }
    const peek = panel.peek ?? 0.14
    const { x, y, w, h, hinge } = panel
    if (hinge === 'bottom') return { x: x + w / 2, y: y + h * (1 - peek / 2) }
    if (hinge === 'top') return { x: x + w / 2, y: y + (h * peek) / 2 }
    if (hinge === 'right') return { x: x + w * (1 - peek / 2), y: y + h / 2 }
    return { x: x + (w * peek) / 2, y: y + h / 2 }
}

/**
 * 画面放多大、翻页按钮放哪：画面受高度限制时（宽屏电脑、横着的手机），两侧本来就空着，按钮放两侧；
 * 受宽度限制时（平板、竖着的手机），按钮挪进标题栏的左右两端，不占宽度也不占高度，画面用满整个宽度。
 * 这里的尺寸与下面的 Tailwind 类对应：sm 640、md 768，矮屏幕指高度不超过 500。
 */
function measureLayout() {
    // 用布局视口：iPad Safari 的 innerWidth/innerHeight 会随双指缩放变小，缩放时又不触发 resize
    const vw = document.documentElement.clientWidth
    const vh = document.documentElement.clientHeight
    const arrow = vw >= 640 ? 64 : 44
    const gap = vw >= 640 ? 12 : 8
    const padding = vw >= 768 ? 48 : 24
    // 标题栏，竖着的手机上还有一行"横过来看"的提示
    const top = (vh <= 500 ? 60 : 84) + (vh > vw && vw < 768 ? 32 : 0)
    const fit = (width: number, height: number) => Math.max(0, Math.min(width, (height * 16) / 9))
    const sides = fit(vw - padding - 2 * (arrow + gap), vh - top)
    const full = fit(vw - padding, vh - top)
    return full - sides > 1 ? { navInHeader: true, width: full } : { navInHeader: false, width: sides }
}

function useBookLayout() {
    const [layout, setLayout] = useState(measureLayout)
    useEffect(() => {
        const onResize = () => setLayout(measureLayout())
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [])
    return layout
}

interface BookReaderProps {
    book: Book
    art: BookArt
    words: BookWordTimes
    initialPage: number
    onProgress: (page: number, finished: boolean) => void
    onClose: () => void
}

/**
 * 绘本阅读器
 *
 * - 一屏一个跨页；左右箭头、滑动或键盘方向键翻页
 * - 进入一页先把正文从头读一遍，读到的词加底色；点任意一句重读这一句
 * - 折页没翻开时轻轻抖动，读完后用手指提示下一个；点一下翻开并读出下面的话，点翻开的盖片合上，点露出来的地方再读一遍
 * - 被子这类盖片反过来：点一下从页边拉过来盖住，再点拉回去
 * - 点着数的东西：点一个数一个，读出数到几并标上数字，一组数完读这一组的句子；数过的再点只重读它的数
 * - 关掉自动读后，进页和翻开折页都不出声，点哪句读哪句；朗读倍速可调，读音不用重新生成
 * - 浏览器要先点一下才能出声，所以开始前盖一层"开始读"按钮
 */
const BookReader: React.FC<BookReaderProps> = ({ book, art, words, initialPage, onProgress, onClose }) => {
    const [pageIndex, setPageIndex] = useState(initialPage)
    const [direction, setDirection] = useState(1)
    const [started, setStarted] = useState(false)
    const [ended, setEnded] = useState(false)
    const [open, setOpen] = useState<Record<string, boolean>>({})
    // 每组按点的先后记下数过的东西；连着快点时回调里的 state 可能还是旧的，用 ref 记
    const [counted, setCounted] = useState<Record<string, number[]>>({})
    const countedRef = useRef<Record<string, number[]>>({})
    const [reading, setReading] = useState<{ id: string; word: number | null } | null>(null)
    const [idle, setIdle] = useState(false)
    const runRef = useRef(0)
    const toggledAt = useRef(0)
    const swipe = useRef<{ x: number; y: number } | null>(null)
    const swipedAt = useRef(0)
    const { rate, autoRead, setRate, setAutoRead } = useBookSettings()
    const { play, stop, time } = useClipPlayer(rate)
    const { t } = useTranslation()
    const layout = useBookLayout()

    const page = book.pages[pageIndex]
    const pageArt = art[page.id]
    const last = book.pages.length - 1

    const readLines = useCallback(
        async (lines: BookLine[], delay = 0) => {
            const run = ++runRef.current
            stop()
            setIdle(false)
            setReading(null)
            if (delay) await sleep(delay)
            for (const line of lines) {
                if (runRef.current !== run) return
                setReading({ id: line.id, word: null })
                await play(`/audio/books/${book.id}/${line.id}.mp3`)
                if (runRef.current !== run) return
                setReading(null)
                await sleep(LINE_GAP_MS)
            }
            if (runRef.current === run) setIdle(true)
        },
        [book.id, play, stop]
    )

    /** 停下正在读的，等孩子自己点 */
    const quiet = useCallback(() => {
        runRef.current++
        stop()
        setReading(null)
        setIdle(true)
    }, [stop])

    // 跟着播放进度给正在读的词加底色
    const readingId = reading?.id
    useEffect(() => {
        if (!readingId) return
        const times = words[readingId] ?? []
        let frame = 0
        const tick = () => {
            const now = time()
            let word: number | null = null
            if (now !== null) times.forEach((span, i) => {
                if (span && span[0] <= now) word = i
            })
            setReading((current) => (current && current.id === readingId && current.word !== word ? { ...current, word } : current))
            frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [readingId, words, time])

    useEffect(() => {
        setOpen({})
        countedRef.current = {}
        setCounted({})
        if (started && autoRead) void readLines(openingLines(page), PAGE_SETTLE_MS)
        else if (started) quiet()
        onProgress(pageIndex, false)
        // 只在换页（和刚开始读）时从头读这一页
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pageIndex, started])

    useEffect(
        () => () => {
            runRef.current++
            stop()
        },
        [stop]
    )

    const go = useCallback(
        (delta: number) => {
            if (!started) return
            if (delta > 0 && pageIndex === last) {
                runRef.current++
                stop()
                setEnded(true)
                onProgress(pageIndex, true)
                return
            }
            const next = pageIndex + delta
            if (next < 0 || next > last) return
            runRef.current++
            stop()
            setDirection(delta)
            setPageIndex(next)
        },
        [started, pageIndex, last, stop, onProgress]
    )

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'ArrowRight') go(1)
            if (event.key === 'ArrowLeft') go(-1)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [go])

    const toggleFlap = (flap: BookFlap, direct = false) => {
        const now = Date.now()
        if (now - swipedAt.current < 300 || (!direct && now - toggledAt.current < TOGGLE_GUARD_MS)) return
        if (!direct) toggledAt.current = now
        if (direct && flap.lines.length === 0) {
            setOpen((current) => ({ ...current, [flap.id]: !current[flap.id] }))
            return
        }
        const opening = !open[flap.id]
        setOpen((current) => ({ ...current, [flap.id]: opening }))
        if (opening && autoRead) void readLines(flap.lines, FLAP_OPEN_MS)
        else quiet()
    }

    const toggleAutoRead = () => {
        setAutoRead(!autoRead)
        if (autoRead) {
            quiet()
            return
        }
        const lines = openingLines(page)
        const coveringFlaps = page.flaps.filter((flap) => open[flap.id] && lines.some((line) => line.coveredBy === flap.id))
        const visible = lines.filter((line) => !isCovered(line, open) && !coveringFlaps.some((flap) => line.onFlap === flap.id))
        void readLines([...visible, ...coveringFlaps.flatMap((flap) => flap.lines)])
    }

    const nextRate = () => setRate(READING_RATES[(READING_RATES.indexOf(rate) + 1) % READING_RATES.length])

    const readAgain = () => {
        setEnded(false)
        if (pageIndex === 0) {
            setOpen({})
            countedRef.current = {}
            setCounted({})
            if (autoRead) void readLines(openingLines(page))
        } else {
            setDirection(-1)
            setPageIndex(0)
        }
    }

    const itemsOf = (count: BookCount) => pageArt.counters?.[count.id] ?? []
    const isCounted = (count: BookCount) => (counted[count.id]?.length ?? 0) >= itemsOf(count).length

    /** 数一个：读出数到几，这一组数完了再读印在页上的那句和数完才出现的话 */
    const tapCount = (count: BookCount, index: number) => {
        if (Date.now() - swipedAt.current < 300) return
        const done = countedRef.current[count.id] ?? []
        const order = done.indexOf(index)
        const next = order >= 0 ? done : [...done, index]
        if (order < 0) {
            countedRef.current = { ...countedRef.current, [count.id]: next }
            setCounted(countedRef.current)
        }
        const finished = order < 0 && next.length === itemsOf(count).length
        const run = ++runRef.current
        stop()
        setReading(null)
        setIdle(false)
        void play(`/audio/books/${book.id}/number-${order >= 0 ? order + 1 : next.length}.mp3`).then(() => {
            if (runRef.current !== run) return
            if (finished && autoRead) void readLines([...page.lines.filter((line) => line.count === count.id), ...count.lines], LINE_GAP_MS)
            else setIdle(true)
        })
    }

    const nextFlap = page.flaps.find((flap) => !open[flap.id])
    const nextCount = nextFlap ? undefined : page.counts?.find((count) => !isCounted(count))
    const hinting = started && idle && !ended
    const hintFlap = hinting ? nextFlap?.id : undefined
    const hintNext = hinting && !nextFlap && !nextCount
    const hintPanel = hintFlap ? pageArt.flaps[hintFlap]?.[0] : undefined
    const hintItem = hinting && nextCount ? itemsOf(nextCount).find((_, i) => !counted[nextCount.id]?.includes(i)) : undefined
    const hintAt = hintPanel ? hintPoint(hintPanel) : hintItem && { x: hintItem.x + hintItem.w / 2, y: hintItem.y + hintItem.h / 2 }

    const wordOf = (line: BookLine) => (reading?.id === line.id ? reading.word : null)

    const navButton = (delta: number, inHeader = false) => (
        <motion.button
            onClick={() => go(delta)}
            disabled={!started || (delta < 0 && pageIndex === 0)}
            aria-label={t(delta < 0 ? 'previousPage' : 'nextPage')}
            className={`flex shrink-0 w-11 h-11 text-xl ${inHeader ? 'sm:w-14 sm:h-14 sm:text-2xl [@media(max-height:500px)]:w-11 [@media(max-height:500px)]:h-11' : 'sm:w-16 sm:h-16 sm:text-3xl'} items-center justify-center rounded-full bg-white/15 border-2 border-white/30 font-bold disabled:opacity-30 touch-manipulation`}
            style={NO_MIN_SIZE}
            animate={delta > 0 && hintNext ? { scale: [1, 1.18, 1], backgroundColor: ['rgba(255,255,255,0.15)', 'rgba(255,193,7,0.9)', 'rgba(255,255,255,0.15)'] } : { scale: 1 }}
            transition={delta > 0 && hintNext ? { duration: 1.2, repeat: Infinity, repeatDelay: 0.8 } : undefined}
        >
            {delta < 0 ? '◀' : '▶'}
        </motion.button>
    )

    return (
        <div className="min-h-[100dvh] bg-[#141B3A] text-white flex flex-col items-center px-3 py-2 md:px-6 [@media(max-height:500px)]:py-1">
            {/* Header */}
            <div
                className={`w-full ${layout.navInHeader ? '' : 'max-w-6xl'} flex items-center justify-between gap-2 sm:gap-3 mb-2 [@media(max-height:500px)]:mb-1`}
                style={layout.navInHeader ? { width: layout.width } : undefined}
            >
                <div className="flex items-center gap-2 sm:gap-3">
                    {layout.navInHeader && navButton(-1, true)}
                    <button onClick={onClose} aria-label={t('bookshelf')} className="min-h-[56px] [@media(max-height:500px)]:min-h-[44px] px-3 sm:px-4 rounded-2xl bg-white/10 border-2 border-white/30 text-lg font-bold whitespace-nowrap touch-manipulation">
                        📚<span className="hidden sm:inline"> {t('bookshelf')}</span>
                    </button>
                </div>
                <h1 className="hidden md:block text-3xl font-bold text-center truncate">{book.title.en}</h1>
                <div className="flex items-center gap-2">
                    <button
                        onClick={toggleAutoRead}
                        aria-pressed={autoRead}
                        aria-label={t(autoRead ? 'autoRead' : 'tapToRead')}
                        className={`min-h-[56px] [@media(max-height:500px)]:min-h-[44px] px-2 sm:px-3 rounded-2xl border-2 text-base sm:text-lg font-bold whitespace-nowrap touch-manipulation ${autoRead ? 'bg-secondary text-gray-900 border-secondary' : 'bg-white/10 border-white/30'}`}
                    >
                        {autoRead ? '🔊' : '👆'}
                        <span className="hidden sm:inline"> {t(autoRead ? 'autoRead' : 'tapToRead')}</span>
                    </button>
                    <button
                        onClick={nextRate}
                        aria-label={t('readingSpeed')}
                        className="min-h-[56px] [@media(max-height:500px)]:min-h-[44px] px-2 sm:px-3 rounded-2xl bg-white/10 border-2 border-white/30 text-base sm:text-lg font-bold whitespace-nowrap touch-manipulation"
                    >
                        🐢 {rate}×
                    </button>
                    <div className="min-w-[48px] text-right text-lg font-bold text-white/80">
                        {pageIndex + 1}/{book.pages.length}
                    </div>
                    {layout.navInHeader && navButton(1, true)}
                </div>
            </div>

            <div className="hidden portrait:max-md:block mb-2 text-base text-white/60">📱 {t('rotateForBook')}</div>

            {/* Canvas，宽度够时翻页按钮在两侧 */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 w-full">
                {!layout.navInHeader && navButton(-1)}
                <div
                    data-book-canvas
                    className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-[#1B2350] select-none"
                    style={{ width: layout.width, containerType: 'inline-size' }}
                    onPointerDown={(event) => {
                        swipe.current = { x: event.clientX, y: event.clientY }
                    }}
                    onPointerUp={(event) => {
                        const from = swipe.current
                        swipe.current = null
                        if (!from) return
                        const dx = event.clientX - from.x
                        if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(event.clientY - from.y)) {
                            swipedAt.current = Date.now()
                            go(dx < 0 ? 1 : -1)
                        }
                    }}
                >
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={page.id}
                            className="absolute inset-0"
                            style={{ perspective: '1600px' }}
                            custom={direction}
                            initial={{ x: `${direction * 30}%`, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: `${-direction * 30}%`, opacity: 0 }}
                            transition={{ duration: 0.45 }}
                        >
                            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full">
                                <pageArt.Base />
                            </svg>

                            {/* 翻开后点露出来的地方再读一遍 */}
                            {page.flaps
                                .filter((flap) => open[flap.id])
                                .flatMap((flap) =>
                                    (pageArt.flaps[flap.id] ?? []).map((panel, i) => panel.kind !== 'tap' && (
                                        <div key={`${flap.id}-${i}`} role="button" className="cursor-pointer" style={{ ...boxStyle(panel), ...NO_MIN_SIZE, zIndex: 15 }} onClick={() => void readLines(flap.lines)} />
                                    ))
                                )}

                            {page.flaps.map((flap) =>
                                (pageArt.flaps[flap.id] ?? []).map((panel, i) =>
                                    panel.kind === 'pull' ? (
                                        <PullView key={`${flap.id}-${i}`} panel={panel} open={!!open[flap.id]} hint={hintFlap === flap.id} onTap={() => toggleFlap(flap)} />
                                    ) : panel.kind === 'tap' ? (
                                        <TapView key={`${flap.id}-${i}`} panel={panel} open={!!open[flap.id]} onTap={() => toggleFlap(flap, true)} />
                                    ) : (
                                        <PanelView key={`${flap.id}-${i}`} panel={panel} open={!!open[flap.id]} hint={hintFlap === flap.id} onTap={() => toggleFlap(flap)}>
                                            {i === 0 &&
                                                page.lines
                                                    .filter((line) => line.onFlap === flap.id)
                                                    .map((line) => <LineText key={line.id} line={line} ink={page.ink} word={wordOf(line)} within={panel} onTap={() => void readLines([line])} />)}
                                        </PanelView>
                                    )
                                )
                            )}

                            {page.counts?.flatMap((count) =>
                                itemsOf(count).map((item, i) => {
                                    const order = counted[count.id]?.indexOf(i) ?? -1
                                    return <CountItemView key={`${count.id}-${i}`} item={item} number={order >= 0 ? order + 1 : null} onTap={() => tapCount(count, i)} />
                                })
                            )}
                            {page.counts?.filter((count) => count.found && isCounted(count)).map((count) => <FoundRing key={count.id} items={itemsOf(count)} />)}

                            <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 30 }}>
                                {page.lines
                                    .filter((line) => !line.onFlap && !isCovered(line, open))
                                    .map((line) => (
                                        <LineText key={line.id} line={line} ink={page.ink} word={wordOf(line)} onTap={() => void readLines([line])} />
                                    ))}
                                <AnimatePresence>
                                    {[...page.flaps.filter((flap) => open[flap.id]), ...(page.counts ?? []).filter(isCounted)]
                                        .flatMap((group) => group.lines)
                                        .map((line) => (
                                            <motion.div key={line.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.35 }}>
                                                <LineText line={line} ink={page.ink} word={wordOf(line)} onTap={() => void readLines([line])} />
                                            </motion.div>
                                        ))}
                                </AnimatePresence>
                            </div>

                            {hintAt && (
                                <motion.div
                                    className="pointer-events-none text-[6cqw] leading-none"
                                    style={{ position: 'absolute', left: `${(hintAt.x / W) * 100}%`, top: `${(hintAt.y / H) * 100}%`, zIndex: 40 }}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1, y: [0, -12, 0] }}
                                    transition={{ y: { duration: 0.9, repeat: Infinity } }}
                                >
                                    👆
                                </motion.div>
                            )}
                        </motion.div>
                    </AnimatePresence>

                    {!started && (
                        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/30">
                            <button onClick={() => setStarted(true)} className="min-h-[56px] sm:min-h-[72px] px-6 sm:px-10 rounded-3xl bg-secondary text-gray-900 text-xl sm:text-3xl font-bold whitespace-nowrap shadow-xl touch-manipulation">
                                ▶ {t('startReading')}
                            </button>
                        </div>
                    )}

                    {ended && (
                        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-3 sm:gap-6 bg-[#141B3A]/85">
                            <div className="text-3xl sm:text-5xl md:text-6xl font-bold text-secondary">The End</div>
                            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                                <button onClick={readAgain} className="min-h-[44px] sm:min-h-[64px] px-3 sm:px-8 rounded-2xl bg-white text-gray-900 text-base sm:text-2xl font-bold whitespace-nowrap touch-manipulation">
                                    🔁 {t('readAgain')}
                                </button>
                                <button onClick={onClose} className="min-h-[44px] sm:min-h-[64px] px-3 sm:px-8 rounded-2xl bg-secondary text-gray-900 text-base sm:text-2xl font-bold whitespace-nowrap touch-manipulation">
                                    📚 {t('bookshelf')}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                {!layout.navInHeader && navButton(1)}
            </div>

        </div>
    )
}

export default BookReader
