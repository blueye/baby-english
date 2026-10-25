import { ReactNode } from 'react'
import { Fish } from './Pets'

/**
 * 动物主题的十种动物，风格与宠物一致（平涂、无描边，浅色动物加一圈浅灰描边）。
 *
 * 坐标原点都在脚底（鱼在身体下沿）中间；大象、长颈鹿、斑马、河马、豹子、乌龟画侧面并朝左，
 * 猴子、熊猫、仓鼠坐着朝向观众。大致尺寸见 animalThings.ts 的 ANIMAL_BOX。
 * 带 animate 参数的部件（甩尾巴、甩鼻子）在单词卡的静态图里不开启。
 */

const INK = '#2A1A12'

function Eye({ x, y, r = 4.5 }: { x: number; y: number; r?: number }) {
    return (
        <g>
            <circle cx={x} cy={y} r={r} fill={INK} />
            <circle cx={x + r * 0.35} cy={y - r * 0.4} r={r * 0.35} fill="#FFFFFF" />
        </g>
    )
}

function Swing({ deg, x, y, dur, on, children }: { deg: number; x: number; y: number; dur: number; on: boolean; children: ReactNode }) {
    return (
        <g>
            {on && (
                <animateTransform attributeName="transform" type="rotate" values={`${-deg} ${x} ${y};${deg} ${x} ${y};${-deg} ${x} ${y}`} dur={`${dur}s`} repeatCount="indefinite" />
            )}
            {children}
        </g>
    )
}

export function Elephant({ animate = false }: { animate?: boolean }) {
    const grey = '#9AA5B1'
    const dark = '#7D8A97'
    return (
        <g>
            <Swing deg={12} x={92} y={-110} dur={1.2} on={animate}>
                <path d="M 92 -110 Q 108 -86 100 -62" stroke={dark} strokeWidth={4} fill="none" strokeLinecap="round" />
            </Swing>
            <rect x={44} y={-72} width={30} height={72} rx={10} fill={dark} />
            <rect x={-26} y={-72} width={30} height={72} rx={10} fill={dark} />
            <ellipse cx={26} cy={-96} rx={74} ry={56} fill={grey} />
            <rect x={60} y={-64} width={30} height={64} rx={10} fill={grey} />
            <rect x={-10} y={-64} width={30} height={64} rx={10} fill={grey} />
            {[-4, 66].map((x) => (
                <g key={x} fill="#E3E7EB">
                    <ellipse cx={x + 6} cy={-4} rx={4} ry={3} />
                    <ellipse cx={x + 14} cy={-4} rx={4} ry={3} />
                </g>
            ))}
            <circle cx={-50} cy={-120} r={44} fill={grey} />
            <Swing deg={8} x={-84} y={-110} dur={1.6} on={animate}>
                <path d="M -84 -110 Q -102 -72 -94 -42 Q -90 -26 -104 -22" stroke={grey} strokeWidth={22} strokeLinecap="round" fill="none" />
            </Swing>
            <path d="M -76 -96 Q -82 -82 -96 -80" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" fill="none" />
            <ellipse cx={-20} cy={-120} rx={30} ry={42} fill={dark} />
            <ellipse cx={-20} cy={-118} rx={20} ry={31} fill="#F4B6C2" />
            <Eye x={-64} y={-132} r={5} />
            <ellipse cx={-56} cy={-108} rx={7} ry={4} fill="#F4B6C2" opacity={0.7} />
        </g>
    )
}

export function Monkey({ animate = false }: { animate?: boolean }) {
    const fur = '#8D5A34'
    const tan = '#E8C49A'
    return (
        <g>
            <Swing deg={10} x={30} y={-20} dur={1.4} on={animate}>
                <path d="M 30 -20 Q 84 -20 76 -72 Q 72 -98 50 -90" stroke={fur} strokeWidth={8} strokeLinecap="round" fill="none" />
            </Swing>
            <ellipse cx={0} cy={-48} rx={34} ry={40} fill={fur} />
            <ellipse cx={0} cy={-42} rx={22} ry={28} fill={tan} />
            <ellipse cx={-20} cy={-10} rx={17} ry={10} fill={fur} />
            <ellipse cx={20} cy={-10} rx={17} ry={10} fill={fur} />
            <ellipse cx={-28} cy={-4} rx={9} ry={5} fill={tan} />
            <ellipse cx={28} cy={-4} rx={9} ry={5} fill={tan} />
            <ellipse cx={-36} cy={-54} rx={10} ry={26} fill={fur} />
            <ellipse cx={36} cy={-54} rx={10} ry={26} fill={fur} />
            <circle cx={-36} cy={-30} r={8} fill={tan} />
            <circle cx={36} cy={-30} r={8} fill={tan} />
            <circle cx={-40} cy={-110} r={14} fill={fur} />
            <circle cx={40} cy={-110} r={14} fill={fur} />
            <circle cx={-40} cy={-110} r={8} fill={tan} />
            <circle cx={40} cy={-110} r={8} fill={tan} />
            <circle cx={0} cy={-110} r={36} fill={fur} />
            <circle cx={-12} cy={-114} r={14} fill={tan} />
            <circle cx={12} cy={-114} r={14} fill={tan} />
            <ellipse cx={0} cy={-96} rx={22} ry={16} fill={tan} />
            <Eye x={-12} y={-115} />
            <Eye x={12} y={-115} />
            <circle cx={-4} cy={-100} r={2} fill={INK} />
            <circle cx={4} cy={-100} r={2} fill={INK} />
            <path d="M -10 -92 Q 0 -84 10 -92" stroke={INK} strokeWidth={2.5} strokeLinecap="round" fill="none" />
        </g>
    )
}

export function Giraffe({ animate = false }: { animate?: boolean }) {
    const fur = '#F6C453'
    const spot = '#C98B3A'
    return (
        <g>
            <Swing deg={10} x={60} y={-132} dur={1.3} on={animate}>
                <path d="M 60 -132 L 70 -92" stroke={fur} strokeWidth={4} />
                <ellipse cx={71} cy={-88} rx={5} ry={8} fill={spot} />
            </Swing>
            {[30, -26].map((x) => (
                <rect key={x} x={x} y={-116} width={12} height={116} rx={5} fill="#E6B23F" />
            ))}
            {[48, -8].map((x) => (
                <rect key={x} x={x} y={-116} width={12} height={116} rx={5} fill={fur} />
            ))}
            {[30, -26, 48, -8].map((x) => (
                <rect key={`h${x}`} x={x} y={-8} width={12} height={8} rx={2} fill="#6B4A2B" />
            ))}
            <ellipse cx={12} cy={-130} rx={56} ry={30} fill={fur} />
            <path d="M -38 -142 L -14 -152 L -36 -240 L -58 -234 Z" fill={fur} />
            <path d="M -14 -152 L -36 -240" stroke={spot} strokeWidth={6} strokeLinecap="round" />
            <g fill={spot}>
                <rect x={0} y={-146} width={18} height={14} rx={5} />
                <rect x={26} y={-140} width={16} height={14} rx={5} />
                <rect x={8} y={-122} width={16} height={12} rx={5} />
                <rect x={36} y={-118} width={14} height={12} rx={5} />
                <rect x={-24} y={-134} width={14} height={12} rx={5} />
                <rect x={-42} y={-186} width={12} height={12} rx={4} />
                <rect x={-36} y={-212} width={11} height={11} rx={4} />
                <rect x={-34} y={-162} width={12} height={12} rx={4} />
            </g>
            <path d="M -50 -258 L -46 -278 M -62 -260 L -62 -280" stroke={spot} strokeWidth={4} strokeLinecap="round" />
            <circle cx={-46} cy={-280} r={4.5} fill={spot} />
            <circle cx={-62} cy={-282} r={4.5} fill={spot} />
            <ellipse cx={-38} cy={-252} rx={10} ry={5} fill={fur} transform="rotate(-20 -38 -252)" />
            <ellipse cx={-64} cy={-246} rx={28} ry={16} fill={fur} transform="rotate(-12 -64 -246)" />
            <ellipse cx={-84} cy={-240} rx={11} ry={10} fill="#F9D98A" />
            <circle cx={-88} cy={-242} r={1.8} fill={INK} />
            <Eye x={-66} y={-252} r={4} />
        </g>
    )
}

export function Zebra({ animate = false }: { animate?: boolean }) {
    const line = '#BDBDBD'
    return (
        <g>
            <Swing deg={10} x={70} y={-104} dur={1.2} on={animate}>
                <path d="M 70 -104 Q 84 -84 80 -66" stroke={INK} strokeWidth={4} fill="none" />
                <ellipse cx={80} cy={-62} rx={5} ry={9} fill={INK} />
            </Swing>
            {[44, -24, 58, -8].map((x) => (
                <g key={x}>
                    <rect x={x} y={-80} width={14} height={80} rx={6} fill="#FFFFFF" stroke={line} strokeWidth={2} />
                    <path d={`M ${x} -56 h 14 M ${x} -36 h 14`} stroke={INK} strokeWidth={4} />
                    <rect x={x} y={-8} width={14} height={8} rx={2} fill={INK} />
                </g>
            ))}
            <ellipse cx={14} cy={-92} rx={64} ry={34} fill="#FFFFFF" stroke={line} strokeWidth={2} />
            <path d="M -38 -102 L -16 -114 L -44 -166 L -66 -154 Z" fill="#FFFFFF" stroke={line} strokeWidth={2} strokeLinejoin="round" />
            <path d="M -16 -114 L -44 -166" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeDasharray="5 4" />
            <g stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none">
                <path d="M -8 -122 Q 0 -96 -6 -66" />
                <path d="M 12 -124 Q 20 -96 14 -62" />
                <path d="M 32 -122 Q 40 -96 34 -64" />
                <path d="M 52 -116 Q 60 -96 56 -72" />
                <path d="M -34 -112 L -24 -120" />
                <path d="M -42 -132 L -28 -138" />
                <path d="M -50 -148 L -36 -152" />
            </g>
            <path d="M -62 -172 L -58 -192 L -50 -174 Z" fill="#FFFFFF" stroke={line} strokeWidth={2} />
            <ellipse cx={-72} cy={-160} rx={31} ry={16} fill="#FFFFFF" stroke={line} strokeWidth={2} transform="rotate(-35 -72 -160)" />
            <ellipse cx={-94} cy={-144} rx={12} ry={10} fill={INK} transform="rotate(-35 -94 -144)" />
            <path d="M -70 -150 l 8 -8 M -80 -144 l 7 -7" stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <Eye x={-72} y={-166} r={4} />
        </g>
    )
}

export function Panda() {
    const line = '#CFCFCF'
    return (
        <g>
            <ellipse cx={0} cy={-52} rx={40} ry={44} fill="#FFFFFF" stroke={line} strokeWidth={2} />
            <ellipse cx={-24} cy={-12} rx={18} ry={12} fill={INK} />
            <ellipse cx={24} cy={-12} rx={18} ry={12} fill={INK} />
            <ellipse cx={-38} cy={-60} rx={13} ry={26} fill={INK} />
            <ellipse cx={38} cy={-60} rx={13} ry={26} fill={INK} />
            <circle cx={-30} cy={-142} r={13} fill={INK} />
            <circle cx={30} cy={-142} r={13} fill={INK} />
            <circle cx={0} cy={-114} r={38} fill="#FFFFFF" stroke={line} strokeWidth={2} />
            <ellipse cx={-14} cy={-116} rx={10} ry={13} fill={INK} transform="rotate(25 -14 -116)" />
            <ellipse cx={14} cy={-116} rx={10} ry={13} fill={INK} transform="rotate(-25 14 -116)" />
            <circle cx={-13} cy={-118} r={3.5} fill="#FFFFFF" />
            <circle cx={13} cy={-118} r={3.5} fill="#FFFFFF" />
            <ellipse cx={0} cy={-102} rx={6} ry={4} fill={INK} />
            <path d="M -8 -94 Q 0 -88 8 -94" stroke={INK} strokeWidth={2.5} strokeLinecap="round" fill="none" />
        </g>
    )
}

export function Hippo() {
    const body = '#9C8AB4'
    const dark = '#7E6C98'
    const snout = '#B8A9CC'
    return (
        <g>
            <path d="M 94 -64 l 10 6" stroke={dark} strokeWidth={4} strokeLinecap="round" />
            {[50, -16, 66, 0].map((x, i) => (
                <rect key={x} x={x} y={-34} width={24} height={34} rx={8} fill={i < 2 ? dark : body} />
            ))}
            <ellipse cx={22} cy={-62} rx={76} ry={46} fill={body} />
            <circle cx={-46} cy={-104} r={8} fill={dark} />
            <ellipse cx={-62} cy={-74} rx={42} ry={34} fill={body} />
            <ellipse cx={-82} cy={-56} rx={36} ry={26} fill={snout} />
            <ellipse cx={-96} cy={-64} rx={4} ry={3} fill={dark} />
            <ellipse cx={-82} cy={-66} rx={4} ry={3} fill={dark} />
            <rect x={-104} y={-38} width={7} height={8} rx={2} fill="#FFFFFF" />
            <rect x={-80} y={-36} width={7} height={8} rx={2} fill="#FFFFFF" />
            <circle cx={-62} cy={-100} r={10} fill={body} />
            <Eye x={-62} y={-100} r={4.5} />
        </g>
    )
}

export function Leopard({ animate = false }: { animate?: boolean }) {
    const fur = '#F2B04A'
    const light = '#FCE3B0'
    const spot = '#5D3A1A'
    const spots: Array<[number, number]> = [
        [-30, -80],
        [-10, -70],
        [10, -84],
        [30, -72],
        [50, -82],
        [64, -66],
        [-20, -60],
        [20, -58],
        [44, -56],
    ]
    return (
        <g>
            <Swing deg={8} x={80} y={-74} dur={1.4} on={animate}>
                <path d="M 80 -74 Q 122 -70 116 -104" stroke={fur} strokeWidth={10} strokeLinecap="round" fill="none" />
                <circle cx={100} cy={-74} r={3} fill={spot} />
                <circle cx={114} cy={-90} r={3} fill={spot} />
            </Swing>
            {[46, -34, 62, -18].map((x, i) => (
                <rect key={x} x={x} y={-56} width={14} height={56} rx={6} fill={i < 2 ? '#E09A35' : fur} />
            ))}
            <ellipse cx={12} cy={-70} rx={72} ry={27} fill={fur} />
            <ellipse cx={8} cy={-56} rx={52} ry={10} fill={light} />
            {spots.map(([x, y]) => (
                <g key={`${x}${y}`}>
                    <circle cx={x} cy={y} r={5} fill="none" stroke={spot} strokeWidth={2.5} />
                    <circle cx={x} cy={y} r={1.5} fill={spot} />
                </g>
            ))}
            <circle cx={-56} cy={-102} r={7} fill={fur} />
            <circle cx={-82} cy={-102} r={7} fill={fur} />
            <circle cx={-68} cy={-86} r={26} fill={fur} />
            <ellipse cx={-80} cy={-76} rx={12} ry={9} fill={light} />
            <polygon points="-88,-82 -80,-82 -84,-77" fill={spot} />
            <path d="M -86 -74 L -102 -78 M -86 -71 L -102 -68" stroke={spot} strokeWidth={1.2} />
            <circle cx={-58} cy={-96} r={3} fill={spot} />
            <circle cx={-52} cy={-84} r={3} fill={spot} />
            <Eye x={-72} y={-92} r={4} />
        </g>
    )
}

export function Turtle() {
    const shell = '#6DA34D'
    const pattern = '#4E7F36'
    const skin = '#A5D46A'
    return (
        <g>
            <ellipse cx={-32} cy={-8} rx={12} ry={8} fill={skin} />
            <ellipse cx={30} cy={-8} rx={12} ry={8} fill={skin} />
            <path d="M 52 -20 l 12 4 l -12 4 Z" fill={skin} />
            <circle cx={-62} cy={-28} r={15} fill={skin} />
            <Eye x={-68} y={-32} r={3.5} />
            <path d="M -74 -22 Q -68 -18 -62 -22" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
            <path d="M -54 -14 Q -50 -70 0 -70 Q 50 -70 54 -14 Z" fill={shell} />
            <path d="M -30 -40 L -14 -56 L 14 -56 L 30 -40 L 14 -24 L -14 -24 Z" fill="none" stroke={pattern} strokeWidth={3} strokeLinejoin="round" />
            <path d="M -14 -56 L -22 -66 M 14 -56 L 22 -66 M -30 -40 L -48 -40 M 30 -40 L 48 -40 M -14 -24 L -20 -16 M 14 -24 L 20 -16" stroke={pattern} strokeWidth={3} />
            <rect x={-58} y={-20} width={116} height={10} rx={5} fill={pattern} />
        </g>
    )
}

export function Hamster() {
    const fur = '#E8A85C'
    const light = '#FFF1DC'
    const pink = '#F7A6B8'
    return (
        <g>
            <circle cx={-22} cy={-62} r={10} fill={fur} />
            <circle cx={22} cy={-62} r={10} fill={fur} />
            <circle cx={-22} cy={-62} r={5.5} fill={pink} />
            <circle cx={22} cy={-62} r={5.5} fill={pink} />
            <ellipse cx={0} cy={-34} rx={34} ry={33} fill={fur} />
            <ellipse cx={0} cy={-24} rx={22} ry={20} fill={light} />
            <ellipse cx={-20} cy={-36} rx={12} ry={10} fill={light} />
            <ellipse cx={20} cy={-36} rx={12} ry={10} fill={light} />
            <Eye x={-12} y={-46} r={4} />
            <Eye x={12} y={-46} r={4} />
            <ellipse cx={0} cy={-38} rx={3.5} ry={2.5} fill={pink} />
            <path d="M -5 -33 Q 0 -29 5 -33" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
            <ellipse cx={-8} cy={-18} rx={5} ry={4} fill={pink} />
            <ellipse cx={8} cy={-18} rx={5} ry={4} fill={pink} />
            <ellipse cx={-14} cy={-2} rx={8} ry={4} fill={pink} />
            <ellipse cx={14} cy={-2} rx={8} ry={4} fill={pink} />
        </g>
    )
}

export function Goldfish() {
    return <Fish />
}
