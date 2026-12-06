import { ShapeName, SHAPE_COLORS, fmt, pathOf, shapePath, tracePoints } from './shapesThings'

/**
 * 主题 The Shape Song 的形状和生活里的物品，故事动画（shapesScenes.tsx）和 tools/shapes-cards.tsx 的卡片共用。
 * 物品都对应一种形状：挂钟是圆形，风筝是菱形，三明治是正方形，气球是心形；饼干四种形状各一块。
 * 原点都在物品中间。
 */

/** 带笑脸的形状朋友，单词卡用 */
export function ShapeFriend({ shape, r = 80 }: { shape: ShapeName; r?: number }) {
    const c = SHAPE_COLORS[shape]
    const s = r / 80
    return (
        <g>
            <path d={shapePath(shape, r)} fill={c.fill} stroke={c.dark} strokeWidth={6 * s} strokeLinejoin="round" />
            <g transform={`scale(${s})`}>
                <circle cx={-20} cy={-8} r={7} fill="#2A1A12" />
                <circle cx={20} cy={-8} r={7} fill="#2A1A12" />
                <circle cx={-18} cy={-10} r={2.4} fill="#FFFFFF" />
                <circle cx={22} cy={-10} r={2.4} fill="#FFFFFF" />
                <path d="M-14 12 Q0 26 14 12" stroke="#2A1A12" strokeWidth={5} fill="none" strokeLinecap="round" />
                <ellipse cx={-32} cy={10} rx={8} ry={5} fill="#FFFFFF" opacity={0.35} />
                <ellipse cx={32} cy={10} rx={8} ry={5} fill="#FFFFFF" opacity={0.35} />
            </g>
        </g>
    )
}

/** 圆形挂钟 */
export function WallClock({ r = 50 }: { r?: number }) {
    return (
        <g>
            <circle r={r} fill="#F2994A" />
            <circle r={r * 0.84} fill="#FFFDF6" />
            {Array.from({ length: 12 }, (_, i) => {
                const a = (i / 12) * Math.PI * 2
                const inner = i % 3 === 0 ? 0.6 : 0.68
                return (
                    <line
                        key={i}
                        x1={fmt(Math.sin(a) * r * inner)}
                        y1={fmt(-Math.cos(a) * r * inner)}
                        x2={fmt(Math.sin(a) * r * 0.76)}
                        y2={fmt(-Math.cos(a) * r * 0.76)}
                        stroke="#5A4636"
                        strokeWidth={i % 3 === 0 ? r * 0.07 : r * 0.04}
                        strokeLinecap="round"
                    />
                )
            })}
            <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#2A1A12" strokeWidth={r * 0.07} strokeLinecap="round" />
            <line x1={0} y1={0} x2={r * 0.34} y2={r * 0.12} stroke="#2A1A12" strokeWidth={r * 0.08} strokeLinecap="round" />
            <circle r={r * 0.07} fill="#2A1A12" />
        </g>
    )
}

/** 菱形风筝，带两根骨架和一条蝴蝶结尾巴；tail 为 false 时不画尾巴 */
export function Kite({ r = 60, tail = true }: { r?: number; tail?: boolean }) {
    const w = r * 0.8
    const h = r * 1.15
    return (
        <g>
            {tail && (
                <g>
                    <path d={`M0 ${h} q${-r * 0.3} ${r * 0.4} 0 ${r * 0.8} q${r * 0.3} ${r * 0.4} 0 ${r * 0.8}`} stroke="#5A4636" strokeWidth={3} fill="none" />
                    {[0.5, 1.1].map((k, i) => (
                        <g key={i} transform={`translate(${i ? 0 : -r * 0.18} ${h + r * k})`}>
                            <path d={`M0 0 L${-r * 0.2} ${-r * 0.12} L${-r * 0.2} ${r * 0.12} Z M0 0 L${r * 0.2} ${-r * 0.12} L${r * 0.2} ${r * 0.12} Z`} fill={i ? '#F2C94C' : '#EF5B7B'} />
                        </g>
                    ))}
                </g>
            )}
            <path d={`M0 ${-h} L${w} 0 L0 0 Z`} fill="#B48CE6" />
            <path d={`M${w} 0 L0 ${h} L0 0 Z`} fill="#9B6BD6" />
            <path d={`M0 ${h} L${-w} 0 L0 0 Z`} fill="#B48CE6" />
            <path d={`M${-w} 0 L0 ${-h} L0 0 Z`} fill="#9B6BD6" />
            <path d={`M0 ${-h} L${w} 0 L0 ${h} L${-w} 0 Z`} fill="none" stroke="#6A3FA8" strokeWidth={4} strokeLinejoin="round" />
            <path d={`M0 ${-h} V${h} M${-w} 0 H${w}`} stroke="#6A3FA8" strokeWidth={3} />
        </g>
    )
}

/** 正方形三明治：吐司边、奶酪和生菜，从上面看 */
export function Sandwich({ r = 60 }: { r?: number }) {
    const a = r * 0.88
    return (
        <g>
            <rect x={-a - r * 0.06} y={-a + r * 0.06} width={2 * a + r * 0.12} height={2 * a} rx={r * 0.12} fill="#6FCF97" />
            <rect x={-a} y={-a} width={2 * a} height={2 * a} rx={r * 0.14} fill="#C98B4A" />
            <rect x={-a * 0.84} y={-a * 0.84} width={2 * a * 0.84} height={2 * a * 0.84} rx={r * 0.08} fill="#F7DFA8" />
            <path d={`M${-a * 0.84} ${a * 0.15} L${a * 0.84} ${-a * 0.55} L${a * 0.84} ${a * 0.84} L${-a * 0.84} ${a * 0.84} Z`} fill="#F2C94C" opacity={0.55} />
            {[
                [-0.4, -0.45],
                [0.3, -0.1],
                [-0.2, 0.4],
                [0.5, 0.5],
            ].map(([x, y], i) => (
                <circle key={i} cx={fmt(x * a)} cy={fmt(y * a)} r={r * 0.04} fill="#E2B977" />
            ))}
        </g>
    )
}

/** 盘子，原点在盘子中间 */
export function Plate({ r = 70 }: { r?: number }) {
    return (
        <g>
            <ellipse rx={r} ry={r * 0.32} fill="#FFFFFF" stroke="#D7E3EC" strokeWidth={3} />
            <ellipse rx={r * 0.7} ry={r * 0.21} fill="#F3F8FB" />
        </g>
    )
}

/** 心形气球；string 为气球下方绳子的长度，0 表示不画 */
export function HeartBalloon({ r = 60, string = 0 }: { r?: number; string?: number }) {
    const bottom = r * 1.02
    return (
        <g>
            {string > 0 && <path d={`M0 ${bottom + 8} q${-r * 0.2} ${string / 2} 0 ${string}`} stroke="#8A8A8A" strokeWidth={2.5} fill="none" />}
            <path d={`M0 ${bottom - 2} l-7 11 h14 Z`} fill="#D23E60" />
            <path d={shapePath('heart', r)} fill="#EF5B7B" stroke="#D23E60" strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={-r * 0.45} cy={-r * 0.45} rx={r * 0.14} ry={r * 0.24} transform={`rotate(-30 ${fmt(-r * 0.45)} ${fmt(-r * 0.45)})`} fill="#FFFFFF" opacity={0.5} />
        </g>
    )
}

/** 某种形状的饼干，四种只有形状不同，用来比较形状 */
export function Cookie({ shape, r = 60 }: { shape: ShapeName; r?: number }) {
    const dots = [
        [-0.35, -0.2],
        [0.3, -0.3],
        [0, 0.15],
        [-0.25, 0.45],
        [0.35, 0.35],
    ]
    return (
        <g>
            <path d={shapePath(shape, r)} fill="#D9A15B" stroke="#B57A36" strokeWidth={r * 0.08} strokeLinejoin="round" />
            <path d={shapePath(shape, r * 0.8)} fill="#E8B872" />
            {dots.map(([x, y], i) => (
                <ellipse key={i} cx={fmt(x * r)} cy={fmt(y * r)} rx={r * 0.07} ry={r * 0.05} fill="#7A4A26" />
            ))}
        </g>
    )
}

/**
 * 空中描出的虚线形状，begin 秒起用 dur 秒画完，画完后形状里填上淡色。
 * 不给 begin 时直接画成画完的样子（静态卡片用）。
 */
export function TracedShape({ shape, r, begin, dur = 1.6 }: { shape: ShapeName; r: number; begin?: number; dur?: number }) {
    const c = SHAPE_COLORS[shape]
    const { points, length } = tracePoints(shape, r)
    const d = `M ${points.map(([x, y]) => `${x} ${y}`).join(' L ')}`
    const still = begin === undefined
    return (
        <g>
            <path d={pathOf(points)} fill={c.light} opacity={still ? 0.8 : 0}>
                {!still && <animate attributeName="opacity" to={0.8} begin={`${begin + dur}s`} dur="0.4s" fill="freeze" />}
            </path>
            <path
                d={d}
                stroke={c.fill}
                strokeWidth={10}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                strokeDasharray={`${fmt(length)} ${fmt(length)}`}
                strokeDashoffset={still ? 0 : fmt(length)}
            >
                {!still && <animate attributeName="stroke-dashoffset" from={fmt(length)} to={0} begin={`${begin}s`} dur={`${dur}s`} fill="freeze" />}
            </path>
            <path d={d} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round" fill="none" opacity={still ? 1 : 0}>
                {!still && <animate attributeName="opacity" to={1} begin={`${begin + dur}s`} dur="0.4s" fill="freeze" />}
            </path>
        </g>
    )
}
