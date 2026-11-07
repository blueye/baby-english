import { ReactNode } from 'react'
import { Dog } from './Pets'

/**
 * 农场主题的八种动物，风格与宠物、动物园一致；另有儿歌 "What Do You Hear?" 里的公鸡。
 *
 * 坐标原点都在脚底中间；除小狗（沿用宠物主题，坐着朝向观众）外都画侧面并朝左。
 * 大致尺寸见 farmThings.ts 的 FARM_BOX。带 animate 参数的部件（甩尾巴）在单词卡里不开启。
 */

const INK = '#2A1A12'
const LINE = '#BDBDBD'

function Eye({ x, y, r = 4.5 }: { x: number; y: number; r?: number }) {
    return (
        <g>
            <circle cx={x} cy={y} r={r} fill={INK} />
            <circle cx={x + r * 0.35} cy={y - r * 0.4} r={r * 0.35} fill="#FFFFFF" />
        </g>
    )
}

function Swing({ deg, x, y, on, children }: { deg: number; x: number; y: number; on: boolean; children: ReactNode }) {
    return (
        <g>
            {on && <animateTransform attributeName="transform" type="rotate" values={`${-deg} ${x} ${y};${deg} ${x} ${y};${-deg} ${x} ${y}`} dur="1.2s" repeatCount="indefinite" />}
            {children}
        </g>
    )
}

/** 四条腿：后面两条颜色深一点 */
function Legs({ xs, top, width, color, back, hoof }: { xs: number[]; top: number; width: number; color: string; back: string; hoof: string }) {
    return (
        <g>
            {xs.map((x, i) => (
                <g key={x}>
                    <rect x={x} y={top} width={width} height={-top} rx={width / 2.5} fill={i % 2 === 0 ? back : color} />
                    <rect x={x} y={-8} width={width} height={8} rx={2} fill={hoof} />
                </g>
            ))}
        </g>
    )
}

export function Cow({ animate = false }: { animate?: boolean }) {
    return (
        <g>
            <Swing deg={10} x={84} y={-98} on={animate}>
                <path d="M 84 -98 Q 100 -72 94 -46" stroke={LINE} strokeWidth={4} fill="none" />
                <ellipse cx={94} cy={-42} rx={6} ry={9} fill={INK} />
            </Swing>
            <Legs xs={[-36, -20, 44, 60]} top={-56} width={15} color="#FFFFFF" back="#F0F0F0" hoof={INK} />
            <ellipse cx={14} cy={-84} rx={72} ry={40} fill="#FFFFFF" stroke={LINE} strokeWidth={2} />
            <g fill={INK}>
                <ellipse cx={32} cy={-94} rx={20} ry={15} />
                <ellipse cx={-16} cy={-72} rx={14} ry={11} />
                <ellipse cx={56} cy={-68} rx={12} ry={9} />
            </g>
            <ellipse cx={40} cy={-46} rx={13} ry={8} fill="#F7A6B8" />
            <path d="M -74 -128 Q -82 -146 -72 -148 M -48 -130 Q -42 -148 -52 -150" stroke="#E6C27A" strokeWidth={6} strokeLinecap="round" fill="none" />
            <ellipse cx={-92} cy={-116} rx={12} ry={6} fill="#FFFFFF" stroke={LINE} strokeWidth={2} transform="rotate(-20 -92 -116)" />
            <ellipse cx={-62} cy={-104} rx={28} ry={30} fill="#FFFFFF" stroke={LINE} strokeWidth={2} />
            <ellipse cx={-56} cy={-112} rx={12} ry={11} fill={INK} />
            <ellipse cx={-72} cy={-82} rx={22} ry={15} fill="#F7A6B8" />
            <ellipse cx={-80} cy={-84} rx={3} ry={2.5} fill="#C2185B" />
            <ellipse cx={-66} cy={-84} rx={3} ry={2.5} fill="#C2185B" />
            <Eye x={-70} y={-110} />
            <circle cx={-55} cy={-112} r={3} fill="#FFFFFF" />
        </g>
    )
}

export function Pig({ animate = false }: { animate?: boolean }) {
    const pink = '#F8A5C2'
    const dark = '#EC7FA6'
    return (
        <g>
            <Swing deg={14} x={72} y={-64} on={animate}>
                <path d="M 72 -64 q 16 -6 12 -18 q -4 -10 -12 -2" stroke={dark} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            </Swing>
            <Legs xs={[-30, -16, 34, 48]} top={-34} width={14} color={pink} back={dark} hoof="#B0577A" />
            <ellipse cx={10} cy={-56} rx={66} ry={38} fill={pink} />
            <circle cx={-48} cy={-62} r={30} fill={pink} />
            <polygon points="-58,-86 -48,-104 -38,-84" fill={dark} />
            <polygon points="-40,-88 -26,-100 -26,-80" fill={dark} />
            <ellipse cx={-78} cy={-56} rx={10} ry={14} fill={dark} />
            <ellipse cx={-80} cy={-60} rx={2.5} ry={3.5} fill="#B0577A" />
            <ellipse cx={-80} cy={-50} rx={2.5} ry={3.5} fill="#B0577A" />
            <Eye x={-56} y={-70} r={4} />
            <ellipse cx={-44} cy={-52} rx={7} ry={4} fill="#F06292" opacity={0.6} />
        </g>
    )
}

export function Sheep() {
    const wool = '#FFFFFF'
    const face = '#4A4A5A'
    const puffs: Array<[number, number, number]> = [
        [-26, -76, 24],
        [0, -86, 26],
        [28, -82, 25],
        [50, -66, 22],
        [-36, -54, 22],
        [-8, -50, 24],
        [22, -50, 24],
        [44, -46, 20],
    ]
    return (
        <g>
            <Legs xs={[-28, -14, 30, 44]} top={-40} width={11} color={face} back="#363644" hoof="#22222C" />
            {puffs.map(([x, y, r]) => (
                <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={wool} stroke={LINE} strokeWidth={2} />
            ))}
            {puffs.map(([x, y, r]) => (
                <circle key={`f${x}${y}`} cx={x} cy={y} r={r - 2} fill={wool} />
            ))}
            <ellipse cx={-50} cy={-96} rx={12} ry={6} fill={face} transform="rotate(-25 -50 -96)" />
            <ellipse cx={-62} cy={-80} rx={20} ry={24} fill={face} />
            <circle cx={-52} cy={-102} r={12} fill={wool} stroke={LINE} strokeWidth={2} />
            <circle cx={-66} cy={-104} r={10} fill={wool} stroke={LINE} strokeWidth={2} />
            <Eye x={-68} y={-84} r={4} />
            <circle cx={-68} cy={-84} r={1.5} fill="#FFFFFF" />
            <path d="M -78 -68 Q -72 -64 -66 -68" stroke="#FFFFFF" strokeWidth={2} fill="none" strokeLinecap="round" />
        </g>
    )
}

export function Horse({ animate = false }: { animate?: boolean }) {
    const coat = '#A0683A'
    const dark = '#6B4226'
    return (
        <g>
            <Swing deg={10} x={74} y={-112} on={animate}>
                <path d="M 74 -112 Q 98 -84 86 -54" stroke={dark} strokeWidth={14} strokeLinecap="round" fill="none" />
            </Swing>
            <Legs xs={[-34, -18, 40, 56]} top={-84} width={14} color={coat} back="#8A5A31" hoof={INK} />
            <ellipse cx={12} cy={-102} rx={68} ry={34} fill={coat} />
            <path d="M -40 -118 L -16 -128 L -46 -182 L -70 -170 Z" fill={coat} />
            <path d="M -16 -128 Q -26 -160 -46 -184" stroke={dark} strokeWidth={12} strokeLinecap="round" fill="none" />
            <ellipse cx={-50} cy={-190} rx={8} ry={4} fill={coat} transform="rotate(-60 -50 -190)" />
            <ellipse cx={-76} cy={-170} rx={32} ry={16} fill={coat} transform="rotate(-35 -76 -170)" />
            <ellipse cx={-98} cy={-154} rx={12} ry={10} fill="#C08A5C" transform="rotate(-35 -98 -154)" />
            <ellipse cx={-102} cy={-156} rx={2.5} ry={2} fill={dark} />
            <Eye x={-74} y={-176} r={4} />
            <path d="M -60 -180 l 8 -4" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
        </g>
    )
}

export function Chicken() {
    const feather = '#C97B4A'
    const light = '#E8A774'
    return (
        <g>
            <path d="M -8 -26 V -6 M 8 -26 V -6 M -14 -4 H -2 M 2 -4 H 14" stroke="#F2A93B" strokeWidth={4} strokeLinecap="round" />
            <path d="M 28 -50 Q 54 -86 46 -50 Q 58 -76 54 -40 Z" fill="#8B4A2B" />
            <ellipse cx={4} cy={-46} rx={34} ry={26} fill={feather} />
            <ellipse cx={10} cy={-44} rx={18} ry={12} fill={light} />
            <circle cx={-24} cy={-72} r={18} fill={feather} />
            <path d="M -36 -88 q 4 -10 10 -2 q 4 -10 10 -1 q 5 -8 8 2 Z" fill="#E53935" />
            <polygon points="-42,-74 -54,-70 -42,-66" fill="#F2A93B" />
            <ellipse cx={-40} cy={-60} rx={4} ry={6} fill="#E53935" />
            <Eye x={-28} y={-76} r={3.5} />
        </g>
    )
}

/** 公鸡：比母鸡高大，红冠子和肉垂更大，尾巴是几根弯弯的长羽毛 */
export function Rooster({ animate = false }: { animate?: boolean }) {
    const feather = '#E8833A'
    const dark = '#C0602A'
    const neck = '#F6B940'
    const red = '#E53935'
    return (
        <g>
            <path d="M -8 -34 V -6 M 10 -34 V -6 M -16 -4 H -2 M 4 -4 H 18" stroke="#F2A93B" strokeWidth={5} strokeLinecap="round" />
            <Swing deg={6} x={34} y={-60} on={animate}>
                <path d="M 30 -58 Q 50 -136 96 -110 Q 64 -108 46 -50 Z" fill="#2E8B57" />
                <path d="M 34 -54 Q 66 -120 104 -84 Q 70 -90 46 -44 Z" fill="#1F6F8B" />
                <path d="M 36 -48 Q 74 -84 98 -50 Q 70 -62 44 -38 Z" fill={red} />
            </Swing>
            <ellipse cx={6} cy={-56} rx={40} ry={30} fill={feather} />
            <ellipse cx={14} cy={-56} rx={22} ry={15} fill={dark} />
            <path d="M 2 -52 Q 14 -46 28 -52 M 4 -60 Q 16 -54 30 -60" stroke={feather} strokeWidth={2.5} fill="none" strokeLinecap="round" />
            <path d="M -42 -104 Q -52 -72 -34 -60 Q -12 -52 -6 -70 Q -6 -94 -16 -112 Z" fill={neck} />
            <circle cx={-28} cy={-108} r={17} fill={feather} />
            <path d="M -46 -120 q 0 -14 10 -8 q 2 -16 12 -6 q 4 -14 12 -2 q 8 -6 6 6 Z" fill={red} />
            <polygon points="-43,-111 -58,-105 -43,-99" fill="#F2A93B" />
            <ellipse cx={-41} cy={-91} rx={5} ry={9} fill={red} />
            <Eye x={-32} y={-111} r={3.5} />
        </g>
    )
}

export function Duck() {
    return (
        <g>
            <path d="M -6 -12 V -4 M 10 -12 V -4" stroke="#FB8C00" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx={-6} cy={-2} rx={9} ry={3} fill="#FB8C00" />
            <ellipse cx={10} cy={-2} rx={9} ry={3} fill="#FB8C00" />
            <path d="M 34 -34 L 52 -46 L 44 -26 Z" fill="#FFFFFF" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
            <ellipse cx={6} cy={-30} rx={38} ry={20} fill="#FFFFFF" stroke={LINE} strokeWidth={2} />
            <path d="M 0 -36 Q 16 -28 30 -36" stroke={LINE} strokeWidth={2} fill="none" />
            <circle cx={-26} cy={-58} r={16} fill="#FFFFFF" stroke={LINE} strokeWidth={2} />
            <rect x={-34} y={-48} width={18} height={14} fill="#FFFFFF" />
            <ellipse cx={-46} cy={-54} rx={11} ry={5} fill="#FB8C00" />
            <Eye x={-28} y={-62} r={3.5} />
        </g>
    )
}

export function Goat({ animate = false }: { animate?: boolean }) {
    const coat = '#ECE7DF'
    const dark = '#B9AFA2'
    return (
        <g>
            <Swing deg={16} x={66} y={-92} on={animate}>
                <path d="M 66 -92 l 12 -12" stroke={coat} strokeWidth={8} strokeLinecap="round" />
            </Swing>
            <Legs xs={[-32, -18, 34, 48]} top={-60} width={12} color={coat} back={dark} hoof="#5D4A3A" />
            <ellipse cx={10} cy={-80} rx={62} ry={30} fill={coat} stroke={dark} strokeWidth={2} />
            <path d="M -36 -96 L -18 -104 L -40 -134 L -58 -124 Z" fill={coat} stroke={dark} strokeWidth={2} strokeLinejoin="round" />
            <path d="M -50 -146 Q -40 -170 -24 -160 M -58 -148 Q -54 -170 -38 -166" stroke="#8D7B67" strokeWidth={5} strokeLinecap="round" fill="none" />
            <ellipse cx={-36} cy={-138} rx={13} ry={6} fill={coat} stroke={dark} strokeWidth={2} transform="rotate(25 -36 -138)" />
            <ellipse cx={-62} cy={-134} rx={26} ry={15} fill={coat} stroke={dark} strokeWidth={2} transform="rotate(-30 -62 -134)" />
            <path d="M -80 -116 L -84 -98 L -74 -110 Z" fill={dark} />
            <ellipse cx={-82} cy={-122} rx={2.5} ry={2} fill="#5D4A3A" />
            <Eye x={-62} y={-140} r={4} />
        </g>
    )
}

export function FarmDog({ animate = false }: { animate?: boolean }) {
    return <Dog animate={animate} />
}
