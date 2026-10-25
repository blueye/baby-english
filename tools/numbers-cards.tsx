/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { CountObject } from '../src/components/story/countingObjects'
import { CountKind, KIND_VARIANTS, NUMBER_WORDS, TRAIN_ROUNDS } from '../src/components/story/countingThings'

/**
 * 数字主题的图片，由 tools/generate_numbers_images.cjs 渲染到 public/images/numbers/：
 * - {one..ten}.svg       数字卡：只有数字，不带圆点
 * - count-{n}.svg        数量卡：n 个苹果，"有几个"和"数字配对"用；全部用同一种东西，只能靠数
 * - obj-{kind}-{i}.svg   "数一数"关卡里单个可点的东西
 * - train-{a}-{k}.svg    数字火车：从 a 开始的四节车厢，第 k 节是问号
 */

const FONT = "'Arial Rounded MT Bold', Nunito, 'Arial Black', Arial, sans-serif"

/** [数字颜色, 衬底颜色] */
const NUMBER_COLORS: Array<[string, string]> = [
    ['#EB5757', '#FDE2E2'],
    ['#F2994A', '#FDEBD8'],
    ['#D99A00', '#FFF4CC'],
    ['#27AE60', '#DFF5E6'],
    ['#2D9CDB', '#DDF0FB'],
    ['#9B51E0', '#EFE2FB'],
    ['#E0457B', '#FCE1EB'],
    ['#00A3A3', '#D5F3F3'],
    ['#FF7043', '#FFE5DC'],
    ['#5C6BC0', '#E3E6F7'],
]

function Svg({ width = 400, height = 300, children }: { width?: number; height?: number; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} width={width} height={height}>
            {children}
        </svg>
    )
}

function NumberCard({ n }: { n: number }) {
    const [color, bg] = NUMBER_COLORS[n - 1]
    return (
        <Svg>
            <rect width={400} height={300} fill="#FFFFFF" />
            <circle cx={200} cy={150} r={118} fill={bg} stroke={color} strokeWidth={8} />
            <text x={200} y={214} textAnchor="middle" fontSize={n === 10 ? 160 : 182} fontWeight={900} fill={color} fontFamily={FONT}>
                {n}
            </text>
        </Svg>
    )
}

/** 5 个以内排一行，再多排两行，上面一行多一个 */
function gridSpots(n: number, cx: number, cy: number, gapX: number, gapY: number): Array<[number, number]> {
    const rows = n <= 5 ? [n] : [Math.ceil(n / 2), Math.floor(n / 2)]
    const rowYs = rows.length === 1 ? [cy] : [cy - gapY / 2, cy + gapY / 2]
    return rows.flatMap((count, row) =>
        Array.from({ length: count }, (_, i): [number, number] => [cx + (i - (count - 1) / 2) * gapX, rowYs[row]])
    )
}

function CountCard({ n }: { n: number }) {
    return (
        <Svg>
            <rect width={400} height={300} fill="#FFFFFF" />
            <rect x={16} y={16} width={368} height={268} rx={30} fill="#FFF6E8" />
            {/* 苹果之间留出空隙，孩子能一个一个点着数 */}
            {gridSpots(n, 200, 154, 74, 100).map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y}) scale(0.8)`}>
                    <CountObject kind="apple" />
                </g>
            ))}
        </Svg>
    )
}

function ObjectCard({ kind, variant }: { kind: CountKind; variant: number }) {
    return (
        <Svg width={200} height={200}>
            <g transform={`translate(100 ${kind === 'balloon' ? 92 : 100}) scale(${kind === 'sun' ? 1.5 : 1.7})`}>
                <CountObject kind={kind} variant={variant} />
            </g>
        </Svg>
    )
}

function Wheels({ x, width }: { x: number; width: number }) {
    return (
        <g fill="#4A4A5A">
            <circle cx={x + 14} cy={232} r={11} />
            <circle cx={x + width - 14} cy={232} r={11} />
            <circle cx={x + 14} cy={232} r={4} fill="#CFCFD8" />
            <circle cx={x + width - 14} cy={232} r={4} fill="#CFCFD8" />
        </g>
    )
}

/** 火车头在左边，后面四节车厢；问号车厢画成虚线框 */
function TrainCard({ start, missing }: { start: number; missing: number }) {
    const carW = 68
    const carX = (i: number) => 92 + i * (carW + 8)
    return (
        <Svg>
            <rect width={400} height={300} fill="#FFFFFF" />
            <rect x={0} y={244} width={400} height={8} fill="#B0835A" />
            {Array.from({ length: 20 }, (_, i) => (
                <rect key={i} x={6 + i * 20} y={250} width={10} height={8} fill="#8B5E3C" />
            ))}
            {/* 火车头 */}
            <circle cx={36} cy={92} r={10} fill="#E0E0E8" />
            <circle cx={50} cy={74} r={14} fill="#E0E0E8" />
            <rect x={26} y={104} width={20} height={44} fill="#4A4A5A" />
            <rect x={8} y={146} width={80} height={76} rx={10} fill="#EB5757" />
            <rect x={50} y={118} width={38} height={46} rx={6} fill="#C0392B" />
            <rect x={58} y={126} width={22} height={18} rx={3} fill="#BFE6FF" />
            <Wheels x={8} width={80} />
            <rect x={86} y={196} width={10} height={6} fill="#4A4A5A" />
            {Array.from({ length: 4 }, (_, i) => {
                const n = start + i
                const x = carX(i)
                const [color] = NUMBER_COLORS[(n - 1) % NUMBER_COLORS.length]
                if (i === missing) {
                    return (
                        <g key={i}>
                            <rect x={x} y={140} width={carW} height={82} rx={10} fill="#FFFFFF" stroke="#9AA5B1" strokeWidth={4} strokeDasharray="10 7" />
                            <text x={x + carW / 2} y={202} textAnchor="middle" fontSize={56} fontWeight={900} fill="#9AA5B1" fontFamily={FONT}>
                                ?
                            </text>
                            <Wheels x={x} width={carW} />
                        </g>
                    )
                }
                return (
                    <g key={i}>
                        <rect x={x} y={140} width={carW} height={82} rx={10} fill={color} />
                        <circle cx={x + carW / 2} cy={181} r={27} fill="#FFFFFF" />
                        <text x={x + carW / 2} y={199} textAnchor="middle" fontSize={n === 10 ? 34 : 46} fontWeight={900} fill={color} fontFamily={FONT}>
                            {n}
                        </text>
                        <Wheels x={x} width={carW} />
                    </g>
                )
            })}
        </Svg>
    )
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {}
    NUMBER_WORDS.forEach((word, i) => {
        cards[word] = <NumberCard n={i + 1} />
        cards[`count-${i + 1}`] = <CountCard n={i + 1} />
    })
    for (const [kind, variants] of Object.entries(KIND_VARIANTS) as Array<[CountKind, number]>) {
        for (let v = 0; v < variants; v++) {
            cards[`obj-${kind}-${v}`] = <ObjectCard kind={kind} variant={v} />
        }
    }
    for (const [start, missing] of TRAIN_ROUNDS) {
        cards[`train-${start}-${missing}`] = <TrainCard start={start} missing={missing} />
    }
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
