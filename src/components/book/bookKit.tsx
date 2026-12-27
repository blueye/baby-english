import React from 'react'
import type { BilingualText } from '@/types'

/**
 * 绘本画面的约定和共用小件。
 *
 * 每个跨页画在 800 x 450 的画布上，左右两页以 x = 400 为界。
 * 折页由一块或几块盖片组成，盖片的正面、背面都用画布坐标来画：
 * 阅读器把正面放进 viewBox 为盖片矩形的 svg，背面放进翻开后落下位置的 svg。
 */

export type Hinge = 'left' | 'right' | 'top' | 'bottom'

export interface FlapPanel {
    kind?: 'flap'
    x: number
    y: number
    w: number
    h: number
    hinge: Hinge
    label?: BilingualText
    /** 翻开的角度，默认 180 摊平；小于 150 的翻开后一直保持 3D 旋转，放大时边缘会有锯齿 */
    angle?: number
    /** 盖片轮廓，默认整块矩形 */
    shape?: string
    Front: React.FC
    /** 背面：颜色就按轮廓填色；也可以画一张图，画在翻开后落下的位置 */
    back: string | React.FC
}

/**
 * 被子这类从 hinge 那一边拉出来盖住整个矩形的盖片：没拉时只在那一边露出 peek（占矩形的比例）那么一截，
 * 点一下整块拉过来，再点拉回去。正面画成盖好时的样子，透明的地方露出底下的画。
 */
export interface PullPanel {
    kind: 'pull'
    x: number
    y: number
    w: number
    h: number
    hinge: Hinge
    peek?: number
    Front: React.FC
}

export interface TapPanel {
    kind: 'tap'
    x: number
    y: number
    w: number
    h: number
    label: BilingualText
    Art: React.FC<{ open: boolean }>
}

export type Panel = FlapPanel | PullPanel | TapPanel

/** 点着数的一样东西：Art 用画布坐标画在 (x, y, w, h) 里，阅读器把它做成按钮，点了跳一下并标上数到几 */
export interface CountItem {
    x: number
    y: number
    w: number
    h: number
    Art: React.FC
}

export interface PageArt {
    Base: React.FC
    /** 折页 id 对应书数据里的 flaps[].id */
    flaps: Record<string, Panel[]>
    /** 一组组点着数的东西，id 对应书数据里的 counts[].id */
    counters?: Record<string, CountItem[]>
}

export type BookArt = Record<string, PageArt>

export const FONT = 'Nunito, Arial, sans-serif'

/** 盖片翻过 180 度后落下的矩形 */
export function landedRect({ x, y, w, h, hinge }: FlapPanel) {
    if (hinge === 'left') return { x: x - w, y, w, h }
    if (hinge === 'right') return { x: x + w, y, w, h }
    if (hinge === 'top') return { x, y: y - h, w, h }
    return { x, y: y + h, w, h }
}

/** 以合页为轴把正面轮廓镜像到背面 */
export function mirrorAtHinge({ x, y, w, h, hinge }: FlapPanel) {
    if (hinge === 'left') return `translate(${2 * x} 0) scale(-1 1)`
    if (hinge === 'right') return `translate(${2 * (x + w)} 0) scale(-1 1)`
    if (hinge === 'top') return `translate(0 ${2 * y}) scale(1 -1)`
    return `translate(0 ${2 * (y + h)}) scale(1 -1)`
}

export function starPath(cx: number, cy: number, r: number) {
    const points = Array.from({ length: 10 }, (_, i) => {
        const a = (Math.PI / 5) * i - Math.PI / 2
        const radius = i % 2 ? r * 0.45 : r
        return `${(cx + radius * Math.cos(a)).toFixed(1)},${(cy + radius * Math.sin(a)).toFixed(1)}`
    })
    return `M${points.join('L')}Z`
}

/** 一闪一闪的星星，[x, y, 半径] */
export function Stars({ stars, color = '#FFF3B8' }: { stars: Array<[number, number, number]>; color?: string }) {
    return (
        <g>
            {stars.map(([x, y, r], i) => (
                <path key={i} d={starPath(x, y, r)} fill={color}>
                    <animate attributeName="opacity" values="1;0.35;1" dur={`${1.8 + (i % 5) * 0.4}s`} begin={`${(i % 3) * 0.6}s`} repeatCount="indefinite" />
                </path>
            ))}
        </g>
    )
}

/** 小圆点星 */
export function Dots({ dots, color = '#FFFFFF', opacity = 0.7 }: { dots: Array<[number, number]>; color?: string; opacity?: number }) {
    return (
        <g fill={color} opacity={opacity}>
            {dots.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} />
            ))}
        </g>
    )
}

export function Crescent({ x, y, r, fill = '#F8E59B', glow = true }: { x: number; y: number; r: number; fill?: string; glow?: boolean }) {
    return (
        <g>
            {glow && <circle cx={x - r * 0.2} cy={y} r={r * 1.5} fill={fill} opacity={0.07} />}
            <path d={`M${x} ${y - r}A${r} ${r} 0 1 0 ${x} ${y + r}A${r * 0.62} ${r} 0 1 1 ${x} ${y - r}Z`} fill={fill} />
        </g>
    )
}

/** 书脊处的阴影 */
export function Gutter() {
    return (
        <g pointerEvents="none">
            <rect x={386} y={0} width={14} height={450} fill="#000000" opacity={0.07} />
            <rect x={400} y={0} width={10} height={450} fill="#000000" opacity={0.04} />
            <line x1={400} y1={0} x2={400} y2={450} stroke="#000000" strokeOpacity={0.12} strokeWidth={1.5} />
        </g>
    )
}

/** 一栋楼的剪影和一格格窗户，seed 决定哪些窗户亮着 */
export function Tower({ x, y, w, h, fill, lit = '#F6D95B', dark = '#2F3D74', seed = 0, roof }: {
    x: number
    y: number
    w: number
    h: number
    fill: string
    lit?: string
    dark?: string
    seed?: number
    roof?: 'spire' | 'step'
}) {
    const cols = Math.max(1, Math.floor((w - 8) / 14))
    const rows = Math.max(1, Math.floor((h - 12) / 18))
    const left = x + (w - cols * 14 + 6) / 2
    return (
        <g>
            {roof === 'spire' && <path d={`M${x + w / 2 - 10} ${y} L${x + w / 2} ${y - 36} L${x + w / 2 + 10} ${y} Z`} fill={fill} />}
            {roof === 'step' && <rect x={x + w * 0.25} y={y - 16} width={w * 0.5} height={18} fill={fill} />}
            <rect x={x} y={y} width={w} height={h} fill={fill} />
            {Array.from({ length: rows }, (_, r) =>
                Array.from({ length: cols }, (_, c) => (
                    <rect key={`${r}-${c}`} x={left + c * 14} y={y + 10 + r * 18} width={8} height={10} rx={1} fill={(r * 7 + c * 3 + seed) % 5 < 2 ? lit : dark} />
                ))
            )}
        </g>
    )
}

/** 闭着眼睡觉的脸，(x, y) 是脸的中心 */
export function SleepyFace({ x, y, r, skin = '#F6CFAE', hair = '#3B2A22' }: { x: number; y: number; r: number; skin?: string; hair?: string }) {
    return (
        <g>
            <circle cx={x} cy={y} r={r} fill={skin} />
            <path d={`M${x - r} ${y - r * 0.1} A${r} ${r} 0 0 1 ${x + r} ${y - r * 0.1} Q${x} ${y - r * 0.55} ${x - r} ${y - r * 0.1}Z`} fill={hair} />
            <path d={`M${x - r * 0.5} ${y + r * 0.15} q${r * 0.18} ${r * 0.18} ${r * 0.36} 0 M${x + r * 0.14} ${y + r * 0.15} q${r * 0.18} ${r * 0.18} ${r * 0.36} 0`} stroke="#3B2A22" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
            <circle cx={x - r * 0.55} cy={y + r * 0.45} r={r * 0.14} fill="#F29C9C" opacity={0.7} />
            <circle cx={x + r * 0.55} cy={y + r * 0.45} r={r * 0.14} fill="#F29C9C" opacity={0.7} />
        </g>
    )
}

/** 睁着眼笑的脸 */
export function HappyFace({ x, y, r, skin = '#F6CFAE', hair = '#3B2A22', open = false }: { x: number; y: number; r: number; skin?: string; hair?: string; open?: boolean }) {
    return (
        <g>
            <circle cx={x} cy={y} r={r} fill={skin} />
            <path d={`M${x - r} ${y - r * 0.1} A${r} ${r} 0 0 1 ${x + r} ${y - r * 0.1} Q${x} ${y - r * 0.55} ${x - r} ${y - r * 0.1}Z`} fill={hair} />
            <circle cx={x - r * 0.33} cy={y + r * 0.12} r={r * 0.11} fill="#2A2A3A" />
            <circle cx={x + r * 0.33} cy={y + r * 0.12} r={r * 0.11} fill="#2A2A3A" />
            {open ? (
                <path d={`M${x - r * 0.3} ${y + r * 0.42} Q${x} ${y + r * 0.85} ${x + r * 0.3} ${y + r * 0.42}Z`} fill="#B5413B" />
            ) : (
                <path d={`M${x - r * 0.28} ${y + r * 0.45} q${r * 0.28} ${r * 0.25} ${r * 0.56} 0`} stroke="#2A2A3A" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
            )}
            <circle cx={x - r * 0.6} cy={y + r * 0.45} r={r * 0.14} fill="#F29C9C" opacity={0.7} />
            <circle cx={x + r * 0.6} cy={y + r * 0.45} r={r * 0.14} fill="#F29C9C" opacity={0.7} />
        </g>
    )
}

/** 往上飘的 Z */
export function Zzz({ x, y, color = '#FFFFFF', size = 1 }: { x: number; y: number; color?: string; size?: number }) {
    return (
        <g fontFamily={FONT} fontWeight={800} fill={color}>
            {[0, 1, 2].map((i) => (
                <text key={i} x={x + i * 10 * size} y={y - i * 12 * size} fontSize={(12 + i * 4) * size} opacity={0}>
                    z
                    <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
                </text>
            ))}
        </g>
    )
}

/** 沿一圈路径飞的小东西，children 画在原点 */
export function Flit({ path, dur, begin = 0, children }: { path: string; dur: number; begin?: number; children: React.ReactNode }) {
    return (
        <g>
            <animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
            {children}
        </g>
    )
}

/** 拍翅膀：沿 y 方向一缩一放 */
export function Flutter({ dur = 0.3, children }: { dur?: number; children: React.ReactNode }) {
    return (
        <g>
            <animateTransform attributeName="transform" type="scale" values="1 1;1 0.35;1 1" dur={`${dur}s`} repeatCount="indefinite" />
            {children}
        </g>
    )
}
