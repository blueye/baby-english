import { CountKind } from './countingThings'
import { Bird, Fish } from './Pets'

/**
 * 数数用的小东西，原点在中心，大约占 80 x 80；variant 用来轮换颜色。
 * 故事动画、数量卡和"数一数"关卡的单张图片都画这个。
 */

const INK = '#2A1A12'
const BALLOON_COLORS = ['#EB5757', '#2D9CDB', '#F2C94C', '#27AE60', '#9B51E0']
const FLOWER_COLORS = ['#F06292', '#9575CD', '#FF8A65', '#E4574B']
const BUTTERFLY_COLORS = [
    ['#F2994A', '#F9D976'],
    ['#9B51E0', '#D7B8F5'],
    ['#2D9CDB', '#A8DCF5'],
    ['#F06292', '#F8BBD0'],
]

function SmileFace({ y = 0, size = 1 }: { y?: number; size?: number }) {
    return (
        <g transform={`translate(0 ${y}) scale(${size})`}>
            <circle cx={-9} cy={-3} r={3.2} fill={INK} />
            <circle cx={9} cy={-3} r={3.2} fill={INK} />
            <path d="M -8 6 Q 0 13 8 6" stroke={INK} strokeWidth={2.6} strokeLinecap="round" fill="none" />
        </g>
    )
}

function Sun() {
    return (
        <g>
            <g stroke="#F2B200" strokeWidth={6} strokeLinecap="round">
                {Array.from({ length: 12 }, (_, i) => {
                    const a = (i * Math.PI) / 6
                    return <line key={i} x1={Math.cos(a) * 36} y1={Math.sin(a) * 36} x2={Math.cos(a) * 47} y2={Math.sin(a) * 47} />
                })}
            </g>
            <circle r={30} fill="#FFD84D" />
            <ellipse cx={-17} cy={7} rx={5} ry={3} fill="#F7A6A6" />
            <ellipse cx={17} cy={7} rx={5} ry={3} fill="#F7A6A6" />
            <SmileFace />
        </g>
    )
}

function Balloon({ color }: { color: string }) {
    return (
        <g transform="translate(0 -10)">
            <path d="M 0 30 Q 8 42 -2 52 Q -8 58 2 64" stroke="#9AA5B1" strokeWidth={2.5} fill="none" />
            <polygon points="-6,32 6,32 0,24" fill={color} />
            <ellipse cx={0} cy={-4} rx={26} ry={31} fill={color} />
            <ellipse cx={-9} cy={-17} rx={6} ry={10} fill="#FFFFFF" opacity={0.45} />
        </g>
    )
}

function Flower({ color }: { color: string }) {
    return (
        <g>
            <path d="M 0 6 V 42" stroke="#4CAF50" strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={10} cy={30} rx={10} ry={5} fill="#66BB6A" transform="rotate(-30 10 30)" />
            {Array.from({ length: 6 }, (_, i) => {
                const a = (i * Math.PI) / 3
                return <circle key={i} cx={Math.cos(a) * 15} cy={-10 + Math.sin(a) * 15} r={12} fill={color} />
            })}
            <circle cx={0} cy={-10} r={9} fill="#FFD54F" />
        </g>
    )
}

function Apple() {
    return (
        <g transform="scale(0.85)">
            <path d="M0 -26 C-18 -40 -44 -30 -42 0 C-40 28 -20 40 0 32 C20 40 40 28 42 0 C44 -30 18 -40 0 -26 Z" fill="#E74C3C" />
            <ellipse cx={-18} cy={-8} rx={8} ry={13} fill="#FFFFFF" opacity={0.35} />
            <path d="M0 -26 Q2 -38 6 -44" stroke="#795548" strokeWidth={5} strokeLinecap="round" fill="none" />
            <ellipse cx={18} cy={-40} rx={13} ry={6} fill="#4CAF50" transform="rotate(-25 18 -40)" />
        </g>
    )
}

function Star() {
    const points = Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? 36 : 16
        const a = -Math.PI / 2 + (i * Math.PI) / 5
        return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`
    }).join(' ')
    return (
        <g>
            <polygon points={points} fill="#FFD84D" stroke="#F2B200" strokeWidth={3} strokeLinejoin="round" />
            <SmileFace y={2} size={0.7} />
        </g>
    )
}

function Butterfly({ colors: [wing, spot] }: { colors: string[] }) {
    return (
        <g>
            {[-1, 1].map((s) => (
                <g key={s}>
                    <ellipse cx={s * 18} cy={-10} rx={17} ry={21} fill={wing} transform={`rotate(${s * 20} ${s * 18} -10)`} />
                    <ellipse cx={s * 14} cy={15} rx={12} ry={14} fill={wing} transform={`rotate(${s * -20} ${s * 14} 15)`} />
                    <circle cx={s * 19} cy={-12} r={6} fill={spot} />
                    <circle cx={s * 14} cy={16} r={4} fill={spot} />
                </g>
            ))}
            <ellipse cx={0} cy={2} rx={5} ry={22} fill="#4A2C1D" />
            <path d="M -2 -18 Q -8 -32 -14 -34 M 2 -18 Q 8 -32 14 -34" stroke="#4A2C1D" strokeWidth={2.5} strokeLinecap="round" fill="none" />
        </g>
    )
}

/** 小黄鸭，面朝左 */
function Duck() {
    return (
        <g>
            <ellipse cx={6} cy={12} rx={32} ry={21} fill="#FFD54F" />
            <path d="M 30 4 Q 44 -4 40 12 Z" fill="#FFD54F" />
            <circle cx={-12} cy={-16} r={18} fill="#FFD54F" />
            <ellipse cx={-31} cy={-12} rx={10} ry={5} fill="#FF8A3D" />
            <circle cx={-16} cy={-20} r={3.2} fill={INK} />
            <path d="M -2 12 Q 10 24 22 10" stroke="#F2B200" strokeWidth={3} strokeLinecap="round" fill="none" />
        </g>
    )
}

function Cookie() {
    return (
        <g>
            <circle r={32} fill="#C98B4B" />
            <circle r={27} fill="#DDA45F" />
            {[
                [-12, -10],
                [8, -14],
                [14, 6],
                [-4, 4],
                [-14, 14],
                [6, 18],
            ].map(([x, y]) => (
                <ellipse key={`${x}${y}`} cx={x} cy={y} rx={4} ry={3} fill="#5D3A1A" />
            ))}
        </g>
    )
}

export function CountObject({ kind, variant = 0 }: { kind: CountKind; variant?: number }) {
    switch (kind) {
        case 'sun':
            return <Sun />
        case 'bird':
            return (
                <g transform="translate(0 40) scale(0.68)">
                    <Bird />
                </g>
            )
        case 'balloon':
            return <Balloon color={BALLOON_COLORS[variant % BALLOON_COLORS.length]} />
        case 'flower':
            return <Flower color={FLOWER_COLORS[variant % FLOWER_COLORS.length]} />
        case 'fish':
            return (
                <g transform="translate(-4 27) scale(0.7)">
                    <Fish />
                </g>
            )
        case 'apple':
            return <Apple />
        case 'star':
            return <Star />
        case 'butterfly':
            return <Butterfly colors={BUTTERFLY_COLORS[variant % BUTTERFLY_COLORS.length]} />
        case 'duck':
            return <Duck />
        case 'cookie':
            return <Cookie />
    }
}
