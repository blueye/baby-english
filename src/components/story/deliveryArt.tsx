import React from 'react'
import Bear from './Bear'

/**
 * 故事 Happy Delivery（交通主题）的道具和布景：送货帽、包裹、梳子、公交车、火车、摩托车、火箭、马路和铁轨。
 * 故事动画（deliveryScenes.tsx）和单词卡（tools/delivery-cards.tsx）共用。
 * 车辆都是侧面朝右，原点在车底中间的地面上；passenger 为 true 时车窗里露出小熊的头。
 */

/** 车窗里的小熊头，(x, y) 为脸的中心 */
function Passenger({ x, y, s = 0.3 }: { x: number; y: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y + 170 * s}) scale(${s})`}>
            <Bear headOnly eyes="happy" mouth="big" />
        </g>
    )
}

function Wheel({ x, y, r, spin = false }: { x: number; y: number; r: number; spin?: boolean }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <circle r={r} fill="#37474F" />
            <circle r={r * 0.45} fill="#B0BEC5" />
            <path d={`M0 ${-r * 0.45} V${r * 0.45} M${-r * 0.45} 0 H${r * 0.45}`} stroke="#78909C" strokeWidth={3}>
                {spin && <animateTransform attributeName="transform" type="rotate" values="0;360" dur="0.6s" repeatCount="indefinite" />}
            </path>
        </g>
    )
}

/** 红色送货帽，帽檐朝右，戴在小熊两耳之间；坐标同小熊 */
export function DeliveryCap() {
    return (
        <g>
            <path d="M-38 -200 Q-40 -246 0 -248 Q40 -246 38 -200 Z" fill="#E53935" />
            <path d="M24 -204 H78 Q82 -196 72 -192 H24 Z" fill="#B71C1C" />
            <circle cx={0} cy={-226} r={9} fill="#FFD54F" />
        </g>
    )
}

/** 送货的小熊：戴着送货帽，双手抱着包裹 */
export function DeliveryBear({ eyes = 'happy', mouth = 'big' }: Pick<React.ComponentProps<typeof Bear>, 'eyes' | 'mouth'>) {
    return (
        <g>
            <Bear eyes={eyes} mouth={mouth} pawL={[-30, -84]} pawR={[30, -84]} />
            <DeliveryCap />
            <g transform="translate(0 -52)">
                <Parcel />
            </g>
        </g>
    )
}

/** 包裹，原点在底部中间 */
export function Parcel() {
    return (
        <g strokeLinejoin="round">
            <rect x={-40} y={-56} width={80} height={56} rx={4} fill="#D7A86E" stroke="#9C6A35" strokeWidth={3} />
            <path d="M0 -56 V0" stroke="#F2D9A8" strokeWidth={10} />
            <path d="M-40 -56 L-30 -66 H50 L40 -56" fill="#E5BC86" stroke="#9C6A35" strokeWidth={3} />
            <path d="M-14 -22 L14 -42" stroke="#B5784A" strokeWidth={3} strokeLinecap="round" />
        </g>
    )
}

/** 梳子，原点在中间 */
export function Comb() {
    return (
        <g strokeLinejoin="round">
            <path
                d={`M-72 -18 H72 V6 ${Array.from({ length: 12 }, (_, i) => {
                    const x = 66 - i * 12
                    return `H${x} V34 H${x - 6} V6`
                }).join(' ')} H-72 Z`}
                fill="#F48FB1"
                stroke="#D81B60"
                strokeWidth={3}
            />
            <path d="M-60 -8 H60" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
        </g>
    )
}

export function Bus({ passenger = false, spin = false }: { passenger?: boolean; spin?: boolean }) {
    return (
        <g strokeLinejoin="round">
            <rect x={-150} y={-160} width={300} height={136} rx={20} fill="#FFC83D" stroke="#C98A10" strokeWidth={4} />
            <rect x={-150} y={-74} width={300} height={14} fill="#FFFFFF" opacity={0.85} />
            {[-136, -76, -16].map((x) => (
                <rect key={x} x={x} y={-142} width={50} height={46} rx={8} fill="#BFE6FF" stroke="#C98A10" strokeWidth={3} />
            ))}
            <rect x={48} y={-142} width={40} height={112} rx={6} fill="#BFE6FF" stroke="#C98A10" strokeWidth={3} />
            <path d="M68 -142 V-30" stroke="#C98A10" strokeWidth={3} />
            <path d="M104 -142 H134 Q146 -142 146 -126 V-96 H104 Z" fill="#BFE6FF" stroke="#C98A10" strokeWidth={3} />
            <circle cx={140} cy={-46} r={8} fill="#FFF59D" stroke="#C98A10" strokeWidth={2} />
            {passenger && <Passenger x={-51} y={-114} s={0.36} />}
            <Wheel x={-90} y={-24} r={24} spin={spin} />
            <Wheel x={90} y={-24} r={24} spin={spin} />
        </g>
    )
}

export function Train({ passenger = false, spin = false }: { passenger?: boolean; spin?: boolean }) {
    return (
        <g strokeLinejoin="round">
            <rect x={-176} y={-140} width={170} height={110} rx={14} fill="#42A5F5" stroke="#1565C0" strokeWidth={4} />
            {[-160, -90].map((x) => (
                <rect key={x} x={x} y={-124} width={54} height={44} rx={8} fill="#E3F2FD" stroke="#1565C0" strokeWidth={3} />
            ))}
            <path d="M-6 -60 H20" stroke="#5D4037" strokeWidth={6} />
            <rect x={20} y={-176} width={74} height={146} rx={10} fill="#E53935" stroke="#B71C1C" strokeWidth={4} />
            <rect x={14} y={-186} width={86} height={16} rx={6} fill="#B71C1C" />
            <rect x={34} y={-160} width={46} height={42} rx={8} fill="#FFF8E1" stroke="#B71C1C" strokeWidth={3} />
            <rect x={94} y={-112} width={84} height={82} rx={12} fill="#E53935" stroke="#B71C1C" strokeWidth={4} />
            <rect x={140} y={-148} width={22} height={38} rx={4} fill="#455A64" />
            <path d="M178 -30 L196 -4 H170 Z" fill="#FFC107" stroke="#B71C1C" strokeWidth={3} />
            {passenger && <Passenger x={57} y={-142} s={0.26} />}
            {[-146, -40, 54, 130].map((x) => (
                <Wheel key={x} x={x} y={-20} r={20} spin={spin} />
            ))}
        </g>
    )
}

/** 火车烟囱冒出的烟，原点在烟囱口 */
export function Smoke() {
    return (
        <g fill="#ECEFF1">
            {[0, 0.6, 1.2].map((delay) => (
                <circle key={delay} r={14} opacity={0}>
                    <animate attributeName="opacity" values="0.9;0" dur="1.8s" begin={`${delay}s`} repeatCount="indefinite" />
                    <animate attributeName="r" values="10;26" dur="1.8s" begin={`${delay}s`} repeatCount="indefinite" />
                    <animateTransform attributeName="transform" type="translate" values="0 0;-50 -70" dur="1.8s" begin={`${delay}s`} repeatCount="indefinite" />
                </circle>
            ))}
        </g>
    )
}

/** 骑在摩托车上的小熊 */
export function Motorcycle({ rider = true, spin = false }: { rider?: boolean; spin?: boolean }) {
    return (
        <g strokeLinejoin="round" strokeLinecap="round">
            {rider && (
                <g transform="translate(-14 -64) scale(0.62)">
                    <Bear sitting eyes="happy" mouth="big" pawL={[70, -110]} pawR={[90, -104]} />
                    <DeliveryCap />
                </g>
            )}
            <path d="M-84 -40 L-40 -86 H34 L70 -56 L96 -40" fill="none" stroke="#546E7A" strokeWidth={8} />
            <path d="M-60 -78 Q-60 -104 -30 -104 H22 Q40 -104 44 -86 L30 -64 H-46 Z" fill="#E53935" stroke="#B71C1C" strokeWidth={4} />
            <path d="M-58 -100 H-6 Q0 -100 -2 -92 H-56 Z" fill="#37474F" />
            <path d="M44 -86 L64 -128 M54 -128 H80" stroke="#37474F" strokeWidth={8} />
            <circle cx={82} cy={-92} r={10} fill="#FFF59D" stroke="#B71C1C" strokeWidth={3} />
            <Wheel x={-80} y={-34} r={34} spin={spin} />
            <Wheel x={84} y={-34} r={34} spin={spin} />
        </g>
    )
}

/** 立着的火箭，原点在尾翼底部中间；flame 时尾部喷火 */
export function Rocket({ passenger = false, flame = false }: { passenger?: boolean; flame?: boolean }) {
    return (
        <g strokeLinejoin="round">
            {flame && (
                <path d="M-26 -30 Q-30 20 0 54 Q30 20 26 -30 Z" fill="#FFB300">
                    <animateTransform attributeName="transform" type="scale" values="1 1;1 1.25;1 1" dur="0.3s" repeatCount="indefinite" />
                </path>
            )}
            {flame && <path d="M-14 -30 Q-14 4 0 24 Q14 4 14 -30 Z" fill="#FFF176" />}
            <path d="M-46 -90 L-84 -10 L-40 -30 Z M46 -90 L84 -10 L40 -30 Z" fill="#E53935" stroke="#B71C1C" strokeWidth={4} />
            <path d="M0 -290 Q52 -230 50 -120 L40 -30 H-40 L-50 -120 Q-52 -230 0 -290 Z" fill="#ECEFF1" stroke="#78909C" strokeWidth={4} />
            <path d="M0 -290 Q30 -258 40 -226 H-40 Q-30 -258 0 -290 Z" fill="#E53935" stroke="#B71C1C" strokeWidth={4} />
            <circle cx={0} cy={-162} r={32} fill="#BFE6FF" stroke="#78909C" strokeWidth={6} />
            {passenger && <Passenger x={0} y={-160} s={0.38} />}
            <path d="M-30 -60 H30" stroke="#B0BEC5" strokeWidth={4} />
        </g>
    )
}

/** 公交站牌，原点在杆底 */
export function BusStop() {
    return (
        <g>
            <rect x={-5} y={-190} width={10} height={190} fill="#78909C" />
            <circle cx={0} cy={-200} r={30} fill="#1E88E5" stroke="#FFFFFF" strokeWidth={5} />
            <text x={0} y={-191} textAnchor="middle" fontSize={26} fontWeight="bold" fill="#FFFFFF" fontFamily="Nunito, Arial, sans-serif">
                BUS
            </text>
        </g>
    )
}

/** 天空、草地和横穿画面的马路；rails 时马路换成铁轨 */
export function Street({ rails = false }: { rails?: boolean }) {
    return (
        <g>
            <rect width={800} height={450} fill="#CDEBFA" />
            <path d="M0 300 Q160 250 330 296 Q520 246 800 290 V450 H0 Z" fill="#B5E09A" />
            <ellipse cx={150} cy={86} rx={56} ry={20} fill="#FFFFFF" />
            <ellipse cx={600} cy={70} rx={44} ry={16} fill="#FFFFFF" />
            {rails ? (
                <g>
                    <rect y={392} width={800} height={30} fill="#A1887F" />
                    {Array.from({ length: 21 }, (_, i) => (
                        <rect key={i} x={i * 40 + 6} y={392} width={16} height={30} fill="#6D4C41" />
                    ))}
                    <path d="M0 398 H800 M0 416 H800" stroke="#546E7A" strokeWidth={5} />
                </g>
            ) : (
                <g>
                    <rect y={360} width={800} height={70} fill="#90A4AE" />
                    <path d="M0 395 H800" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="40 30" />
                </g>
            )}
        </g>
    )
}
