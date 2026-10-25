import Bear from './Bear'
import { CountObject } from './countingObjects'
import { BEAT, COUNT_START, CountKind, STORY_THINGS, countAt, totalAt } from './countingThings'
import { Bob, PopIn, Scene } from './sceneKit'

/**
 * 数数故事 "Count with Little Bear" 的 10 幕动画：第 n 幕数 n 个东西（STORY_THINGS）。
 * 小熊站在左边，一拍数一个：读到几，第几个东西就弹出来并标上数字；
 * 数完后东西一起跳一下，小熊头顶弹出总数，对应 "Three balloons!"。
 */

const FONT = 'Nunito, Arial, sans-serif'

/** 每种东西摆放的中心高度：天上的东西在上面，地上的在草地上 */
const ROW_Y: Record<CountKind, number> = {
    sun: 170,
    bird: 186,
    balloon: 175,
    flower: 345,
    fish: 362,
    apple: 352,
    star: 160,
    butterfly: 175,
    duck: 352,
    cookie: 362,
}
const FLOATING: CountKind[] = ['balloon', 'butterfly', 'star']
const CENTER_X = 535
const GAP_X = 86
const GAP_Y = 92

/** 5 个以内排一行，再多排两行，上面一行多一个 */
function slots(n: number, kind: CountKind): Array<[number, number]> {
    const rows = n <= 5 ? [n] : [Math.ceil(n / 2), Math.floor(n / 2)]
    const cy = ROW_Y[kind]
    const rowYs = rows.length === 1 ? [cy] : [cy - GAP_Y / 2, cy + GAP_Y / 2]
    return rows.flatMap((count, row) =>
        Array.from({ length: count }, (_, i): [number, number] => [CENTER_X + (i - (count - 1) / 2) * GAP_X, rowYs[row]])
    )
}

function Garden({ night }: { night: boolean }) {
    return (
        <g>
            <rect width={800} height={450} fill={night ? '#2C3E70' : '#BFE6FF'} />
            {night ? (
                <path d="M 728 46 A 30 30 0 1 0 760 96 A 24 24 0 1 1 728 46 Z" fill="#FFF3B0" />
            ) : (
                <g fill="#FFFFFF">
                    <ellipse cx={120} cy={70} rx={44} ry={15} />
                    <ellipse cx={148} cy={58} rx={28} ry={15} />
                    <ellipse cx={690} cy={52} rx={38} ry={13} />
                </g>
            )}
            <ellipse cx={160} cy={350} rx={330} ry={96} fill={night ? '#3D6B4A' : '#A8DC8E'} />
            <ellipse cx={650} cy={356} rx={340} ry={104} fill={night ? '#35603F' : '#9BD382'} />
            <rect y={330} width={800} height={120} fill={night ? '#4C7F55' : '#8BD17C'} />
        </g>
    )
}

/** 衬在东西下面的布景：鱼和鸭子的池塘、苹果和饼干的野餐布、小鸟站的树枝 */
function Ground({ kind, spots }: { kind: CountKind; spots: Array<[number, number]> }) {
    if (kind === 'fish' || kind === 'duck') {
        return <ellipse cx={CENTER_X} cy={370} rx={262} ry={kind === 'fish' ? 76 : 64} fill="#7CC7F2" />
    }
    if (kind === 'apple' || kind === 'cookie') {
        return <rect x={CENTER_X - 250} y={300} width={500} height={130} rx={18} fill="#F7B6B6" stroke="#EF8E8E" strokeWidth={4} strokeDasharray="14 10" />
    }
    if (kind === 'bird') {
        const rowYs = [...new Set(spots.map(([, y]) => y))]
        return (
            <g stroke="#8B5E3C" strokeWidth={9} strokeLinecap="round">
                {rowYs.map((y) => (
                    <line key={y} x1={CENTER_X - 250} y1={y + 42} x2={CENTER_X + 250} y2={y + 42} />
                ))}
            </g>
        )
    }
    return null
}

function NumberBadge({ value, size }: { value: number; size: number }) {
    return (
        <g>
            <circle r={size} fill="#F2994A" stroke="#FFFFFF" strokeWidth={size * 0.12} />
            <text y={size * 0.36} textAnchor="middle" fontSize={size} fontWeight="bold" fill="#FFFFFF" fontFamily={FONT}>
                {value}
            </text>
        </g>
    )
}

function CountingScene({ n }: { n: number }) {
    const { kind } = STORY_THINGS[n - 1]
    const spots = slots(n, kind)
    const total = totalAt(n)
    const scale = kind === 'sun' ? 1.6 : 1

    return (
        <Scene>
            <Garden night={kind === 'star'} />
            <Ground kind={kind} spots={spots} />
            {spots.map(([x, y], i) => {
                const begin = countAt(i + 1) - 0.1
                const object = <CountObject kind={kind} variant={i} />
                return (
                    <g key={i}>
                        <PopIn x={x} y={y} begin={begin}>
                            <Bob dy={16} dur={0.45} begin={total} repeat={2} bounce>
                                <g transform={`scale(${scale})`}>
                                    {FLOATING.includes(kind) ? (
                                        <Bob dy={5} dur={1.6}>
                                            {object}
                                        </Bob>
                                    ) : (
                                        object
                                    )}
                                </g>
                            </Bob>
                        </PopIn>
                        <PopIn x={x + 30 * scale} y={y + 32 * scale} begin={begin + 0.1}>
                            <NumberBadge value={i + 1} size={13} />
                        </PopIn>
                    </g>
                )
            })}
            <g transform="translate(160 392) scale(0.9)">
                <Bear
                    mouth="open"
                    eyes={kind === 'star' ? 'happy' : 'open'}
                    armR={70}
                    armRMotion={{ values: [70, 48, 70], dur: BEAT, begin: COUNT_START - 0.15, repeat: n }}
                />
            </g>
            <PopIn x={255} y={120} begin={total}>
                <NumberBadge value={n} size={42} />
            </PopIn>
        </Scene>
    )
}

export const OneScene = () => <CountingScene n={1} />
export const TwoScene = () => <CountingScene n={2} />
export const ThreeScene = () => <CountingScene n={3} />
export const FourScene = () => <CountingScene n={4} />
export const FiveScene = () => <CountingScene n={5} />
export const SixScene = () => <CountingScene n={6} />
export const SevenScene = () => <CountingScene n={7} />
export const EightScene = () => <CountingScene n={8} />
export const NineScene = () => <CountingScene n={9} />
export const TenScene = () => <CountingScene n={10} />
