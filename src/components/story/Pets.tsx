/**
 * 宠物主题的 6 种动物，风格与小熊一致。
 *
 * 坐标原点都在脚底（鱼在身体下沿）中间，朝向观众（鱼朝右）。
 * 高度大约：小狗 145、小猫 150、小鸟 120、鱼 70、狮子 160、老鼠 105。
 * 带 animate 参数的部件（摇尾巴、扇翅膀）在单词卡的静态图里不开启。
 */

const INK = '#2A1A12'

function Eye({ x, y, r = 5 }: { x: number; y: number; r?: number }) {
    return (
        <g>
            <circle cx={x} cy={y} r={r} fill={INK} />
            <circle cx={x + r * 0.35} cy={y - r * 0.4} r={r * 0.35} fill="#FFFFFF" />
        </g>
    )
}

/** 坐着的小狗，戴红项圈 */
export function Dog({ animate = false }: { animate?: boolean }) {
    const fur = '#E8B77D'
    const ear = '#9C6231'
    const light = '#FFF4E0'
    return (
        <g>
            <g>
                {animate && (
                    <animateTransform attributeName="transform" type="rotate" values="-15 30 -40;20 30 -40;-15 30 -40" dur="0.4s" repeatCount="indefinite" />
                )}
                <path d="M28 -40 Q58 -50 60 -80" stroke={fur} strokeWidth={12} strokeLinecap="round" fill="none" />
                <circle cx={60} cy={-82} r={7} fill={light} />
            </g>
            <ellipse cx={0} cy={-45} rx={40} ry={44} fill={fur} />
            <ellipse cx={0} cy={-42} rx={22} ry={30} fill={light} />
            <rect x={-25} y={-40} width={17} height={38} rx={8} fill={fur} />
            <rect x={8} y={-40} width={17} height={38} rx={8} fill={fur} />
            <ellipse cx={-16} cy={-3} rx={12} ry={6} fill={light} />
            <ellipse cx={16} cy={-3} rx={12} ry={6} fill={light} />
            <path d="M-26 -78 Q0 -66 26 -78" stroke="#E4574B" strokeWidth={8} strokeLinecap="round" fill="none" />
            <circle cx={0} cy={-66} r={6} fill="#FFD36B" stroke="#E0A91B" strokeWidth={1.5} />
            <ellipse cx={0} cy={-108} rx={38} ry={34} fill={fur} />
            <ellipse cx={0} cy={-124} rx={9} ry={14} fill={light} />
            <ellipse cx={-37} cy={-104} rx={12} ry={27} fill={ear} transform="rotate(18 -37 -104)" />
            <ellipse cx={37} cy={-104} rx={12} ry={27} fill={ear} transform="rotate(-18 37 -104)" />
            <Eye x={-15} y={-114} />
            <Eye x={15} y={-114} />
            <ellipse cx={0} cy={-93} rx={20} ry={14} fill={light} />
            <ellipse cx={0} cy={-100} rx={8} ry={5.5} fill={INK} />
            <ellipse cx={3} cy={-82} rx={5} ry={6} fill="#F08A8A" />
            <path d="M0 -95 V-89 M-8 -87 Q-4 -83 0 -89 Q4 -83 8 -87" stroke={INK} strokeWidth={2} strokeLinecap="round" fill="none" />
        </g>
    )
}

/** 坐着的橘猫，戴蓝项圈和铃铛 */
export function Cat({ animate = false }: { animate?: boolean }) {
    const fur = '#F2A65A'
    const stripe = '#D9822B'
    const light = '#FFE9CF'
    const pink = '#F7A6B8'
    return (
        <g>
            <g>
                {animate && (
                    <animateTransform attributeName="transform" type="rotate" values="-8 28 -18;8 28 -18;-8 28 -18" dur="1.6s" repeatCount="indefinite" />
                )}
                <path d="M26 -18 Q70 -20 64 -70 Q62 -86 52 -80" stroke={fur} strokeWidth={11} strokeLinecap="round" fill="none" />
            </g>
            <ellipse cx={0} cy={-42} rx={34} ry={42} fill={fur} />
            <ellipse cx={0} cy={-40} rx={18} ry={28} fill={light} />
            <rect x={-22} y={-38} width={15} height={36} rx={7} fill={fur} />
            <rect x={7} y={-38} width={15} height={36} rx={7} fill={fur} />
            <ellipse cx={-14} cy={-3} rx={10} ry={5.5} fill={light} />
            <ellipse cx={14} cy={-3} rx={10} ry={5.5} fill={light} />
            <path d="M-24 -76 Q0 -64 24 -76" stroke="#4FA3E0" strokeWidth={7} strokeLinecap="round" fill="none" />
            <circle cx={0} cy={-64} r={6} fill="#FFD36B" stroke="#E0A91B" strokeWidth={1.5} />
            <polygon points="-33,-112 -31,-152 -6,-127" fill={fur} />
            <polygon points="33,-112 31,-152 6,-127" fill={fur} />
            <polygon points="-27,-117 -27,-141 -12,-126" fill={pink} />
            <polygon points="27,-117 27,-141 12,-126" fill={pink} />
            <ellipse cx={0} cy={-100} rx={36} ry={31} fill={fur} />
            <path d="M-8 -127 V-117 M0 -130 V-119 M8 -127 V-117" stroke={stripe} strokeWidth={3} strokeLinecap="round" />
            <ellipse cx={-13} cy={-102} rx={4.5} ry={7} fill={INK} />
            <ellipse cx={13} cy={-102} rx={4.5} ry={7} fill={INK} />
            <circle cx={-11.5} cy={-105} r={1.8} fill="#FFFFFF" />
            <circle cx={14.5} cy={-105} r={1.8} fill="#FFFFFF" />
            <polygon points="-4,-92 4,-92 0,-87" fill={pink} />
            <path d="M0 -87 Q-4 -82 -8 -84 M0 -87 Q4 -82 8 -84" stroke={INK} strokeWidth={2} strokeLinecap="round" fill="none" />
            <path d="M-14 -91 L-38 -96 M-14 -87 L-38 -85 M14 -91 L38 -96 M14 -87 L38 -85" stroke="#7A5230" strokeWidth={1.5} strokeLinecap="round" />
        </g>
    )
}

/** 圆滚滚的蓝色小鹦鹉 */
export function Bird({ animate = false }: { animate?: boolean }) {
    const body = '#5DADE2'
    const wing = '#3C8DC5'
    const belly = '#D6EEFA'
    const beak = '#F7B733'
    const flap = (side: 1 | -1) =>
        animate ? (
            <animateTransform
                attributeName="transform"
                type="rotate"
                values={`0 ${side * 22} -66;${side * -40} ${side * 22} -66;0 ${side * 22} -66`}
                dur="0.25s"
                repeatCount="indefinite"
            />
        ) : null
    return (
        <g>
            <path d="M-9 -2 V-14 M9 -2 V-14 M-15 -2 H-3 M3 -2 H15" stroke={beak} strokeWidth={4} strokeLinecap="round" />
            <path d="M-18 -26 L-42 -4 L-26 -4 Z" fill={wing} />
            <g>
                {flap(-1)}
                <ellipse cx={-30} cy={-50} rx={12} ry={22} fill={wing} />
            </g>
            <g>
                {flap(1)}
                <ellipse cx={30} cy={-50} rx={12} ry={22} fill={wing} />
            </g>
            <ellipse cx={0} cy={-48} rx={32} ry={36} fill={body} />
            <ellipse cx={0} cy={-36} rx={20} ry={22} fill={belly} />
            <circle cx={0} cy={-88} r={26} fill={body} />
            <path d="M-2 -112 Q4 -128 14 -120" stroke={wing} strokeWidth={5} strokeLinecap="round" fill="none" />
            <ellipse cx={-17} cy={-80} rx={5} ry={3} fill="#F7A6B8" opacity={0.7} />
            <ellipse cx={17} cy={-80} rx={5} ry={3} fill="#F7A6B8" opacity={0.7} />
            <Eye x={-10} y={-92} r={4.5} />
            <Eye x={10} y={-92} r={4.5} />
            <polygon points="-6,-84 6,-84 0,-73" fill={beak} />
        </g>
    )
}

/** 金鱼，侧面朝右 */
export function Fish() {
    const body = '#FF8C42'
    const fin = '#F2994A'
    return (
        <g>
            <path d="M-32 -40 L-62 -64 Q-52 -40 -62 -16 Z" fill={fin} />
            <path d="M-10 -62 Q4 -86 20 -63 Z" fill={fin} />
            <path d="M-6 -18 Q2 -4 12 -18 Z" fill={fin} />
            <ellipse cx={0} cy={-40} rx={38} ry={26} fill={body} />
            <path d="M-16 -50 q7 6 0 12 M-4 -54 q7 6 0 12 M-4 -38 q7 6 0 12 M8 -46 q7 6 0 12" stroke={fin} strokeWidth={2.5} fill="none" strokeLinecap="round" />
            <circle cx={20} cy={-46} r={7} fill="#FFFFFF" />
            <Eye x={22} y={-46} r={4} />
            <ellipse cx={26} cy={-33} rx={5} ry={3} fill="#F7A6B8" opacity={0.8} />
            <path d="M34 -36 Q38 -34 36 -30" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
        </g>
    )
}

/** 坐着的小狮子 */
export function Lion() {
    const fur = '#F5C065'
    const mane = '#D9822B'
    const light = '#FFF1D6'
    const tuft = Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI * 2) / 12
        return { x: Math.cos(a) * 40, y: -110 + Math.sin(a) * 40 }
    })
    return (
        <g>
            <path d="M30 -24 Q66 -30 62 -62" stroke={fur} strokeWidth={9} strokeLinecap="round" fill="none" />
            <circle cx={62} cy={-66} r={9} fill={mane} />
            <ellipse cx={0} cy={-44} rx={40} ry={44} fill={fur} />
            <ellipse cx={0} cy={-40} rx={22} ry={28} fill={light} />
            <rect x={-25} y={-40} width={17} height={38} rx={8} fill={fur} />
            <rect x={8} y={-40} width={17} height={38} rx={8} fill={fur} />
            <ellipse cx={-16} cy={-3} rx={12} ry={6} fill={light} />
            <ellipse cx={16} cy={-3} rx={12} ry={6} fill={light} />
            <circle cx={0} cy={-110} r={46} fill={mane} />
            {tuft.map((p, i) => (
                <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={18} fill={mane} />
            ))}
            <circle cx={-27} cy={-137} r={11} fill={fur} />
            <circle cx={27} cy={-137} r={11} fill={fur} />
            <circle cx={-27} cy={-137} r={5} fill="#B8651F" />
            <circle cx={27} cy={-137} r={5} fill="#B8651F" />
            <circle cx={0} cy={-108} r={33} fill={fur} />
            <Eye x={-12} y={-115} r={4.5} />
            <Eye x={12} y={-115} r={4.5} />
            <ellipse cx={-8} cy={-96} rx={11} ry={9} fill={light} />
            <ellipse cx={8} cy={-96} rx={11} ry={9} fill={light} />
            <polygon points="-7,-105 7,-105 0,-97" fill="#8B4A2B" />
            <path d="M0 -97 V-91" stroke="#8B4A2B" strokeWidth={2} strokeLinecap="round" />
        </g>
    )
}

/** 灰色小老鼠 */
export function Mouse() {
    const fur = '#B9B9C9'
    const pink = '#F7A6B8'
    const light = '#E8E8F0'
    return (
        <g>
            <path d="M20 -12 Q52 -8 50 -34 Q48 -52 64 -54" stroke={pink} strokeWidth={4} strokeLinecap="round" fill="none" />
            <ellipse cx={0} cy={-30} rx={26} ry={30} fill={fur} />
            <ellipse cx={0} cy={-26} rx={14} ry={18} fill={light} />
            <ellipse cx={-12} cy={-2} rx={9} ry={4} fill={pink} />
            <ellipse cx={12} cy={-2} rx={9} ry={4} fill={pink} />
            <circle cx={-24} cy={-86} r={18} fill={fur} />
            <circle cx={24} cy={-86} r={18} fill={fur} />
            <circle cx={-24} cy={-86} r={11} fill={pink} />
            <circle cx={24} cy={-86} r={11} fill={pink} />
            <circle cx={0} cy={-64} r={25} fill={fur} />
            <Eye x={-9} y={-68} r={4} />
            <Eye x={9} y={-68} r={4} />
            <circle cx={0} cy={-56} r={4} fill={pink} />
            <path d="M-6 -56 L-28 -60 M-6 -53 L-28 -51 M6 -56 L28 -60 M6 -53 L28 -51" stroke="#7A7A8C" strokeWidth={1.5} strokeLinecap="round" />
            <ellipse cx={-16} cy={-36} rx={6} ry={9} fill={fur} />
            <ellipse cx={16} cy={-36} rx={6} ry={9} fill={fur} />
        </g>
    )
}
