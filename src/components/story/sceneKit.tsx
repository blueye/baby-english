import React from 'react'

/**
 * 故事动画共用的动作和布景。
 *
 * 动作用 SMIL（animate / animateTransform）实现，begin 时间从所在 <svg> 挂载时算起；
 * 每幕是独立的 <svg>，切换时重新挂载，所以每幕的动作都从头开始。
 * 画布 800 x 450，地面从 y = 340 开始。
 */

const FONT = 'Nunito, Arial, sans-serif'

// ===== 动画工具 =====

/** 以 (x, y) 为中心从 0 弹出 */
export function PopIn({ x, y, begin, children }: { x: number; y: number; begin: number; children: React.ReactNode }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <g transform="scale(0)">
                <animateTransform
                    attributeName="transform"
                    type="scale"
                    values="0;1.15;1"
                    keyTimes="0;0.7;1"
                    begin={`${begin}s`}
                    dur="0.45s"
                    fill="freeze"
                />
                {children}
            </g>
        </g>
    )
}

/** 从偏移 (dx, dy) 处移动到原位 */
export function SlideIn({
    dx,
    dy = 0,
    begin,
    dur,
    linear = false,
    children,
}: {
    dx: number
    dy?: number
    begin: number
    dur: number
    linear?: boolean
    children: React.ReactNode
}) {
    return (
        <g transform={`translate(${dx} ${dy})`}>
            <animateTransform
                attributeName="transform"
                type="translate"
                values={`${dx} ${dy};0 0`}
                keyTimes="0;1"
                begin={`${begin}s`}
                dur={`${dur}s`}
                fill="freeze"
                {...(linear ? {} : { calcMode: 'spline', keySplines: '0.2 0.8 0.3 1' })}
            />
            {children}
        </g>
    )
}

/** 上下弹跳；bounce 时上升减速、下落加速，像球落地 */
export function Bob({
    dy,
    dur,
    begin = 0,
    repeat,
    bounce = false,
    children,
}: {
    dy: number
    dur: number
    begin?: number
    repeat?: number
    bounce?: boolean
    children: React.ReactNode
}) {
    return (
        <g>
            <animateTransform
                attributeName="transform"
                type="translate"
                values={`0 0;0 ${-dy};0 0`}
                keyTimes="0;0.5;1"
                begin={`${begin}s`}
                dur={`${dur}s`}
                repeatCount={repeat ?? 'indefinite'}
                {...(bounce ? { calcMode: 'spline', keySplines: '0.2 0.6 0.4 1;0.6 0 0.8 0.4' } : {})}
            />
            {children}
        </g>
    )
}

/** 左右抖动 */
export function Shake({ dx, dur, begin = 0, repeat, children }: { dx: number; dur: number; begin?: number; repeat?: number; children: React.ReactNode }) {
    return (
        <g>
            <animateTransform
                attributeName="transform"
                type="translate"
                values={`${-dx} 0;${dx} 0;${-dx} 0`}
                begin={`${begin}s`}
                dur={`${dur}s`}
                repeatCount={repeat ?? 'indefinite'}
            />
            {children}
        </g>
    )
}

/** 绕原点左右摇摆 */
export function Sway({ deg, dur, children }: { deg: number; dur: number; children: React.ReactNode }) {
    return (
        <g>
            <animateTransform
                attributeName="transform"
                type="rotate"
                values={`${-deg} 0 0;${deg} 0 0;${-deg} 0 0`}
                dur={`${dur}s`}
                repeatCount="indefinite"
            />
            {children}
        </g>
    )
}

export function Sparkle({ x, y, size = 1, begin = 0, color = '#FFFFFF' }: { x: number; y: number; size?: number; begin?: number; color?: string }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <path d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16 Z" fill={color} opacity={0}>
                <animate attributeName="opacity" values="0;1;0" dur="1.2s" begin={`${begin}s`} repeatCount="indefinite" />
            </path>
        </g>
    )
}

// ===== 场景道具 =====

export function Scene({ children }: { children: React.ReactNode }) {
    return (
        <svg viewBox="0 0 800 450" className="w-full h-full block" aria-hidden="true">
            {children}
        </svg>
    )
}

export function RoomWalls() {
    return (
        <g>
            <rect width={800} height={450} fill="#FFF3DC" />
            {Array.from({ length: 20 }, (_, i) => (
                <rect key={i} x={i * 40} y={0} width={20} height={340} fill="#FFEBC7" />
            ))}
            <rect y={332} width={800} height={10} fill="#F1D3A2" />
            <rect y={340} width={800} height={110} fill="#EFC690" />
            <path
                d="M0 375 H800 M0 412 H800 M150 340 V375 M420 340 V375 M680 340 V375 M60 375 V412 M300 375 V412 M560 375 V412 M220 412 V450 M500 412 V450 M740 412 V450"
                stroke="#DDAE70"
                strokeWidth={2.5}
            />
        </g>
    )
}

export function Window() {
    return (
        <g>
            <rect x={70} y={55} width={170} height={130} rx={10} fill="#BFE6FF" stroke="#E3B77E" strokeWidth={8} />
            <ellipse cx={122} cy={92} rx={24} ry={10} fill="#FFFFFF" />
            <ellipse cx={196} cy={150} rx={18} ry={8} fill="#FFFFFF" />
            <path d="M155 55 V185 M70 120 H240" stroke="#E3B77E" strokeWidth={6} />
        </g>
    )
}

export function Picture() {
    return (
        <g>
            <rect x={600} y={70} width={110} height={80} rx={6} fill="#FFFFFF" stroke="#E3B77E" strokeWidth={6} />
            <circle cx={630} cy={98} r={12} fill="#FFC94A" />
            <path d="M606 144 L640 114 L664 134 L684 117 L704 144 Z" fill="#8BC98B" />
        </g>
    )
}

export function Rug() {
    return (
        <g>
            <ellipse cx={400} cy={400} rx={260} ry={36} fill="#F4A99A" />
            <ellipse cx={400} cy={400} rx={236} ry={28} fill="none" stroke="#FBD2C8" strokeWidth={4} strokeDasharray="10 8" />
        </g>
    )
}

export function Living({ rug = true }: { rug?: boolean }) {
    return (
        <g>
            <RoomWalls />
            <Window />
            <Picture />
            {rug && <Rug />}
        </g>
    )
}

/** 对话气泡，尾巴指向左下方；(x, y) 为气泡中心 */
export function SpeechBubble({ x, y, text, color = '#1B2B45', size = 28 }: { x: number; y: number; text: string; color?: string; size?: number }) {
    const width = Math.max(90, text.length * size * 0.58 + 36)
    const height = size + 28
    return (
        <g transform={`translate(${x} ${y})`}>
            <path
                d={`M${-width / 2 + 18} ${height / 2 - 2} L${-width / 2 - 6} ${height / 2 + 22} L${-width / 2 + 40} ${height / 2 - 2} Z`}
                fill="#FFFFFF"
                stroke="#9DB4C0"
                strokeWidth={3}
                strokeLinejoin="round"
            />
            <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={height / 2} fill="#FFFFFF" stroke="#9DB4C0" strokeWidth={3} />
            <rect x={-width / 2 + 16} y={height / 2 - 6} width={30} height={8} fill="#FFFFFF" />
            <text x={0} y={size * 0.36} textAnchor="middle" fontSize={size} fontWeight="bold" fill={color} fontFamily={FONT}>
                {text}
            </text>
        </g>
    )
}
