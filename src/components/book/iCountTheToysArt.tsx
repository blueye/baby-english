import React from 'react'
import type { BookArt, CountItem, PageArt } from './bookKit'
import { FONT, Gutter, starPath } from './bookKit'

/**
 * 数数书《I Count the Toys》：每页一个数，从 1 数到 20，最后两个 YOU TRY IT 跨页找"哪一组有 8 个球""哪一组有 12 件玩具"。
 * 每样玩具都单独画在 100 x 100 的格子里、原点在中间，由阅读器做成能点着数的按钮。
 * 原书竖着排两三列，这里一行多摆几个、最后一行不满时居中，让每样玩具大一些，好点。
 */

const PAGE = '#E8E6F5'
const PURPLE = '#7B2D8E'
const OUTLINE = '#2B2633'

type Toy = React.ReactElement

// ===== 玩具，都画在原点为中心、边长 100 的格子里 =====

function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
    return (
        <g>
            <circle cx={x} cy={y} r={r} fill="#2B2B2E" />
            <circle cx={x} cy={y} r={r * 0.45} fill="#C9CCD3" />
            <circle cx={x} cy={y} r={r * 0.15} fill="#7A7E88" />
        </g>
    )
}

function DumpTruck({ body = '#F4A623', cab = '#F7B733', dark = '#C77C12' }: { body?: string; cab?: string; dark?: string }) {
    return (
        <g strokeLinejoin="round">
            <path d="M-14-34L48-46L44-4H-10Z" fill={body} stroke={dark} strokeWidth={2.5} />
            <path d="M-6-28L40-37M-4-18L42-26" stroke={dark} strokeWidth={1.6} opacity={0.6} />
            <path d="M-48-4V-30Q-48-36-42-36H-18V-4Z" fill={cab} stroke={dark} strokeWidth={2.5} />
            <rect x={-42} y={-31} width={18} height={14} rx={2} fill="#BFE3F5" />
            <rect x={-50} y={-6} width={100} height={10} rx={3} fill="#5A5048" />
            <Wheel x={-30} y={10} r={14} />
            <Wheel x={28} y={10} r={14} />
        </g>
    )
}

const SOCCER_PATCHES = ['#F28C28', '#4A6FD0', '#58B24E', '#8E5BC2', '#E5484D']

function SoccerBall({ colorful = true }: { colorful?: boolean }) {
    const patch = (cx: number, cy: number, r: number, turn: number) =>
        Array.from({ length: 5 }, (_, i) => {
            const a = ((turn + i * 72) * Math.PI) / 180
            return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`
        }).join(' ')
    return (
        <g>
            <circle r={48} fill={colorful ? '#34343F' : '#FFFFFF'} stroke={OUTLINE} strokeWidth={2} />
            <polygon points={patch(0, 0, 16, -90)} fill={colorful ? '#F7D547' : '#222222'} />
            {[0, 1, 2, 3, 4].map((i) => {
                const a = ((-90 + 36 + i * 72) * Math.PI) / 180
                return <polygon key={i} points={patch(Math.cos(a) * 36, Math.sin(a) * 36, 13, -90 + 36 + i * 72 + 180)} fill={colorful ? SOCCER_PATCHES[i] : '#222222'} />
            })}
            <circle cx={-16} cy={-22} r={9} fill="#FFFFFF" opacity={0.25} />
        </g>
    )
}

function TennisBall() {
    return (
        <g>
            <circle r={48} fill="#D4E44A" />
            <path d="M-40-26Q0-6-40 28M40-28Q0-4 40 26" stroke="#FFFFFF" strokeWidth={5} fill="none" />
        </g>
    )
}

function Teddy({ fur, light, scarf }: { fur: string; light: string; scarf?: string }) {
    return (
        <g>
            <circle cx={-26} cy={-38} r={11} fill={fur} />
            <circle cx={26} cy={-38} r={11} fill={fur} />
            <circle cx={-26} cy={-38} r={6} fill={light} />
            <circle cx={26} cy={-38} r={6} fill={light} />
            <ellipse cx={-22} cy={36} rx={14} ry={11} fill={fur} />
            <ellipse cx={22} cy={36} rx={14} ry={11} fill={fur} />
            <ellipse cx={-34} cy={8} rx={9} ry={16} fill={fur} transform="rotate(25 -34 8)" />
            <ellipse cx={34} cy={8} rx={9} ry={16} fill={fur} transform="rotate(-25 34 8)" />
            <ellipse cx={0} cy={18} rx={28} ry={26} fill={fur} />
            <ellipse cx={0} cy={22} rx={16} ry={15} fill={light} />
            {scarf && <path d="M-22-4Q0 6 22-4L20 4Q0 12-20 4Z" fill={scarf} />}
            <circle cx={0} cy={-22} r={25} fill={fur} />
            <ellipse cx={0} cy={-14} rx={11} ry={8} fill={light} />
            <ellipse cx={0} cy={-17} rx={4.5} ry={3.2} fill="#2B1D16" />
            <circle cx={-9} cy={-27} r={3.2} fill="#2B1D16" />
            <circle cx={9} cy={-27} r={3.2} fill="#2B1D16" />
        </g>
    )
}

function Wagon() {
    return (
        <g strokeLinejoin="round">
            <path d="M18-14L46-40" stroke="#2B2B2E" strokeWidth={4} strokeLinecap="round" />
            <rect x={40} y={-46} width={14} height={8} rx={3} fill="#2B2B2E" transform="rotate(-40 47 -42)" />
            <path d="M-44-20H30L24 8H-38Z" fill="#D7383D" stroke="#9E2026" strokeWidth={2.5} />
            <path d="M-40-12H26" stroke="#F06A6F" strokeWidth={3} />
            <Wheel x={-26} y={16} r={11} />
            <Wheel x={14} y={16} r={11} />
        </g>
    )
}

function Robot() {
    return (
        <g strokeLinejoin="round">
            <path d="M0-44V-34" stroke="#6B7A3A" strokeWidth={3} />
            <circle cx={0} cy={-46} r={4} fill="#E5484D" />
            <rect x={-20} y={-34} width={40} height={26} rx={4} fill="#8FC04A" stroke="#55752A" strokeWidth={2} />
            <rect x={-14} y={-28} width={28} height={12} rx={2} fill="#3A3A40" />
            <circle cx={-6} cy={-22} r={3} fill="#F5C518" />
            <circle cx={6} cy={-22} r={3} fill="#F5C518" />
            <rect x={-26} y={-6} width={52} height={34} rx={4} fill="#8FC04A" stroke="#55752A" strokeWidth={2} />
            <rect x={-14} y={0} width={28} height={16} rx={2} fill="#E5484D" stroke="#9E2026" strokeWidth={1.5} />
            <path d="M-26 0H-40V20M26 0H40V20" stroke="#B9BEC6" strokeWidth={7} strokeLinecap="round" fill="none" />
            <rect x={-20} y={28} width={14} height={12} fill="#9AA0AA" />
            <rect x={6} y={28} width={14} height={12} fill="#9AA0AA" />
        </g>
    )
}

function Duck() {
    return (
        <g>
            <path d="M-42 8Q-44 38-6 38Q34 38 38 12Q40-4 22 0Q8 2-10-2Q-30-6-42 8Z" fill="#FFD84A" stroke="#E8B11E" strokeWidth={2} />
            <path d="M-20 14Q0 26 18 12" stroke="#E8B11E" strokeWidth={3} fill="none" strokeLinecap="round" />
            <circle cx={12} cy={-18} r={22} fill="#FFD84A" stroke="#E8B11E" strokeWidth={2} />
            <path d="M28-16Q48-16 44-8Q36-2 26-8Z" fill="#F28C28" />
            <circle cx={16} cy={-24} r={3.5} fill="#2B1D16" />
            <circle cx={17} cy={-25} r={1.2} fill="#FFFFFF" />
        </g>
    )
}

function Crayon({ color }: { color: string }) {
    return (
        <g>
            <path d="M34-9L50 0L34 9Z" fill={color} />
            <rect x={-50} y={-9} width={84} height={18} rx={3} fill={color} />
            <rect x={-30} y={-9} width={44} height={18} fill="#FFFFFF" opacity={0.25} />
            <path d="M-46-9V9M-42-9V9M26-9V9M30-9V9" stroke="#1F1A2E" strokeWidth={1.5} opacity={0.5} />
            <text x={-8} y={4} fontSize={10} fontFamily={FONT} fontWeight={800} fill="#1F1A2E" textAnchor="middle" opacity={0.75}>
                Crayons
            </text>
        </g>
    )
}

function Kite({ colors }: { colors: [string, string, string, string] }) {
    return (
        <g transform="rotate(-20)">
            <path d="M0 40Q-12 54 4 62Q18 70 6 84" stroke="#E5484D" strokeWidth={3} fill="none" />
            <path d="M0-40L28 0L0 0Z" fill={colors[0]} />
            <path d="M28 0L0 40L0 0Z" fill={colors[1]} />
            <path d="M0 40L-28 0L0 0Z" fill={colors[2]} />
            <path d="M-28 0L0-40L0 0Z" fill={colors[3]} />
            <path d="M0-40L28 0L0 40L-28 0Z" fill="none" stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
        </g>
    )
}

function Horse({ coat, mane }: { coat: string; mane: string }) {
    return (
        <g strokeLinecap="round">
            <path d="M-30-12Q-46-8-44 14" stroke={mane} strokeWidth={7} fill="none" />
            <path d="M-22 2V34M-10 4V34M18 4V34M28 0V34" stroke={coat} strokeWidth={8} />
            <path d="M-22 36h4M-10 36h4M18 36h4M28 36h4" stroke="#3A2A22" strokeWidth={5} />
            <ellipse cx={0} cy={-4} rx={34} ry={16} fill={coat} />
            <path d="M22-10L34-36L46-30L36-4Z" fill={coat} />
            <path d="M34-38Q48-46 52-34Q54-26 46-24L36-26Z" fill={coat} />
            <path d="M30-36Q24-22 20-8" stroke={mane} strokeWidth={6} fill="none" />
            <circle cx={42} cy={-36} r={2} fill="#2B1D16" />
        </g>
    )
}

type DinoKind = 'rex' | 'stego' | 'ptero' | 'neck'

function Dinosaur({ kind, color }: { kind: DinoKind; color: string }) {
    if (kind === 'ptero') {
        return (
            <g>
                <path d="M0-4L-46-24Q-30 0-6 8ZM0-4L46-24Q30 0 6 8Z" fill={color} />
                <ellipse cx={0} cy={2} rx={8} ry={14} fill={color} />
                <path d="M0-12L22-24L4-6Z" fill={color} />
                <circle cx={3} cy={-12} r={1.8} fill="#2B1D16" />
            </g>
        )
    }
    if (kind === 'stego') {
        return (
            <g>
                {[-20, -6, 8, 22].map((x) => (
                    <path key={x} d={`M${x - 7} -8L${x} -26L${x + 7} -8Z`} fill="#E5484D" />
                ))}
                <path d="M-44 10Q-30-2-20 2" stroke={color} strokeWidth={8} strokeLinecap="round" fill="none" />
                <ellipse cx={0} cy={4} rx={30} ry={16} fill={color} />
                <path d="M-18 14V30M-4 16V30M10 16V30M22 14V30" stroke={color} strokeWidth={8} strokeLinecap="round" />
                <ellipse cx={36} cy={8} rx={10} ry={7} fill={color} />
                <circle cx={39} cy={5} r={1.8} fill="#2B1D16" />
            </g>
        )
    }
    if (kind === 'neck') {
        return (
            <g strokeLinecap="round">
                <path d="M-40 14Q-30 4-18 8" stroke={color} strokeWidth={8} fill="none" />
                <path d="M14 0Q24-30 30-38" stroke={color} strokeWidth={10} fill="none" />
                <ellipse cx={34} cy={-40} rx={10} ry={6} fill={color} />
                <ellipse cx={0} cy={10} rx={26} ry={15} fill={color} />
                <path d="M-14 18V34M-2 20V34M10 20V34M20 18V34" stroke={color} strokeWidth={7} />
                <circle cx={37} cy={-42} r={1.8} fill="#2B1D16" />
            </g>
        )
    }
    return (
        <g strokeLinecap="round">
            <path d="M-8 10Q-30 18-44 34" stroke={color} strokeWidth={10} fill="none" />
            <ellipse cx={0} cy={0} rx={18} ry={22} fill={color} transform="rotate(-20)" />
            <path d="M-4 18L-10 38M8 16L8 38" stroke={color} strokeWidth={9} />
            <path d="M4-14Q14-40 32-36Q44-32 40-22L22-18Z" fill={color} />
            <path d="M14-12L20-4" stroke={color} strokeWidth={5} />
            <circle cx={30} cy={-30} r={2} fill="#2B1D16" />
        </g>
    )
}

function Pail({ color, ball }: { color: string; ball: string }) {
    return (
        <g strokeLinejoin="round">
            <path d="M-30-24Q0-52 30-24" stroke="#6B6B76" strokeWidth={2.5} fill="none" />
            <path d="M-30-24H30L22 26H-22Z" fill={color} />
            <ellipse cx={0} cy={-24} rx={30} ry={7} fill={color} stroke="#FFFFFF" strokeWidth={2} strokeOpacity={0.5} />
            <path d="M14-36L40 10" stroke="#5B6BD6" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx={42} cy={16} rx={12} ry={10} fill={ball} />
        </g>
    )
}

function Plane({ color, wing }: { color: string; wing: string }) {
    return (
        <g strokeLinejoin="round" transform="rotate(-25)">
            <path d="M-6-42L6-42L8 42L-8 42Z" fill={wing} />
            <path d="M-44-8Q0-16 46-4Q50 0 46 4Q0 16-44 8Z" fill={color} />
            <path d="M-40-4L-48-22L-34-6Z" fill={wing} />
            <rect x={46} y={-12} width={4} height={24} rx={2} fill="#3A3A40" />
            <circle cx={22} cy={-2} r={5} fill="#BFE3F5" />
        </g>
    )
}

function Bike({ color }: { color: string }) {
    return (
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
            <circle cx={-26} cy={14} r={18} stroke="#2B2B2E" strokeWidth={4} />
            <circle cx={28} cy={14} r={18} stroke="#2B2B2E" strokeWidth={4} />
            <path d="M-26 14L-6-12H22L28 14M-6-12L4 14H-26M22-12L4 14" stroke={color} strokeWidth={5} />
            <path d="M-10-20H2M22-12L18-26H28" stroke="#2B2B2E" strokeWidth={4} />
        </g>
    )
}

function Car({ color, window = '#BFE3F5' }: { color: string; window?: string }) {
    return (
        <g>
            <path d="M-44 14Q-48-14-20-24Q10-34 34-14Q46-4 44 14Z" fill={color} stroke={OUTLINE} strokeWidth={2} strokeLinejoin="round" />
            <path d="M-20-16Q4-26 24-12L20-2H-22Z" fill={window} />
            <Wheel x={-24} y={16} r={12} />
            <Wheel x={24} y={16} r={12} />
            <circle cx={40} cy={2} r={4} fill="#FFF3B0" />
        </g>
    )
}

function Drum({ color }: { color: string }) {
    return (
        <g>
            <path d="M-34-24V24Q0 40 34 24V-24Z" fill={color} />
            <path d="M-34-12L-20 16L-6-12L8 16L22-12L34 12" stroke="#FFFFFF" strokeWidth={2.5} fill="none" strokeLinejoin="round" opacity={0.85} />
            <ellipse cx={0} cy={-24} rx={34} ry={12} fill="#F6EBD3" stroke="#D9C7A0" strokeWidth={2} />
            <path d="M-34 24Q0 40 34 24" stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.7} />
            <path d="M8-30L44-50" stroke="#C99A5B" strokeWidth={4} strokeLinecap="round" />
            <circle cx={8} cy={-30} r={4} fill="#E8D4AE" />
        </g>
    )
}

function Train({ color, trim }: { color: string; trim: string }) {
    return (
        <g strokeLinejoin="round">
            <rect x={-40} y={-30} width={30} height={40} rx={3} fill={color} />
            <rect x={-36} y={-24} width={22} height={14} rx={2} fill="#BFE3F5" />
            <rect x={-44} y={-36} width={38} height={8} rx={2} fill={trim} />
            <rect x={-10} y={-12} width={46} height={22} rx={4} fill={color} />
            <rect x={14} y={-28} width={10} height={16} fill={trim} />
            <path d="M36 10L46 18H34Z" fill={trim} />
            <Wheel x={-26} y={16} r={10} />
            <Wheel x={4} y={16} r={8} />
            <Wheel x={24} y={16} r={8} />
        </g>
    )
}

function Boat({ hull, cabin }: { hull: string; cabin: string }) {
    return (
        <g strokeLinejoin="round">
            <rect x={-18} y={-30} width={30} height={20} rx={3} fill={cabin} />
            <rect x={-12} y={-26} width={8} height={8} rx={2} fill="#BFE3F5" />
            <rect x={0} y={-26} width={8} height={8} rx={2} fill="#BFE3F5" />
            <rect x={4} y={-42} width={7} height={14} fill="#E5484D" />
            <path d="M-46-10H46L32 18H-36Z" fill={hull} />
            <path d="M-42-2H42" stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />
        </g>
    )
}

type BugKind = 'beetle' | 'butterfly' | 'ladybug' | 'spider'

function Bug({ kind }: { kind: BugKind }) {
    if (kind === 'butterfly') {
        return (
            <g>
                <path d="M0 0Q-40-40-40-6Q-40 14 0 4ZM0 0Q40-40 40-6Q40 14 0 4Z" fill="#9B6FD6" />
                <path d="M0 4Q-30 10-26 30Q-14 36 0 10ZM0 4Q30 10 26 30Q14 36 0 10Z" fill="#7E52C2" />
                <ellipse cx={0} cy={6} rx={4} ry={18} fill="#2B2633" />
                <path d="M-2-10Q-8-26-14-30M2-10Q8-26 14-30" stroke="#2B2633" strokeWidth={2} fill="none" />
            </g>
        )
    }
    const legs = (
        <path d="M-12-8L-30-20M-14 2L-34 2M-12 12L-30 24M12-8L30-20M14 2L34 2M12 12L30 24" stroke="#2B2633" strokeWidth={3} strokeLinecap="round" />
    )
    if (kind === 'spider') {
        return (
            <g>
                <path d="M-10-6L-36-26L-42-10M-12 0L-40-2L-44 14M-10 6L-34 22L-36 36M-6 10L-22 34M10-6L36-26L42-10M12 0L40-2L44 14M10 6L34 22L36 36M6 10L22 34" stroke="#5A4A7A" strokeWidth={3} fill="none" strokeLinecap="round" />
                <ellipse cx={0} cy={6} rx={14} ry={16} fill="#3A2F52" />
                <circle cx={0} cy={-14} r={9} fill="#3A2F52" />
            </g>
        )
    }
    if (kind === 'ladybug') {
        return (
            <g>
                {legs}
                <circle cx={0} cy={-22} r={9} fill="#2B2633" />
                <ellipse cx={0} cy={4} rx={22} ry={24} fill="#E5484D" />
                <path d="M0-20V28" stroke="#2B2633" strokeWidth={2.5} />
                {[
                    [-10, -6],
                    [10, -6],
                    [-12, 12],
                    [12, 12],
                    [-5, 22],
                    [5, 22],
                ].map(([x, y]) => (
                    <circle key={`${x}${y}`} cx={x} cy={y} r={4} fill="#2B2633" />
                ))}
            </g>
        )
    }
    return (
        <g>
            {legs}
            <circle cx={0} cy={-22} r={8} fill="#2E6E3A" />
            <ellipse cx={0} cy={4} rx={18} ry={24} fill="#3FA34D" />
            <path d="M0-20V28" stroke="#1E4A27" strokeWidth={2.5} />
            <path d="M-3-28L-10-40M3-28L10-40" stroke="#2B2633" strokeWidth={2} />
        </g>
    )
}

function Marble({ color }: { color: string }) {
    return (
        <g>
            <circle r={44} fill={color} />
            <path d="M-30 10Q-6-26 30-10Q4 0-30 10Z" fill="#FFFFFF" opacity={0.35} />
            <circle cx={-16} cy={-18} r={9} fill="#FFFFFF" opacity={0.6} />
        </g>
    )
}

function Block({ color }: { color: string }) {
    return (
        <g strokeLinejoin="round">
            <path d="M-36-20L0-38L36-20L0-2Z" fill={color} />
            <path d="M-36-20L0-2V40L-36 22Z" fill={color} />
            <path d="M36-20L0-2V40L36 22Z" fill="#000000" opacity={0.18} />
            <path d="M-36-20L0-38L36-20L0-2Z" fill="#FFFFFF" opacity={0.3} />
            <path d="M-36-20L0-2V40L-36 22Z" fill={color} opacity={0.0001} />
        </g>
    )
}

type BallKind = 'baseball' | 'spiky' | 'beach' | 'golf' | 'volley' | 'cricket' | 'basket' | 'dots' | 'juggle' | 'soccer' | 'tennis' | 'pool' | 'bowling'

function Ball({ kind }: { kind: BallKind }) {
    switch (kind) {
        case 'baseball':
            return (
                <g>
                    <circle r={46} fill="#F7F5EE" stroke="#D8D2C2" strokeWidth={2} />
                    <path d="M-30-34Q-10 0-30 34M30-34Q10 0 30 34" stroke="#D7383D" strokeWidth={3} fill="none" strokeDasharray="4 4" />
                </g>
            )
        case 'spiky':
            return (
                <g>
                    <circle r={40} fill="#2E4FC7" />
                    <g fill="#2E4FC7">
                        {Array.from({ length: 16 }, (_, i) => (
                            <path key={i} d="M-5-38L0-48L5-38Z" transform={`rotate(${i * 22.5})`} />
                        ))}
                    </g>
                    <circle cx={-12} cy={-12} r={10} fill="#5A78E0" />
                </g>
            )
        case 'beach':
            return (
                <g>
                    <circle r={46} fill="#FFFFFF" />
                    <path d="M0-46Q-30 0 0 46A46 46 0 0 1 0-46Z" fill="#3F8FD8" />
                    <path d="M0-46Q30 0 0 46A46 46 0 0 0 0-46Z" fill="#E5484D" />
                    <path d="M0-46Q-10 0 0 46Q10 0 0-46Z" fill="#F5C518" />
                    <circle cx={0} cy={-40} r={6} fill="#FFFFFF" />
                </g>
            )
        case 'golf':
            return (
                <g>
                    <circle r={44} fill="#F2F2F2" stroke="#D6D6D6" strokeWidth={2} />
                    <g fill="#D8D8D8">
                        {Array.from({ length: 18 }, (_, i) => (
                            <circle key={i} cx={Math.cos(i * 2.4) * (8 + (i % 4) * 9)} cy={Math.sin(i * 2.4) * (8 + (i % 4) * 9)} r={3} />
                        ))}
                    </g>
                </g>
            )
        case 'volley':
            return (
                <g>
                    <circle r={46} fill="#FFFFFF" stroke="#D6D6D6" strokeWidth={2} />
                    <path d="M-46 0Q-10-10 10-46A46 46 0 0 1 40-22Q0-14-30 34A46 46 0 0 1-46 0Z" fill="#3FA34D" />
                    <path d="M40-22Q20 10 30 36A46 46 0 0 0 46 0Z" fill="#F5C518" />
                </g>
            )
        case 'cricket':
            return (
                <g>
                    <circle r={44} fill="#C62F35" />
                    <path d="M-20-40Q4 0-20 40M-12-42Q12 0-12 42" stroke="#F6E2D0" strokeWidth={2} fill="none" strokeDasharray="3 3" />
                </g>
            )
        case 'basket':
            return (
                <g>
                    <circle r={46} fill="#E8742A" />
                    <path d="M-46 0H46M0-46V46M-32-32Q-10 0-32 32M32-32Q10 0 32 32" stroke="#3A2418" strokeWidth={2.5} fill="none" />
                </g>
            )
        case 'dots':
            return (
                <g>
                    <circle r={44} fill="#F39BC0" />
                    <g fill="#2E9AA8">
                        {[
                            [-18, -20],
                            [6, -28],
                            [26, -10],
                            [-28, 4],
                            [0, 0],
                            [22, 16],
                            [-12, 24],
                            [10, 30],
                        ].map(([x, y]) => (
                            <circle key={`${x}${y}`} cx={x} cy={y} r={6} />
                        ))}
                    </g>
                </g>
            )
        case 'juggle':
            return (
                <g>
                    <circle r={44} fill="#E5484D" />
                    <path d="M-44 0A44 44 0 0 1 0-44V0Z" fill="#3FA34D" />
                    <path d="M0 0H44A44 44 0 0 1 0 44Z" fill="#F5C518" />
                    <path d="M0 0V44A44 44 0 0 1-44 0Z" fill="#3F6FD8" />
                </g>
            )
        case 'soccer':
            return <SoccerBall colorful={false} />
        case 'tennis':
            return <TennisBall />
        case 'pool':
            return (
                <g>
                    <circle r={44} fill="#F28C5A" />
                    <circle r={18} fill="#FFFFFF" />
                    <text y={8} fontSize={24} fontFamily={FONT} fontWeight={900} textAnchor="middle" fill="#2B2633">
                        5
                    </text>
                </g>
            )
        case 'bowling':
            return (
                <g>
                    <circle r={44} fill="#9C2A7A" />
                    <circle cx={-8} cy={-16} r={5} fill="#3A0F2E" />
                    <circle cx={8} cy={-18} r={5} fill="#3A0F2E" />
                    <circle cx={0} cy={-4} r={5} fill="#3A0F2E" />
                </g>
            )
    }
}

function LetterBlock({ letter, color }: { letter: string; color: string }) {
    return (
        <g strokeLinejoin="round">
            <path d="M-34-26L-18-40H40L24-26Z" fill="#E9CFA0" stroke="#B08A55" strokeWidth={2} />
            <path d="M24-26L40-40V18L24 34Z" fill="#D7B47E" stroke="#B08A55" strokeWidth={2} />
            <rect x={-34} y={-26} width={58} height={60} fill="#F1DDB4" stroke="#B08A55" strokeWidth={2} />
            <rect x={-28} y={-20} width={46} height={48} fill="none" stroke={color} strokeWidth={4} />
            <text x={-5} y={18} fontSize={40} fontFamily="Georgia, serif" fontWeight={900} textAnchor="middle" fill={color}>
                {letter}
            </text>
        </g>
    )
}

type TruckKind = 'dump' | 'mixer' | 'fire' | 'harvester' | 'cargo'

function SmallTruck({ kind }: { kind: TruckKind }) {
    if (kind === 'dump') return <DumpTruck body="#F5D23A" cab="#3F6FD8" dark="#B8901A" />
    if (kind === 'fire') {
        return (
            <g strokeLinejoin="round">
                <rect x={-46} y={-26} width={92} height={28} rx={4} fill="#D7383D" />
                <rect x={-46} y={-40} width={28} height={20} rx={3} fill="#D7383D" />
                <rect x={-42} y={-36} width={14} height={10} rx={2} fill="#BFE3F5" />
                <path d="M-14-32H44M-14-38H44M-8-38V-32M8-38V-32M24-38V-32M40-38V-32" stroke="#C9CCD3" strokeWidth={3} />
                <Wheel x={-28} y={8} r={11} />
                <Wheel x={28} y={8} r={11} />
            </g>
        )
    }
    if (kind === 'mixer') {
        return (
            <g strokeLinejoin="round">
                <rect x={-46} y={-30} width={24} height={30} rx={3} fill="#F5C518" />
                <rect x={-42} y={-26} width={14} height={10} rx={2} fill="#BFE3F5" />
                <ellipse cx={10} cy={-18} rx={32} ry={20} fill="#F5C518" transform="rotate(-14 10 -18)" />
                <path d="M-10-30L34-6M-6-36L36-14" stroke="#B8901A" strokeWidth={3} />
                <rect x={-48} y={-4} width={96} height={8} rx={3} fill="#3A3A40" />
                <Wheel x={-30} y={10} r={11} />
                <Wheel x={30} y={10} r={11} />
            </g>
        )
    }
    if (kind === 'harvester') {
        return (
            <g strokeLinejoin="round">
                <rect x={-40} y={-30} width={70} height={30} rx={4} fill="#4E8B3A" />
                <rect x={-34} y={-24} width={20} height={12} rx={2} fill="#BFE3F5" />
                <path d="M30-20L48-6V6H30Z" fill="#C9CCD3" />
                <path d="M34-10h12M34-2h12" stroke="#7A7E88" strokeWidth={2} />
                <Wheel x={-24} y={6} r={12} />
                <Wheel x={14} y={6} r={12} />
            </g>
        )
    }
    return (
        <g strokeLinejoin="round">
            <rect x={-46} y={-30} width={26} height={30} rx={3} fill="#3FA34D" />
            <rect x={-42} y={-26} width={16} height={10} rx={2} fill="#BFE3F5" />
            <rect x={-18} y={-22} width={64} height={22} fill="#F28C28" />
            <path d="M-18-34V-22M-2-34V-22M14-34V-22M30-34V-22M46-34V-22M-18-34H46" stroke="#F28C28" strokeWidth={3} />
            <Wheel x={-30} y={8} r={11} />
            <Wheel x={28} y={8} r={11} />
        </g>
    )
}

// ===== 摆放 =====

interface Area {
    x: number
    y: number
    w: number
    h: number
}

/** 每页摆玩具的地方：数字下面、句子框上面 */
const TOY_AREA: Area = { x: 26, y: 104, w: 348, h: 240 }

type Size = [number, number]

/**
 * 按行摆：rows 是每行几个，不满的行居中；size 是玩具在 100 的格子里实际画出来的宽高，
 * fill 是玩具占格子的比例。x0 是这一页的左边（左页 0、右页 400），toyOf(i) 画第 i 个。
 */
function inRows(x0: number, rows: number[], toyOf: (i: number) => Toy, { area = TOY_AREA, fill = 0.86, size = [100, 100] as Size }: { area?: Area; fill?: number; size?: Size } = {}): CountItem[] {
    const cellW = area.w / Math.max(...rows)
    const cellH = area.h / rows.length
    const scale = Math.min((cellW * fill) / size[0], (cellH * fill) / size[1])
    const items: CountItem[] = []
    rows.forEach((count, r) => {
        for (let c = 0; c < count; c++) {
            const cx = x0 + area.x + area.w / 2 + (c - (count - 1) / 2) * cellW
            const cy = area.y + (r + 0.5) * cellH
            items.push(placed(cx, cy, scale, size, toyOf(items.length)))
        }
    })
    return items
}

/** 一样玩具，中心在 (cx, cy)，按 scale 缩放；能点的范围就是它画出来的宽高 */
function placed(cx: number, cy: number, scale: number, [w, h]: Size, toy: Toy): CountItem {
    const Art = () => <g transform={`translate(${cx} ${cy}) scale(${scale})`}>{toy}</g>
    return { x: cx - (w * scale) / 2, y: cy - (h * scale) / 2, w: w * scale, h: h * scale, Art }
}

const cycle = <T,>(list: T[]) => (i: number) => list[i % list.length]

// ===== 页面 =====

function Numeral({ x0, n }: { x0: number; n: number }) {
    return (
        <g fontFamily={FONT} fontWeight={900} fontSize={86} textAnchor="end">
            <text x={x0 + 195} y={101} fill="#3E1248" opacity={0.25}>
                {n}
            </text>
            <text x={x0 + 192} y={98} fill={PURPLE}>
                {n}
            </text>
        </g>
    )
}

/** 句子框，tall 时放两行 */
function SentenceBox({ x0, tall = false }: { x0: number; tall?: boolean }) {
    const top = tall ? 336 : 360
    return <rect x={x0 + 26} y={top} width={348} height={tall ? 92 : 62} rx={18} fill="#FFFBEA" stroke={PURPLE} strokeWidth={4} />
}

function NumberPage({ x0, n }: { x0: number; n: number }) {
    return (
        <g>
            <rect x={x0} width={400} height={450} fill={PAGE} />
            <circle cx={x0 + 330} cy={60} r={80} fill="#FFFFFF" opacity={0.25} />
            <circle cx={x0 + 60} cy={250} r={110} fill="#FFFFFF" opacity={0.18} />
            <Numeral x0={x0} n={n} />
            <SentenceBox x0={x0} tall={n === 1} />
        </g>
    )
}

function numberSpread(left: number): React.FC {
    return function Spread() {
        return (
            <g>
                <NumberPage x0={0} n={left} />
                <NumberPage x0={400} n={left + 1} />
                <Gutter />
            </g>
        )
    }
}

const TEDDIES: Toy[] = [<Teddy key="a" fur="#8A5A34" light="#F3E6D3" scarf="#E5484D" />, <Teddy key="b" fur="#9C6B3E" light="#C99A6A" />, <Teddy key="c" fur="#D68A3A" light="#F6D8A8" scarf="#58B24E" />]
const CRAYONS = ['#7E52C2', '#F28C28', '#3FA34D', '#F5C518', '#E0457B', '#3F6FD8', '#8A4A2A']
const KITES: Array<[string, string, string, string]> = [
    ['#E5484D', '#F5C518', '#3F8FD8', '#3FA34D'],
    ['#8E5BC2', '#F28C28', '#3FA34D', '#F5C518'],
]
const HORSES: Array<[string, string]> = [
    ['#E8964A', '#8A4A2A'],
    ['#7A4A2A', '#3A2418'],
    ['#E9C24A', '#F6E7A6'],
    ['#C9783A', '#5A3424'],
]
const DINOS: Array<[DinoKind, string]> = [
    ['rex', '#E8964A'],
    ['neck', '#D6B85A'],
    ['stego', '#C8A04A'],
    ['ptero', '#B98A3A'],
    ['rex', '#E3B45A'],
]
const BRIGHT = ['#8E5BC2', '#58B24E', '#3F8FD8', '#F5C518', '#E5484D', '#F28C28', '#2EA8A0']
const SOFT = ['#9B6FD6', '#7CC46C', '#5AA6E8', '#F5D23A', '#F06A6F', '#F6A04A', '#E07BB4']
const BUGS: BugKind[] = ['beetle', 'butterfly', 'ladybug', 'spider']

/** 第 n 页的玩具，x0 是页的左边 */
function toysOf(n: number, x0: number): CountItem[] {
    switch (n) {
        case 1:
            return [placed(x0 + 200, 222, 2.6, [100, 80], <DumpTruck />)]
        case 2:
            return [placed(x0 + 180, 214, 1.9, [100, 100], <SoccerBall />), placed(x0 + 300, 296, 0.72, [100, 100], <TennisBall />)]
        case 3:
            return inRows(x0, [3], (i) => TEDDIES[i], { fill: 0.92 })
        case 4:
            return inRows(x0, [2, 2], () => <Wagon />, { size: [100, 80] })
        case 5:
            return inRows(x0, [3, 2], () => <Robot />, { fill: 0.92, size: [90, 100] })
        case 6:
            return inRows(x0, [3, 3], () => <Duck />, { fill: 0.9, size: [100, 80] })
        case 7:
            return inRows(x0, [1, 1, 1, 1, 1, 1, 1], (i) => <Crayon color={CRAYONS[i]} />, { fill: 0.92, size: [100, 18] })
        case 8:
            return inRows(x0, [3, 3, 2], (i) => <Kite colors={KITES[i % 2]} />, { size: [80, 110] })
        case 9:
            return inRows(x0, [3, 3, 3], (i) => <Horse coat={HORSES[i % 4][0]} mane={HORSES[i % 4][1]} />, { fill: 0.95, size: [100, 80] })
        case 10:
            return inRows(x0, [4, 3, 3], (i) => <Dinosaur kind={DINOS[i % 5][0]} color={DINOS[i % 5][1]} />, { size: [100, 80] })
        case 11:
            return inRows(x0, [4, 4, 3], (i) => <Pail color={cycle(BRIGHT)(i)} ball={cycle(SOFT)(i + 3)} />, { fill: 0.95, size: [100, 80] })
        case 12:
            return inRows(x0, [4, 4, 4], (i) => <Plane color={cycle(BRIGHT)(i)} wing={cycle(SOFT)(i + 2)} />, { fill: 0.95, size: [100, 90] })
        case 13:
            return inRows(x0, [4, 5, 4], (i) => <Bike color={cycle(BRIGHT)(i)} />, { fill: 0.9, size: [100, 70] })
        case 14:
            return inRows(x0, [5, 5, 4], (i) => <Car color={cycle(SOFT)(i)} />, { fill: 0.9, size: [100, 64] })
        case 15:
            return inRows(x0, [5, 5, 5], (i) => <Drum color={cycle(BRIGHT)(i)} />, { fill: 0.95, size: [90, 90] })
        case 16:
            return inRows(x0, [4, 4, 4, 4], (i) => <Train color={cycle(BRIGHT)(i)} trim={cycle(BRIGHT)(i + 3)} />, { fill: 0.95, size: [100, 70] })
        case 17:
            return inRows(x0, [5, 4, 4, 4], (i) => <Boat hull={cycle(BRIGHT)(i)} cabin={cycle(SOFT)(i + 2)} />, { fill: 0.95, size: [100, 64] })
        case 18:
            return inRows(x0, [5, 5, 4, 4], (i) => <Bug kind={BUGS[(i * 3) % 4]} />, { fill: 0.95, size: [90, 90] })
        case 19:
            return inRows(x0, [5, 5, 5, 4], (i) => <Marble color={cycle(SOFT)(i * 3)} />, { fill: 0.82 })
        default:
            return inRows(x0, [5, 5, 5, 5], (i) => <Block color={cycle(BRIGHT)(i * 2)} />, { fill: 0.92, size: [80, 84] })
    }
}

function numberPage(left: number): PageArt {
    return {
        Base: numberSpread(left),
        flaps: {},
        counters: { [`n${left}`]: toysOf(left, 0), [`n${left + 1}`]: toysOf(left + 1, 400) },
    }
}

// ===== YOU TRY IT =====

const GROUP_AREA: Area = { x: 40, y: 152, w: 320, h: 222 }

function GroupBox({ x0 }: { x0: number }) {
    return <rect x={x0 + 24} y={140} width={352} height={292} rx={22} fill="#FFFFFF" stroke={PURPLE} strokeWidth={4} />
}

function TrySpread() {
    return (
        <g>
            <rect width={800} height={450} fill="#F8F6DD" />
            <rect x={8} y={8} width={784} height={434} rx={18} fill="none" stroke="#9CCB3B" strokeWidth={4} />
            <path d="M14 8H236L262 30L236 52H14Z" fill="#7FB83A" stroke="#4E8A1E" strokeWidth={3} strokeLinejoin="round" />
            <GroupBox x0={0} />
            <GroupBox x0={400} />
            <Gutter />
        </g>
    )
}

const BALLS_8: BallKind[] = ['baseball', 'spiky', 'beach', 'golf', 'volley', 'cricket', 'basket', 'dots']
const BALLS_6: BallKind[] = ['beach', 'juggle', 'soccer', 'tennis', 'pool', 'bowling']
const LETTERS: Array<[string, string]> = [
    ['A', '#D7383D'],
    ['G', '#E8B11E'],
    ['D', '#2E4FC7'],
    ['H', '#2E4FC7'],
    ['B', '#2E8B3A'],
    ['I', '#D7383D'],
    ['K', '#E8B11E'],
    ['L', '#2E4FC7'],
    ['J', '#2E8B3A'],
]
const TRUCKS: TruckKind[] = ['dump', 'mixer', 'fire', 'harvester', 'cargo', 'dump', 'mixer', 'fire', 'harvester', 'cargo', 'dump', 'mixer']

// ===== 封面 =====

function Cover() {
    const pile: Array<[number, number, number, Toy]> = [
        [120, 320, 150, <DumpTruck key="truck" />],
        [270, 300, 110, <Teddy key="bear" fur="#9C6B3E" light="#F3E6D3" scarf="#E5484D" />],
        [400, 330, 90, <SoccerBall key="ball" />],
        [520, 300, 100, <Robot key="robot" />],
        [650, 320, 100, <Duck key="duck" />],
        [190, 410, 70, <Car key="car" color="#5AA6E8" />],
        [330, 412, 64, <Block key="block1" color="#E5484D" />],
        [390, 412, 64, <Block key="block2" color="#F5C518" />],
        [470, 408, 70, <Drum key="drum" color="#3FA34D" />],
        [590, 410, 74, <Train key="train" color="#8E5BC2" trim="#F28C28" />],
        [720, 410, 60, <Marble key="marble" color="#F06A6F" />],
    ]
    return (
        <g>
            <rect width={800} height={450} fill={PAGE} />
            <circle cx={680} cy={90} r={120} fill="#FFFFFF" opacity={0.3} />
            <circle cx={90} cy={140} r={90} fill="#FFFFFF" opacity={0.25} />
            {[
                [80, 60],
                [720, 200],
                [60, 230],
                [740, 40],
            ].map(([x, y]) => (
                <path key={`${x}${y}`} d={starPath(x, y, 12)} fill="#F5C518" />
            ))}
            <g fontFamily={FONT} fontWeight={900} fontSize={44} textAnchor="middle">
                {[1, 2, 3, 4, 5].map((n, i) => (
                    <text key={n} x={240 + i * 80} y={190} fill={['#E5484D', '#F28C28', '#3FA34D', '#3F8FD8', PURPLE][i]}>
                        {n}
                    </text>
                ))}
            </g>
            <ellipse cx={400} cy={430} rx={380} ry={26} fill="#D6D2EC" />
            {pile.map(([x, y, size, toy], i) => (
                <g key={i} transform={`translate(${x} ${y}) scale(${size / 100})`}>
                    {toy}
                </g>
            ))}
        </g>
    )
}

export const I_COUNT_THE_TOYS_ART: BookArt = {
    cover: { Base: Cover, flaps: {} },
    ...Object.fromEntries(
        [1, 3, 5, 7, 9, 11, 13, 15, 17, 19].map((left) => {
            const names = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
            return [`${names[left]}-${names[left + 1]}`, numberPage(left)]
        })
    ),
    'try-balls': {
        Base: TrySpread,
        flaps: {},
        counters: {
            'balls-8': inRows(0, [3, 3, 2], (i) => <Ball kind={BALLS_8[i]} />, { area: GROUP_AREA, fill: 0.84 }),
            'balls-6': inRows(400, [3, 3], (i) => <Ball kind={BALLS_6[i]} />, { area: GROUP_AREA, fill: 0.84 }),
        },
    },
    'try-toys': {
        Base: TrySpread,
        flaps: {},
        counters: {
            'blocks-9': inRows(0, [3, 3, 3], (i) => <LetterBlock letter={LETTERS[i][0]} color={LETTERS[i][1]} />, { area: GROUP_AREA, fill: 0.86, size: [80, 80] }),
            'trucks-12': inRows(400, [3, 3, 3, 3], (i) => <SmallTruck kind={TRUCKS[i]} />, { area: GROUP_AREA, fill: 0.9, size: [100, 70] }),
        },
    },
}
