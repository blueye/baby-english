import { Bob, SlideIn, Sway } from '@/components/story/sceneKit'
import { BookArt, Crescent, Dots, FONT, Flit, Flutter, Gutter, HappyFace, SleepyFace, Stars, Tower, Zzz } from './bookKit'

/**
 * 绘本 Night Time 的画：封面和 7 个跨页，按书的内容和构图重画。
 * 文字不画在图里，由阅读器按 src/data/books/night-time.json 的位置叠在上面。
 */

const NIGHT = '#22306B'
const CREAM = '#F3EBD6'

// ===== 封面 =====

function LittleFox({ x, y }: { x: number; y: number }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <path d="M-34 -6 Q-70 -30 -78 -4 Q-66 6 -34 2Z" fill="#E07B39" />
            <path d="M-78 -4 Q-74 4 -64 4 L-70 -6Z" fill="#FFFFFF" />
            <ellipse cx={0} cy={-6} rx={36} ry={14} fill="#E07B39" />
            <rect x={-26} y={2} width={5} height={18} fill="#4A2F22" />
            <rect x={18} y={2} width={5} height={18} fill="#4A2F22" />
            <path d="M24 -14 L36 -38 L44 -16 L70 -10 L40 -2Z" fill="#E07B39" />
            <path d="M70 -10 L64 -8 L66 -12Z" fill="#2A2A3A" />
            <circle cx={44} cy={-14} r={2} fill="#2A2A3A" />
        </g>
    )
}

function RoundTree({ x, y, r, fill, trunk = '#1D2A55' }: { x: number; y: number; r: number; fill: string; trunk?: string }) {
    return (
        <g>
            <rect x={x - 4} y={y} width={8} height={r * 1.4} fill={trunk} />
            <circle cx={x} cy={y} r={r} fill={fill} />
            <path d={`M${x} ${y + r * 0.8} L${x} ${y - r * 0.5} M${x} ${y} L${x - r * 0.5} ${y - r * 0.4} M${x} ${y + r * 0.3} L${x + r * 0.5} ${y - r * 0.2}`} stroke={trunk} strokeWidth={3} fill="none" opacity={0.7} />
        </g>
    )
}

function SmallOwl({ x, y, size = 1, asleep = false }: { x: number; y: number; size?: number; asleep?: boolean }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <ellipse cx={0} cy={4} rx={14} ry={18} fill="#3A2E3A" />
            <path d="M-12 -12 L-8 -20 L-3 -12Z M12 -12 L8 -20 L3 -12Z" fill="#3A2E3A" />
            {asleep ? (
                <path d="M-9 -4 q4 4 8 0 M1 -4 q4 4 8 0" stroke="#F6D95B" strokeWidth={2} fill="none" strokeLinecap="round" />
            ) : (
                <>
                    <circle cx={-5} cy={-4} r={4.5} fill="#F6D95B" />
                    <circle cx={5} cy={-4} r={4.5} fill="#F6D95B" />
                    <circle cx={-5} cy={-4} r={1.8} fill="#1A1A1A" />
                    <circle cx={5} cy={-4} r={1.8} fill="#1A1A1A" />
                </>
            )}
        </g>
    )
}

function Lamp({ x, top, bottom, lit = true }: { x: number; top: number; bottom: number; lit?: boolean }) {
    return (
        <g>
            <rect x={x - 3} y={top} width={6} height={bottom - top} fill="#1E2440" />
            <path d={`M${x - 14} ${top - 30} L${x + 14} ${top - 30} L${x + 9} ${top} L${x - 9} ${top}Z`} fill={lit ? '#FFF6C2' : '#6D7AA8'} stroke="#1E2440" strokeWidth={3} />
            <path d={`M${x - 10} ${top - 38} L${x + 10} ${top - 38} L${x} ${top - 46}Z`} fill="#1E2440" />
        </g>
    )
}

function CoverBase() {
    return (
        <>
            <rect width={800} height={450} fill="#2C3C86" />
            <Dots dots={[[40, 30], [140, 90], [230, 160], [300, 30], [520, 160], [600, 90], [690, 140], [770, 80], [360, 120], [460, 30]]} />
            <Stars stars={[[90, 60, 9], [170, 130, 6], [260, 50, 7], [560, 50, 8], [650, 112, 6], [722, 40, 9], [748, 180, 6], [60, 190, 6], [330, 110, 5], [486, 118, 5]]} />
            <Crescent x={410} y={70} r={40} />
            <text x={400} y={150} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#F79A4B">
                peep inside
            </text>
            <Tower x={14} y={180} w={64} h={230} fill="#1A2352" roof="spire" seed={1} />
            <Tower x={78} y={262} w={58} h={150} fill="#202B5E" seed={2} />
            <Tower x={136} y={300} w={86} h={110} fill="#1A2352" seed={3} />
            <Tower x={222} y={286} w={60} h={124} fill="#202B5E" roof="step" seed={4} />
            <Tower x={282} y={304} w={96} h={106} fill="#1A2352" seed={0} />
            <Tower x={378} y={292} w={70} h={118} fill="#202B5E" seed={2} />
            <Tower x={448} y={300} w={90} h={110} fill="#1A2352" seed={1} />
            <Tower x={538} y={280} w={60} h={130} fill="#202B5E" roof="spire" seed={3} />
            <Tower x={598} y={262} w={80} h={150} fill="#1A2352" seed={4} />
            <Tower x={678} y={196} w={108} h={214} fill="#202B5E" roof="step" seed={0} />
            <path d="M0 380 Q200 352 400 372 T800 362 V450 H0Z" fill="#3B6F86" />
            <ellipse cx={560} cy={412} rx={170} ry={36} fill="#E4EA7A" opacity={0.75} />
            <Lamp x={600} top={318} bottom={414} />
            <circle cx={600} cy={304} r={30} fill="#FFF6C2" opacity={0.2} />
            <RoundTree x={120} y={334} r={58} fill="#5D7FC0" />
            <SmallOwl x={106} y={326} />
            <RoundTree x={736} y={330} r={52} fill="#5D7FC0" />
            <RoundTree x={268} y={356} r={34} fill="#4C6DB0" />
            <LittleFox x={420} y={420} />
        </>
    )
}

// ===== 跨页 1：小镇和面包房 =====

function WindowGlass({ x, y, w, h, fill = '#26315E' }: { x: number; y: number; w: number; h: number; fill?: string }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={3} fill={fill} stroke="#F3E9D8" strokeWidth={3} />
            <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#F3E9D8" strokeWidth={2} />
            <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#F3E9D8" strokeWidth={2} />
        </g>
    )
}

function Chef({ x, y, armUp = false }: { x: number; y: number; armUp?: boolean }) {
    return (
        <g>
            <rect x={x - 15} y={y + 12} width={30} height={40} rx={10} fill="#FFFFFF" stroke="#E2D6C2" strokeWidth={1.5} />
            <HappyFace x={x} y={y} r={12} hair="#6B4A32" />
            <path d={`M${x - 11} ${y - 10} Q${x - 16} ${y - 26} ${x - 6} ${y - 26} Q${x} ${y - 34} ${x + 6} ${y - 26} Q${x + 16} ${y - 26} ${x + 11} ${y - 10}Z`} fill="#FFFFFF" stroke="#E2D6C2" strokeWidth={1.5} />
            {armUp && <rect x={x + 12} y={y + 4} width={8} height={22} rx={4} fill="#FFFFFF" stroke="#E2D6C2" strokeWidth={1.5} transform={`rotate(-30 ${x + 16} ${y + 16})`} />}
        </g>
    )
}

function Loaf({ x, y, raw = false }: { x: number; y: number; raw?: boolean }) {
    return (
        <g>
            <ellipse cx={x} cy={y} rx={13} ry={7} fill={raw ? '#F3E3C3' : '#D9954A'} />
            <path d={`M${x - 6} ${y - 4} l4 6 M${x} ${y - 5} l4 6 M${x + 6} ${y - 4} l3 5`} stroke={raw ? '#D8C49E' : '#A7652A'} strokeWidth={1.5} />
        </g>
    )
}

function BakeryInside() {
    return (
        <g>
            <rect x={480} y={190} width={280} height={220} fill="#F6D98A" />
            <rect x={480} y={376} width={280} height={34} fill="#D9A066" />
            <circle cx={620} cy={196} r={9} fill="#FFF6C2" />
            <line x1={620} y1={190} x2={620} y2={187} stroke="#6B3A2E" strokeWidth={2} />
            <Chef x={515} y={262} armUp />
            <Chef x={575} y={266} />
            <Chef x={635} y={262} armUp />
            <rect x={680} y={238} width={72} height={92} rx={6} fill="#5A5F6E" />
            <rect x={690} y={262} width={52} height={36} rx={4} fill="#F59A3B">
                <animate attributeName="fill" values="#F59A3B;#FFC25C;#F59A3B" dur="1.6s" repeatCount="indefinite" />
            </rect>
            <Loaf x={704} y={282} />
            <Loaf x={728} y={282} />
            <rect x={480} y={312} width={196} height={18} fill="#C58A55" />
            <rect x={480} y={308} width={196} height={6} fill="#A86F3E" />
            <ellipse cx={515} cy={302} rx={18} ry={8} fill="#8FB8D8" />
            <g transform="translate(515 300)">
                <Sway deg={20} dur={0.7}>
                    <line x1={0} y1={0} x2={6} y2={-22} stroke="#A86F3E" strokeWidth={4} strokeLinecap="round" />
                </Sway>
            </g>
            <g transform="translate(575 304)">
                <ellipse cx={0} cy={0} rx={18} ry={8} fill="#F3E3C3">
                    <animate attributeName="ry" values="8;4;8" dur="0.8s" repeatCount="indefinite" />
                    <animate attributeName="rx" values="18;22;18" dur="0.8s" repeatCount="indefinite" />
                </ellipse>
            </g>
            <Loaf x={622} y={302} raw />
            <Loaf x={650} y={302} raw />
        </g>
    )
}

function BakeryFront() {
    return (
        <g>
            <rect x={480} y={190} width={280} height={220} fill="#B8664B" />
            {Array.from({ length: 15 }, (_, r) => (
                <g key={r} stroke="#9D523B" strokeWidth={1.5}>
                    <line x1={480} y1={190 + r * 15} x2={760} y2={190 + r * 15} />
                    {Array.from({ length: 10 }, (_, c) => (
                        <line key={c} x1={480 + c * 30 + (r % 2) * 15} y1={190 + r * 15} x2={480 + c * 30 + (r % 2) * 15} y2={205 + r * 15} />
                    ))}
                </g>
            ))}
            {[[500, 206, 70, 62], [590, 206, 70, 62], [680, 206, 62, 62], [500, 300, 70, 62], [680, 300, 62, 62]].map(([x, y, w, h], i) => (
                <g key={i}>
                    <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={4} fill="#FFE9A8" opacity={0.35} />
                    <WindowGlass x={x} y={y} w={w} h={h} fill="#FFD95E" />
                </g>
            ))}
            <path d="M612 236 q-5 -12 4 -12 q4 -8 10 0 q9 0 4 12Z" fill="#E9A93C" opacity={0.6} />
            <rect x={596} y={300} width={60} height={110} rx={4} fill="#6B3A2E" />
            <rect x={606} y={310} width={40} height={34} rx={3} fill="#FFD95E" />
            <circle cx={646} cy={360} r={4} fill="#E9C46A" />
        </g>
    )
}

function TownBase() {
    return (
        <>
            <rect width={800} height={450} fill={NIGHT} />
            <Dots dots={[[380, 30], [360, 160], [420, 120], [740, 130], [790, 30], [450, 92], [300, 150]]} />
            <Stars stars={[[370, 96, 7], [700, 40, 6], [410, 170, 5], [790, 110, 6], [330, 170, 4]]} />
            <Crescent x={752} y={62} r={26} />
            <rect x={0} y={400} width={800} height={50} fill="#1A2350" />
            <rect x={0} y={398} width={800} height={4} fill="#3A4680" />
            {/* 小房子 */}
            <path d="M8 244 L76 194 L144 244Z" fill="#3F5A93" />
            <rect x={16} y={240} width={120} height={160} fill="#6E8FC9" />
            <WindowGlass x={32} y={262} w={32} h={36} />
            <WindowGlass x={88} y={262} w={32} h={36} />
            <WindowGlass x={32} y={320} w={32} h={36} />
            <rect x={88} y={340} width={32} height={60} rx={3} fill="#3B2C4A" />
            <path d="M128 232 L201 188 L274 232Z" fill="#8E4F70" />
            <rect x={136} y={228} width={130} height={172} fill="#D9A3BF" />
            <circle cx={201} cy={212} r={9} fill="#26315E" stroke="#F3E9D8" strokeWidth={2} />
            <rect x={168} y={250} width={70} height={70} fill="#3E4A86" />
            <ellipse cx={203} cy={262} rx={22} ry={7} fill="#F6D98A" opacity={0.35} />
            <rect x={172} y={296} width={62} height={20} rx={4} fill="#F2B84B" />
            <rect x={174} y={282} width={22} height={12} rx={5} fill="#FFFFFF" />
            <SleepyFace x={186} y={286} r={10} />
            <Zzz x={212} y={280} size={0.7} />
            <WindowGlass x={150} y={340} w={34} h={40} />
            <WindowGlass x={222} y={340} w={34} h={40} />
            <rect x={262} y={238} width={128} height={10} fill="#3E6E68" />
            <rect x={350} y={214} width={16} height={26} fill="#3E6E68" />
            <rect x={266} y={246} width={120} height={154} fill="#76AFA4" />
            <WindowGlass x={280} y={262} w={40} h={36} />
            <WindowGlass x={334} y={262} w={40} h={36} />
            <path d="M300 400 V336 A30 22 0 0 1 360 336 V400Z" fill="#F1D18A" />
            <ellipse cx={330} cy={390} rx={24} ry={9} fill="#B07A3E" />
            <ellipse cx={330} cy={380} rx={18} ry={10} fill="#E8C79A" />
            <circle cx={316} cy={376} r={8} fill="#E8C79A" />
            <path d="M310 372 q-6 6 -2 12" stroke="#B8946A" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M313 377 q3 2 6 0" stroke="#3B2A22" strokeWidth={1.5} fill="none" />
            <Zzz x={340} y={366} color="#6B4A32" size={0.6} />
            {/* 面包房 */}
            <path d="M456 154 L620 106 L784 154Z" fill="#6B3A2E" />
            <rect x={700} y={100} width={26} height={40} fill="#6B3A2E" />
            {[0, 1, 2].map((i) => (
                <circle key={i} cx={713} cy={88} r={10 + i * 3} fill="#E8ECF5" opacity={0}>
                    <animate attributeName="cy" values="90;40" dur="3s" begin={`${i}s`} repeatCount="indefinite" />
                    <animate attributeName="cx" values="713;672" dur="3s" begin={`${i}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0" dur="3s" begin={`${i}s`} repeatCount="indefinite" />
                </circle>
            ))}
            <rect x={470} y={150} width={300} height={260} fill="#B8664B" />
            <rect x={560} y={158} width={120} height={26} rx={6} fill="#F3E2B8" />
            <text x={620} y={177} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={16} fill="#6B3A2E">
                BAKERY
            </text>
            <BakeryInside />
            <Gutter />
        </>
    )
}

function Shutter({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={2} fill={fill} stroke="#2E3B6B" strokeWidth={2} />
            {Array.from({ length: Math.floor(h / 9) - 1 }, (_, i) => (
                <line key={i} x1={x + 4} y1={y + 9 + i * 9} x2={x + w - 4} y2={y + 9 + i * 9} stroke="#2E3B6B" strokeWidth={1.5} opacity={0.6} />
            ))}
        </g>
    )
}

// ===== 跨页 2：路灯和蝙蝠 =====

function Moth({ color }: { color: string }) {
    return (
        <g>
            <Flutter dur={0.22}>
                <ellipse cx={-7} cy={-2} rx={9} ry={6} fill={color} />
                <ellipse cx={7} cy={-2} rx={9} ry={6} fill={color} />
                <circle cx={-7} cy={-2} r={2.5} fill="#5A3E2B" />
                <circle cx={7} cy={-2} r={2.5} fill="#5A3E2B" />
            </Flutter>
            <ellipse cx={0} cy={0} rx={2.5} ry={8} fill="#5A3E2B" />
        </g>
    )
}

function Bush({ circles, fill }: { circles: Array<[number, number, number]>; fill: string }) {
    return (
        <g fill={fill}>
            {circles.map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r} />
            ))}
        </g>
    )
}

function GlowWorm({ x, y, begin = 0 }: { x: number; y: number; begin?: number }) {
    return (
        <g>
            <circle cx={x} cy={y} r={16} fill="#F7F27A" opacity={0.3}>
                <animate attributeName="opacity" values="0.15;0.5;0.15" dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" />
            </circle>
            <ellipse cx={x} cy={y} rx={7} ry={4} fill="#F7F27A" />
            <circle cx={x - 7} cy={y - 1} r={3} fill="#4A3A22" />
        </g>
    )
}

function BatFace({ x, y, awake }: { x: number; y: number; awake: boolean }) {
    // 倒挂着，所以耳朵朝下
    return (
        <g>
            <path d={`M${x - 16} ${y + 6} L${x - 20} ${y + 26} L${x - 6} ${y + 14}Z M${x + 16} ${y + 6} L${x + 20} ${y + 26} L${x + 6} ${y + 14}Z`} fill="#2B2F45" />
            <circle cx={x} cy={y} r={20} fill="#2B2F45" />
            <ellipse cx={x} cy={y - 2} rx={14} ry={12} fill="#D9A77A" />
            {awake ? (
                <>
                    <circle cx={x - 5} cy={y + 1} r={2.4} fill="#2A2A3A" />
                    <circle cx={x + 5} cy={y + 1} r={2.4} fill="#2A2A3A" />
                    <path d={`M${x - 4} ${y - 6} q4 -4 8 0`} stroke="#2A2A3A" strokeWidth={1.6} fill="none" strokeLinecap="round" />
                </>
            ) : (
                <>
                    <path d={`M${x - 8} ${y + 1} q3 -3 6 0 M${x + 2} ${y + 1} q3 -3 6 0`} stroke="#2A2A3A" strokeWidth={1.6} fill="none" strokeLinecap="round" />
                    <line x1={x - 3} y1={y - 6} x2={x + 3} y2={y - 6} stroke="#2A2A3A" strokeWidth={1.6} strokeLinecap="round" />
                </>
            )}
        </g>
    )
}

/** 收起翅膀倒挂的蝙蝠，(x, y) 是爪子 */
function WrappedBat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
            <path d={`M${x - 4} ${y} v8 M${x + 4} ${y} v8`} stroke="#2B2F45" strokeWidth={3} />
            <ellipse cx={x} cy={y + 50} rx={24} ry={44} fill="#2B2F45" />
            <path d={`M${x - 8} ${y + 20} q-6 30 4 62 M${x + 8} ${y + 20} q6 30 -4 62`} stroke="#454B6A" strokeWidth={2} fill="none" />
            <BatFace x={x} y={y + 92} awake={false} />
        </g>
    )
}

const BAT_X = 560
const BAT_BODY = 'M505 220 Q505 112 560 112 Q615 112 615 220 Q615 300 560 300 Q505 300 505 220Z'

function BatWings({ side }: { side: 'left' | 'right' }) {
    const ridges = side === 'left' ? 'M520 140 q-4 70 10 150 M540 128 q-6 80 6 170' : 'M600 140 q4 70 -10 150 M580 128 q6 80 -6 170'
    return (
        <g>
            <path d={BAT_BODY} fill="#2B2F45" />
            <path d={ridges} stroke="#454B6A" strokeWidth={2.5} fill="none" />
            <BatFace x={BAT_X} y={286} awake={false} />
        </g>
    )
}

function SpreadWing({ side }: { side: 'left' | 'right' }) {
    const d =
        side === 'left'
            ? 'M505 130 L452 150 Q470 180 456 205 Q478 222 462 252 Q486 266 474 296 L505 286Z'
            : 'M615 130 L668 150 Q650 180 664 205 Q642 222 658 252 Q634 266 646 296 L615 286Z'
    const fingers = side === 'left' ? 'M505 134 L456 205 M505 134 L462 252 M505 134 L474 296' : 'M615 134 L664 205 M615 134 L658 252 M615 134 L646 296'
    return (
        <g>
            <path d={d} fill="#3A3F5C" />
            <path d={fingers} stroke="#2B2F45" strokeWidth={2.5} fill="none" />
        </g>
    )
}

function Bug({ x, y }: { x: number; y: number }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <Flutter dur={0.15}>
                <ellipse cx={-3} cy={-3} rx={4} ry={2.5} fill="#B9C6E4" />
                <ellipse cx={3} cy={-3} rx={4} ry={2.5} fill="#B9C6E4" />
            </Flutter>
            <circle cx={0} cy={0} r={2.5} fill="#2A2A3A" />
        </g>
    )
}

function LightsBase() {
    return (
        <>
            <rect width={400} height={450} fill="#2D55AE" />
            <rect x={400} width={400} height={450} fill={CREAM} />
            <Dots dots={[[40, 90], [350, 100], [330, 180], [30, 230], [370, 30], [120, 60], [260, 70]]} />
            <Stars stars={[[360, 140, 7], [24, 120, 6], [372, 220, 5], [300, 340, 4]]} />
            <Tower x={0} y={326} w={56} h={124} fill="#1C2C5E" seed={1} dark="#23356E" />
            <Tower x={292} y={236} w={56} h={214} fill="#1C2C5E" roof="spire" seed={2} dark="#23356E" />
            <Tower x={348} y={290} w={52} h={160} fill="#22346A" seed={3} dark="#2A3C78" />
            <Tower x={150} y={330} w={90} h={120} fill="#1C2C5E" seed={4} dark="#23356E" />
            <circle cx={200} cy={200} r={118} fill="#F2E46F" />
            <circle cx={200} cy={170} r={66} fill="#FFF6B0" opacity={0.7} />
            <rect x={197} y={180} width={6} height={270} fill="#1E2440" />
            <g opacity={0}>
                <animate attributeName="opacity" values="0;1;0.2;1;0.5;1" keyTimes="0;0.2;0.35;0.5;0.7;1" dur="1.4s" fill="freeze" />
                <circle cx={200} cy={164} r={26} fill="#FFFDE6" opacity={0.8} />
            </g>
            <path d="M186 150 L214 150 L209 180 L191 180Z" fill="#FFF6C2" stroke="#1E2440" strokeWidth={3} />
            <path d="M190 142 L210 142 L200 134Z" fill="#1E2440" />
            {[
                [200, 170, 50, 30, 5, '#C99A5B'],
                [200, 190, 80, 40, 6.5, '#E0A15A'],
                [190, 185, 40, 60, 5.5, '#B5896A'],
                [210, 205, 70, 50, 7, '#D8B26E'],
                [200, 160, 30, 30, 4.5, '#C07D4E'],
            ].map(([cx, cy, rx, ry, dur, color], i) => (
                <Flit key={i} path={`M${(cx as number) - (rx as number)} ${cy} a${rx} ${ry} 0 1 0 ${2 * (rx as number)} 0 a${rx} ${ry} 0 1 0 ${-2 * (rx as number)} 0`} dur={dur as number} begin={i * 0.4}>
                    <Moth color={color as string} />
                </Flit>
            ))}
            <Bush circles={[[30, 410, 56], [96, 434, 46], [0, 370, 40]]} fill="#1E4C70" />
            <GlowWorm x={72} y={392} />
            <Bush circles={[[330, 432, 52], [386, 440, 36], [270, 446, 30]]} fill="#1E4C70" />
            <GlowWorm x={318} y={404} begin={0.6} />
            <Flit path="M250 380 q30 -30 60 10" dur={4}>
                <GlowWorm x={0} y={0} begin={0.3} />
            </Flit>
            <Flit path="M370 360 q-20 20 -40 30" dur={5}>
                <GlowWorm x={0} y={0} begin={0.9} />
            </Flit>
            {/* 右页：树枝上倒挂的蝙蝠 */}
            <path d="M400 120 Q600 92 800 100" stroke="#2E3550" strokeWidth={12} fill="none" strokeLinecap="round" />
            <Bush
                circles={[[640, 70, 26], [690, 86, 20], [740, 66, 30], [786, 82, 22], [620, 132, 16], [700, 128, 18], [770, 134, 20], [420, 140, 14], [470, 102, 16]]}
                fill="#5E8FA8"
            />
            <Bush circles={[[660, 100, 12], [720, 112, 14], [450, 128, 10], [760, 50, 12]]} fill="#2F4F7A" />
            <path d="M650 348 Q720 330 800 320" stroke="#2E3550" strokeWidth={8} fill="none" strokeLinecap="round" />
            <WrappedBat x={704} y={336} s={0.55} />
            <WrappedBat x={760} y={326} s={0.5} />
            <ellipse cx={BAT_X} cy={210} rx={30} ry={78} fill="#4A4560" />
            <ellipse cx={BAT_X} cy={200} rx={18} ry={52} fill="#6B6282" />
            <path d="M556 112 v10 M564 112 v10" stroke="#2B2F45" strokeWidth={3} />
            <BatFace x={BAT_X} y={286} awake />
            <Bug x={700} y={290} />
            <Bug x={760} y={268} />
            <Flit path="M640 300 q40 -20 80 0 q-40 20 -80 0" dur={3}>
                <Bug x={0} y={0} />
            </Flit>
            <Flit path="M470 360 q50 -30 100 0" dur={4}>
                <Bug x={0} y={0} />
            </Flit>
            <Gutter />
        </>
    )
}

// ===== 跨页 3：猫头鹰和老鼠 =====

function BigOwl() {
    const eyelid = (cx: number) => (
        <ellipse cx={cx} cy={212} rx={25} ry={0} fill="#C9A35E">
            <animate attributeName="ry" values="0;0;25;0" keyTimes="0;0.9;0.95;1" dur="4s" repeatCount="indefinite" />
        </ellipse>
    )
    return (
        <g>
            <path d="M140 386 Q270 352 398 370" stroke="#5A4636" strokeWidth={12} fill="none" strokeLinecap="round" />
            <g transform="translate(270 300)">
                <Sway deg={3} dur={3.2}>
                    <g transform="translate(-270 -300)">
                        <ellipse cx={270} cy={262} rx={86} ry={118} fill="#C9A35E" />
                        <ellipse cx={196} cy={286} rx={28} ry={80} fill="#9C7A3E" transform="rotate(12 196 286)" />
                        <ellipse cx={344} cy={286} rx={28} ry={80} fill="#9C7A3E" transform="rotate(-12 344 286)" />
                        <ellipse cx={270} cy={300} rx={50} ry={66} fill="#E9D3A2" />
                        {[[252, 280], [286, 290], [262, 316], [292, 330], [250, 344]].map(([x, y], i) => (
                            <path key={i} d={`M${x - 5} ${y} q5 6 10 0`} stroke="#B48B4C" strokeWidth={2} fill="none" />
                        ))}
                        <path d="M270 236 Q236 252 210 226 Q196 186 232 172 Q256 166 270 182 Q284 166 308 172 Q344 186 330 226 Q304 252 270 236Z" fill="#F4EEDD" />
                        <circle cx={240} cy={212} r={25} fill="#FFD43B" stroke="#C99A2E" strokeWidth={2} />
                        <circle cx={300} cy={212} r={25} fill="#FFD43B" stroke="#C99A2E" strokeWidth={2} />
                        <circle cx={240} cy={212} r={10} fill="#1A1A1A" />
                        <circle cx={300} cy={212} r={10} fill="#1A1A1A" />
                        <circle cx={244} cy={207} r={3} fill="#FFFFFF" />
                        <circle cx={304} cy={207} r={3} fill="#FFFFFF" />
                        {eyelid(240)}
                        {eyelid(300)}
                        <path d="M262 232 L278 232 L270 250Z" fill="#E58A2B" />
                        <path d="M236 160 L246 136 L256 162Z M284 162 L294 136 L304 160Z" fill="#9C7A3E" />
                    </g>
                </Sway>
            </g>
            <path d="M246 378 l-6 10 M256 378 v12 M284 378 v12 M294 378 l6 10" stroke="#E58A2B" strokeWidth={4} strokeLinecap="round" />
        </g>
    )
}

function Mouse({ x, y, flip = false, s = 1 }: { x: number; y: number; flip?: boolean; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
            <path d="M-28 6 Q-52 12 -60 -6" stroke="#C98E6A" strokeWidth={3} fill="none" strokeLinecap="round" />
            <ellipse cx={0} cy={0} rx={30} ry={18} fill="#E3A77C" />
            <ellipse cx={4} cy={6} rx={18} ry={9} fill="#F2CBA8" />
            <circle cx={22} cy={-12} r={10} fill="#E3A77C" />
            <circle cx={22} cy={-12} r={5} fill="#F4B3B0" />
            <path d="M24 -6 L48 2 L26 8Z" fill="#E3A77C" />
            <circle cx={48} cy={2} r={3} fill="#C96F6F" />
            <circle cx={34} cy={-1} r={2.4} fill="#2A2A3A" />
            <path d="M44 4 l10 -3 M44 6 l10 3" stroke="#8A6A55" strokeWidth={1} />
        </g>
    )
}

function Acorn({ x, y }: { x: number; y: number }) {
    return (
        <g>
            <ellipse cx={x} cy={y + 4} rx={8} ry={10} fill="#B9814A" />
            <path d={`M${x - 10} ${y} Q${x} ${y - 10} ${x + 10} ${y}Z`} fill="#7A5232" />
        </g>
    )
}

const LEAF = 'M482 412 Q462 250 600 186 Q690 152 738 172 Q752 300 650 372 Q580 418 482 412Z'

function LeafFront() {
    return (
        <g>
            <path d={LEAF} fill="#6FA7C9" />
            <path d="M486 408 Q610 300 736 176" stroke="#4E87AB" strokeWidth={4} fill="none" />
            {[[540, 350, 500, 300], [580, 312, 548, 250], [626, 268, 600, 210], [672, 224, 660, 182], [560, 330, 610, 372], [610, 290, 672, 330], [660, 246, 716, 270]].map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4E87AB" strokeWidth={2} />
            ))}
        </g>
    )
}

function OwlBase() {
    return (
        <>
            <rect width={400} height={450} fill="#A9CBEA" />
            <rect x={400} width={400} height={450} fill="#2C4F6E" />
            {[[30, 430, 60, -30, '#6E93BF'], [110, 450, 50, 20, '#4F6FA0'], [360, 440, 60, 30, '#6E93BF'], [200, 446, 40, -10, '#88A9D2']].map(([x, y, r, rot, fill], i) => (
                <ellipse key={i} cx={x as number} cy={y as number} rx={(r as number) * 0.5} ry={r as number} fill={fill as string} transform={`rotate(${rot} ${x} ${y})`} />
            ))}
            <BigOwl />
            {/* 右页 */}
            <Dots dots={[[420, 140], [780, 150], [760, 40], [440, 90], [790, 260]]} opacity={0.5} />
            {[[430, 450, 70, '#3E6A8A'], [790, 450, 80, '#3E6A8A'], [760, 300, 26, '#5C88A8'], [440, 220, 22, '#5C88A8']].map(([x, y, r, fill], i) => (
                <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={fill as string} />
            ))}
            {[[452, 196], [772, 240], [770, 400]].map(([x, y], i) => (
                <g key={i}>
                    <line x1={x} y1={y + 16} x2={x} y2={y + 70} stroke="#9FC3D8" strokeWidth={2} />
                    <circle cx={x} cy={y} r={16} fill="#BFE0EC" opacity={0.85} />
                    <Dots dots={[[x - 6, y - 4], [x + 5, y - 6], [x, y + 6], [x + 8, y + 4], [x - 8, y + 6]]} color="#5C88A8" opacity={1} />
                </g>
            ))}
            <path d={LEAF} fill="#22405A" />
            <Acorn x={600} y={394} />
            <Acorn x={512} y={392} />
            <Mouse x={536} y={352} />
            <Mouse x={660} y={270} flip s={0.8} />
            {/* 叶子外露出的尾巴 */}
            <path d="M486 404 Q458 416 446 400 Q438 388 424 396" stroke="#C98E6A" strokeWidth={3} fill="none" strokeLinecap="round">
                <animateTransform attributeName="transform" type="rotate" values="0 486 404;-6 486 404;0 486 404" dur="1.4s" repeatCount="indefinite" />
            </path>
            <Gutter />
        </>
    )
}

// ===== 跨页 4：狐狸和青蛙 =====

const FOX_BG = '#F3EFE3'

function DashField() {
    return (
        <g stroke="#9DB6D6" strokeWidth={3} strokeLinecap="round" opacity={0.7}>
            {Array.from({ length: 70 }, (_, i) => {
                const x = 12 + ((i * 53) % 376)
                const y = 14 + ((i * 97) % 424)
                return <line key={i} x1={x} y1={y} x2={x + 6} y2={y} />
            })}
        </g>
    )
}

function FoxBody() {
    return (
        <g>
            <path d="M140 296 Q70 250 34 288 Q60 320 132 314Z" fill="#DD7A35" />
            <path d="M34 288 Q40 306 60 312 L48 292Z" fill="#FFFFFF" />
            <rect x={156} y={316} width={10} height={64} rx={4} fill="#4A2F22" />
            <rect x={186} y={320} width={10} height={60} rx={4} fill="#4A2F22" />
            <rect x={250} y={320} width={10} height={60} rx={4} fill="#4A2F22" />
            <rect x={276} y={316} width={10} height={64} rx={4} fill="#4A2F22" />
            <ellipse cx={220} cy={300} rx={92} ry={42} fill="#DD7A35" />
            <ellipse cx={240} cy={318} rx={50} ry={18} fill="#F4D9B8" />
        </g>
    )
}

function FoxHeadUp() {
    return (
        <g>
            <path d="M268 286 Q282 230 306 196 L336 212 Q312 250 304 300Z" fill="#DD7A35" />
            <path d="M290 192 L300 140 L318 182Z" fill="#DD7A35" />
            <path d="M296 182 L301 154 L311 178Z" fill="#F2B38A" />
            <path d="M292 200 Q310 168 336 172 L388 162 L340 222 Q310 226 292 200Z" fill="#DD7A35" />
            <path d="M318 214 L388 162 L340 222Z" fill="#F4D9B8" />
            <circle cx={386} cy={163} r={4} fill="#2A2A3A" />
            <path d="M318 190 q5 -4 10 0" stroke="#2A2A3A" strokeWidth={2.2} fill="none" strokeLinecap="round" />
            <circle cx={322} cy={204} r={4} fill="#F29C9C" opacity={0.7} />
        </g>
    )
}

function FoxHeadDown() {
    return (
        <g>
            <path d="M268 282 Q300 300 318 330 L298 350 Q284 320 262 306Z" fill="#DD7A35" />
            <path d="M306 318 L324 280 L330 324Z" fill="#DD7A35" />
            <path d="M300 334 Q314 312 340 322 L372 372 L322 360 Q300 356 300 334Z" fill="#DD7A35" />
            <path d="M318 356 L372 372 L340 330Z" fill="#F4D9B8" />
            <circle cx={371} cy={371} r={4} fill="#2A2A3A" />
            <circle cx={326} cy={332} r={2.6} fill="#2A2A3A" />
            <path d="M378 352 q6 -4 2 -10 M386 360 q8 -4 4 -12" stroke="#8AA0BE" strokeWidth={2} fill="none" strokeLinecap="round">
                <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" />
            </path>
            <path d="M358 380 L386 368 L392 396 L352 400 Q344 392 358 380Z" fill="#F2C230" />
            <path d="M352 400 L392 396 L392 390 L350 394Z" fill="#3E4A6B" />
            <ellipse cx={372} cy={374} rx={14} ry={6} fill="#C99A1E" transform="rotate(-24 372 374)" />
        </g>
    )
}

function FoxFront() {
    return (
        <g>
            <rect x={236} y={120} width={156} height={280} fill={FOX_BG} />
            <DashField />
            <FoxBody />
            <FoxHeadUp />
        </g>
    )
}

function Frog({ x, y, s = 1, sing = false, flip = false }: { x: number; y: number; s?: number; sing?: boolean; flip?: boolean }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
            <ellipse cx={0} cy={0} rx={30} ry={20} fill="#7CC46A" />
            <path d="M-26 10 q-14 10 -4 16 M26 10 q14 10 4 16" stroke="#5FA650" strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle cx={-14} cy={-18} r={10} fill="#7CC46A" />
            <circle cx={14} cy={-18} r={10} fill="#7CC46A" />
            <circle cx={-14} cy={-19} r={4.5} fill="#2A2A3A" />
            <circle cx={14} cy={-19} r={4.5} fill="#2A2A3A" />
            {sing ? (
                <ellipse cx={0} cy={6} rx={12} ry={8} fill="#F4C9D3">
                    <animate attributeName="rx" values="10;18;10" dur="0.9s" repeatCount="indefinite" />
                    <animate attributeName="ry" values="6;12;6" dur="0.9s" repeatCount="indefinite" />
                </ellipse>
            ) : (
                <path d="M-10 0 q10 8 20 0" stroke="#3E7A34" strokeWidth={2.4} fill="none" strokeLinecap="round" />
            )}
        </g>
    )
}

function LilyPad({ x, y, r }: { x: number; y: number; r: number }) {
    return <path d={`M${x} ${y} L${x + r} ${y - r * 0.12} A${r} ${r * 0.4} 0 1 1 ${x + r * 0.7} ${y - r * 0.35}Z`} fill="#4E9B5A" />
}

function GrassFront({ x }: { x: number }) {
    const blades = Array.from({ length: 9 }, (_, i) => {
        const bx = x + 8 + i * 21
        const top = 168 + ((i * 37) % 60)
        const lean = i % 2 ? 14 : -12
        return `M${bx - 10} 430 Q${bx - 6} ${(top + 430) / 2} ${bx + lean} ${top} Q${bx + 4} ${(top + 430) / 2} ${bx + 12} 430Z`
    })
    return (
        <g>
            <rect x={x} y={160} width={186} height={270} fill="#244F57" />
            {blades.map((d, i) => (
                <path key={i} d={d} fill={i % 3 === 0 ? '#5FA08A' : i % 3 === 1 ? '#3B7A6E' : '#4F8F7C'} />
            ))}
            {[[x + 40, 230], [x + 120, 200], [x + 150, 300], [x + 70, 330]].map(([cx, cy], i) => (
                <g key={i}>
                    <circle cx={cx} cy={cy} r={22} fill="#BFE3EA" opacity={0.9} />
                    <Dots dots={[[cx - 8, cy - 6], [cx + 6, cy - 9], [cx, cy + 2], [cx + 10, cy + 6], [cx - 10, cy + 8], [cx - 2, cy - 14]]} color="#5C88A8" opacity={1} />
                </g>
            ))}
        </g>
    )
}

function FoxBase() {
    return (
        <>
            <rect width={400} height={450} fill={FOX_BG} />
            <DashField />
            <g transform="translate(64 372) rotate(-80)">
                <rect x={-30} y={-24} width={60} height={46} rx={6} fill="#7D8FA3" />
                <rect x={-34} y={-30} width={68} height={10} rx={4} fill="#5E6E82" />
            </g>
            <circle cx={104} cy={396} r={6} fill="#C8463C" />
            <FoxBody />
            <FoxHeadDown />
            {/* 右页：草丛下的池塘 */}
            <rect x={400} width={400} height={450} fill="#1E4A55" />
            <Dots dots={[[440, 130], [520, 120], [700, 140], [780, 40], [760, 130], [420, 60]]} opacity={0.5} />
            <rect x={424} y={160} width={372} height={270} fill="#2D6670" />
            <ellipse cx={610} cy={344} rx={176} ry={78} fill="#4FA3C7" />
            <ellipse cx={610} cy={344} rx={150} ry={60} fill="#62B4D6" opacity={0.6} />
            <LilyPad x={500} y={360} r={40} />
            <LilyPad x={680} y={340} r={36} />
            <LilyPad x={750} y={380} r={30} />
            <Frog x={500} y={334} s={1.1} sing />
            <Frog x={680} y={318} s={0.9} sing flip />
            <Frog x={752} y={362} s={0.75} sing />
            {[[450, 300], [770, 290], [580, 280]].map(([x, y], i) => (
                <g key={i}>
                    <line x1={x} y1={y} x2={x} y2={y + 80} stroke="#3B7A6E" strokeWidth={3} />
                    <rect x={x - 4} y={y - 18} width={8} height={22} rx={4} fill="#7A5232" />
                </g>
            ))}
            {[400, 796].map((x) => (
                <path key={x} d={`M${x} 450 L${x} 300 L${x + 14} 450Z`} fill="#3B7A6E" />
            ))}
            <rect x={400} y={430} width={400} height={20} fill="#244F57" />
            <Gutter />
        </>
    )
}

// ===== 跨页 5：夜里的火车 =====

function Wheel({ x }: { x: number }) {
    return (
        <g>
            <circle cx={x} cy={330} r={16} fill="#555B78" />
            <circle cx={x} cy={330} r={5} fill="#2E2F4A" />
        </g>
    )
}

function Bunk({ x, y, blanket, face }: { x: number; y: number; blanket: string; face: 'boy' | 'girl' | 'man' }) {
    return (
        <g>
            <rect x={x} y={y + 22} width={96} height={8} fill="#7E86B5" />
            <rect x={x + 4} y={y + 4} width={22} height={14} rx={5} fill="#FFFFFF" />
            <SleepyFace x={x + 20} y={y + 9} r={9} hair={face === 'girl' ? '#7A3F22' : '#2A2228'} />
            <rect x={x + 30} y={y + 6} width={64} height={18} rx={6} fill={blanket} />
        </g>
    )
}

function SleeperInside() {
    return (
        <g>
            <rect x={70} y={146} width={330} height={166} fill="#1D2343" />
            {[180, 290].map((x) => (
                <rect key={x} x={x} y={176} width={4} height={136} fill="#3A4270" />
            ))}
            <Bunk x={80} y={186} blanket="#F2B84B" face="girl" />
            <Bunk x={80} y={232} blanket="#6FA9C8" face="man" />
            <Bunk x={190} y={186} blanket="#8BC48A" face="boy" />
            <Bunk x={190} y={232} blanket="#F2B84B" face="girl" />
            <Bunk x={300} y={186} blanket="#6FA9C8" face="boy" />
            <Bunk x={300} y={232} blanket="#E58FA0" face="man" />
            <Zzz x={160} y={196} size={0.6} />
            <Zzz x={372} y={242} size={0.6} />
        </g>
    )
}

function CarriageFront() {
    return (
        <g>
            <rect x={70} y={146} width={330} height={166} fill="#C24444" />
            <rect x={70} y={146} width={330} height={6} fill="#A33636" />
            {[96, 178, 260, 342].map((x) => (
                <g key={x}>
                    <rect x={x} y={212} width={44} height={36} rx={5} fill="#26315E" stroke="#F3E9D8" strokeWidth={3} />
                    <path d={`M${x + 3} ${215} Q${x + 12} ${236} ${x + 3} ${245}Z M${x + 41} ${215} Q${x + 32} ${236} ${x + 41} ${245}Z`} fill="#E58FA0" />
                </g>
            ))}
            <rect x={70} y={272} width={330} height={6} fill="#A33636" />
        </g>
    )
}

function Banana({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
    return <path d="M-22 -6 Q0 20 24 -8 Q0 8 -22 -6Z" fill="#F2DC3C" stroke="#C9A92A" strokeWidth={1.5} transform={`translate(${x} ${y}) rotate(${rot})`} />
}

function WagonInside() {
    return (
        <g>
            <rect x={590} y={170} width={130} height={140} fill="#26304F" />
            {[[600, 276], [656, 276]].map(([x, y], i) => (
                <g key={i}>
                    <rect x={x} y={y} width={52} height={50} rx={3} fill="#B5763E" />
                    <line x1={x} y1={y + 16} x2={x + 52} y2={y + 16} stroke="#8E5A2C" strokeWidth={2} />
                </g>
            ))}
            {[[612, 274], [626, 270], [640, 274], [668, 274], [682, 270], [696, 274]].map(([x, y], i) => (
                <g key={i}>
                    <circle cx={x} cy={y} r={8} fill="#F28C28" />
                    <circle cx={x + 2} cy={y - 7} r={1.5} fill="#4E8B3A" />
                </g>
            ))}
        </g>
    )
}

function WagonDoor() {
    return (
        <g>
            <rect x={590} y={170} width={130} height={140} rx={4} fill="#6FA9C8" stroke="#4E86A6" strokeWidth={3} />
            {[622, 655, 688].map((x) => (
                <line key={x} x1={x} y1={174} x2={x} y2={306} stroke="#4E86A6" strokeWidth={2} />
            ))}
            <rect x={700} y={232} width={8} height={26} rx={3} fill="#3E5B78" />
        </g>
    )
}

function Worker({ x, y, lamp = false }: { x: number; y: number; lamp?: boolean }) {
    return (
        <g>
            {lamp && <circle cx={x + 20} cy={y + 10} r={22} fill="#F4E27A" opacity={0.35} />}
            <rect x={x - 12} y={y + 12} width={24} height={34} rx={8} fill="#F4E04D" />
            <rect x={x - 12} y={y + 24} width={24} height={4} fill="#C0C6D6" />
            <rect x={x - 9} y={y + 44} width={7} height={16} fill="#3E4A6B" />
            <rect x={x + 2} y={y + 44} width={7} height={16} fill="#3E4A6B" />
            <HappyFace x={x} y={y} r={10} />
            <path d={`M${x - 12} ${y - 2} Q${x} ${y - 20} ${x + 12} ${y - 2}Z`} fill="#F28C28" />
            {lamp && <circle cx={x + 20} cy={y + 10} r={5} fill="#FFF6C2" />}
        </g>
    )
}

function TrainsBase() {
    return (
        <>
            <rect width={800} height={450} fill="#2E2F78" />
            <Dots dots={[[400, 40], [430, 110], [760, 30], [680, 90], [520, 120], [790, 130], [380, 90]]} />
            <Stars stars={[[740, 70, 6], [470, 76, 5], [600, 40, 6]]} />
            <path d="M0 300 Q200 260 400 290 T800 280 V340 H0Z" fill="#3B3D8E" />
            <rect x={0} y={340} width={800} height={110} fill="#25265F" />
            {Array.from({ length: 27 }, (_, i) => (
                <rect key={i} x={i * 30} y={343} width={16} height={10} fill="#4A4C88" />
            ))}
            <rect x={0} y={340} width={800} height={4} fill="#9AA0C8" />
            <rect x={34} y={116} width={392} height={20} rx={10} fill="#7E2A2A" />
            <rect x={40} y={128} width={380} height={200} fill="#B23B3B" />
            <SleeperInside />
            {[80, 130, 330, 380].map((x) => (
                <Wheel key={x} x={x} />
            ))}
            <rect x={444} y={140} width={342} height={16} rx={6} fill="#4E86A6" />
            <rect x={450} y={150} width={330} height={178} fill="#8EC3DE" />
            <Banana x={500} y={200} rot={-10} />
            <Banana x={540} y={240} rot={20} />
            <Banana x={510} y={280} rot={-30} />
            <Banana x={752} y={200} rot={30} />
            <Banana x={748} y={270} rot={-15} />
            <WagonInside />
            {[490, 540, 690, 740].map((x) => (
                <Wheel key={x} x={x} />
            ))}
            <rect x={426} y={300} width={24} height={8} fill="#555B78" />
            <Worker x={640} y={372} lamp />
            <Worker x={700} y={378} />
            <Worker x={756} y={370} lamp />
            <rect x={690} y={420} width={44} height={6} rx={3} fill="#7A5232" transform="rotate(-20 712 423)" />
        </>
    )
}

// ===== 跨页 6：早市和咖啡馆 =====

function Pineapple({ x, y }: { x: number; y: number }) {
    return (
        <g>
            <path d={`M${x} ${y - 12} l-6 -12 l6 6 l0 -10 l4 10 l6 -8 l-4 14Z`} fill="#4E9B5A" />
            <ellipse cx={x + 2} cy={y} rx={9} ry={13} fill="#E8B23A" />
            <path d={`M${x - 5} ${y - 8} l12 14 M${x + 8} ${y - 8} l-12 14`} stroke="#B58425" strokeWidth={1.2} />
        </g>
    )
}

function Strawberry({ x, y }: { x: number; y: number }) {
    return (
        <g>
            <path d={`M${x - 7} ${y - 3} Q${x} ${y + 14} ${x + 7} ${y - 3}Z`} fill="#D9343A" />
            <path d={`M${x - 6} ${y - 4} l3 -4 l3 3 l3 -3 l3 4Z`} fill="#4E9B5A" />
        </g>
    )
}

function Flower({ x, y, color }: { x: number; y: number; color: string }) {
    return (
        <g>
            <line x1={x} y1={y} x2={x} y2={y + 24} stroke="#4E9B5A" strokeWidth={2} />
            {[0, 72, 144, 216, 288].map((a) => (
                <circle key={a} cx={x + 6 * Math.cos((a * Math.PI) / 180)} cy={y + 6 * Math.sin((a * Math.PI) / 180)} r={5} fill={color} />
            ))}
            <circle cx={x} cy={y} r={3.5} fill="#F5C542" />
        </g>
    )
}

function Seller({ x, y, hair, apron }: { x: number; y: number; hair: string; apron: string }) {
    return (
        <g>
            <rect x={x - 14} y={y + 12} width={28} height={40} rx={10} fill="#FFFFFF" />
            <rect x={x - 10} y={y + 20} width={20} height={30} rx={4} fill={apron} />
            <HappyFace x={x} y={y} r={12} hair={hair} open />
        </g>
    )
}

function Crate({ x, y, w }: { x: number; y: number; w: number }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={34} rx={3} fill="#B07A3E" />
            <line x1={x} y1={y + 12} x2={x + w} y2={y + 12} stroke="#8A5A2B" strokeWidth={2} />
        </g>
    )
}

function MarketInside() {
    return (
        <g>
            <rect x={50} y={200} width={280} height={220} fill="#3E4558" />
            <rect x={50} y={380} width={280} height={40} fill="#5A6070" />
            <circle cx={190} cy={214} r={7} fill="#FFF6C2" />
            <path d="M120 200 v10 M260 200 v10" stroke="#8A8F9E" strokeWidth={2} />
            <circle cx={120} cy={214} r={6} fill="#FFF6C2" />
            <circle cx={260} cy={214} r={6} fill="#FFF6C2" />
            <Seller x={88} y={256} hair="#3B2A22" apron="#4E9B5A" />
            <Crate x={60} y={300} w={120} />
            {[76, 98, 120, 142, 164].map((x) => (
                <Pineapple key={x} x={x} y={296} />
            ))}
            <Seller x={160} y={318} hair="#7A3F22" apron="#5B8FD0" />
            <Crate x={60} y={346} w={84} />
            {[70, 84, 98, 112, 126, 77, 91, 105, 119].map((x, i) => (
                <Strawberry key={i} x={x} y={i < 5 ? 346 : 338} />
            ))}
            <Seller x={290} y={256} hair="#2A2228" apron="#D9534F" />
            {[[206, 320, '#3E86C6'], [252, 330, '#3E86C6']].map(([x, y, fill], i) => (
                <rect key={i} x={x as number} y={y as number} width={36} height={40} rx={4} fill={fill as string} />
            ))}
            {[[212, 300, '#F2A7C3'], [224, 296, '#F5D04A'], [236, 302, '#F2A7C3'], [258, 310, '#F5D04A'], [270, 306, '#E8574A'], [282, 312, '#F5D04A']].map(([x, y, color], i) => (
                <Flower key={i} x={x as number} y={y as number} color={color as string} />
            ))}
            <Crate x={200} y={370} w={120} />
            {[214, 236, 258, 280, 302].map((x) => (
                <ellipse key={x} cx={x} cy={368} rx={10} ry={6} fill="#F2DC3C" />
            ))}
        </g>
    )
}

function MarketDoor({ x, side }: { x: number; side: 'left' | 'right' }) {
    const peep = side === 'left' ? <Pineapple x={x + 72} y={268} /> : <Flower x={x + 68} y={260} color="#F2A7C3" />
    return (
        <g>
            <rect x={x} y={200} width={140} height={220} fill="#8A5A2B" />
            {Array.from({ length: 6 }, (_, i) => (
                <line key={i} x1={x + 23 * (i + 1)} y1={200} x2={x + 23 * (i + 1)} y2={420} stroke="#6E4520" strokeWidth={2} />
            ))}
            {[226, 380].map((y) => (
                <rect key={y} x={x + 6} y={y} width={128} height={10} rx={3} fill="#7C8696" />
            ))}
            <rect x={x + 54} y={248} width={36} height={36} rx={4} fill="#2B2F45" stroke="#7C8696" strokeWidth={3} />
            {peep}
            <circle cx={side === 'left' ? x + 128 : x + 12} cy={320} r={5} fill="#C9C2B0" />
        </g>
    )
}

/** 一棵生菜：外圈一片片叶子，中间卷着的嫩心 */
function Lettuce({ x, y }: { x: number; y: number }) {
    return (
        <g>
            {[0, 60, 120, 180, 240, 300].map((a) => (
                <circle key={a} cx={x + 11 * Math.cos((a * Math.PI) / 180)} cy={y + 9 * Math.sin((a * Math.PI) / 180)} r={9} fill="#5DAE3C" />
            ))}
            <circle cx={x} cy={y} r={12} fill="#8FD05A" />
            <circle cx={x} cy={y - 1} r={7} fill="#C4E98A" />
            <path d={`M${x - 3} ${y - 4} q5 -2 6 3 q-1 5 -6 4`} stroke="#6DBE45" strokeWidth={1.5} fill="none" />
            <path d={`M${x - 16} ${y + 2} q4 -3 6 2 M${x + 16} ${y + 2} q-4 -3 -6 2 M${x - 6} ${y + 12} q4 -4 7 0`} stroke="#3F8E2E" strokeWidth={1.5} fill="none" />
        </g>
    )
}

function Tomato({ x, y }: { x: number; y: number }) {
    return (
        <g>
            <circle cx={x} cy={y} r={10} fill="#E0392B" />
            <ellipse cx={x - 4} cy={y - 3} rx={3} ry={2} fill="#FFFFFF" opacity={0.5} />
            <path d={`M${x} ${y - 10} l3 -3 l-1 4 l5 0 l-4 2 l2 4 l-5 -3 l-5 3 l2 -4 l-4 -2 l5 0 l-1 -4Z`} fill="#3E8E2E" />
        </g>
    )
}

/** 无花果：上头尖、下头圆，cut 是切开的一半，露出红色的果肉和籽 */
function Fig({ x, y, cut = false }: { x: number; y: number; cut?: boolean }) {
    const outline = (s: number) =>
        `M${x} ${y - 14 * s} C${x + 5 * s} ${y - 14 * s} ${x + 14 * s} ${y - 3 * s} ${x + 13 * s} ${y + 5 * s} C${x + 12 * s} ${y + 13 * s} ${x - 12 * s} ${y + 13 * s} ${x - 13 * s} ${y + 5 * s} C${x - 14 * s} ${y - 3 * s} ${x - 5 * s} ${y - 14 * s} ${x} ${y - 14 * s}Z`
    return (
        <g>
            <path d={outline(1)} fill="#7A3B78" />
            {cut ? (
                <>
                    <path d={outline(0.8)} fill="#F2D9B0" />
                    <path d={outline(0.6)} fill="#D9435E" />
                    {[[-3, -2], [3, -1], [0, 3], [-5, 4], [5, 5], [0, -6]].map(([dx, dy], i) => (
                        <circle key={i} cx={x + dx} cy={y + dy} r={1.2} fill="#F6E3B4" />
                    ))}
                </>
            ) : (
                <path d={`M${x - 6} ${y - 4} q-3 8 2 14`} stroke="#A35BA0" strokeWidth={2.5} fill="none" strokeLinecap="round" />
            )}
            <rect x={x - 1.5} y={y - 19} width={3} height={6} rx={1.5} fill="#5A7A2E" />
        </g>
    )
}

function CafeCrate({ x, w }: { x: number; w: number }) {
    return (
        <g>
            <rect x={x} y={306} width={w} height={122} rx={4} fill="#C68E4E" stroke="#8A5A2B" strokeWidth={2} />
            {[338, 370, 402].map((y) => (
                <line key={y} x1={x} y1={y} x2={x + w} y2={y} stroke="#8A5A2B" strokeWidth={2} />
            ))}
            <rect x={x + w / 2 - 18} y={376} width={36} height={18} rx={3} fill="#F3E2B8" />
        </g>
    )
}

const CRATES = [478, 586, 694]
const CRATE_W = 98

function CafeBase() {
    return (
        <g>
            <rect x={400} width={400} height={450} fill="#EDE5D3" />
            <rect x={470} y={146} width={320} height={290} fill="#BF5A4A" />
            <path d="M462 150 L798 150 L784 112 L476 112Z" fill="#8E3B31" />
            {Array.from({ length: 11 }, (_, i) => (
                <path key={i} d={`M${476 + i * 28} 130 q14 12 28 0`} stroke="#6E2C24" strokeWidth={2} fill="none" />
            ))}
            <rect x={490} y={156} width={280} height={30} rx={4} fill="#FFFFFF" />
            <text x={630} y={178} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={19} fill="#3B5B8C">
                Sunrise Café
            </text>
            {Array.from({ length: 10 }, (_, i) => (
                <path key={i} d={`M${490 + i * 28} 192 h28 v18 q-14 10 -28 0Z`} fill={i % 2 ? '#FFFFFF' : '#D9534F'} />
            ))}
            <rect x={490} y={214} width={280} height={88} fill="#F6E7B5" />
            <rect x={510} y={270} width={80} height={8} fill="#8A5A2B" />
            <rect x={650} y={270} width={80} height={8} fill="#8A5A2B" />
            <HappyFace x={526} y={250} r={12} hair="#6B4A32" />
            <HappyFace x={574} y={250} r={12} hair="#2A2228" />
            <HappyFace x={690} y={248} r={12} hair="#7A3F22" open />
            <rect x={540} y={258} width={10} height={12} rx={2} fill="#FFFFFF" />
            <rect x={706} y={258} width={10} height={12} rx={2} fill="#FFFFFF" />
            {CRATES.map((x) => (
                <g key={x}>
                    <rect x={x} y={306} width={CRATE_W} height={122} rx={4} fill="#6B4A2A" />
                    {/* 浅色垫纸，让箱子里的东西看得清 */}
                    <rect x={x + 5} y={352} width={CRATE_W - 10} height={70} rx={6} fill="#EAD9B4" />
                </g>
            ))}
            <Lettuce x={504} y={375} />
            <Lettuce x={550} y={375} />
            <Tomato x={496} y={406} />
            <Tomato x={527} y={408} />
            <Tomato x={558} y={406} />
            <Fig x={608} y={378} />
            <Fig x={636} y={374} />
            <Fig x={664} y={378} />
            <Fig x={620} y={408} cut />
            <Fig x={652} y={408} cut />
            {[[716, 386], [752, 384], [730, 408], [766, 406]].map(([x, y], i) => (
                <g key={i}>
                    <ellipse cx={x} cy={y} rx={16} ry={9} fill="#D9954A" />
                    <path d={`M${x - 8} ${y - 5} l4 7 M${x} ${y - 6} l4 7 M${x + 8} ${y - 5} l3 6`} stroke="#A7652A" strokeWidth={1.5} />
                </g>
            ))}
            {[0, 1, 2].map((i) => (
                <path key={i} d={`M${728 + i * 16} 372 q4 -8 0 -16`} stroke="#B9B2A4" strokeWidth={2} fill="none" opacity={0}>
                    <animate attributeName="opacity" values="0;0.9;0" dur="2s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
                </path>
            ))}
        </g>
    )
}

function MarketBase() {
    return (
        <>
            <rect width={400} height={450} fill="#2C3B78" />
            <Dots dots={[[340, 30], [370, 110], [20, 140], [360, 160], [300, 136]]} />
            <path d="M20 450 V192 Q200 120 380 192 V450Z" fill="#CBC4B2" />
            <path d="M40 450 V200 Q200 140 360 200" stroke="#B3AB97" strokeWidth={4} fill="none" />
            <MarketInside />
            <circle cx={190} cy={176} r={18} fill="#F4F1EA" stroke="#7C8696" strokeWidth={4} />
            <path d="M190 176 V164 M190 176 L198 182" stroke="#2A2A3A" strokeWidth={2.5} strokeLinecap="round" />
            <rect x={0} y={420} width={400} height={30} fill="#6B7180" />
            <CafeBase />
            <Gutter />
        </>
    )
}

// ===== 跨页 7：天亮了 =====

function MorningWindow({ x, y, who }: { x: number; y: number; who?: 'stretch' | 'wave' | 'cat' }) {
    return (
        <g>
            <rect x={x} y={y} width={34} height={38} rx={3} fill="#FFF2C2" stroke="#FFFFFF" strokeWidth={3} />
            {who === 'stretch' && <HappyFace x={x + 17} y={y + 24} r={9} hair="#2A2228" open />}
            {who === 'wave' && <HappyFace x={x + 17} y={y + 24} r={9} hair="#7A3F22" />}
            {who === 'cat' && <path d={`M${x + 8} ${y + 38} Q${x + 17} ${y + 14} ${x + 26} ${y + 38}Z M${x + 10} ${y + 22} l2 -6 l4 4Z M${x + 24} ${y + 22} l-2 -6 l-4 4Z`} fill="#3A3A4A" />}
        </g>
    )
}

function GirlAwake() {
    return (
        <g>
            <rect x={150} y={220} width={80} height={80} fill="#FFF2C2" />
            <rect x={154} y={280} width={72} height={20} rx={5} fill="#F2B84B" />
            <rect x={174} y={262} width={32} height={22} rx={8} fill="#E58FA0" />
            <path d="M176 266 L160 238 M204 266 L220 238" stroke="#F6CFAE" strokeWidth={6} strokeLinecap="round">
                <animateTransform attributeName="transform" type="rotate" values="0 190 266;-4 190 266;0 190 266" dur="1.2s" repeatCount="indefinite" />
            </path>
            <HappyFace x={190} y={250} r={12} open />
        </g>
    )
}

function Songbird({ x, y, color, flip = false, begin = 0 }: { x: number; y: number; color: string; flip?: boolean; begin?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
            <Bob dy={4} dur={0.5} begin={begin}>
                <ellipse cx={0} cy={0} rx={15} ry={11} fill={color} />
                <circle cx={10} cy={-8} r={8} fill={color} />
                <path d="M17 -9 L27 -7 L17 -4Z" fill="#F2A93B" />
                <circle cx={12} cy={-10} r={2} fill="#2A2A3A" />
                <path d="M-12 -2 L-24 -10 L-20 4Z" fill={color} />
            </Bob>
        </g>
    )
}

const HOLLOW = 'M640 330 Q640 286 690 286 Q740 286 740 330 Q740 374 690 374 Q640 374 640 330Z'

function LeafCluster() {
    return (
        <g>
            {[[660, 312, 22, '#4C9150'], [700, 300, 24, '#5DAA5A'], [730, 330, 20, '#4C9150'], [690, 344, 26, '#7CC26B'], [652, 350, 18, '#5DAA5A'], [722, 360, 16, '#93D07A']].map(([x, y, r, fill], i) => (
                <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={fill as string} />
            ))}
        </g>
    )
}

function MorningBase() {
    return (
        <>
            <rect width={800} height={450} fill="#CFEAF8" />
            <g>
                <animate attributeName="opacity" values="1;0" dur="3s" begin="0.8s" fill="freeze" />
                <Stars stars={[[370, 24, 6], [300, 150, 5], [390, 170, 4], [20, 170, 5]]} color="#FFFFFF" />
            </g>
            <SlideIn dx={0} dy={170} begin={0.2} dur={3}>
                <circle cx={724} cy={150} r={88} fill="#FFE9A0" opacity={0.6} />
                <circle cx={724} cy={150} r={66} fill="#FFD84D" />
            </SlideIn>
            {/* 左页的房子 */}
            <rect x={0} y={400} width={400} height={50} fill="#8A8FA0" />
            <rect x={0} y={398} width={400} height={6} fill="#C9CCD6" />
            <path d="M10 214 L80 172 L150 214Z" fill="#A23B36" />
            <rect x={20} y={210} width={120} height={190} fill="#D9534F" />
            <MorningWindow x={36} y={232} who="wave" />
            <MorningWindow x={90} y={232} />
            <MorningWindow x={36} y={296} who="cat" />
            <MorningWindow x={90} y={296} who="stretch" />
            <rect x={62} y={350} width={34} height={50} rx={4} fill="#5A3E2B" />
            <path d="M132 196 L190 160 L248 196Z" fill="#7C8696" />
            <rect x={140} y={192} width={110} height={208} fill="#F4F1EA" />
            <GirlAwake />
            <MorningWindow x={154} y={316} who="wave" />
            <rect x={206} y={330} width={30} height={70} rx={4} fill="#3E86C6" />
            <path d="M252 230 L322 196 L392 230Z" fill="#2E5E99" />
            <rect x={256} y={226} width={130} height={174} fill="#5B9BD5" />
            <MorningWindow x={272} y={248} who="stretch" />
            <MorningWindow x={336} y={248} />
            <MorningWindow x={272} y={310} />
            <rect x={334} y={330} width={34} height={70} rx={4} fill="#F2A7C3" />
            <g>
                <animateTransform attributeName="transform" type="translate" values="-40 0;440 0" dur="9s" repeatCount="indefinite" />
                <circle cx={0} cy={428} r={10} fill="none" stroke="#2A2A3A" strokeWidth={3} />
                <circle cx={36} cy={428} r={10} fill="none" stroke="#2A2A3A" strokeWidth={3} />
                <path d="M0 428 L16 410 L36 428 M16 410 L28 410" stroke="#D9534F" strokeWidth={3} fill="none" />
                <HappyFace x={20} y={394} r={8} hair="#6B4A32" />
            </g>
            {/* 右页的大树 */}
            <path d="M574 450 Q590 360 600 250 L640 250 Q640 360 668 450Z" fill="#9A5B34" />
            <path d="M610 300 Q560 260 520 250 M630 290 Q690 250 740 240" stroke="#9A5B34" strokeWidth={14} fill="none" strokeLinecap="round" />
            {[[480, 210, 46, '#5DAA5A'], [560, 180, 52, '#7CC26B'], [650, 190, 56, '#4C9150'], [740, 220, 50, '#5DAA5A'], [520, 290, 50, '#4C9150'], [600, 260, 48, '#93D07A'], [690, 270, 52, '#7CC26B'], [770, 300, 44, '#4C9150'], [460, 330, 40, '#7CC26B'], [560, 350, 44, '#5DAA5A'], [770, 380, 40, '#93D07A']].map(([x, y, r, fill], i) => (
                <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={fill as string} />
            ))}
            <path d={HOLLOW} fill="#4A2A18" />
            <SmallOwl x={690} y={336} size={1.8} asleep />
            <Zzz x={712} y={312} color="#FFFFFF" size={0.7} />
            <Songbird x={470} y={186} color="#F5D04A" />
            <Songbird x={560} y={148} color="#E8574A" flip begin={0.2} />
            <Songbird x={650} y={168} color="#5B9BD5" begin={0.35} />
            <Songbird x={744} y={204} color="#F2A7C3" flip begin={0.1} />
            <Songbird x={530} y={250} color="#F28C28" begin={0.25} />
            <Songbird x={770} y={290} color="#FFFFFF" flip begin={0.4} />
            <Gutter />
        </>
    )
}

// ===== 汇总 =====

export const NIGHT_TIME_ART: BookArt = {
    cover: { Base: CoverBase, flaps: {} },
    town: {
        Base: TownBase,
        flaps: {
            window: [
                { x: 168, y: 250, w: 35, h: 70, hinge: 'left', Front: () => <Shutter x={168} y={250} w={35} h={70} fill="#5C7DB8" />, back: '#4A6AA3' },
                { x: 203, y: 250, w: 35, h: 70, hinge: 'right', Front: () => <Shutter x={203} y={250} w={35} h={70} fill="#5C7DB8" />, back: '#4A6AA3' },
            ],
            door: [
                {
                    x: 300,
                    y: 314,
                    w: 60,
                    h: 86,
                    hinge: 'right',
                    shape: 'M300 400 V336 A30 22 0 0 1 360 336 V400Z',
                    Front: () => (
                        <g>
                            <path d="M300 400 V336 A30 22 0 0 1 360 336 V400Z" fill="#8C4B32" />
                            <rect x={310} y={344} width={40} height={20} rx={3} fill="#A65E40" />
                            <rect x={310} y={370} width={40} height={24} rx={3} fill="#A65E40" />
                            <circle cx={352} cy={368} r={3.5} fill="#E9C46A" />
                        </g>
                    ),
                    back: '#6E3A26',
                },
            ],
            bakery: [{ x: 480, y: 190, w: 280, h: 220, hinge: 'bottom', angle: 120, Front: BakeryFront, back: '#8D4A36' }],
        },
    },
    lights: {
        Base: LightsBase,
        flaps: {
            glow: [
                {
                    x: 82,
                    y: 82,
                    w: 236,
                    h: 236,
                    hinge: 'left',
                    shape: 'M82 200 A118 118 0 1 0 318 200 A118 118 0 1 0 82 200Z',
                    Front: () => (
                        <g>
                            <circle cx={200} cy={200} r={118} fill="#2849A0" />
                            <Stars stars={[[140, 130, 6], [262, 120, 5], [150, 250, 4], [268, 262, 6], [200, 100, 4]]} />
                            <rect x={197} y={180} width={6} height={140} fill="#1E2440" />
                            <path d="M186 150 L214 150 L209 180 L191 180Z" fill="#8E9AC8" stroke="#1E2440" strokeWidth={3} />
                            <path d="M190 142 L210 142 L200 134Z" fill="#1E2440" />
                        </g>
                    ),
                    back: '#1F3A80',
                },
            ],
            bat: [
                { x: 505, y: 112, w: 55, h: 210, hinge: 'left', Front: () => <BatWings side="left" />, back: () => <SpreadWing side="left" /> },
                { x: 560, y: 112, w: 55, h: 210, hinge: 'right', Front: () => <BatWings side="right" />, back: () => <SpreadWing side="right" /> },
            ],
        },
    },
    owl: {
        Base: OwlBase,
        flaps: {
            leaf: [{ x: 470, y: 160, w: 280, h: 260, hinge: 'right', shape: LEAF, Front: LeafFront, back: '#4E87AB' }],
        },
    },
    fox: {
        Base: FoxBase,
        flaps: {
            fox: [{ x: 236, y: 120, w: 156, h: 280, hinge: 'top', Front: FoxFront, back: '#E9E3D2' }],
            'grass-left': [{ x: 424, y: 160, w: 186, h: 270, hinge: 'bottom', angle: 120, Front: () => <GrassFront x={424} />, back: '#1E4048' }],
            'grass-right': [{ x: 610, y: 160, w: 186, h: 270, hinge: 'bottom', angle: 120, Front: () => <GrassFront x={610} />, back: '#1E4048' }],
        },
    },
    trains: {
        Base: TrainsBase,
        flaps: {
            carriage: [{ x: 70, y: 146, w: 330, h: 166, hinge: 'bottom', angle: 120, Front: CarriageFront, back: '#8E2E2E' }],
            wagon: [{ x: 590, y: 170, w: 130, h: 140, hinge: 'left', Front: WagonDoor, back: '#5B8FAD' }],
        },
    },
    market: {
        Base: MarketBase,
        flaps: {
            'door-left': [{ x: 50, y: 200, w: 140, h: 220, hinge: 'left', Front: () => <MarketDoor x={50} side="left" />, back: '#6E4520' }],
            'door-right': [{ x: 190, y: 200, w: 140, h: 220, hinge: 'right', Front: () => <MarketDoor x={190} side="right" />, back: '#6E4520' }],
            ...Object.fromEntries(
                CRATES.map((x, i) => [`crate-${i + 1}`, [{ x, y: 306, w: CRATE_W, h: 122, hinge: 'bottom' as const, angle: 120, Front: () => <CafeCrate x={x} w={CRATE_W} />, back: '#9A6A35' }]])
            ),
        },
    },
    morning: {
        Base: MorningBase,
        flaps: {
            shutters: [
                { x: 150, y: 220, w: 40, h: 80, hinge: 'left', Front: () => <Shutter x={150} y={220} w={40} h={80} fill="#C23B32" />, back: '#9E2E27' },
                { x: 190, y: 220, w: 40, h: 80, hinge: 'right', Front: () => <Shutter x={190} y={220} w={40} h={80} fill="#C23B32" />, back: '#9E2E27' },
            ],
            hollow: [{ x: 630, y: 278, w: 120, h: 104, hinge: 'top', shape: HOLLOW, Front: LeafCluster, back: '#3F7F45' }],
        },
    },
}
