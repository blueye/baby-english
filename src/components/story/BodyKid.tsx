import { Point, SQUAT_DROP } from './bodyThings'

/**
 * 身体主题的小朋友：正面、光脚、短袖短裤，五官、膝盖和脚趾都画出来。
 *
 * 坐标原点在两脚中间的地面上，头顶约在 y = -362。
 * 手臂画成从肩膀弯到手掌的粗线：给出手掌位置 handL / handR，可以再给肘部位置 elbowL / elbowR
 * 让手臂弯成 U 形（摸肩膀、捂眼睛）；不给肘部时肘部略向外鼓。
 * squat 时蹲下，上半身下移，膝盖向两边弯，手够得着膝盖和脚趾。
 */

const INK = '#2A1A12'
const SKIN = '#FFD8B8'
const SHADE = '#F2BE97'
const HAIR = '#4A2C1D'
const SHIRT = '#4FC3F7'
const SHORTS = '#3D6FB6'

const SHOULDER: Point = [48, -228]
const REST_HAND: Point = [66, -136]

export interface BodyKidProps {
    handL?: Point
    handR?: Point
    elbowL?: Point
    elbowR?: Point
    squat?: boolean
    /** 张开五指，"hands" 时用 */
    openHands?: boolean
    mouth?: 'smile' | 'open'
}

const mirror = ([x, y]: Point): Point => [-x, y]

/** 经过肘部的二次曲线：控制点取肘部关于肩、手中点的两倍偏移 */
function armPath([sx, sy]: Point, [hx, hy]: Point, elbow?: Point): string {
    const mx = (sx + hx) / 2
    const my = (sy + hy) / 2
    let cx: number
    let cy: number
    if (elbow) {
        cx = 2 * elbow[0] - mx
        cy = 2 * elbow[1] - my
    } else {
        // 没给肘部时朝身体外侧鼓出连线长度的四分之一
        const side = Math.sign(sx) || 1
        const dx = hx - sx
        const dy = hy - sy
        const outward = side * dy - 1e-6 * dx > 0 ? 1 : -1
        cx = mx + outward * dy * 0.25
        cy = my - outward * dx * 0.25
    }
    return `M ${sx} ${sy} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${hx} ${hy}`
}

function Hand({ at: [x, y], side, open }: { at: Point; side: number; open: boolean }) {
    if (open) {
        return (
            <g transform={`translate(${x} ${y})`}>
                {[-1, -0.35, 0.3, 0.95].map((t, i) => (
                    <rect key={i} x={t * 9 - 3.5} y={-30} width={7} height={18} rx={3.5} fill={SKIN} stroke={SHADE} strokeWidth={1} />
                ))}
                <rect x={side * -15 - 4} y={-12} width={8} height={15} rx={4} fill={SKIN} stroke={SHADE} strokeWidth={1} transform={`rotate(${side * 40} ${side * -15} -4)`} />
                <circle r={15} fill={SKIN} />
            </g>
        )
    }
    return (
        <g>
            <circle cx={x} cy={y} r={13} fill={SKIN} />
            <circle cx={x - side * 10} cy={y - 6} r={5.5} fill={SKIN} stroke={SHADE} strokeWidth={1} />
        </g>
    )
}

function Arm({ side, hand, elbow, dy, open }: { side: number; hand: Point; elbow?: Point; dy: number; open: boolean }) {
    const shoulder: Point = [side * SHOULDER[0], SHOULDER[1] + dy]
    return (
        <g>
            <path d={armPath(shoulder, hand, elbow)} stroke={SKIN} strokeWidth={20} strokeLinecap="round" fill="none" />
            <circle cx={shoulder[0]} cy={shoulder[1] + 2} r={17} fill={SHIRT} />
            <Hand at={hand} side={side} open={open} />
        </g>
    )
}

function Foot({ side }: { side: number }) {
    return (
        <g>
            <ellipse cx={side * 30} cy={-12} rx={26} ry={13} fill={SKIN} />
            {[10, 17.5, 24.5, 31, 37].map((x, i) => (
                <circle key={i} cx={side * x} cy={-1.5} r={4.6 - i * 0.35} fill={SKIN} stroke={SHADE} strokeWidth={1.2} />
            ))}
        </g>
    )
}

function Legs({ squat }: { squat: boolean }) {
    if (squat) {
        return (
            <g>
                {[-1, 1].map((s) => (
                    <g key={s}>
                        <polyline
                            points={`${s * 24},${-104 + SQUAT_DROP} ${s * 66},-54 ${s * 30},-20`}
                            stroke={SKIN}
                            strokeWidth={24}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                        />
                        <path d={`M ${s * 60} -60 q ${s * 6} 4 ${s * 12} 0`} stroke={SHADE} strokeWidth={2.5} fill="none" strokeLinecap="round" />
                    </g>
                ))}
            </g>
        )
    }
    return (
        <g>
            <rect x={-32} y={-112} width={24} height={98} rx={12} fill={SKIN} />
            <rect x={8} y={-112} width={24} height={98} rx={12} fill={SKIN} />
            <path d="M -26 -64 q 6 5 12 0 M 14 -64 q 6 5 12 0" stroke={SHADE} strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
    )
}

export default function BodyKid({ handL, handR, elbowL, elbowR, squat = false, openHands = false, mouth = 'smile' }: BodyKidProps) {
    const dy = squat ? SQUAT_DROP : 0
    const restR: Point = [REST_HAND[0], REST_HAND[1] + dy]
    const cy = -306 + dy

    return (
        <g>
            <Legs squat={squat} />
            <Foot side={-1} />
            <Foot side={1} />
            <g transform={`translate(0 ${dy})`}>
                <path d="M -42 -150 H 42 V -102 Q 42 -96 36 -96 H 6 L 0 -112 L -6 -96 H -36 Q -42 -96 -42 -102 Z" fill={SHORTS} />
                <rect x={-50} y={-242} width={100} height={98} rx={24} fill={SHIRT} />
                <path d="M -16 -242 Q 0 -230 16 -242" stroke="#29A3D6" strokeWidth={4} fill="none" />
                <rect x={-12} y={-264} width={24} height={26} fill={SHADE} />
            </g>
            {/* 头 */}
            <circle cx={-56} cy={cy + 4} r={13} fill={SKIN} />
            <circle cx={56} cy={cy + 4} r={13} fill={SKIN} />
            <circle cx={-56} cy={cy + 4} r={6} fill={SHADE} />
            <circle cx={56} cy={cy + 4} r={6} fill={SHADE} />
            <circle cx={0} cy={cy} r={52} fill={SKIN} />
            <path
                d={`M -53 ${cy + 6} Q -58 ${cy - 56} 0 ${cy - 56} Q 58 ${cy - 56} 53 ${cy + 6} Q 46 ${cy - 24} 22 ${cy - 28} Q 0 ${cy - 20} -20 ${cy - 30} Q -44 ${cy - 26} -53 ${cy + 6} Z`}
                fill={HAIR}
            />
            {[-1, 1].map((s) => (
                <g key={s}>
                    <ellipse cx={s * 34} cy={cy + 22} rx={8} ry={5} fill="#F79A9A" opacity={0.55} />
                    <ellipse cx={s * 20} cy={cy} rx={6.5} ry={8} fill={INK} />
                    <circle cx={s * 20 + 2} cy={cy - 3} r={2.4} fill="#FFFFFF" />
                    <path d={`M ${s * 13} ${cy - 18} Q ${s * 20} ${cy - 22} ${s * 27} ${cy - 18}`} stroke={HAIR} strokeWidth={3.5} strokeLinecap="round" fill="none" />
                </g>
            ))}
            <ellipse cx={0} cy={cy + 16} rx={6.5} ry={5} fill="#E8A57E" />
            {mouth === 'open' ? (
                <path d={`M -12 ${cy + 32} Q 0 ${cy + 50} 12 ${cy + 32} Z`} fill="#B5413A" />
            ) : (
                <path d={`M -12 ${cy + 32} Q 0 ${cy + 44} 12 ${cy + 32}`} stroke="#B5413A" strokeWidth={3.5} strokeLinecap="round" fill="none" />
            )}
            <Arm side={-1} hand={handL ?? mirror(restR)} elbow={elbowL} dy={dy} open={openHands} />
            <Arm side={1} hand={handR ?? restR} elbow={elbowR} dy={dy} open={openHands} />
        </g>
    )
}
