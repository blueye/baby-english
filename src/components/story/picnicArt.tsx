import Bear from './Bear'
import { Bed, Blanket } from './socialScenes'

/**
 * 野餐主题（Picnic Unit 1，早上起床到出门野餐）的道具和布景，
 * 故事动画（picnicScenes.tsx）和单词卡（tools/picnic-cards.tsx）共用。
 */

const FONT = 'Nunito, Arial, sans-serif'

/** 床上的小熊，原点在床底中间的地面上；awake 时睁眼伸懒腰，否则闭眼睡觉 */
export function BearInBed({ awake, stretch = true }: { awake: boolean; stretch?: boolean }) {
    const arm = awake && stretch ? { values: [150, 168, 150], dur: 1.2 } : undefined
    return (
        <g>
            <Bed />
            <g transform="translate(-46 -60) scale(0.82)">
                {awake ? (
                    <Bear sitting eyes="open" mouth="big" armL={150} armR={150} armLMotion={arm} armRMotion={arm} />
                ) : (
                    <Bear sitting eyes="happy" mouth="smile" />
                )}
            </g>
            <Blanket />
        </g>
    )
}

/** 一串慢慢飘起来的 Z，(x, y) 为第一个 Z 的位置 */
export function Snore({ x, y }: { x: number; y: number }) {
    return (
        <g fontFamily={FONT} fontWeight="bold" fill="#7C8FC9">
            {[0, 1, 2].map((i) => (
                <text key={i} x={x + i * 22} y={y - i * 26} fontSize={26 + i * 8} opacity={0}>
                    Z
                    <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
                </text>
            ))}
        </g>
    )
}

/** 日出：天边半个太阳，光芒慢慢张开；用于 morning 单词卡 */
export function Sunrise() {
    const rays = Array.from({ length: 7 }, (_, i) => {
        const a = Math.PI + (i + 1) * (Math.PI / 8)
        const p = (d: number) => `${(200 + Math.cos(a) * d).toFixed(1)} ${(205 + Math.sin(a) * d).toFixed(1)}`
        return `M${p(78)} L${p(110)}`
    }).join(' ')
    return (
        <g>
            <rect width={400} height={300} fill="#FFE7B8" />
            <rect width={400} height={130} fill="#FFD9A0" />
            <circle cx={200} cy={205} r={62} fill="#FFC23D" />
            <path d={rays} stroke="#F6A623" strokeWidth={9} strokeLinecap="round" />
            <path d="M0 210 Q100 170 200 205 Q300 240 400 195 V300 H0 Z" fill="#9BD37F" />
            <path d="M0 250 Q160 215 280 250 Q350 270 400 245 V300 H0 Z" fill="#7CC065" />
            <path d="M88 86 q10 -10 20 0 q10 -10 20 0 M286 112 q8 -8 16 0 q8 -8 16 0" stroke="#7A5A3A" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
    )
}

/** 洗手台，原点在柜子底部中间的地面上，台面高 110；水龙头在左边 */
export function Sink() {
    return (
        <g strokeLinejoin="round">
            <rect x={-95} y={-96} width={190} height={96} rx={8} fill="#D9EEF7" stroke="#8DB6CC" strokeWidth={4} />
            <path d="M-4 -86 V-10 M4 -86 V-10" stroke="#8DB6CC" strokeWidth={3} />
            <circle cx={-16} cy={-48} r={5} fill="#8DB6CC" />
            <circle cx={16} cy={-48} r={5} fill="#8DB6CC" />
            <rect x={-108} y={-116} width={216} height={22} rx={10} fill="#FFFFFF" stroke="#8DB6CC" strokeWidth={4} />
            <ellipse cx={8} cy={-112} rx={58} ry={8} fill="#BFE3F2" />
            <path d="M-78 -116 V-146 Q-78 -158 -64 -158 H-44 V-146 H-62 V-116" fill="#B9C7D2" stroke="#7E92A1" strokeWidth={3} />
        </g>
    )
}

/** 洗脸时溅起的水珠和泡泡，原点在小熊脸的中心；在 begin 时开始 */
export function Splash({ begin }: { begin: number }) {
    const drops: Array<[number, number, number]> = [
        [-62, -10, -0.2],
        [62, -16, 0.1],
        [-48, 34, 0.3],
        [52, 30, 0.45],
        [0, -62, 0.6],
    ]
    return (
        <g>
            {drops.map(([dx, dy, delay], i) => (
                <path key={i} d={`M${dx} ${dy - 12} Q${dx + 8} ${dy} ${dx} ${dy + 6} Q${dx - 8} ${dy} ${dx} ${dy - 12} Z`} fill="#5BB8E8" opacity={0}>
                    <animate attributeName="opacity" values="0;1;0" dur="0.9s" begin={`${begin + delay + 0.2}s`} repeatCount="indefinite" />
                </path>
            ))}
            {[
                [-30, -50, 10],
                [34, -58, 8],
                [6, -80, 12],
            ].map(([bx, by, r], i) => (
                <circle key={i} cx={bx} cy={by} r={r} fill="#FFFFFF" fillOpacity={0.7} stroke="#9CD3EE" strokeWidth={2} opacity={0}>
                    <set attributeName="opacity" to="1" begin={`${begin}s`} fill="freeze" />
                    <animateTransform attributeName="transform" type="translate" values="0 0;0 -40" dur="1.6s" begin={`${begin + i * 0.4}s`} repeatCount="indefinite" />
                </circle>
            ))}
        </g>
    )
}

/** 一杯牛奶，原点在杯底中间 */
export function MilkGlass({ level = 1 }: { level?: number }) {
    const top = -10 - 40 * level
    const half = 14 + (4 * -top) / 60
    return (
        <g strokeLinejoin="round">
            <path d="M-18 -62 L-14 0 H14 L18 -62 Z" fill="#D3E9F4" />
            {level > 0 && <path d={`M${-half} ${top} L-14 0 H14 L${half} ${top} Z`} fill="#FFFFFF" />}
            {level > 0 && <ellipse cx={0} cy={top} rx={half} ry={3} fill="#EEF3F6" />}
            <path d="M-18 -62 L-14 0 H14 L18 -62" fill="none" stroke="#8DB6CC" strokeWidth={3} />
            <path d="M-10 -52 L-8 -14" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
        </g>
    )
}

/** 牙刷和挤好的牙膏，原点在中间 */
export function Toothbrush() {
    return (
        <g strokeLinejoin="round" strokeLinecap="round">
            <g transform="rotate(-24)">
                <rect x={-96} y={-9} width={140} height={18} rx={9} fill="#4FB3E8" stroke="#2C86B8" strokeWidth={3} />
                <rect x={30} y={-36} width={58} height={28} rx={5} fill="#FFFFFF" stroke="#9BB3C2" strokeWidth={3} />
                <path d="M38 -36 V-12 M48 -36 V-12 M58 -36 V-12 M68 -36 V-12 M78 -36 V-12" stroke="#C8D6DE" strokeWidth={3} />
                <rect x={30} y={-10} width={60} height={14} rx={7} fill="#4FB3E8" stroke="#2C86B8" strokeWidth={3} />
                <path d="M34 -40 Q42 -58 56 -46 Q68 -60 80 -44 Q86 -38 84 -36 H34 Z" fill="#FFFFFF" stroke="#7FCB8F" strokeWidth={3} />
                <path d="M44 -44 Q56 -50 70 -44" stroke="#7FCB8F" strokeWidth={4} fill="none" />
            </g>
        </g>
    )
}

/** 一碗麦片和勺子，原点在碗底中间 */
export function BreakfastBowl() {
    return (
        <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M58 -64 L104 -122" stroke="#B9C7D2" strokeWidth={9} />
            <ellipse cx={0} cy={-64} rx={90} ry={20} fill="#FFFFFF" />
            {[
                [-50, -66],
                [-22, -72],
                [6, -66],
                [34, -71],
                [-34, -60],
                [20, -58],
                [52, -62],
            ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={9} fill={i % 2 ? '#E9A748' : '#D98C34'} />
            ))}
            <path d="M-90 -64 Q-86 0 0 0 Q86 0 90 -64 Q0 -40 -90 -64 Z" fill="#F28B82" stroke="#C9605A" strokeWidth={4} />
            <path d="M-58 -34 Q0 -18 58 -34" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />
        </g>
    )
}

/** 野餐篮，原点在篮底中间，高约 70 */
export function PicnicBasket() {
    return (
        <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M-46 -62 Q0 -128 46 -62" fill="none" stroke="#9C6A35" strokeWidth={9} />
            <path d="M-34 -72 L-10 -60 L-30 -48 Z M30 -74 L8 -60 L30 -48 Z" fill="#E4574B" />
            <path d="M-66 -62 H66 L54 0 H-54 Z" fill="#D9A15B" stroke="#9C6A35" strokeWidth={4} />
            <path d="M-62 -42 H62 M-58 -22 H58 M-30 -62 L-26 0 M0 -62 V0 M30 -62 L26 0" stroke="#B57E3E" strokeWidth={3} />
        </g>
    )
}

/** 红白格子野餐布，原点在中间，平铺在地上 */
export function PicnicBlanket() {
    const stripes = [-120, -72, -24, 24, 72, 120]
    return (
        <g>
            <path d="M-150 -38 H150 L190 38 H-190 Z" fill="#FFFFFF" />
            <clipPath id="picnic-blanket">
                <path d="M-150 -38 H150 L190 38 H-190 Z" />
            </clipPath>
            <g clipPath="url(#picnic-blanket)" fill="#E4574B" opacity={0.55}>
                {stripes.map((x) => (
                    <path key={x} d={`M${x - 14} -38 H${x + 14} L${x * 1.27 + 18} 38 H${x * 1.27 - 18} Z`} />
                ))}
                <rect x={-200} y={-24} width={400} height={18} />
                <rect x={-200} y={12} width={400} height={18} />
            </g>
            <path d="M-150 -38 H150 L190 38 H-190 Z" fill="none" stroke="#C9473D" strokeWidth={4} strokeLinejoin="round" />
        </g>
    )
}
