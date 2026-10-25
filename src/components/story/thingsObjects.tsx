import Bear from './Bear'
import { Thing } from './thingsThings'

/**
 * 物品主题的十样东西，原点都在中心，大约占 100 x 100；风格与其他主题一致。
 * 玩具画成坐着的小熊玩偶（比小熊小一号，系红领结）。
 */

const INK = '#2A1A12'

function Basketball() {
    return (
        <g>
            <circle r={44} fill="#F28C28" />
            <path d="M -44 0 H 44 M 0 -44 V 44 M -30 -32 Q -6 0 -30 32 M 30 -32 Q 6 0 30 32" stroke="#9C4A12" strokeWidth={3.5} fill="none" />
            <ellipse cx={-16} cy={-20} rx={10} ry={6} fill="#FFFFFF" opacity={0.3} transform="rotate(-35 -16 -20)" />
        </g>
    )
}

function Football() {
    const patches: Array<[number, number]> = [
        [0, 0],
        [0, -30],
        [28, -10],
        [18, 24],
        [-18, 24],
        [-28, -10],
    ]
    return (
        <g>
            <circle r={44} fill="#FFFFFF" stroke="#BDBDBD" strokeWidth={3} />
            {patches.map(([x, y], i) => {
                const r = i === 0 ? 12 : 9
                const points = Array.from({ length: 5 }, (_, k) => {
                    const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5
                    return `${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)}`
                }).join(' ')
                return <polygon key={i} points={points} fill="#37474F" />
            })}
        </g>
    )
}

function Book() {
    return (
        <g>
            <rect x={-40} y={-30} width={80} height={60} rx={6} fill="#1E88E5" />
            <rect x={-40} y={-30} width={12} height={60} rx={4} fill="#1565C0" />
            <rect x={-20} y={-18} width={48} height={14} rx={4} fill="#FFFFFF" />
            <path d="M -16 -11 H 22" stroke="#90CAF9" strokeWidth={3} />
            <circle cx={4} cy={14} r={8} fill="#FFD54F" />
            <rect x={36} y={-26} width={5} height={52} fill="#FFFFFF" />
        </g>
    )
}

function Teddy() {
    return (
        <g transform="translate(0 46) scale(0.42)">
            <Bear sitting eyes="happy" armL={30} armR={30} />
            <polygon points="-14,-112 0,-104 -14,-96" fill="#E53935" />
            <polygon points="14,-112 0,-104 14,-96" fill="#E53935" />
            <circle cx={0} cy={-104} r={5} fill="#C62828" />
        </g>
    )
}

function Chair() {
    return (
        <g>
            <rect x={-30} y={-70} width={60} height={56} rx={10} fill="#F2994A" />
            <rect x={-22} y={-62} width={44} height={10} rx={4} fill="#F7B977" />
            <rect x={-38} y={-18} width={76} height={14} rx={6} fill="#E07B2B" />
            <path d="M -30 -4 V 66 M 30 -4 V 66" stroke="#B85F1E" strokeWidth={9} strokeLinecap="round" />
        </g>
    )
}

function Table() {
    return (
        <g>
            <rect x={-96} y={-46} width={192} height={16} rx={6} fill="#A0703F" />
            <path d="M -80 -30 V 48 M 80 -30 V 48" stroke="#8B5E3C" strokeWidth={12} strokeLinecap="round" />
        </g>
    )
}

function Bag() {
    return (
        <g>
            <path d="M -18 -36 Q 0 -60 18 -36" stroke="#C62828" strokeWidth={7} fill="none" strokeLinecap="round" />
            <rect x={-38} y={-38} width={76} height={84} rx={20} fill="#E53935" />
            <rect x={-26} y={0} width={52} height={34} rx={10} fill="#EF5350" />
            <path d="M -26 10 H 26" stroke="#C62828" strokeWidth={3} />
            <circle cx={0} cy={20} r={4} fill="#FFD54F" />
            <rect x={-38} y={-24} width={8} height={56} rx={3} fill="#C62828" />
            <rect x={30} y={-24} width={8} height={56} rx={3} fill="#C62828" />
        </g>
    )
}

function Pencil() {
    return (
        <g transform="rotate(-30)">
            <rect x={-46} y={-9} width={70} height={18} fill="#FDD835" />
            <path d="M -46 -9 H 24 M -46 0 H 24 M -46 9 H 24" stroke="#F9A825" strokeWidth={2} />
            <rect x={-56} y={-9} width={12} height={18} rx={3} fill="#F48FB1" />
            <rect x={-46} y={-9} width={6} height={18} fill="#B0BEC5" />
            <polygon points="24,-9 46,0 24,9" fill="#F5D6A8" />
            <polygon points="38,-3 46,0 38,3" fill={INK} />
        </g>
    )
}

function Cup() {
    return (
        <g>
            <path d="M 30 -18 Q 54 -18 50 4 Q 46 22 28 18" stroke="#26A69A" strokeWidth={8} fill="none" />
            <path d="M -32 -36 L 32 -36 L 26 34 Q 0 42 -26 34 Z" fill="#26A69A" />
            <ellipse cx={0} cy={-36} rx={32} ry={8} fill="#80CBC4" />
            <ellipse cx={0} cy={-36} rx={26} ry={5} fill="#FFFFFF" />
            <circle cx={-6} cy={4} r={9} fill="#FFFFFF" opacity={0.85} />
            <circle cx={10} cy={14} r={6} fill="#FFFFFF" opacity={0.85} />
        </g>
    )
}

function Hat() {
    return (
        <g>
            <ellipse cx={0} cy={14} rx={56} ry={14} fill="#1E88E5" />
            <path d="M -34 14 Q -36 -34 0 -36 Q 36 -34 34 14 Z" fill="#42A5F5" />
            <rect x={-34} y={-4} width={68} height={12} fill="#FDD835" />
            <circle cx={0} cy={-36} r={6} fill="#1565C0" />
        </g>
    )
}

export function ThingArt({ thing }: { thing: Thing }) {
    switch (thing) {
        case 'basketball':
            return <Basketball />
        case 'football':
            return <Football />
        case 'book':
            return <Book />
        case 'toy':
            return <Teddy />
        case 'chair':
            return <Chair />
        case 'table':
            return <Table />
        case 'bag':
            return <Bag />
        case 'pencil':
            return <Pencil />
        case 'cup':
            return <Cup />
        case 'hat':
            return <Hat />
    }
}
