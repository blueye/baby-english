import Bear, { BearEyes, BearMouth } from './Bear'
import { FishBowl } from './houseRooms'
import { Dog, Fish } from './Pets'

/**
 * 玩水主题的道具和布景：游泳池、游泳圈、水花、水波、鱼缸架、想着小鱼的气泡。
 * 布景按 800 x 450 的场景画，池边站人的地面在 y = 400；道具的原点见各自的注释。
 *
 * 人在水里时，水面以下的部分用一块和池水同色的水面盖住，所以池水只能是纯色；
 * 游泳圈和水波分成后半圈和前半圈，分别画在小熊身后和水面前面。
 */

export const WATER = '#4FC3F7'
const WATER_LIGHT = '#B3E5FC'
const SKY = '#CDEBFF'

function Sky() {
    return (
        <g>
            <rect width={800} height={450} fill={SKY} />
            <circle cx={720} cy={70} r={34} fill="#FFD84D" />
            <ellipse cx={130} cy={62} rx={44} ry={15} fill="#FFFFFF" />
            <ellipse cx={160} cy={52} rx={26} ry={13} fill="#FFFFFF" />
            <ellipse cx={520} cy={84} rx={52} ry={16} fill="#FFFFFF" />
        </g>
    )
}

/** 池边的一排灌木，下沿在 y = 250 */
function Hedge() {
    return (
        <g>
            <rect y={212} width={800} height={38} fill="#66BB6A" />
            {Array.from({ length: 17 }, (_, i) => (
                <circle key={i} cx={i * 50} cy={214} r={28} fill={i % 2 ? '#5DAE60' : '#66BB6A'} />
            ))}
        </g>
    )
}

/** 池边的地砖，从 top 铺到底 */
function Deck({ top }: { top: number }) {
    const rows = Array.from({ length: Math.ceil((450 - top) / 40) }, (_, i) => top + (i + 1) * 40)
    return (
        <g>
            <rect y={top} width={800} height={450 - top} fill="#F5E6C8" />
            <path d={rows.map((y) => `M0 ${y} H800`).join(' ')} stroke="#E6D3AD" strokeWidth={2.5} />
            <path d={Array.from({ length: 10 }, (_, i) => `M${i * 80 + 40} ${top} V450`).join(' ')} stroke="#E6D3AD" strokeWidth={2.5} />
        </g>
    )
}

/** 分道线：一串红白相间的浮球，从 x0 拉到 x1 */
function LaneRope({ x0, x1, y }: { x0: number; x1: number; y: number }) {
    const count = Math.floor((x1 - x0) / 22)
    return (
        <g>
            <path d={`M${x0} ${y} H${x1}`} stroke="#90A4AE" strokeWidth={3} />
            {Array.from({ length: count }, (_, i) => (
                <ellipse key={i} cx={x0 + 11 + i * 22} cy={y} rx={10} ry={7} fill={i % 3 === 2 ? '#FFFFFF' : '#EF5350'} />
            ))}
        </g>
    )
}

/** 浅色的水纹，(x, y) 为中心 */
function Wave({ x, y, w = 60 }: { x: number; y: number; w?: number }) {
    const q = w / 4
    return <path d={`M${x - w / 2} ${y} q${q} -8 ${2 * q} 0 t${2 * q} 0`} stroke={WATER_LIGHT} strokeWidth={4} strokeLinecap="round" fill="none" />
}

/** 扶梯，原点在池边，两根扶手弯过池沿伸进水里 */
function Ladder() {
    return (
        <g stroke="#B0BEC5" strokeWidth={7} strokeLinecap="round" fill="none">
            {[0, 34].map((dx) => (
                <path key={dx} d={`M${dx - 14} 0 V-26 Q${dx - 14} -44 ${dx + 2} -44 Q${dx + 16} -44 ${dx + 16} -26 V60`} />
            ))}
            <path d="M16 22 H50 M16 46 H50" opacity={0.6} />
        </g>
    )
}

/** 一只游泳圈，原点在中心，横放时 rx 72、ry 18；half 只画后半圈或前半圈 */
export function SwimRing({ half }: { half?: 'back' | 'front' }) {
    const [rx, ry] = [72, 18]
    const arc = half === 'front' ? `M${rx} 0 A${rx} ${ry} 0 0 1 ${-rx} 0` : `M${-rx} 0 A${rx} ${ry} 0 0 1 ${rx} 0`
    const d = half ? arc : `M${-rx} 0 A${rx} ${ry} 0 1 1 ${rx} 0 A${rx} ${ry} 0 1 1 ${-rx} 0`
    return (
        <g>
            <path d={d} stroke="#EF5350" strokeWidth={20} fill="none" strokeLinecap={half ? 'round' : 'butt'} />
            <path d={d} stroke="#FFFFFF" strokeWidth={20} fill="none" strokeDasharray="18 30" />
        </g>
    )
}

/** 浮在水面上的游泳圈，平放，原点在中心 */
function FloatingRing() {
    return (
        <g>
            <ellipse cx={0} cy={4} rx={50} ry={14} fill="#29B6F6" />
            <g transform="scale(0.7)">
                <SwimRing />
            </g>
        </g>
    )
}

/** 晒太阳的条纹遮阳伞，原点在伞杆底部 */
function Umbrella() {
    return (
        <g>
            <rect x={-4} y={-150} width={8} height={150} rx={3} fill="#8D6E63" />
            <path d="M-80 -130 Q0 -200 80 -130 Z" fill="#FFCA28" />
            <path d="M-80 -130 Q-40 -186 0 -170 Q-26 -150 -27 -130 Z M27 -130 Q26 -150 0 -170 Q40 -186 80 -130 Z" fill="#EF5350" />
        </g>
    )
}

/**
 * 从池边看过去的露天游泳池：灌木、地砖，右边是一大片池水，有扶梯和分道线。
 * 人站在左边的池边上（x < 300），脚踩 y = 400。
 */
export function PoolSide() {
    return (
        <g>
            <Sky />
            <Hedge />
            <Deck top={250} />
            <g transform="translate(720 286)">
                <Umbrella />
            </g>
            <rect x={300} y={296} width={560} height={200} rx={26} fill={WATER} stroke="#FFFFFF" strokeWidth={12} />
            <Wave x={470} y={334} />
            <Wave x={700} y={340} w={70} />
            <Wave x={560} y={420} w={70} />
            <LaneRope x0={306} x1={800} y={378} />
            <g transform="translate(640 330)">
                <FloatingRing />
            </g>
            <g transform="translate(354 296)">
                <Ladder />
            </g>
        </g>
    )
}

/** 站在水里看的游泳池：远处的池沿和灌木，池水从 y = 290 铺到底 */
export function InPool() {
    return (
        <g>
            <Sky />
            <Hedge />
            <Deck top={250} />
            <rect y={280} width={800} height={12} fill="#FFFFFF" />
            <rect y={290} width={800} height={160} fill={WATER} />
            <LaneRope x0={0} x1={800} y={312} />
            <Wave x={110} y={350} />
            <Wave x={690} y={345} w={70} />
            <Wave x={150} y={425} w={70} />
            <Wave x={640} y={430} />
            <g transform="translate(720 290)">
                <Ladder />
            </g>
        </g>
    )
}

/** 一圈向外扩开、慢慢变淡的水波，原点在中心；half 同 SwimRing */
export function Ripple({ half, begin = 0 }: { half: 'back' | 'front'; begin?: number }) {
    const [rx, ry] = [80, 14]
    const d = half === 'front' ? `M${rx} 0 A${rx} ${ry} 0 0 1 ${-rx} 0` : `M${-rx} 0 A${rx} ${ry} 0 0 1 ${rx} 0`
    return (
        <g opacity={0}>
            <animateTransform attributeName="transform" type="scale" values="1;1.7" dur="1.6s" begin={`${begin}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.9;0" dur="1.6s" begin={`${begin}s`} repeatCount="indefinite" />
            <path d={d} stroke="#FFFFFF" strokeWidth={4} fill="none" vectorEffect="non-scaling-stroke" />
        </g>
    )
}

/** 水花：几滴水从原点溅起再落下，从 begin 起每 every 秒一次；every 缺省时画成溅在半空的静态水滴 */
export function Splash({ begin = 0, every }: { begin?: number; every?: number }) {
    const drops: Array<[number, number, number]> = [
        [-70, -70, 9],
        [-40, -100, 7],
        [44, -96, 8],
        [76, -64, 9],
        [10, -116, 6],
    ]
    // 0.4 秒升到最高，0.8 秒落回水面，剩下的时间不显示；every 要大于 0.8
    const keyTimes = every ? `0;${(0.4 / every).toFixed(3)};${(0.8 / every).toFixed(3)};1` : undefined
    return (
        <g>
            {drops.map(([dx, dy, r]) =>
                every ? (
                    <g key={dx} opacity={0}>
                        <animateTransform attributeName="transform" type="translate" values={`0 0;${dx * 0.6} ${dy};${dx} ${dy * 0.3};${dx} ${dy * 0.3}`} keyTimes={keyTimes} dur={`${every}s`} begin={`${begin}s`} repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;1;0;0" keyTimes={keyTimes} dur={`${every}s`} begin={`${begin}s`} repeatCount="indefinite" />
                        <circle r={r} fill={WATER_LIGHT} stroke="#FFFFFF" strokeWidth={2} />
                    </g>
                ) : (
                    <circle key={dx} cx={dx * 0.6} cy={dy} r={r} fill={WATER_LIGHT} stroke="#FFFFFF" strokeWidth={2} />
                ),
            )}
        </g>
    )
}

/** 小熊两只手边各溅起一团水花，原点同 SwimmingBear；参数同 Splash */
export function Splashes({ begin = 0, every }: { begin?: number; every?: number }) {
    return (
        <g>
            {[-95, 95].map((x, i) => (
                <g key={x} transform={`translate(${x} 0) scale(0.65)`}>
                    <Splash begin={begin + i * (every ?? 0) / 2} every={every} />
                </g>
            ))}
        </g>
    )
}

/** 盖住水下身体的一块水面，和池水同色，上沿是水波；原点在水面中间 */
export function WaterCover() {
    return <path d="M-150 0 q18 -7 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t42 0 V240 H-150 Z" fill={WATER} />
}

/**
 * 套着游泳圈在水里的小熊，原点在水面上小熊的正中，胸口以下在水里。
 * paddle 为真时两只手轮流划水，手放下时就没进水里。
 */
export function SwimmingBear({ eyes = 'happy', mouth = 'big', paddle = true, armL = 130, armR = 130, ripple = true }: { eyes?: BearEyes; mouth?: BearMouth; paddle?: boolean; armL?: number; armR?: number; ripple?: boolean }) {
    const stroke = (begin: number) => ({ values: [40, 150, 40], dur: 1.2, begin })
    return (
        <g>
            {ripple && <Ripple half="back" />}
            <SwimRing half="back" />
            <g transform="translate(0 100)">
                <Bear eyes={eyes} mouth={mouth} armL={paddle ? 40 : armL} armR={paddle ? 40 : armR} {...(paddle ? { armLMotion: stroke(0), armRMotion: stroke(0.6) } : {})} />
            </g>
            <WaterCover />
            {ripple && <Ripple half="front" />}
            <SwimRing half="front" />
        </g>
    )
}

/** 鱼缸放在小木柜上，原点在柜子底部中间，鱼缸顶在 y 约 -300 */
export function FishBowlStand() {
    return (
        <g>
            <rect x={-70} y={-116} width={140} height={116} rx={6} fill="#C68B59" />
            <rect x={-78} y={-124} width={156} height={14} rx={5} fill="#A0703F" />
            <path d="M-56 -60 H56" stroke="#A0703F" strokeWidth={3} />
            <circle cx={0} cy={-88} r={5} fill="#8D6E63" />
            <circle cx={0} cy={-32} r={5} fill="#8D6E63" />
            <g transform="translate(0 -124) scale(1.7)">
                <FishBowl swim />
            </g>
        </g>
    )
}

const CLOUD_BUMPS = [
    [-58, -30, 30],
    [0, -46, 34],
    [56, -30, 30],
    [-62, 24, 28],
    [60, 24, 28],
]

/** 想着小鱼的云朵气泡，原点在云朵中心；小圆点向左下方连到 tip */
export function FishThought({ tip }: { tip: [number, number] }) {
    const dots = [0.35, 0.62, 0.85].map((t) => [tip[0] * t, tip[1] * t, 12 - t * 8])
    return (
        <g>
            {dots.map(([x, y, r]) => (
                <circle key={x} cx={x} cy={y} r={r} fill="#FFFFFF" stroke="#9DB4C0" strokeWidth={3} />
            ))}
            {/* 先画带描边的再盖一遍不带描边的，只留下外轮廓 */}
            {[{ stroke: '#9DB4C0', strokeWidth: 6 }, {}].map((outline, i) => (
                <g key={i} fill="#FFFFFF" {...outline}>
                    <ellipse cx={0} cy={0} rx={92} ry={56} />
                    {CLOUD_BUMPS.map(([x, y, r]) => (
                        <circle key={`${x}${y}`} cx={x} cy={y} r={r} />
                    ))}
                </g>
            ))}
            <ellipse cx={0} cy={0} rx={84} ry={50} fill={WATER_LIGHT} />
            <g transform="translate(0 28)">
                <animateTransform attributeName="transform" type="translate" values="0 28;16 22;0 28" dur="1.6s" repeatCount="indefinite" />
                <g transform="scale(0.85)">
                    <Fish />
                </g>
            </g>
        </g>
    )
}

export function RainCloud({ animate = false }: { animate?: boolean }) {
    return (
        <g>
            <path d="M-55 12 C-82 12 -83 -19 -57 -24 C-55 -44 -36 -53 -21 -45 C-4 -72 32 -64 42 -36 C57 -38 65 -31 68 -21 C88 -13 85 12 64 12 Z"
                fill="#EAF2F9" stroke="#839EB2" strokeWidth={4} strokeLinejoin="round" />
            <path d="M-56 1 H63" stroke="#CDDDE9" strokeWidth={5} strokeLinecap="round" />
            <g stroke="#3488BB" strokeWidth={6} strokeLinecap="round">
                <path d="M-42 27 l-8 15 M-6 27 l-8 15 M30 27 l-8 15 M64 27 l-8 15 M-27 52 l-7 13 M9 52 l-7 13 M44 52 l-7 13" />
                {animate && (
                    <>
                        <animateTransform attributeName="transform" type="translate" values="0 -3;-8 14" dur="0.72s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.95;0.95;0.35" dur="0.72s" repeatCount="indefinite" />
                    </>
                )}
            </g>
        </g>
    )
}

export function RainUmbrella({ color = 'yellow' }: { color?: 'yellow' | 'blue' }) {
    const canopy = color === 'yellow' ? '#FFD84D' : '#72C8F0'
    const trim = color === 'yellow' ? '#B77A13' : '#307AA2'
    return (
        <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 -82 V68 C0 92 29 92 29 72" fill="none" stroke="#4A566B" strokeWidth={7} />
            <path d="M-108 4 C-82 -91 82 -91 108 4 Q72 -15 36 4 Q0 -15 -36 4 Q-72 -15 -108 4 Z" fill={canopy} stroke={trim} strokeWidth={4} />
            <path d="M0 -67 Q-32 -48 -36 4 M0 -67 Q32 -48 36 4" fill="none" stroke={trim} strokeWidth={3} />
        </g>
    )
}

export function MuddyDog({ animate = false }: { animate?: boolean }) {
    return (
        <g>
            <Dog animate={animate} />
            <g fill="#855436">
                <path d="M-24 -55 Q-14 -49 -6 -56 Q2 -64 12 -58 Q21 -52 18 -44 Q26 -38 16 -33 Q6 -36 1 -27 Q-8 -23 -13 -34 Q-28 -31 -29 -44 Z" />
                <path d="M22 -108 Q29 -115 33 -108 Q38 -101 32 -97 Q32 -90 25 -93 Q18 -96 22 -101 Z" />
                <path d="M-27 -7 Q-20 -16 -12 -11 Q-4 -10 -5 -5 Q-15 4 -26 -1 Z M10 -5 Q10 -14 20 -13 Q28 -9 26 -3 Q18 3 10 -1 Z" />
                <circle cx={-18} cy={-103} r={3} />
                <circle cx={10} cy={-20} r={3} />
            </g>
        </g>
    )
}
