import Bear from './Bear'
import { COLOR_HEX, ColorName, ItemKind, PaintKind } from './colorThings'
import { CountObject } from './countingObjects'

/**
 * 颜色主题的图形，原点都在中心：
 * - PaintThing  故事里每种颜色画的东西，用它本来的颜色，大约 100 x 100
 * - ColorItem   "找一找"里可以是任何颜色的东西（气球、小汽车、花、蜡笔），大约 80 x 80
 * - Splat       单词卡上的一摊颜料
 * - PaintPot    "涂一涂"里的颜料罐
 * 浅色（白、黄）的东西加一圈同色系深色描边，在白底上也看得清。
 */

const INK = '#2A1A12'

function Carrot() {
    const { fill, dark } = COLOR_HEX.orange
    return (
        <g>
            <g fill="#43A047">
                <ellipse cx={-10} cy={-44} rx={7} ry={16} transform="rotate(-25 -10 -44)" />
                <ellipse cx={0} cy={-48} rx={7} ry={18} />
                <ellipse cx={10} cy={-44} rx={7} ry={16} transform="rotate(25 10 -44)" />
            </g>
            <path d="M -20 -32 Q 0 -40 20 -32 Q 10 10 2 50 Q 0 54 -2 50 Q -10 10 -20 -32 Z" fill={fill} />
            <path d="M -14 -16 L -4 -14 M 6 -2 L 14 -4 M -10 12 L -2 14 M 2 28 L 8 26" stroke={dark} strokeWidth={3} strokeLinecap="round" />
        </g>
    )
}

function Frog() {
    const { fill, dark } = COLOR_HEX.green
    return (
        <g>
            <ellipse cx={-26} cy={40} rx={16} ry={8} fill={dark} />
            <ellipse cx={26} cy={40} rx={16} ry={8} fill={dark} />
            <ellipse cx={0} cy={18} rx={42} ry={28} fill={fill} />
            <ellipse cx={0} cy={22} rx={26} ry={16} fill="#A5D6A7" />
            <ellipse cx={0} cy={-8} rx={38} ry={26} fill={fill} />
            {[-1, 1].map((s) => (
                <g key={s}>
                    <circle cx={s * 20} cy={-30} r={14} fill={fill} />
                    <circle cx={s * 20} cy={-31} r={9} fill="#FFFFFF" />
                    <circle cx={s * 21} cy={-31} r={5} fill={INK} />
                    <ellipse cx={s * 26} cy={2} rx={6} ry={3.5} fill="#F7A6A6" opacity={0.8} />
                </g>
            ))}
            <path d="M -16 2 Q 0 14 16 2" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
        </g>
    )
}

function Grapes() {
    const { fill, dark } = COLOR_HEX.purple
    const rows = [4, 3, 2, 1]
    return (
        <g>
            <path d="M 0 -42 Q 2 -52 10 -56" stroke="#795548" strokeWidth={5} strokeLinecap="round" fill="none" />
            <ellipse cx={18} cy={-48} rx={14} ry={7} fill="#4CAF50" transform="rotate(-20 18 -48)" />
            {rows.flatMap((count, row) =>
                Array.from({ length: count }, (_, i) => {
                    const x = (i - (count - 1) / 2) * 22
                    const y = -30 + row * 20
                    return (
                        <g key={`${row}-${i}`}>
                            <circle cx={x} cy={y} r={12} fill={fill} stroke={dark} strokeWidth={2} />
                            <circle cx={x - 4} cy={y - 4} r={3} fill="#FFFFFF" opacity={0.5} />
                        </g>
                    )
                })
            )}
        </g>
    )
}

function Pig() {
    const { fill, dark } = COLOR_HEX.pink
    return (
        <g>
            <path d="M 40 6 q 14 -4 10 -14 q -4 -8 -10 0" stroke={dark} strokeWidth={3} fill="none" strokeLinecap="round" />
            <ellipse cx={0} cy={14} rx={42} ry={30} fill={fill} />
            <rect x={-30} y={34} width={12} height={14} rx={4} fill={dark} />
            <rect x={18} y={34} width={12} height={14} rx={4} fill={dark} />
            <polygon points="-30,-30 -16,-48 -10,-26" fill={dark} />
            <polygon points="30,-30 16,-48 10,-26" fill={dark} />
            <circle cx={0} cy={-14} r={30} fill={fill} />
            <circle cx={-12} cy={-22} r={3.5} fill={INK} />
            <circle cx={12} cy={-22} r={3.5} fill={INK} />
            <ellipse cx={0} cy={-6} rx={14} ry={10} fill={dark} opacity={0.55} />
            <ellipse cx={-5} cy={-6} rx={2.5} ry={3.5} fill={INK} />
            <ellipse cx={5} cy={-6} rx={2.5} ry={3.5} fill={INK} />
        </g>
    )
}

function Cat() {
    const { fill } = COLOR_HEX.black
    return (
        <g>
            <path d="M 26 34 Q 62 30 54 -6 Q 50 -20 42 -12" stroke={fill} strokeWidth={10} strokeLinecap="round" fill="none" />
            <ellipse cx={0} cy={18} rx={32} ry={34} fill={fill} />
            <polygon points="-30,-36 -26,-66 -8,-44" fill={fill} />
            <polygon points="30,-36 26,-66 8,-44" fill={fill} />
            <circle cx={0} cy={-26} r={30} fill={fill} />
            <ellipse cx={-12} cy={-28} rx={6} ry={8} fill="#C6E86B" />
            <ellipse cx={12} cy={-28} rx={6} ry={8} fill="#C6E86B" />
            <ellipse cx={-12} cy={-27} rx={2.5} ry={6} fill={INK} />
            <ellipse cx={12} cy={-27} rx={2.5} ry={6} fill={INK} />
            <polygon points="-4,-16 4,-16 0,-11" fill="#F7A6B8" />
            <path d="M -14 -14 L -34 -18 M -14 -10 L -34 -8 M 14 -14 L 34 -18 M 14 -10 L 34 -8" stroke="#9E9E9E" strokeWidth={1.5} />
        </g>
    )
}

function Snowman() {
    const { fill, dark } = COLOR_HEX.white
    return (
        <g>
            <path d="M -28 6 L -54 -14 M 28 6 L 54 -14" stroke="#795548" strokeWidth={4} strokeLinecap="round" />
            <circle cx={0} cy={26} r={30} fill={fill} stroke={dark} strokeWidth={3} />
            <circle cx={0} cy={-22} r={22} fill={fill} stroke={dark} strokeWidth={3} />
            <rect x={-22} y={-6} width={44} height={9} rx={4} fill="#E53935" />
            <circle cx={-8} cy={-26} r={3} fill={INK} />
            <circle cx={8} cy={-26} r={3} fill={INK} />
            <polygon points="0,-21 14,-18 0,-15" fill="#FB8C00" />
            <circle cx={0} cy={16} r={3} fill={INK} />
            <circle cx={0} cy={30} r={3} fill={INK} />
        </g>
    )
}

export function PaintThing({ kind }: { kind: PaintKind }) {
    switch (kind) {
        case 'apple':
            return (
                <g transform="scale(1.2)">
                    <CountObject kind="apple" />
                </g>
            )
        case 'carrot':
            return <Carrot />
        case 'duck':
            return (
                <g transform="scale(1.3)">
                    <CountObject kind="duck" />
                </g>
            )
        case 'frog':
            return <Frog />
        case 'bird':
            return (
                <g transform="scale(1.3)">
                    <CountObject kind="bird" />
                </g>
            )
        case 'grapes':
            return <Grapes />
        case 'pig':
            return <Pig />
        case 'teddy':
            return (
                <g transform="translate(0 52) scale(0.46)">
                    <Bear sitting eyes="happy" armL={30} armR={30} />
                </g>
            )
        case 'cat':
            return <Cat />
        case 'snowman':
            return <Snowman />
    }
}

export function ColorItem({ kind, color }: { kind: ItemKind; color: ColorName }) {
    const { fill, dark } = COLOR_HEX[color]
    switch (kind) {
        case 'balloon':
            return (
                <g transform="translate(0 -8)">
                    <path d="M 0 30 Q 8 42 -2 52 Q -8 58 2 64" stroke="#9AA5B1" strokeWidth={2.5} fill="none" />
                    <polygon points="-6,32 6,32 0,24" fill={fill} stroke={dark} strokeWidth={2} />
                    <ellipse cx={0} cy={-4} rx={26} ry={31} fill={fill} stroke={dark} strokeWidth={2.5} />
                    <ellipse cx={-9} cy={-17} rx={6} ry={10} fill="#FFFFFF" opacity={0.45} />
                </g>
            )
        case 'car':
            return (
                <g>
                    <path d="M -22 -6 L -12 -26 L 14 -26 L 26 -6 Z" fill={fill} stroke={dark} strokeWidth={2.5} strokeLinejoin="round" />
                    <path d="M -8 -8 L -4 -21 L 4 -21 L 4 -8 Z M 9 -8 L 9 -21 L 13 -21 L 20 -8 Z" fill="#BFE6FF" />
                    <rect x={-42} y={-8} width={84} height={28} rx={10} fill={fill} stroke={dark} strokeWidth={2.5} />
                    <circle cx={-24} cy={22} r={11} fill="#37474F" />
                    <circle cx={24} cy={22} r={11} fill="#37474F" />
                    <circle cx={-24} cy={22} r={4} fill="#CFD8DC" />
                    <circle cx={24} cy={22} r={4} fill="#CFD8DC" />
                    <circle cx={38} cy={0} r={3.5} fill="#FFF59D" />
                </g>
            )
        case 'flower':
            return (
                <g>
                    <path d="M 0 6 V 44" stroke="#4CAF50" strokeWidth={5} strokeLinecap="round" />
                    <ellipse cx={10} cy={30} rx={10} ry={5} fill="#66BB6A" transform="rotate(-30 10 30)" />
                    {Array.from({ length: 6 }, (_, i) => {
                        const a = (i * Math.PI) / 3
                        return <circle key={i} cx={Math.cos(a) * 15} cy={-10 + Math.sin(a) * 15} r={12} fill={fill} stroke={dark} strokeWidth={2} />
                    })}
                    <circle cx={0} cy={-10} r={9} fill={color === 'yellow' ? '#FB8C00' : '#FFD54F'} />
                </g>
            )
        case 'crayon':
            return (
                <g transform="rotate(-35)">
                    <polygon points="-11,-34 11,-34 0,-56" fill={fill} stroke={dark} strokeWidth={2} strokeLinejoin="round" />
                    <rect x={-11} y={-34} width={22} height={80} rx={4} fill={fill} stroke={dark} strokeWidth={2} />
                    <rect x={-11} y={-20} width={22} height={50} fill={dark} opacity={0.35} />
                    <path d="M -11 -14 H 11 M -11 24 H 11" stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />
                </g>
            )
    }
}

/** 由正弦叠加出的一摊不规则颜料，外加几滴溅出来的小点 */
export function Splat({ color, size = 1 }: { color: ColorName; size?: number }) {
    const { fill, dark } = COLOR_HEX[color]
    const points = Array.from({ length: 36 }, (_, i) => {
        const a = (i / 36) * Math.PI * 2
        const r = 78 + 9 * Math.sin(a * 5) + 6 * Math.sin(a * 3 + 1.3)
        return [Math.cos(a) * r, Math.sin(a) * r * 0.82]
    })
    const d = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z'
    return (
        <g transform={`scale(${size})`}>
            <path d={d} fill={fill} stroke={dark} strokeWidth={3} strokeLinejoin="round" />
            {[
                [98, -44, 11],
                [-102, 30, 9],
                [76, 62, 7],
                [-70, -66, 6],
            ].map(([x, y, r]) => (
                <circle key={`${x}`} cx={x} cy={y} r={r} fill={fill} stroke={dark} strokeWidth={2} />
            ))}
            <ellipse cx={-30} cy={-26} rx={18} ry={10} fill="#FFFFFF" opacity={0.35} transform="rotate(-25 -30 -26)" />
        </g>
    )
}

/** 颜料罐：上面一层颜料，沿罐边流下几道 */
export function PaintPot({ color }: { color: ColorName }) {
    const { fill, dark } = COLOR_HEX[color]
    return (
        <g>
            <path d="M -34 -20 Q 0 -64 34 -20" stroke="#90A4AE" strokeWidth={4} fill="none" />
            <path d="M -36 -18 L -32 40 Q 0 50 32 40 L 36 -18 Z" fill="#CFD8DC" />
            <rect x={-26} y={4} width={52} height={22} rx={4} fill="#FFFFFF" opacity={0.7} />
            <ellipse cx={0} cy={-18} rx={36} ry={10} fill={fill} stroke={dark} strokeWidth={2} />
            <path d="M -26 -14 Q -27 0 -22 4 Q -18 0 -18 -10 M 12 -10 Q 12 10 17 12 Q 21 8 20 -9" fill={fill} stroke={dark} strokeWidth={1.5} />
        </g>
    )
}
