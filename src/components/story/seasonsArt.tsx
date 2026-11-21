import React from 'react'
import { PopIn, SlideIn, Bob } from './sceneKit'
import { Season } from './seasonsThings'

/**
 * 四季的布景和道具，故事 It's Fun（itsFunScenes.tsx）、儿歌 The Seasons Song（seasonsSongScenes.tsx）
 * 和 tools/seasons-cards.tsx 的单词卡共用。画布 800 x 450，地面从 y = 335 左右开始。
 */

const FONT = 'Nunito, Arial, sans-serif'

const PALETTE: Record<Season, { sky: string; hill: string; ground: string; edge: string }> = {
    spring: { sky: '#CDEBFA', hill: '#B5E09A', ground: '#93CF6E', edge: '#7FBF5C' },
    summer: { sky: '#A6DDFB', hill: '#86CC6E', ground: '#6EBE57', edge: '#5DAE48' },
    fall: { sky: '#D9ECF3', hill: '#EBC27C', ground: '#DDA35A', edge: '#C98F48' },
    winter: { sky: '#B9D3E6', hill: '#EEF4F9', ground: '#FFFFFF', edge: '#D5E3EE' },
}

const RAINBOW = ['#EB5757', '#F2994A', '#F2C94C', '#6FCF97', '#56CCF2', '#9B6BD6', '#F07AA8']

// ===== 布景 =====

export function Outdoor({ season }: { season: Season }) {
    const c = PALETTE[season]
    return (
        <g>
            <rect width={800} height={450} fill={c.sky} />
            <path d="M0 300 Q140 240 300 290 Q470 235 640 285 Q730 262 800 280 V450 H0 Z" fill={c.hill} />
            <path d="M0 338 Q400 318 800 338 V450 H0 Z" fill={c.ground} />
            <path d="M0 338 Q400 318 800 338" stroke={c.edge} strokeWidth={3} fill="none" />
        </g>
    )
}

/** 笑脸太阳，原点在圆心；光芒一直在转 */
export function SunFace({ r = 36 }: { r?: number }) {
    const rays = Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6
        const p = (d: number) => `${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}`
        return `M${p(r + 10)} L${p(r + 26)}`
    }).join(' ')
    return (
        <g>
            {/* 12 道光芒相隔 30°，转 30° 正好接上，循环看不出跳变 */}
            <path d={rays} stroke="#FFC94A" strokeWidth={6} strokeLinecap="round">
                <animateTransform attributeName="transform" type="rotate" values="0;30" dur="3s" repeatCount="indefinite" />
            </path>
            <circle r={r} fill="#FFD84D" />
            <circle cx={-r * 0.32} cy={-r * 0.1} r={3.5} fill="#B5651D" />
            <circle cx={r * 0.32} cy={-r * 0.1} r={3.5} fill="#B5651D" />
            <path d={`M${-r * 0.34} ${r * 0.2} Q0 ${r * 0.5} ${r * 0.34} ${r * 0.2}`} stroke="#B5651D" strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
    )
}

export function Sun({ x, y, r = 36, begin = 0 }: { x: number; y: number; r?: number; begin?: number }) {
    return (
        <PopIn x={x} y={y} begin={begin}>
            <SunFace r={r} />
        </PopIn>
    )
}

export function Cloud({ x, y, size = 1, drift = 30, dur = 8 }: { x: number; y: number; size?: number; drift?: number; dur?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <g>
                <animateTransform attributeName="transform" type="translate" values={`0 0;${drift} 0;0 0`} dur={`${dur}s`} repeatCount="indefinite" />
                <ellipse cx={0} cy={0} rx={48} ry={18} fill="#FFFFFF" />
                <circle cx={-16} cy={-12} r={18} fill="#FFFFFF" />
                <circle cx={14} cy={-16} r={22} fill="#FFFFFF" />
            </g>
        </g>
    )
}

const TREE_SPOTS = [
    [-42, -150],
    [8, -200],
    [44, -142],
    [-14, -124],
    [24, -112],
    [-60, -112],
    [-4, -166],
    [58, -176],
    [-32, -190],
    [36, -214],
]

/** 树冠变色：begin 秒起用 dur 秒把树叶和杂色叶子换成 to / toSpots 的颜色 */
export interface TreeTurn {
    to: string
    toSpots: string[]
    begin: number
    dur: number
}

/** 圆冠的树，(x, y) 为树根；spots 是树冠上的花朵或杂色叶子 */
export function Tree({ x, y = 345, size = 1, leaf, spots, turn }: { x: number; y?: number; size?: number; leaf: string; spots: string[]; turn?: TreeTurn }) {
    const recolor = (to?: string) => turn && <animate attributeName="fill" to={to} begin={`${turn.begin}s`} dur={`${turn.dur}s`} fill="freeze" />
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <path d="M-14 0 Q-9 -50 -10 -110 L10 -110 Q9 -50 14 0 Z" fill="#9A6A3F" />
            <path d="M-4 -96 L-34 -130 M4 -100 L32 -138" stroke="#9A6A3F" strokeWidth={8} strokeLinecap="round" />
            {[
                [0, -160, 58],
                [-50, -128, 42],
                [52, -130, 44],
                [-26, -198, 38],
                [30, -198, 40],
            ].map(([cx, cy, r]) => (
                <circle key={cx} cx={cx} cy={cy} r={r} fill={leaf}>
                    {recolor(turn?.to)}
                </circle>
            ))}
            {TREE_SPOTS.map(([sx, sy], i) => (
                <circle key={i} cx={sx} cy={sy} r={7} fill={spots[i % spots.length]}>
                    {recolor(turn?.toSpots[i % turn.toSpots.length])}
                </circle>
            ))}
        </g>
    )
}

/** 冬天的白桦树，枝头积着雪 */
export function BirchTree({ x, y = 345, size = 1 }: { x: number; y?: number; size?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <path
                d="M-4 -150 L-46 -214 M2 -190 L40 -250 M0 -110 L48 -160 M-2 -236 L-22 -278"
                stroke="#D9D9D2"
                strokeWidth={7}
                strokeLinecap="round"
            />
            <rect x={-11} y={-282} width={22} height={282} rx={8} fill="#F6F5EF" stroke="#C8CCD2" strokeWidth={2} />
            {[
                [-11, -246, 12],
                [1, -204, 10],
                [-11, -156, 9],
                [0, -98, 11],
                [-11, -52, 10],
            ].map(([mx, my, w]) => (
                <rect key={my} x={mx} y={my} width={w} height={4} rx={2} fill="#3A3A3A" />
            ))}
            {[
                [-44, -216],
                [38, -252],
                [46, -162],
                [-21, -280],
            ].map(([sx, sy]) => (
                <ellipse key={sx} cx={sx} cy={sy} rx={13} ry={6} fill="#FFFFFF" />
            ))}
            <ellipse cx={0} cy={-284} rx={14} ry={6} fill="#FFFFFF" />
        </g>
    )
}

export function SnowyHouse({ x, y }: { x: number; y: number }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect x={-50} y={-70} width={100} height={70} fill="#E4574B" />
            <rect x={-14} y={-40} width={28} height={40} rx={3} fill="#8B4A2B" />
            <rect x={20} y={-56} width={20} height={20} fill="#BFE6FF" stroke="#FFFFFF" strokeWidth={3} />
            <path d="M-62 -66 L0 -112 L62 -66 Z" fill="#8B4A2B" />
            <path d="M-62 -66 L0 -112 L62 -66" stroke="#FFFFFF" strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" fill="none" />
        </g>
    )
}

export function Snowman() {
    return (
        <g>
            <ellipse cx={0} cy={-2} rx={52} ry={10} fill="#DCE8F2" />
            <circle cx={0} cy={-48} r={48} fill="#FFFFFF" stroke="#D5E1EC" strokeWidth={3} />
            <circle cx={0} cy={-124} r={34} fill="#FFFFFF" stroke="#D5E1EC" strokeWidth={3} />
            <path d="M-44 -70 L-84 -100 M-72 -91 L-82 -112 M44 -70 L84 -96 M72 -88 L92 -102" stroke="#8B5A2B" strokeWidth={5} strokeLinecap="round" />
            <circle cx={-11} cy={-132} r={4} fill="#2A2A2A" />
            <circle cx={11} cy={-132} r={4} fill="#2A2A2A" />
            <path d="M0 -124 L28 -118 L0 -114 Z" fill="#F08A24" />
            <path d="M-12 -108 Q0 -100 12 -108" stroke="#2A2A2A" strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M-32 -96 Q0 -84 32 -96 L32 -86 Q0 -74 -32 -86 Z" fill="#4FA3E0" />
            <rect x={14} y={-90} width={12} height={34} rx={4} fill="#4FA3E0" />
            <circle cx={0} cy={-62} r={5} fill="#EB5757" />
            <circle cx={0} cy={-40} r={5} fill="#EB5757" />
            <rect x={-30} y={-162} width={60} height={8} rx={3} fill="#3D5A80" />
            <rect x={-20} y={-196} width={40} height={36} rx={4} fill="#3D5A80" />
        </g>
    )
}

export function Tulip({ color }: { color: string }) {
    return (
        <g>
            <path d="M0 0 V-60" stroke="#4E9F45" strokeWidth={5} strokeLinecap="round" />
            <path d="M0 -14 Q-22 -26 -24 -50 Q-6 -38 0 -22 Z" fill="#5DB55A" />
            <path d="M-16 -66 Q-18 -88 -10 -94 L-4 -82 L0 -94 L4 -82 L10 -94 Q18 -88 16 -66 Q0 -54 -16 -66 Z" fill={color} />
        </g>
    )
}

/** 草地上点缀的小花 */
export function LittleFlower({ x, y, color }: { x: number; y: number; color: string }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => (
                <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 6} cy={Math.sin((a * Math.PI) / 180) * 6} r={5} fill={color} />
            ))}
            <circle r={4} fill="#FFD84D" />
        </g>
    )
}

/** 沿一条闭合路径飞来飞去的蝴蝶 */
export function Butterfly({ path, dur, color, begin = 0 }: { path: string; dur: number; color: string; begin?: number }) {
    return (
        <g>
            <animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
            <g>
                <animateTransform attributeName="transform" type="scale" values="1 1;0.25 1;1 1" dur="0.3s" repeatCount="indefinite" />
                <ellipse cx={-9} cy={-5} rx={9} ry={11} fill={color} />
                <ellipse cx={9} cy={-5} rx={9} ry={11} fill={color} />
                <ellipse cx={-7} cy={8} rx={6} ry={7} fill={color} opacity={0.8} />
                <ellipse cx={7} cy={8} rx={6} ry={7} fill={color} opacity={0.8} />
            </g>
            <ellipse cx={0} cy={2} rx={2.5} ry={11} fill="#5A3A22" />
        </g>
    )
}

/** 从画面上方落下，一路左右飘，落出画面后从头再来 */
export function Falling({
    x,
    begin,
    dur,
    sway = 20,
    spin = 0,
    children,
}: {
    x: number
    begin: number
    dur: number
    sway?: number
    spin?: number
    children: React.ReactNode
}) {
    return (
        <g transform={`translate(${x} -30)`}>
            <g>
                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`0 0;${sway} 130;${-sway} 260;${sway} 390;0 520`}
                    begin={`${begin}s`}
                    dur={`${dur}s`}
                    repeatCount="indefinite"
                />
                <g>
                    {spin !== 0 && (
                        <animateTransform
                            attributeName="transform"
                            type="rotate"
                            values={`0;${spin}`}
                            begin={`${begin}s`}
                            dur={`${dur}s`}
                            repeatCount="indefinite"
                        />
                    )}
                    {children}
                </g>
            </g>
        </g>
    )
}

export function MapleLeaf({ color, size = 1 }: { color: string; size?: number }) {
    return (
        <g transform={`scale(${size})`}>
            <path
                d="M0 -18 L4 -8 L12 -12 L10 -3 L18 0 L10 4 L12 10 L4 7 L1 12 L-1 12 L-4 7 L-12 10 L-10 4 L-18 0 L-10 -3 L-12 -12 L-4 -8 Z"
                fill={color}
            />
            <path d="M0 -8 V20" stroke="#8B4A2B" strokeWidth={2} strokeLinecap="round" />
        </g>
    )
}

/** 雪花图案；彩色的雪用它，普通的雪用小圆点 */
export function Snowflake({ color, size = 1 }: { color: string; size?: number }) {
    return (
        <g transform={`scale(${size})`}>
            <path d="M0 -12 V12 M-10.4 -6 L10.4 6 M-10.4 6 L10.4 -6" stroke={color} strokeWidth={4} strokeLinecap="round" />
            <circle r={3.5} fill={color} />
        </g>
    )
}

/** 一场雪；位置和节奏按序号错开，看起来随机又每次一样；start 秒之前一片也不落 */
export function Snowfall({ count, colorful = false, start = 0 }: { count: number; colorful?: boolean; start?: number }) {
    return (
        <g>
            {Array.from({ length: count }, (_, i) => (
                <Falling key={i} x={((i * 157) % 780) + 10} begin={start + ((i * 0.37) % 4)} dur={5 + (i % 4)} sway={12 + (i % 3) * 6} spin={colorful ? 180 : 0}>
                    {colorful ? (
                        <Snowflake color={RAINBOW[i % RAINBOW.length]} size={0.9 + (i % 3) * 0.25} />
                    ) : (
                        <circle r={3 + (i % 3) * 1.5} fill="#FFFFFF" />
                    )}
                </Falling>
            ))}
        </g>
    )
}

/** 写着字的白色小标签，用来出拟声词 */
export function Label({ text, color }: { text: string; color: string }) {
    const width = text.length * 15 + 36
    return (
        <g>
            <rect x={-width / 2} y={-22} width={width} height={42} rx={21} fill="#FFFFFF" stroke={color} strokeWidth={3} />
            <text x={0} y={7} textAnchor="middle" fontSize={24} fontWeight="bold" fill={color} fontFamily={FONT}>
                {text}
            </text>
        </g>
    )
}

/** 小熊从画面外走到原位；dx 为起点偏移，在小熊自身坐标里 */
export function WalkIn({ dx, children }: { dx: number; children: React.ReactNode }) {
    return (
        <SlideIn dx={dx} begin={0.2} dur={2} linear>
            <Bob dy={7} dur={0.4} repeat={5}>
                {children}
            </Bob>
        </SlideIn>
    )
}
