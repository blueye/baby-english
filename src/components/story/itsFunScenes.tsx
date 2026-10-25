import React from 'react'
import Bear from './Bear'
import { Bob, PopIn, Scene, SlideIn, Sparkle, SpeechBubble, Sway } from './sceneKit'

/**
 * 故事 "It's Fun" 的 10 幕动画，每幕对应 Seasons 单元的一个目标词。
 * 小熊从春天走到冬天：春天看花，夏天在小溪里踩水、看小鱼，秋天玩落叶，
 * 冬天看彩色的雪，最后被树枝上掉下来的雪砸哭。
 * 左上角会盖上课本单词卡，主要物体不放在那里。
 * 画布 800 x 450，地面从 y = 335 左右开始。
 */

const FONT = 'Nunito, Arial, sans-serif'

type Season = 'spring' | 'summer' | 'fall' | 'winter'

const PALETTE: Record<Season, { sky: string; hill: string; ground: string; edge: string }> = {
    spring: { sky: '#CDEBFA', hill: '#B5E09A', ground: '#93CF6E', edge: '#7FBF5C' },
    summer: { sky: '#A6DDFB', hill: '#86CC6E', ground: '#6EBE57', edge: '#5DAE48' },
    fall: { sky: '#D9ECF3', hill: '#EBC27C', ground: '#DDA35A', edge: '#C98F48' },
    winter: { sky: '#B9D3E6', hill: '#EEF4F9', ground: '#FFFFFF', edge: '#D5E3EE' },
}

const LEAF_COLORS = ['#E4572E', '#F29A3A', '#F7C948', '#C9472B']
const RAINBOW = ['#EB5757', '#F2994A', '#F2C94C', '#6FCF97', '#56CCF2', '#9B6BD6', '#F07AA8']

// ===== 布景 =====

function Outdoor({ season }: { season: Season }) {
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

function Sun({ x, y, r = 36, begin = 0 }: { x: number; y: number; r?: number; begin?: number }) {
    const rays = Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6
        const p = (d: number) => `${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}`
        return `M${p(r + 10)} L${p(r + 26)}`
    }).join(' ')
    return (
        <PopIn x={x} y={y} begin={begin}>
            {/* 12 道光芒相隔 30°，转 30° 正好接上，循环看不出跳变 */}
            <path d={rays} stroke="#FFC94A" strokeWidth={6} strokeLinecap="round">
                <animateTransform attributeName="transform" type="rotate" values="0;30" dur="3s" repeatCount="indefinite" />
            </path>
            <circle r={r} fill="#FFD84D" />
            <circle cx={-r * 0.32} cy={-r * 0.1} r={3.5} fill="#B5651D" />
            <circle cx={r * 0.32} cy={-r * 0.1} r={3.5} fill="#B5651D" />
            <path d={`M${-r * 0.34} ${r * 0.2} Q0 ${r * 0.5} ${r * 0.34} ${r * 0.2}`} stroke="#B5651D" strokeWidth={3} fill="none" strokeLinecap="round" />
        </PopIn>
    )
}

function Cloud({ x, y, size = 1, drift = 30, dur = 8 }: { x: number; y: number; size?: number; drift?: number; dur?: number }) {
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

/** 圆冠的树，(x, y) 为树根；spots 是树冠上的花朵或杂色叶子 */
function Tree({ x, y = 345, size = 1, leaf, spots }: { x: number; y?: number; size?: number; leaf: string; spots: string[] }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <path d="M-14 0 Q-9 -50 -10 -110 L10 -110 Q9 -50 14 0 Z" fill="#9A6A3F" />
            <path d="M-4 -96 L-34 -130 M4 -100 L32 -138" stroke="#9A6A3F" strokeWidth={8} strokeLinecap="round" />
            <circle cx={0} cy={-160} r={58} fill={leaf} />
            <circle cx={-50} cy={-128} r={42} fill={leaf} />
            <circle cx={52} cy={-130} r={44} fill={leaf} />
            <circle cx={-26} cy={-198} r={38} fill={leaf} />
            <circle cx={30} cy={-198} r={40} fill={leaf} />
            {TREE_SPOTS.map(([sx, sy], i) => (
                <circle key={i} cx={sx} cy={sy} r={7} fill={spots[i % spots.length]} />
            ))}
        </g>
    )
}

/** 冬天的白桦树，枝头积着雪 */
function BirchTree({ x, y = 345, size = 1 }: { x: number; y?: number; size?: number }) {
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

function SnowyHouse({ x, y }: { x: number; y: number }) {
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

function Snowman() {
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

function Tulip({ color }: { color: string }) {
    return (
        <g>
            <path d="M0 0 V-60" stroke="#4E9F45" strokeWidth={5} strokeLinecap="round" />
            <path d="M0 -14 Q-22 -26 -24 -50 Q-6 -38 0 -22 Z" fill="#5DB55A" />
            <path d="M-16 -66 Q-18 -88 -10 -94 L-4 -82 L0 -94 L4 -82 L10 -94 Q18 -88 16 -66 Q0 -54 -16 -66 Z" fill={color} />
        </g>
    )
}

/** 草地上点缀的小花 */
function LittleFlower({ x, y, color }: { x: number; y: number; color: string }) {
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
function Butterfly({ path, dur, color, begin = 0 }: { path: string; dur: number; color: string; begin?: number }) {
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
function Falling({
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

function MapleLeaf({ color, size = 1 }: { color: string; size?: number }) {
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
function Snowflake({ color, size = 1 }: { color: string; size?: number }) {
    return (
        <g transform={`scale(${size})`}>
            <path d="M0 -12 V12 M-10.4 -6 L10.4 6 M-10.4 6 L10.4 -6" stroke={color} strokeWidth={4} strokeLinecap="round" />
            <circle r={3.5} fill={color} />
        </g>
    )
}

/** 一场雪；位置和节奏按序号错开，看起来随机又每次一样 */
function Snowfall({ count, colorful = false }: { count: number; colorful?: boolean }) {
    return (
        <g>
            {Array.from({ length: count }, (_, i) => (
                <Falling key={i} x={((i * 157) % 780) + 10} begin={(i * 0.37) % 4} dur={5 + (i % 4)} sway={12 + (i % 3) * 6} spin={colorful ? 180 : 0}>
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

function Stone({ x, y, rx = 38, ry = 22 }: { x: number; y: number; rx?: number; ry?: number }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <ellipse rx={rx} ry={ry} fill="#AEB2C2" />
            <ellipse cx={-rx * 0.15} cy={-ry * 0.3} rx={rx * 0.7} ry={ry * 0.55} fill="#D3D6E2" />
        </g>
    )
}

/** 水面上向右流动的波纹；图案周期 80，平移 80 后回到原样，循环无缝 */
function Ripples({ ys }: { ys: number[] }) {
    const wave = Array.from({ length: 12 }, (_, i) => `M${i * 80 - 80} 0 q20 -7 40 0 t40 0`).join(' ')
    return (
        <g>
            {ys.map((y, i) => (
                <g key={y} transform={`translate(0 ${y})`}>
                    <path d={wave} stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.7}>
                        <animateTransform attributeName="transform" type="translate" values="0 0;80 0" dur={`${2 + i * 0.6}s`} repeatCount="indefinite" />
                    </path>
                </g>
            ))}
        </g>
    )
}

function Fish({ color }: { color: string }) {
    return (
        <g transform="scale(1.3)">
            <polygon points="-16,0 -32,-12 -32,12" fill={color} />
            <ellipse cx={0} cy={0} rx={22} ry={12} fill={color} />
            <circle cx={10} cy={-2} r={3.5} fill="#FFFFFF" />
            <circle cx={11} cy={-2} r={1.8} fill="#2A1A12" />
        </g>
    )
}

/** 在水里左右来回游，掉头时翻转方向 */
function SwimmingFish({ x, y, range, dur, color }: { x: number; y: number; range: number; dur: number; color: string }) {
    const facing = range > 0 ? '1 1;-1 1' : '-1 1;1 1'
    return (
        <g transform={`translate(${x} ${y})`}>
            <g>
                <animateTransform attributeName="transform" type="translate" values={`0 0;${range} 0;0 0`} dur={`${dur}s`} repeatCount="indefinite" />
                <g>
                    <animateTransform attributeName="transform" type="scale" values={facing} keyTimes="0;0.5" calcMode="discrete" dur={`${dur}s`} repeatCount="indefinite" />
                    <Fish color={color} />
                </g>
            </g>
        </g>
    )
}

const JUMP_DUR = 2.6
/** 一次跳跃占整个周期的比例，其余时间藏在水下等下一次 */
const JUMP_PART = 0.45

/** 从水里跃出再落回去，出水和入水处各泛起一圈涟漪 */
function JumpingFish({ x, y, width, height, begin, color }: { x: number; y: number; width: number; height: number; begin: number; color: string }) {
    const common = { begin: `${begin}s`, dur: `${JUMP_DUR}s`, repeatCount: 'indefinite' }
    return (
        <g transform={`translate(${x} ${y})`}>
            <g opacity={0}>
                <animate attributeName="opacity" values="0;1;1;0;0" keyTimes={`0;0.04;${JUMP_PART - 0.04};${JUMP_PART};1`} {...common} />
                <animateMotion path={`M0 0 Q${width / 2} ${-height * 2} ${width} 0`} rotate="auto" calcMode="linear" keyPoints="0;1;1" keyTimes={`0;${JUMP_PART};1`} {...common} />
                <Fish color={color} />
            </g>
            {[0, width].map((dx, i) => {
                const ripple = { begin: `${begin + i * JUMP_DUR * JUMP_PART}s`, dur: `${JUMP_DUR}s`, repeatCount: 'indefinite', keyTimes: '0;0.25;1' }
                return (
                    <ellipse key={dx} cx={dx} cy={4} rx={6} ry={2} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0}>
                        <animate attributeName="rx" values="6;30;30" {...ripple} />
                        <animate attributeName="opacity" values="0.9;0;0" {...ripple} />
                    </ellipse>
                )
            })}
        </g>
    )
}

function Pumpkin({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <rect x={-3} y={-42} width={7} height={14} rx={2} fill="#6B8E23" />
            <ellipse cx={-14} cy={-16} rx={18} ry={18} fill="#E8792B" />
            <ellipse cx={14} cy={-16} rx={18} ry={18} fill="#E8792B" />
            <ellipse cx={0} cy={-17} rx={16} ry={20} fill="#F2913D" />
        </g>
    )
}

function IceCream() {
    return (
        <g>
            <polygon points="-13,-6 13,-6 0,30" fill="#E8B26A" />
            <path d="M-8 2 L4 14 M-2 -6 L9 5 M8 2 L-4 14 M2 -6 L-9 5" stroke="#C98F45" strokeWidth={2} />
            <circle cx={0} cy={-18} r={16} fill="#FF9EC0" />
            <circle cx={0} cy={-38} r={12} fill="#FFF2B3" />
            <path d="M8 -8 Q10 -2 8 2 Q6 -2 8 -8 Z" fill="#FF9EC0">
                <animateTransform attributeName="transform" type="translate" values="0 0;0 12;0 12" keyTimes="0;0.7;1" dur="1.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.7;1" dur="1.6s" repeatCount="indefinite" />
            </path>
        </g>
    )
}

/** 写着字的白色小标签，用来出拟声词 */
function Label({ text, color }: { text: string; color: string }) {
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
function WalkIn({ dx, children }: { dx: number; children: React.ReactNode }) {
    return (
        <SlideIn dx={dx} begin={0.2} dur={2} linear>
            <Bob dy={7} dur={0.4} repeat={5}>
                {children}
            </Bob>
        </SlideIn>
    )
}

// ===== 10 幕 =====

const GROUND_FLOWERS: Array<[number, number, string]> = [
    [90, 380, '#FFFFFF'],
    [210, 420, '#F7C948'],
    [270, 372, '#FF8FB3'],
    [560, 395, '#FF8FB3'],
    [610, 438, '#B98AE0'],
    [700, 425, '#FFFFFF'],
]

const SNOWBALLS: Array<[number, number, string]> = [
    [540, 410, '#EB5757'],
    [600, 425, '#F2C94C'],
    [250, 418, '#56CCF2'],
    [195, 430, '#9B6BD6'],
]

/** spring：开满粉色花的树，花瓣飘落，小熊走进春天 */
export function SpringScene() {
    return (
        <Scene>
            <Outdoor season="spring" />
            <Sun x={690} y={78} begin={0.3} />
            <Cloud x={330} y={70} />
            <Cloud x={520} y={120} size={0.75} drift={-24} dur={9} />
            <Tree x={130} leaf="#FFCFE0" spots={['#FF8FB3', '#FFFFFF', '#FFB0CB']} />
            <Tree x={665} y={348} size={0.8} leaf="#FFD9E6" spots={['#FF8FB3', '#FFFFFF']} />
            {GROUND_FLOWERS.map(([x, y, color]) => (
                <LittleFlower key={x} x={x} y={y} color={color} />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <Falling key={i} x={70 + i * 34 + (i % 2) * 500} begin={i * 0.6} dur={6} sway={18} spin={200}>
                    <ellipse rx={6} ry={4} fill="#FF9EC0" />
                </Falling>
            ))}
            <g transform="translate(400 392) scale(0.92)">
                <WalkIn dx={-480}>
                    <Bear
                        mouth="open"
                        armLMotion={{ values: [25, 0, 25], dur: 0.8, repeat: 2.5 }}
                        armRMotion={{ values: [0, 25, 0], dur: 0.8, repeat: 2.5 }}
                    />
                </WalkIn>
            </g>
            <Butterfly path="M520 250 Q580 190 640 250 Q580 300 520 250 Z" dur={4} color="#F7C948" begin={1} />
        </Scene>
    )
}

/** flowers：郁金香一朵接一朵长出来，小熊闻着花香冒出爱心 */
export function FlowersScene() {
    const tulips = [
        [440, 400, '#F07AA8'],
        [500, 382, '#EB5757'],
        [560, 404, '#B98AE0'],
        [620, 384, '#F7C948'],
        [680, 402, '#F07AA8'],
        [740, 386, '#EB5757'],
    ] as const
    return (
        <Scene>
            <Outdoor season="spring" />
            <Cloud x={420} y={80} />
            <Sun x={700} y={76} />
            <Tree x={150} y={350} size={0.85} leaf="#FFCFE0" spots={['#FF8FB3', '#FFFFFF']} />
            {tulips.map(([x, y, color], i) => (
                <PopIn key={x} x={x} y={y} begin={0.3 + i * 0.3}>
                    <g transform="scale(1.3)">
                        <Sway deg={4} dur={2 + (i % 3) * 0.4}>
                            <Tulip color={color} />
                        </Sway>
                    </g>
                </PopIn>
            ))}
            <g transform="translate(270 395) scale(0.95)">
                <Sway deg={3} dur={2}>
                    <Bear eyes="happy" mouth="open" armL={30} armR={70} armRMotion={{ values: [70, 85, 70], dur: 1.4 }} />
                </Sway>
            </g>
            {[0, 0.8, 1.6].map((begin, i) => (
                <path key={begin} d="M0 6 C-13 -3 -9 -15 0 -9 C9 -15 13 -3 0 6 Z" fill="#F07AA8" opacity={0}>
                    <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${begin + 1}s`} repeatCount="indefinite" />
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values={`${330 + i * 22} 230;${350 + i * 30} 140`}
                        dur="2.4s"
                        begin={`${begin + 1}s`}
                        repeatCount="indefinite"
                    />
                </path>
            ))}
            <Butterfly path="M470 230 Q560 170 650 240 Q700 280 600 290 Q520 290 470 230 Z" dur={5} color="#56CCF2" begin={1.5} />
        </Scene>
    )
}

/** summer：大太阳，小熊举着冰淇淋，热得直冒汗 */
export function SummerScene() {
    return (
        <Scene>
            <Outdoor season="summer" />
            <Sun x={660} y={90} r={46} />
            <Cloud x={380} y={70} size={0.8} />
            <Tree x={130} y={350} size={0.9} leaf="#5FB45A" spots={['#4A9A47', '#7CCB6E']} />
            <Tree x={700} y={352} size={0.75} leaf="#5FB45A" spots={['#4A9A47', '#7CCB6E']} />
            {[300, 520].map((x, i) => (
                <path key={x} d={`M${x} 330 q8 -10 0 -20 q-8 -10 0 -20 q8 -10 0 -20`} stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0}>
                    <animate attributeName="opacity" values="0;0.8;0" dur="1.8s" begin={`${i * 0.9}s`} repeatCount="indefinite" />
                    <animateTransform attributeName="transform" type="translate" values="0 0;0 -40" dur="1.8s" begin={`${i * 0.9}s`} repeatCount="indefinite" />
                </path>
            ))}
            <g transform="translate(410 395) scale(0.95)">
                <Bear
                    mouth="open"
                    armL={20}
                    armLMotion={{ values: [20, 70, 20], dur: 0.5 }}
                    armR={120}
                    holdR={
                        // 抵消手臂的旋转，让冰淇淋保持竖直
                        <g transform="rotate(120) scale(1.4)">
                            <IceCream />
                        </g>
                    }
                />
                {[
                    [-58, -200, 0],
                    [60, -214, 0.5],
                    [-52, -150, 1],
                ].map(([dx, dy, begin]) => (
                    <path key={begin} d={`M${dx} ${dy} q6 10 0 14 q-6 -4 0 -14 Z`} fill="#7CC7F2" opacity={0}>
                        <animate attributeName="opacity" values="0;1;0" dur="1.5s" begin={`${begin}s`} repeatCount="indefinite" />
                        <animateTransform attributeName="transform" type="translate" values="0 0;0 26" dur="1.5s" begin={`${begin}s`} repeatCount="indefinite" />
                    </path>
                ))}
            </g>
        </Scene>
    )
}

/** stream：清清的小溪，小熊站在水里蹦跳踩水，水花四溅 */
export function StreamScene() {
    return (
        <Scene>
            <Outdoor season="summer" />
            <Sun x={700} y={70} r={30} />
            <Tree x={120} y={346} size={0.75} leaf="#5FB45A" spots={['#4A9A47', '#7CCB6E']} />
            <Tree x={640} y={344} size={0.65} leaf="#5FB45A" spots={['#4A9A47', '#7CCB6E']} />
            <path d="M0 356 Q400 340 800 356 V450 H0 Z" fill="#8FD3F0" />
            <Ripples ys={[384, 412, 438]} />
            {[30, 105, 180, 255, 330, 470, 545, 620, 695, 770].map((x, i) => (
                <Stone key={x} x={x} y={350 - (i % 2) * 4} rx={40} ry={20} />
            ))}
            <g transform="translate(400 432) scale(0.85)">
                <Bob dy={30} dur={0.7} bounce>
                    <Bear eyes="happy" mouth="big" armL={110} armR={110} armLMotion={{ values: [110, 140, 110], dur: 0.7 }} armRMotion={{ values: [110, 140, 110], dur: 0.7 }} />
                </Bob>
                {/* 脚下的水面盖住脚掌，跳起来时脚露出来 */}
                <ellipse cx={0} cy={-2} rx={80} ry={18} fill="#8FD3F0" opacity={0.85} />
                <ellipse cx={0} cy={4} rx={20} ry={5} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0}>
                    <animate attributeName="rx" values="20;95" dur="0.7s" begin="0.7s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.9;0" dur="0.7s" begin="0.7s" repeatCount="indefinite" />
                </ellipse>
                {[-1, 1].flatMap((side) =>
                    [0, 1, 2].map((k) => (
                        <path key={`${side}-${k}`} d="M0 -12 Q8 0 0 8 Q-8 0 0 -12 Z" fill="#5BB8E8" opacity={0}>
                            <animateTransform
                                attributeName="transform"
                                type="translate"
                                values={`${side * 24} 0;${side * (48 + k * 18)} ${-50 - k * 16};${side * (64 + k * 24)} -4`}
                                dur="0.7s"
                                begin="0.7s"
                                repeatCount="indefinite"
                            />
                            <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.6;1" dur="0.7s" begin="0.7s" repeatCount="indefinite" />
                        </path>
                    ))
                )}
            </g>
            <PopIn x={590} y={250} begin={0.8}>
                <Label text="Splash!" color="#2F80ED" />
            </PopIn>
        </Scene>
    )
}

/** fish：小熊站在岸边指着小溪，小鱼在水里游，时不时跳出水面 */
export function FishScene() {
    return (
        <Scene>
            <Outdoor season="summer" />
            <Cloud x={420} y={70} />
            <Sun x={700} y={72} r={30} />
            <path d="M0 300 Q400 286 800 300 V450 H0 Z" fill="#8FD3F0" />
            <Ripples ys={[330, 372, 414]} />
            {[280, 350, 420, 490, 560, 630, 700, 770].map((x, i) => (
                <Stone key={x} x={x} y={298 - (i % 2) * 3} rx={38} ry={18} />
            ))}
            <path d="M0 290 H220 Q280 360 236 450 H0 Z" fill="#6EBE57" />
            <Stone x={230} y={318} rx={30} ry={18} />
            <Stone x={262} y={370} rx={34} ry={20} />
            <Stone x={248} y={424} rx={32} ry={20} />
            <SwimmingFish x={380} y={400} range={140} dur={6} color="#F2994A" />
            <SwimmingFish x={600} y={360} range={-120} dur={5} color="#F2C94C" />
            <SwimmingFish x={520} y={430} range={160} dur={7} color="#EB5757" />
            <JumpingFish x={360} y={340} width={130} height={70} begin={0.6} color="#F2994A" />
            <JumpingFish x={560} y={330} width={120} height={80} begin={1.9} color="#F2C94C" />
            <g transform="translate(120 400) scale(0.88)">
                <Bob dy={10} dur={0.5} begin={0.6} repeat={4}>
                    <Bear mouth="open" armL={20} armR={85} armRMotion={{ values: [85, 100, 85], dur: 0.8 }} />
                </Bob>
            </g>
        </Scene>
    )
}

/** fall：树变成橙色和红色，地上有南瓜，小熊走进秋天 */
export function FallScene() {
    return (
        <Scene>
            <Outdoor season="fall" />
            <Cloud x={380} y={76} size={0.9} />
            <Sun x={700} y={72} r={28} />
            <Tree x={130} leaf="#F29A3A" spots={LEAF_COLORS} />
            <Tree x={560} y={340} size={0.65} leaf="#F7C948" spots={['#F29A3A', '#E4572E']} />
            <Tree x={690} y={348} size={0.9} leaf="#E4572E" spots={['#F7C948', '#F29A3A', '#C9472B']} />
            <Pumpkin x={590} y={410} />
            <Pumpkin x={650} y={425} size={0.75} />
            {[0, 1, 2, 3].map((i) => (
                <Falling key={i} x={[110, 190, 640, 720][i]} begin={i * 0.9} dur={6} sway={22} spin={240}>
                    <MapleLeaf color={LEAF_COLORS[i]} />
                </Falling>
            ))}
            <g transform="translate(380 392) scale(0.92)">
                <WalkIn dx={480}>
                    <Bear
                        mouth="open"
                        armLMotion={{ values: [25, 0, 25], dur: 0.8, repeat: 2.5 }}
                        armRMotion={{ values: [0, 25, 0], dur: 0.8, repeat: 2.5 }}
                    />
                </WalkIn>
            </g>
        </Scene>
    )
}

/** leaves：小熊在落叶堆里蹦跳，树叶被扬起来又飘下来 */
export function LeavesScene() {
    const pile = Array.from({ length: 22 }, (_, i) => ({
        x: -130 + ((i * 53) % 260),
        y: -6 - (i % 4) * 12 + Math.abs(((i * 53) % 260) - 130) * 0.25,
        rotate: (i * 47) % 360,
        color: LEAF_COLORS[i % LEAF_COLORS.length],
    }))
    return (
        <Scene>
            <Outdoor season="fall" />
            <Sun x={700} y={70} r={28} />
            <Tree x={110} y={350} size={0.95} leaf="#F29A3A" spots={LEAF_COLORS} />
            <Tree x={700} y={350} size={0.85} leaf="#E4572E" spots={['#F7C948', '#F29A3A']} />
            {Array.from({ length: 9 }, (_, i) => (
                <Falling key={i} x={60 + i * 85} begin={(i * 0.55) % 3} dur={5 + (i % 3)} sway={26} spin={i % 2 ? 300 : -300}>
                    <MapleLeaf color={LEAF_COLORS[i % LEAF_COLORS.length]} size={1.1} />
                </Falling>
            ))}
            <g transform="translate(400 405) scale(0.9)">
                <Bob dy={28} dur={0.8} bounce>
                    <Bear eyes="happy" mouth="big" armL={130} armR={130} armLMotion={{ values: [130, 160, 130], dur: 0.8 }} armRMotion={{ values: [130, 160, 130], dur: 0.8 }} />
                </Bob>
                {/* 落叶堆盖住小熊的腿 */}
                <ellipse cx={0} cy={0} rx={150} ry={34} fill="#C9472B" />
                {pile.map((leaf, i) => (
                    <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate})`}>
                        <MapleLeaf color={leaf.color} size={1.3} />
                    </g>
                ))}
                {/* 每次落地扬起几片叶子 */}
                {[-1, 1].flatMap((side) =>
                    [0, 1].map((k) => (
                        <g key={`${side}-${k}`} opacity={0}>
                            <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.75;1" dur="1.6s" begin={`${0.8 + k * 0.8}s`} repeatCount="indefinite" />
                            <animateTransform
                                attributeName="transform"
                                type="translate"
                                values={`${side * 40} -30;${side * (100 + k * 40)} ${-200 - k * 30};${side * (150 + k * 50)} -40`}
                                dur="1.6s"
                                begin={`${0.8 + k * 0.8}s`}
                                repeatCount="indefinite"
                            />
                            <MapleLeaf color={LEAF_COLORS[(k + (side > 0 ? 2 : 0)) % LEAF_COLORS.length]} size={1.3} />
                        </g>
                    ))
                )}
            </g>
        </Scene>
    )
}

/** winter：下雪了，白桦树、小房子和雪人，小熊穿上冬装走出来 */
export function WinterScene() {
    return (
        <Scene>
            <Outdoor season="winter" />
            <BirchTree x={110} size={0.95} />
            <BirchTree x={190} y={340} size={0.7} />
            <SnowyHouse x={560} y={330} />
            <PopIn x={680} y={400} begin={1.4}>
                <Snowman />
            </PopIn>
            <g transform="translate(360 395) scale(0.92)">
                <WalkIn dx={-420}>
                    <Bear
                        winterClothes
                        mouth="open"
                        armLMotion={{ values: [25, 0, 25], dur: 0.8, repeat: 2.5 }}
                        armRMotion={{ values: [0, 25, 0], dur: 0.8, repeat: 2.5 }}
                    />
                </WalkIn>
            </g>
            <Snowfall count={34} />
        </Scene>
    )
}

/** snow：五颜六色的雪花飘下来，小熊张开双手接雪 */
export function SnowScene() {
    return (
        <Scene>
            <Outdoor season="winter" />
            <BirchTree x={100} size={0.9} />
            <BirchTree x={700} y={342} size={0.8} />
            {SNOWBALLS.map(([x, y, color], i) => (
                <PopIn key={x} x={x} y={y} begin={1 + i * 0.35}>
                    <circle r={20} fill={color} />
                    <circle cx={-6} cy={-7} r={6} fill="#FFFFFF" opacity={0.5} />
                </PopIn>
            ))}
            <g transform="translate(400 395) scale(0.95)">
                <Bob dy={10} dur={0.9}>
                    <Bear
                        winterClothes
                        eyes="happy"
                        mouth="big"
                        armL={140}
                        armR={140}
                        armLMotion={{ values: [140, 120, 140], dur: 1.2 }}
                        armRMotion={{ values: [120, 140, 120], dur: 1.2 }}
                    />
                </Bob>
            </g>
            <Snowfall count={30} colorful />
            <Sparkle x={300} y={180} begin={0.3} color="#FFE27A" />
            <Sparkle x={520} y={150} size={0.8} begin={0.9} color="#FFE27A" />
        </Scene>
    )
}

/** crying：树枝上的一团雪掉下来砸在小熊头上，小熊哭了 */
export function CryingScene() {
    // 雪团在小熊坐标里从树枝落到头顶的距离
    const fall = 92
    return (
        <Scene>
            <Outdoor season="winter" />
            <SnowyHouse x={650} y={332} />
            <BirchTree x={90} y={350} size={1.05} />
            <g>
                <animateTransform attributeName="transform" type="translate" values="0 0;0 6;0 -3;0 0" begin="0.9s" dur="0.35s" fill="freeze" />
                <path d="M96 118 Q220 92 420 104" stroke="#D9D9D2" strokeWidth={10} strokeLinecap="round" fill="none" />
                <path d="M130 106 Q220 82 300 92 Q340 84 380 96" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" fill="none" />
            </g>
            <g transform="translate(340 392) scale(0.95)">
                <g>
                    <animateTransform attributeName="transform" type="translate" values="-3 0;3 0;-3 0" begin="1.3s" dur="0.18s" repeatCount="indefinite" />
                    <Bear winterClothes eyes="open" mouth="smile" armL={-20} armR={-20} />
                    {/* 雪砸下来之后换成哭脸：同一位置叠一张头像，到时间再显示 */}
                    <g opacity={0}>
                        <set attributeName="opacity" to="1" begin="1.3s" fill="freeze" />
                        <Bear headOnly winterClothes eyes="squeeze" mouth="cry" />
                        {[-1, 1].flatMap((side) =>
                            [0, 0.4].map((delay) => (
                                <path key={`${side}-${delay}`} d="M0 -12 Q10 3 0 10 Q-10 3 0 -12 Z" fill="#4FB3EA" opacity={0}>
                                    <animateTransform
                                        attributeName="transform"
                                        type="translate"
                                        values={`${side * 30} -176;${side * 64} -196;${side * 86} -150`}
                                        dur="0.8s"
                                        begin={`${1.4 + delay}s`}
                                        repeatCount="indefinite"
                                    />
                                    <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.7;1" dur="0.8s" begin={`${1.4 + delay}s`} repeatCount="indefinite" />
                                </path>
                            ))
                        )}
                    </g>
                    <g transform={`translate(0 ${-fall})`}>
                        {/* 落下时越来越快，像真的掉下来 */}
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values={`0 ${-fall};0 0`}
                            calcMode="spline"
                            keySplines="0.5 0 1 1"
                            begin="1s"
                            dur="0.3s"
                            fill="freeze"
                        />
                        <ellipse cx={0} cy={-246} rx={44} ry={18} fill="#FFFFFF" stroke="#D5E3EE" strokeWidth={3} />
                        <circle cx={-16} cy={-256} r={16} fill="#FFFFFF" />
                        <circle cx={14} cy={-260} r={18} fill="#FFFFFF" />
                    </g>
                </g>
            </g>
            {[-1, 1].map((side) => (
                <PopIn key={side} x={340 + side * 70} y={160} begin={1.3}>
                    <circle r={6} fill="#FFFFFF" stroke="#D5E3EE" strokeWidth={2} />
                </PopIn>
            ))}
            <PopIn x={520} y={140} begin={1.5}>
                <SpeechBubble x={0} y={0} text="Oh, my!" color="#2F80ED" size={30} />
            </PopIn>
            <Snowfall count={18} />
        </Scene>
    )
}
