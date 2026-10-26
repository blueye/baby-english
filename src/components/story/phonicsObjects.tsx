import React from 'react'
import Bear from './Bear'
import { Dog } from './Pets'
import { Bed, Blanket } from './socialScenes'

/**
 * 自然拼读第 1 单元的图：首音例词（蛇、袜子、短吻鳄……）和可拼读的单词（ant、pan、pin……）。
 * 原点都在中心，大约占 120 x 100；动作词（sit、nap、sip、pat、tap）用小熊来演。
 * 小蚂蚁 Nat 是故事的主角，单词卡 ant 也画它。
 */

const INK = '#2A1A12'
const FONT = 'Nunito, Arial, sans-serif'

function Eye({ x, y, r = 4.5 }: { x: number; y: number; r?: number }) {
    return (
        <g>
            <circle cx={x} cy={y} r={r} fill={INK} />
            <circle cx={x + r * 0.35} cy={y - r * 0.4} r={r * 0.38} fill="#FFFFFF" />
        </g>
    )
}

/** 小蚂蚁 Nat，侧面朝右；sleeping 时闭眼 */
export function Ant({ sleeping = false }: { sleeping?: boolean }) {
    const body = '#C4472E'
    const dark = '#8E2F1C'
    const legs = ['M 8 4 L 22 16 L 28 34', 'M 0 6 L 2 20 L 0 34', 'M -8 4 L -22 16 L -30 34']
    return (
        <g>
            {legs.map((d) => (
                <path key={d} d={d} stroke={dark} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            <ellipse cx={-34} cy={2} rx={28} ry={21} fill={body} />
            <ellipse cx={-40} cy={-6} rx={10} ry={6} fill="#FFFFFF" opacity={0.25} />
            <circle cx={-10} cy={0} r={6} fill={dark} />
            <ellipse cx={4} cy={-2} rx={14} ry={11} fill={body} />
            <path d="M 34 -22 Q 36 -44 50 -50 M 26 -24 Q 22 -46 32 -56" stroke={dark} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <circle cx={50} cy={-50} r={4.5} fill={dark} />
            <circle cx={32} cy={-56} r={4.5} fill={dark} />
            <circle cx={30} cy={-10} r={19} fill={body} />
            {sleeping ? (
                <path d="M 31 -16 q 5 5 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
            ) : (
                <Eye x={36} y={-15} r={5} />
            )}
            <path d="M 32 -1 q 7 6 14 -1" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
            <circle cx={24} cy={-4} r={4} fill="#F28B82" opacity={0.7} />
        </g>
    )
}

export function Pan() {
    return (
        <g>
            <rect x={30} y={-7} width={64} height={14} rx={7} fill="#5D4037" transform="rotate(-12 30 0)" />
            <ellipse cx={-14} cy={4} rx={54} ry={34} fill="#37474F" />
            <ellipse cx={-14} cy={0} rx={50} ry={30} fill="#546E7A" />
            <ellipse cx={-14} cy={2} rx={40} ry={22} fill="#455A64" />
            <ellipse cx={-30} cy={-6} rx={14} ry={5} fill="#FFFFFF" opacity={0.25} />
        </g>
    )
}

/** 图钉钉在一张便签纸上 */
export function Pin() {
    return (
        <g>
            <rect x={-48} y={-34} width={88} height={76} rx={4} fill="#FFF59D" transform="rotate(-6)" />
            <path d="M -36 4 H 26 M -34 18 H 22 M -32 32 H 10" stroke="#E6D77A" strokeWidth={4} transform="rotate(-6)" />
            <g transform="translate(-4 -24) rotate(25)">
                <rect x={-3} y={10} width={6} height={38} rx={3} fill="#B0BEC5" />
                <rect x={-14} y={2} width={28} height={10} rx={4} fill="#C62828" />
                <rect x={-8} y={-22} width={16} height={26} rx={4} fill="#E53935" />
                <ellipse cx={0} cy={-24} rx={18} ry={9} fill="#EF5350" />
                <ellipse cx={-6} cy={-26} rx={6} ry={3} fill="#FFFFFF" opacity={0.5} />
            </g>
        </g>
    )
}

/** 铁皮罐头；open 时罐口打开，children 画在罐口和罐身之间，像是装在罐子里 */
export function Tin({ open = false, children }: { open?: boolean; children?: React.ReactNode }) {
    return (
        <g>
            {open && <ellipse cx={0} cy={-44} rx={38} ry={10} fill="#546E7A" stroke="#90A4AE" strokeWidth={3} />}
            {children}
            <rect x={-38} y={-44} width={76} height={92} fill="#B0BEC5" />
            <ellipse cx={0} cy={48} rx={38} ry={10} fill="#90A4AE" />
            <rect x={-38} y={-24} width={76} height={50} fill="#FF8A65" />
            <path d="M -38 -24 H 38 M -38 26 H 38" stroke="#E0E0E0" strokeWidth={4} />
            <ellipse cx={-4} cy={1} rx={16} ry={10} fill="#FFFFFF" />
            <path d="M 10 1 L 22 -9 V 11 Z" fill="#FFFFFF" />
            <circle cx={-12} cy={-1} r={2.5} fill="#FF8A65" />
            <path d="M -30 -40 V 44" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} />
            {open ? (
                <path d="M -38 -44 A 38 10 0 0 0 38 -44" fill="none" stroke="#90A4AE" strokeWidth={3} />
            ) : (
                <g>
                    <ellipse cx={0} cy={-44} rx={38} ry={10} fill="#CFD8DC" stroke="#90A4AE" strokeWidth={3} />
                    <ellipse cx={0} cy={-44} rx={26} ry={6} fill="none" stroke="#B0BEC5" strokeWidth={2} />
                </g>
            )}
        </g>
    )
}

/** 小鼓和鼓槌，表示 tap（轻敲）；动画里鼓槌拿在小熊手上，不画 */
export function Drum({ sticks = true }: { sticks?: boolean }) {
    return (
        <g>
            <path d="M -50 -14 V 30 Q 0 52 50 30 V -14 Z" fill="#E53935" />
            <path d="M -50 -6 L -30 34 L -10 -2 L 10 38 L 30 -2 L 50 30" stroke="#FFE082" strokeWidth={4} fill="none" strokeLinejoin="round" />
            <ellipse cx={0} cy={-14} rx={50} ry={15} fill="#FFF8E1" stroke="#BCAAA4" strokeWidth={3} />
            {sticks && (
                <g>
                    <path d="M 18 -64 L -2 -20" stroke="#8D6E63" strokeWidth={6} strokeLinecap="round" />
                    <circle cx={-3} cy={-18} r={6} fill="#6D4C41" />
                    <path d="M 58 -50 L 22 -22" stroke="#8D6E63" strokeWidth={6} strokeLinecap="round" />
                    <circle cx={20} cy={-21} r={6} fill="#6D4C41" />
                    <path d="M -30 -40 l -8 -10 M -16 -46 l -2 -13 M -44 -30 l -12 -5" stroke="#FFB300" strokeWidth={4} strokeLinecap="round" />
                </g>
            )}
        </g>
    )
}

function Zs({ x, y }: { x: number; y: number }) {
    return (
        <g fill="#5C6BC0" fontFamily={FONT} fontWeight="bold">
            <text x={x} y={y} fontSize={22}>
                z
            </text>
            <text x={x + 16} y={y - 18} fontSize={30}>
                z
            </text>
        </g>
    )
}

/** 小熊盖着被子睡觉 */
export function Nap() {
    return (
        <g transform="translate(-8 48) scale(0.42)">
            <Bed />
            <g transform="translate(-92 0) scale(0.64) rotate(-12)">
                <Bear headOnly eyes="happy" mouth="smile" />
            </g>
            <Blanket />
            <Zs x={-40} y={-180} />
        </g>
    )
}

export function Stool() {
    return (
        <g>
            <rect x={-46} y={-62} width={92} height={16} rx={8} fill="#F2994A" />
            <path d="M -34 -46 L -42 0 M 34 -46 L 42 0" stroke="#B85F1E" strokeWidth={9} strokeLinecap="round" />
        </g>
    )
}

/** 小熊坐在凳子上 */
export function Sit() {
    return (
        <g transform="translate(0 58) scale(0.46)">
            <Stool />
            <g transform="translate(0 -58)">
                <Bear sitting eyes="happy" mouth="smile" armL={12} armR={12} />
            </g>
        </g>
    )
}

/** 小熊捧着果汁用吸管小口喝；drinking 时果汁一口一口变少 */
export function Sip({ drinking = false }: { drinking?: boolean }) {
    return (
        <g transform="translate(0 56) scale(0.46)">
            <Bear sitting eyes="happy" pawL={[-16, -78]} pawR={[22, -78]} />
            <g transform="translate(4 -96)">
                <path d="M 8 -14 L 22 -66 L 40 -72" stroke="#EC407A" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M -24 -24 L -20 34 Q 0 42 20 34 L 24 -24 Z" fill="#E3F2FD" stroke="#90CAF9" strokeWidth={3} />
                <path d="M -22 -4 L -20 32 Q 0 40 20 32 L 22 -4 Z" fill="#FFB74D" />
                {drinking && (
                    <rect x={-22} y={-5} width={44} height={0} fill="#E3F2FD">
                        <animate attributeName="height" values="0;6;6;12;12;18" keyTimes="0;0.15;0.35;0.5;0.7;0.85" dur="3s" fill="freeze" />
                    </rect>
                )}
            </g>
            <ellipse cx={-16} cy={-66} rx={15} ry={13} fill="#6B3F20" />
            <ellipse cx={26} cy={-66} rx={15} ry={13} fill="#6B3F20" />
        </g>
    )
}

/** 小熊轻轻拍小狗的头 */
export function Pat() {
    return (
        <g transform="translate(-6 60) scale(0.42)">
            <g transform="translate(-70 0)">
                <Bear eyes="happy" mouth="smile" pawR={[118, -150]} />
            </g>
            <g transform="translate(90 0)">
                <Dog />
            </g>
            <path d="M 0 -14 C -14 -24 -8 -36 0 -28 C 8 -36 14 -24 0 -14 Z" transform="translate(150 -200) scale(1.6)" fill="#F06292" />
            <path d="M 44 -196 q 10 -14 22 -12 M 30 -214 q 6 -16 20 -18" stroke="#FFB300" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
    )
}

/** 地上挖的坑，旁边一堆土和一把小铲子 */
export function Pit() {
    return (
        <g>
            <ellipse cx={0} cy={18} rx={70} ry={26} fill="#8BC34A" />
            <ellipse cx={-6} cy={18} rx={44} ry={16} fill="#5D4037" />
            <ellipse cx={-6} cy={22} rx={34} ry={10} fill="#3E2723" />
            <path d="M 26 14 Q 44 -24 70 10 Z" fill="#8D6E63" />
            <circle cx={40} cy={-2} r={5} fill="#A1887F" />
            <path d="M 52 -2 L 70 -52" stroke="#795548" strokeWidth={6} strokeLinecap="round" />
            <path d="M 44 10 L 40 -8 Q 50 -14 60 -4 Z" fill="#90A4AE" transform="rotate(-8 50 0)" />
        </g>
    )
}

export function Sun() {
    return (
        <g>
            {Array.from({ length: 12 }, (_, i) => (
                <path key={i} d="M -7 -44 L 0 -62 L 7 -44 Z" fill="#FFB300" transform={`rotate(${i * 30})`} />
            ))}
            <circle r={40} fill="#FFD54F" />
            <Eye x={-13} y={-6} r={4.5} />
            <Eye x={13} y={-6} r={4.5} />
            <path d="M -12 10 Q 0 22 12 10" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <circle cx={-24} cy={8} r={6} fill="#FF8A65" opacity={0.6} />
            <circle cx={24} cy={8} r={6} fill="#FF8A65" opacity={0.6} />
        </g>
    )
}

export function Sock() {
    const path = 'M -14 -56 H 22 V 10 Q 22 20 32 24 L 46 30 Q 60 38 52 52 Q 46 60 30 56 L -6 44 Q -18 40 -16 28 Z'
    return (
        <g>
            <clipPath id="sock-shape">
                <path d={path} />
            </clipPath>
            <path d={path} fill="#FFFFFF" stroke="#E0E0E0" strokeWidth={2} />
            <g clipPath="url(#sock-shape)" fill="#42A5F5">
                <rect x={-20} y={-56} width={50} height={12} />
                <rect x={-20} y={-30} width={50} height={12} />
                <rect x={-20} y={-4} width={50} height={12} />
                <rect x={-30} y={22} width={100} height={12} />
                <circle cx={46} cy={48} r={14} fill="#EF5350" />
                <circle cx={-10} cy={40} r={12} fill="#EF5350" />
            </g>
            <rect x={-16} y={-62} width={40} height={10} rx={4} fill="#EF5350" />
        </g>
    )
}

export function Alligator() {
    const green = '#4CAF50'
    const dark = '#2E7D32'
    return (
        <g>
            <path d="M 34 6 Q 70 4 76 -10 Q 70 18 30 22 Z" fill={green} />
            <path d="M -62 6 L -24 6 L -24 18 L -62 16 Z" fill={dark} />
            <ellipse cx={4} cy={4} rx={40} ry={17} fill={green} />
            {[-18, -2, 14, 30].map((x) => (
                <path key={x} d={`M ${x - 7} -11 L ${x} -20 L ${x + 7} -11 Z`} fill={dark} />
            ))}
            <path d="M -30 -6 Q -70 -14 -78 0 L -30 4 Z" fill={green} />
            <path d="M -30 6 Q -70 6 -76 12 L -30 16 Z" fill={green} />
            <path d="M -74 2 L -70 7 L -66 2 L -62 7 L -58 2 L -54 7 L -50 2 L -46 7 L -42 2" stroke="#FFFFFF" strokeWidth={2.5} fill="none" strokeLinejoin="round" />
            <circle cx={-34} cy={-12} r={8} fill={green} />
            <Eye x={-34} y={-13} r={4} />
            <ellipse cx={-74} cy={-6} rx={2} ry={1.5} fill={dark} />
            {[-14, 22].map((x) => (
                <rect key={x} x={x} y={14} width={10} height={16} rx={4} fill={dark} />
            ))}
        </g>
    )
}

export function Igloo() {
    return (
        <g>
            <ellipse cx={0} cy={40} rx={74} ry={12} fill="#E3F2FD" />
            <path d="M -60 40 A 60 60 0 0 1 60 40 Z" fill="#FFFFFF" stroke="#90CAF9" strokeWidth={3} />
            <path d="M -56 22 H 56 M -46 4 H 46 M -30 -12 H 30 M -20 40 V 22 M 22 22 V 4 M -10 4 V -12 M 30 40 V 22 M -34 22 V 4" stroke="#BBDEFB" strokeWidth={3} />
            <path d="M -16 40 V 22 A 16 16 0 0 1 16 22 V 40 Z" fill="#455A64" />
        </g>
    )
}

/** 小瓢虫，代表昆虫 insect */
export function Insect() {
    return (
        <g>
            {[-22, 0, 22].map((y) => (
                <path key={y} d={`M -30 ${y} H 30`} stroke={INK} strokeWidth={4} strokeLinecap="round" transform={`rotate(${y / 2})`} />
            ))}
            <path d="M -8 -46 Q -16 -62 -26 -64 M 8 -46 Q 16 -62 26 -64" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
            <circle cx={0} cy={-38} r={16} fill={INK} />
            <circle cx={-6} cy={-42} r={4} fill="#FFFFFF" />
            <circle cx={6} cy={-42} r={4} fill="#FFFFFF" />
            <ellipse cx={0} cy={4} rx={36} ry={40} fill="#E53935" />
            <path d="M 0 -34 V 44" stroke={INK} strokeWidth={3} />
            {[
                [-16, -10, 7],
                [16, -10, 7],
                [-20, 16, 6],
                [20, 16, 6],
                [-10, 32, 5],
                [10, 32, 5],
            ].map(([x, y, r]) => (
                <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={INK} />
            ))}
            <ellipse cx={-18} cy={-18} rx={8} ry={4} fill="#FFFFFF" opacity={0.35} transform="rotate(-30 -18 -18)" />
        </g>
    )
}

export function Ink() {
    return (
        <g>
            <path d="M -30 -10 Q -34 -26 -16 -30 V -44 H 16 V -30 Q 34 -26 30 -10 V 40 Q 0 48 -30 40 Z" fill="#1E3A8A" />
            <path d="M -30 6 V 40 Q 0 48 30 40 V 6 Q 0 12 -30 6 Z" fill="#2563EB" />
            <rect x={-20} y={-56} width={40} height={14} rx={4} fill="#424242" />
            <path d="M -22 -6 V 30" stroke="#FFFFFF" strokeWidth={5} opacity={0.3} strokeLinecap="round" />
            <path d="M 52 14 Q 44 30 52 36 Q 60 30 52 14 Z" fill="#2563EB" />
            <ellipse cx={54} cy={46} rx={14} ry={4} fill="#2563EB" />
        </g>
    )
}

export function Nest() {
    return (
        <g>
            <ellipse cx={-22} cy={-4} rx={18} ry={13} fill="#B3E5FC" />
            <ellipse cx={2} cy={-10} rx={18} ry={13} fill="#81D4FA" />
            <ellipse cx={24} cy={-4} rx={18} ry={13} fill="#B3E5FC" />
            <path d="M -60 -2 Q -54 36 0 38 Q 54 36 60 -2 Z" fill="#A1887F" />
            <path d="M -58 4 Q 0 18 58 4 M -54 16 Q 0 30 54 16 M -44 28 Q 0 40 44 28" stroke="#6D4C41" strokeWidth={3} fill="none" />
            <path d="M -60 -2 Q 0 10 60 -2" stroke="#795548" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M -40 6 l 16 8 M -6 14 l 18 -6 M 22 10 l 16 8" stroke="#D7CCC8" strokeWidth={2.5} strokeLinecap="round" />
        </g>
    )
}

/** 捞蝴蝶的网兜 */
export function Net() {
    return (
        <g>
            <path d="M 60 56 L 6 -4" stroke="#A1887F" strokeWidth={8} strokeLinecap="round" />
            <path d="M -28 -40 Q -60 10 -26 40 Q 0 30 2 -6 Z" fill="#E1F5FE" opacity={0.9} />
            <path d="M -40 -26 Q -30 12 -12 30 M -26 -38 Q -16 6 -2 20 M -50 -6 Q -30 0 -4 0 M -44 14 Q -28 18 -14 22" stroke="#90CAF9" strokeWidth={2} fill="none" />
            <ellipse cx={-14} cy={-24} rx={28} ry={16} fill="none" stroke="#FFB300" strokeWidth={6} transform="rotate(40 -14 -24)" />
        </g>
    )
}

/** 机器人，"机器人说话"（把音一个一个分开说）关卡的提示图 */
export function Robot() {
    return (
        <g>
            <path d="M 0 -60 V -76" stroke="#90A4AE" strokeWidth={5} />
            <circle cx={0} cy={-80} r={7} fill="#EF5350">
                <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
            </circle>
            <rect x={-44} y={-60} width={88} height={64} rx={16} fill="#B0BEC5" />
            <rect x={-34} y={-50} width={68} height={44} rx={10} fill="#E3F2FD" />
            <circle cx={-15} cy={-32} r={7} fill="#1E88E5" />
            <circle cx={15} cy={-32} r={7} fill="#1E88E5" />
            <rect x={-16} y={-18} width={32} height={8} rx={3} fill="#1E88E5" />
            <path d="M -8 -18 V -10 M 0 -18 V -10 M 8 -18 V -10" stroke="#E3F2FD" strokeWidth={2} />
            <rect x={-52} y={-40} width={8} height={22} rx={4} fill="#90A4AE" />
            <rect x={44} y={-40} width={8} height={22} rx={4} fill="#90A4AE" />
            <rect x={-34} y={8} width={68} height={50} rx={12} fill="#90A4AE" />
            <circle cx={-12} cy={30} r={6} fill="#FFCA28" />
            <circle cx={8} cy={30} r={6} fill="#66BB6A" />
            <circle cx={24} cy={30} r={4} fill="#EF5350" />
        </g>
    )
}

export type PhonicsArtName =
    | 'ant'
    | 'pan'
    | 'pin'
    | 'tin'
    | 'tap'
    | 'nap'
    | 'sit'
    | 'sip'
    | 'pat'
    | 'pit'
    | 'sun'
    | 'sock'
    | 'alligator'
    | 'igloo'
    | 'insect'
    | 'ink'
    | 'nest'
    | 'net'
    | 'robot'

export function PhonicsArt({ name }: { name: PhonicsArtName }) {
    switch (name) {
        case 'ant':
            return <Ant />
        case 'pan':
            return <Pan />
        case 'pin':
            return <Pin />
        case 'tin':
            return <Tin />
        case 'tap':
            return <Drum />
        case 'nap':
            return <Nap />
        case 'sit':
            return <Sit />
        case 'sip':
            return <Sip />
        case 'pat':
            return <Pat />
        case 'pit':
            return <Pit />
        case 'sun':
            return <Sun />
        case 'sock':
            return <Sock />
        case 'alligator':
            return <Alligator />
        case 'igloo':
            return <Igloo />
        case 'insect':
            return <Insect />
        case 'ink':
            return <Ink />
        case 'nest':
            return <Nest />
        case 'net':
            return <Net />
        case 'robot':
            return <Robot />
    }
}
