import React from 'react'

/**
 * 儿歌 Do You Like Pickle Pudding? 里的 8 种食物和 4 种古怪组合，
 * 故事动画（puddingScenes.tsx）和单词卡（tools/pudding-cards.tsx）共用。
 * 每样食物原点在底部中间，宽约 140、高约 130。
 */

function Plate() {
    return <ellipse cy={-4} rx={72} ry={11} fill="#FFFFFF" stroke="#C9D6DE" strokeWidth={3} />
}

function Pickle({ x, y, angle }: { x: number; y: number; angle: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle})`}>
            <rect x={-17} y={-56} width={34} height={112} rx={17} fill="#77B043" stroke="#4A7A25" strokeWidth={3} />
            {[
                [-6, -36],
                [7, -14],
                [-7, 8],
                [6, 30],
            ].map(([bx, by]) => (
                <circle key={`${bx} ${by}`} cx={bx} cy={by} r={3.5} fill="#4F8A2A" />
            ))}
            <path d="M-8 -44 V-20" stroke="#A9D47A" strokeWidth={4} strokeLinecap="round" />
        </g>
    )
}

export function Pickles() {
    return (
        <g>
            <Plate />
            <Pickle x={-24} y={-52} angle={-24} />
            <Pickle x={26} y={-56} angle={16} />
        </g>
    )
}

/** 腌黄瓜切片，原点在中间 */
function PickleSlice({ r = 15 }: { r?: number }) {
    return (
        <g>
            <circle r={r} fill="#A5CF6B" stroke="#4A7A25" strokeWidth={3} />
            {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} cx={0} cy={-r * 0.45} rx={2} ry={3.5} fill="#E8F3C9" transform={`rotate(${a})`} />
            ))}
        </g>
    )
}

export function Pudding({ pickled = false }: { pickled?: boolean }) {
    const body = pickled ? '#D7DB7A' : '#FFD966'
    return (
        <g strokeLinejoin="round">
            <Plate />
            <path d="M-54 -8 L-40 -88 Q0 -98 40 -88 L54 -8 Q0 2 -54 -8 Z" fill={body} stroke="#D2A23A" strokeWidth={3} />
            <path d="M-40 -88 Q0 -100 40 -88 L42 -76 Q32 -66 22 -75 Q12 -63 2 -73 Q-10 -63 -20 -73 Q-30 -65 -42 -76 Z" fill="#B5651D" />
            <path d="M-34 -56 L-38 -20" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
            {pickled ? (
                <g>
                    <g transform="translate(-20 -52) rotate(-10)">
                        <PickleSlice />
                    </g>
                    <g transform="translate(22 -36)">
                        <PickleSlice r={13} />
                    </g>
                    <g transform="translate(8 -104) rotate(12) scale(0.7)">
                        <Pickle x={0} y={0} angle={0} />
                    </g>
                </g>
            ) : (
                <g>
                    <path d="M0 -96 Q4 -112 14 -118" stroke="#5D8A2E" strokeWidth={3} fill="none" strokeLinecap="round" />
                    <circle cx={0} cy={-100} r={10} fill="#E53935" />
                    <circle cx={-3} cy={-103} r={3} fill="#FFFFFF" opacity={0.7} />
                </g>
            )}
        </g>
    )
}

function Mushroom({ x = 0, s = 1 }: { x?: number; s?: number }) {
    return (
        <g transform={`translate(${x} 0) scale(${s})`} strokeLinejoin="round">
            <path d="M-14 -48 Q-18 -4 -18 -2 H18 Q18 -4 14 -48 Z" fill="#F6EBD9" stroke="#C9B08A" strokeWidth={3} />
            <path d="M-46 -42 Q-44 -98 0 -98 Q44 -98 46 -42 Q0 -50 -46 -42 Z" fill="#B5784A" stroke="#8A5530" strokeWidth={3} />
            <ellipse cx={-18} cy={-72} rx={8} ry={6} fill="#E6C29C" />
            <ellipse cx={16} cy={-80} rx={6} ry={5} fill="#E6C29C" />
            <ellipse cx={24} cy={-58} rx={5} ry={4} fill="#E6C29C" />
        </g>
    )
}

export function Mushrooms() {
    return (
        <g>
            <Mushroom x={-30} s={0.85} />
            <Mushroom x={30} />
        </g>
    )
}

function Popsicle({ color, dark, children }: { color: string; dark: string; children?: React.ReactNode }) {
    return (
        <g strokeLinejoin="round">
            <rect x={-7} y={-44} width={14} height={44} rx={6} fill="#E3B979" stroke="#B88A4A" strokeWidth={2.5} />
            <rect x={-30} y={-136} width={60} height={100} rx={28} fill={color} stroke={dark} strokeWidth={3} />
            <path d="M-16 -116 V-62" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
            {children}
        </g>
    )
}

export function Popsicles() {
    return (
        <g>
            <g transform="translate(-30 0) rotate(-10)">
                <Popsicle color="#F48FB1" dark="#D81B60" />
            </g>
            <g transform="translate(32 0) rotate(10)">
                <Popsicle color="#FFB74D" dark="#EF6C00" />
            </g>
        </g>
    )
}

export function MushroomPopsicles() {
    return (
        <g>
            <g transform="rotate(-6)">
                <Popsicle color="#C8A27E" dark="#8A5530">
                    <g transform="translate(0 -120) scale(0.42)">
                        <Mushroom />
                    </g>
                    <g transform="translate(6 -60) scale(0.36)">
                        <Mushroom />
                    </g>
                </Popsicle>
            </g>
        </g>
    )
}

function Nigiri({ x = 0, s = 1 }: { x?: number; s?: number }) {
    return (
        <g transform={`translate(${x} 0) scale(${s})`} strokeLinejoin="round">
            <rect x={-36} y={-32} width={72} height={32} rx={15} fill="#FFFFFF" stroke="#CFCFCF" strokeWidth={3} />
            <path d="M-42 -24 Q-38 -56 0 -54 Q38 -56 42 -24 Q0 -36 -42 -24 Z" fill="#FF8A65" stroke="#E0603F" strokeWidth={3} />
            <path d="M-24 -46 Q-20 -36 -26 -30 M-4 -50 Q0 -40 -6 -32 M16 -48 Q20 -38 14 -31" stroke="#FFD3C2" strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
    )
}

function Maki({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
            <circle r={26} fill="#2E3B32" />
            <circle r={20} fill="#FFFFFF" />
            <circle r={8} fill="#FF8A65" />
            <circle cx={5} cy={4} r={4} fill="#7CB342" />
        </g>
    )
}

export function Sushi() {
    return (
        <g>
            <Plate />
            <Nigiri x={-26} />
            <Maki x={38} y={-30} />
        </g>
    )
}

function Cup({ fill, children }: { fill: string; children?: React.ReactNode }) {
    return (
        <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M10 -120 L34 -178" stroke="#4FC3F7" strokeWidth={9} />
            <path d="M-36 -120 L-27 0 H27 L36 -120 Z" fill="#FFFFFF" />
            <path d="M-33 -104 L-27 0 H27 L33 -104 Z" fill={fill} />
            <path d="M-36 -120 Q0 -150 36 -120 Z" fill={fill} stroke="#FFFFFF" strokeWidth={4} />
            <path d="M-36 -120 L-27 0 H27 L36 -120" fill="none" stroke="#B0BEC5" strokeWidth={3} />
            <path d="M-22 -90 L-18 -20" stroke="#FFFFFF" strokeWidth={5} opacity={0.6} />
            {children}
        </g>
    )
}

export function Smoothie() {
    return (
        <Cup fill="#F06292">
            <g transform="translate(-30 -126) rotate(-20)">
                <path d="M0 -16 Q16 -16 14 4 Q8 18 0 20 Q-8 18 -14 4 Q-16 -16 0 -16 Z" fill="#E53935" />
                <path d="M-8 -18 L0 -12 L8 -18" stroke="#43A047" strokeWidth={4} fill="none" />
            </g>
        </Cup>
    )
}

export function SushiSmoothie() {
    return (
        <Cup fill="#FFAB91">
            <g transform="translate(-14 -126) rotate(-14) scale(0.62)">
                <Nigiri />
            </g>
            <Maki x={0} y={-58} s={0.55} />
        </Cup>
    )
}

const FLORETS: Array<[number, number, number]> = [
    [-34, -44, 22],
    [0, -52, 25],
    [34, -44, 22],
    [-18, -74, 22],
    [18, -76, 22],
    [0, -98, 20],
]

function Florets() {
    return (
        <g>
            {FLORETS.map(([x, y, r]) => (
                <g key={`${x} ${y}`}>
                    <circle cx={x} cy={y} r={r} fill="#F7F1DC" stroke="#D8CFA8" strokeWidth={3} />
                    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.28} fill="#EDE4C3" />
                </g>
            ))}
        </g>
    )
}

export function Cauliflower() {
    return (
        <g strokeLinejoin="round">
            <path d="M-8 0 Q-70 -6 -66 -60 Q-34 -40 -14 -24 Z" fill="#7CB342" stroke="#558B2F" strokeWidth={3} />
            <path d="M8 0 Q70 -6 66 -60 Q34 -40 14 -24 Z" fill="#7CB342" stroke="#558B2F" strokeWidth={3} />
            <Florets />
            <path d="M-30 -10 Q0 -24 30 -10 L20 0 H-20 Z" fill="#8BC34A" stroke="#558B2F" strokeWidth={3} />
        </g>
    )
}

function Liner() {
    return (
        <g strokeLinejoin="round">
            <path d="M-42 -52 L-32 0 H32 L42 -52 Z" fill="#4FC3F7" stroke="#0288D1" strokeWidth={3} />
            <path d="M-22 -50 L-17 -2 M0 -50 V-2 M22 -50 L17 -2" stroke="#0288D1" strokeWidth={2.5} />
        </g>
    )
}

export function Cupcakes() {
    return (
        <g strokeLinejoin="round">
            <Liner />
            <path d="M-48 -50 Q-54 -82 -26 -86 Q-22 -114 0 -112 Q22 -114 26 -86 Q54 -82 48 -50 Q0 -42 -48 -50 Z" fill="#F8BBD0" stroke="#EC407A" strokeWidth={3} />
            {[
                [-24, -68, '#FFEB3B'],
                [10, -92, '#4FC3F7'],
                [24, -64, '#81C784'],
                [-6, -74, '#FFFFFF'],
            ].map(([x, y, color]) => (
                <rect key={`${x}`} x={Number(x) - 5} y={Number(y) - 2} width={10} height={4} rx={2} fill={String(color)} transform={`rotate(30 ${x} ${y})`} />
            ))}
            <path d="M0 -118 Q4 -132 14 -136" stroke="#5D8A2E" strokeWidth={3} fill="none" strokeLinecap="round" />
            <circle cx={0} cy={-120} r={10} fill="#E53935" />
        </g>
    )
}

export function CauliflowerCupcakes() {
    return (
        <g>
            <Liner />
            <g transform="translate(0 -24) scale(0.8)">
                <Florets />
            </g>
        </g>
    )
}

const FOOD_ART: Record<string, () => React.ReactElement> = {
    pickles: Pickles,
    pudding: () => <Pudding />,
    'pickle pudding': () => <Pudding pickled />,
    mushrooms: Mushrooms,
    popsicles: Popsicles,
    'mushroom popsicles': MushroomPopsicles,
    sushi: Sushi,
    smoothie: Smoothie,
    'sushi smoothie': SushiSmoothie,
    cauliflower: Cauliflower,
    cupcakes: Cupcakes,
    'cauliflower cupcakes': CauliflowerCupcakes,
}

export function Food({ name }: { name: string }) {
    const Art = FOOD_ART[name]
    return <Art />
}

/** 嫌弃时冒出的绿色波浪线，原点在中间 */
export function Yuck() {
    return (
        <g stroke="#7CB342" strokeWidth={6} fill="none" strokeLinecap="round">
            <path d="M-30 -20 q8 -10 16 0 q8 10 16 0 q8 -10 16 0" />
            <path d="M-22 6 q8 -10 16 0 q8 10 16 0 q8 -10 16 0" />
        </g>
    )
}

/** 喜欢时冒出的红心，原点在中间 */
export function Heart({ size = 1 }: { size?: number }) {
    return <path d="M0 14 C-30 -6 -22 -30 0 -18 C22 -30 30 -6 0 14 Z" fill="#F06292" transform={`scale(${size})`} />
}
