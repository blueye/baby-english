import { COLOR_HEX, ColorName } from './colorThings'

export function Grass() {
    return (
        <g>
            <ellipse cy={57} rx={94} ry={23} fill="#ADE28C" />
            <path d="M-65 55Q-70 28 -88 16Q-63 18 -51 42Q-50 14 -36 2Q-39 34 -25 55Z" fill="#419447" />
            <path d="M-32 63Q-37 25 -57 11Q-30 14 -16 44Q-17 5 -1 -25Q4 13 11 37Q21 3 42 -8Q32 20 29 60Z" fill="#2E7D32" />
            <path d="M15 61Q22 34 44 25Q34 42 40 53Q58 29 81 25Q69 39 64 62Z" fill="#419447" />
            <path d="M-41 66Q-46 45 -66 36Q-43 37 -29 57Q-30 38 -21 26Q-17 50 -6 64Z" fill="#79BD54" />
        </g>
    )
}

export function Dress({ color }: { color: ColorName }) {
    const { fill, dark } = COLOR_HEX[color]
    return (
        <g strokeLinejoin="round">
            <path d="M-22 -78Q0 -52 22 -78L45 -66L64 -39L42 -23L30 -35L27 -13Q36 17 65 65Q0 89 -65 65Q-36 17 -27 -13L-30 -35L-42 -23L-64 -39L-45 -66Z" fill={fill} stroke={dark} strokeWidth={4} />
            <path d="M-27 -13Q0 -8 27 -13M-19 7L-36 59M19 7L36 59" fill="none" stroke={dark} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
            <path d="M-5 -12Q-30 -31 -26 -11Q-23 4 -5 -10M5 -12Q30 -31 26 -11Q23 4 5 -10" fill={dark} />
            <circle cy={-11} r={7} fill={dark} />
        </g>
    )
}

export function Star({ color }: { color: ColorName }) {
    const { fill, dark } = COLOR_HEX[color]
    return (
        <g strokeLinejoin="round">
            <path d="M0 -76L23 -28L76 -20L38 17L47 69L0 45L-47 69L-38 17L-76 -20L-23 -28Z" fill={fill} stroke={dark} strokeWidth={5} />
            <path d="M-20 -10L-8 -32" stroke="white" strokeOpacity={0.62} strokeWidth={7} strokeLinecap="round" />
        </g>
    )
}

export function BlueSky() {
    return (
        <g>
            <rect width={800} height={450} fill="#89D2FF" />
            <circle cx={688} cy={85} r={38} fill="#FFE682" />
            <path d="M93 131A24 24 0 0 1 112 109A31 31 0 0 1 170 111A26 26 0 0 1 198 138H96ZM398 92A20 20 0 0 1 419 75A27 27 0 0 1 467 76A22 22 0 0 1 490 99H402Z" fill="#F8FDFF" />
        </g>
    )
}
