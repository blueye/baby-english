import type { BookArt, PullPanel } from './bookKit'
import { Gutter, starPath } from './bookKit'

/**
 * Honey English 系列《Pull up a Blanket》：封面，四个睡着的小动物（猎豹、小猪、大象、小狗），最后是宝宝和小床。
 * 原书用丝带连着一块真的布被子，这里每个右页底下露出同一块粉色爱心被子，点一下拉上来盖到下巴，头和举起的爪子露在外面。
 */

const PAPER = '#FFFDF5'

// ===== 被子 =====

const FLEECE = '#EC7099'
const FLEECE_LIGHT = '#F6A3BE'
const HEART_BLUE = '#8CC2EA'
const SATIN = '#F9C8D6'
const SATIN_SHINE = '#FFF0F5'
const SATIN_SHADE = '#DE8FA8'

function heartPath(cx: number, cy: number, s: number) {
    return `M${cx} ${cy + s * 0.9}C${cx - s * 1.6} ${cy - s * 0.1} ${cx - s * 0.6} ${cy - s * 1.25} ${cx} ${cy - s * 0.35}C${cx + s * 0.6} ${cy - s * 1.25} ${cx + s * 1.6} ${cy - s * 0.1} ${cx} ${cy + s * 0.9}Z`
}

interface BlanketProps {
    /** 图案的 id 前缀，每页不同 */
    id: string
    left: number
    right: number
    /** 上沿左右两端的高度，中间轻轻起伏 */
    top: [number, number]
    bottom: number
    /** 整块被子都在画面里（铺在小床上），下沿也有缎边和圆角 */
    whole?: boolean
}

/** 粉色绒布、蓝色爱心、粉色缎边的小被子，和原书那块布被子一样 */
function Blanket({ id, left, right, top: [yl, yr], bottom, whole = false }: BlanketProps) {
    const r = 18
    const span = right - left
    const edge = `M${left + r} ${yl}C${left + span * 0.35} ${yl - 9} ${left + span * 0.65} ${yr + 9} ${right - r} ${yr}`
    const lower = whole ? `V${bottom - r}Q${right} ${bottom} ${right - r} ${bottom}H${left + r}Q${left} ${bottom} ${left} ${bottom - r}` : `V${bottom}H${left}`
    const outline = `M${left} ${yl + r}Q${left} ${yl} ${left + r} ${yl}${edge.slice(edge.indexOf('C'))}Q${right} ${yr} ${right} ${yr + r}${lower}Z`
    return (
        <g>
            <defs>
                <pattern id={`${id}-fleece`} width={92} height={84} patternUnits="userSpaceOnUse" patternTransform="rotate(-10)">
                    <rect width={92} height={84} fill={FLEECE} />
                    <ellipse cx={20} cy={18} rx={24} ry={14} fill={FLEECE_LIGHT} opacity={0.55} />
                    <ellipse cx={70} cy={62} rx={22} ry={13} fill={FLEECE_LIGHT} opacity={0.5} />
                    <path d={heartPath(64, 24, 15)} fill="none" stroke={HEART_BLUE} strokeWidth={5} strokeLinejoin="round" />
                    <path d={heartPath(24, 60, 12)} fill="#D94F7E" opacity={0.5} />
                </pattern>
            </defs>
            <path d={outline} transform="translate(0 6)" fill="#000000" opacity={0.12} />
            <path d={outline} fill={`url(#${id}-fleece)`} stroke={SATIN} strokeWidth={16} strokeLinejoin="round" />
            <path d={edge} transform="translate(0 9)" fill="none" stroke={SATIN_SHADE} strokeWidth={1.6} strokeDasharray="5 4" />
            <path d={edge} transform="translate(0 -3)" fill="none" stroke={SATIN_SHINE} strokeWidth={3} strokeLinecap="round" />
            {whole && <path d={`M${left + r} ${bottom - 9}H${right - r}`} stroke={SATIN_SHADE} strokeWidth={1.6} strokeDasharray="5 4" />}
        </g>
    )
}

/** 被子盖片：矩形从被子上沿到页底，没拉时在页底露出一截 */
function blanketPanel(props: BlanketProps & { x: number; y: number; w: number; h: number }): PullPanel {
    const { x, y, w, h, ...blanket } = props
    const Front = () => <Blanket {...blanket} />
    return { kind: 'pull', x, y, w, h, hinge: 'bottom', Front }
}

// ===== 拼布 =====

const PATCH_COLORS = ['#F7D547', '#F6A5BC', '#93C8EA', '#A8D88E', '#F8B66C', '#CDB0E6', '#FFF1C4', '#F39190', '#7FCBC0']

function Patch({ x, y, s, i }: { x: number; y: number; s: number; i: number }) {
    const fill = PATCH_COLORS[(i * 7 + 3) % PATCH_COLORS.length]
    const motif = (i * 5 + Math.floor(i / 3)) % 6
    const c = s / 2
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect x={1.5} y={1.5} width={s - 3} height={s - 3} rx={4} fill={fill} />
            {motif === 0 && (
                <g fill="#FFFFFF" opacity={0.8}>
                    {[
                        [0.28, 0.28],
                        [0.72, 0.3],
                        [0.3, 0.72],
                        [0.7, 0.7],
                        [0.5, 0.5],
                    ].map(([u, v]) => (
                        <circle key={`${u}${v}`} cx={u * s} cy={v * s} r={s * 0.06} />
                    ))}
                </g>
            )}
            {motif === 1 && <path d={heartPath(c, c, s * 0.2)} fill="#E0577F" opacity={0.85} />}
            {motif === 2 && <path d={`M${s * 0.2} ${s * 0.3}H${s * 0.8}M${s * 0.2} ${c}H${s * 0.8}M${s * 0.2} ${s * 0.7}H${s * 0.8}`} stroke="#FFFFFF" strokeWidth={s * 0.07} opacity={0.75} strokeLinecap="round" />}
            {motif === 3 && <rect x={s * 0.14} y={s * 0.14} width={s * 0.72} height={s * 0.72} rx={3} fill="none" stroke="#FFFFFF" strokeWidth={1.6} strokeDasharray="4 3" opacity={0.9} />}
            {motif === 4 && <path d={starPath(c, c, s * 0.24)} fill="#FFFFFF" opacity={0.85} />}
            {motif === 5 && (
                <g fill="#FFFFFF" opacity={0.6}>
                    <rect x={s * 0.2} y={s * 0.2} width={s * 0.3} height={s * 0.3} />
                    <rect x={c} y={c} width={s * 0.3} height={s * 0.3} />
                </g>
            )}
        </g>
    )
}

function Patchwork({ x, y, cols, rows, s, seed = 0 }: { x: number; y: number; cols: number; rows: number; s: number; seed?: number }) {
    return (
        <g>
            {Array.from({ length: rows }, (_, r) =>
                Array.from({ length: cols }, (_, c) => <Patch key={`${r}-${c}`} x={x + c * s} y={y + r * s} s={s} i={r * cols + c + seed} />)
            )}
        </g>
    )
}

// ===== 小动物的头，原点在脸的中心 =====

const FUR = '#F0BE4E'
const FUR_SHADE = '#DDA03A'
const CREAM = '#FFF4DA'
const SPOT = '#5A361B'
const NOSE = '#3A2418'

function Spots({ spots, color = SPOT }: { spots: Array<[number, number, number]>; color?: string }) {
    return (
        <g fill={color}>
            {spots.map(([x, y, r], i) => (
                <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.8} transform={`rotate(${(i * 37) % 60 - 30} ${x} ${y})`} />
            ))}
        </g>
    )
}

const sleepyEyes = (dx: number, y: number, w: number) => `M${-dx - w} ${y}Q${-dx} ${y + w * 0.75} ${-dx + w} ${y}M${dx - w} ${y}Q${dx} ${y + w * 0.75} ${dx + w} ${y}`

function CheetahHead() {
    return (
        <g>
            <circle cx={-42} cy={-38} r={17} fill={FUR} />
            <circle cx={42} cy={-38} r={17} fill={FUR} />
            <circle cx={-42} cy={-38} r={9} fill={SPOT} />
            <circle cx={42} cy={-38} r={9} fill={SPOT} />
            <ellipse rx={58} ry={52} fill={FUR} />
            <Spots
                spots={[
                    [-14, -36, 3.5],
                    [0, -42, 3],
                    [14, -36, 3.5],
                    [-30, -22, 3],
                    [30, -22, 3],
                    [-44, 2, 3.5],
                    [44, 2, 3.5],
                    [-7, -28, 2.5],
                    [8, -27, 2.5],
                ]}
            />
            <ellipse cx={0} cy={22} rx={31} ry={23} fill={CREAM} />
            <path d="M-14 -2Q-19 12-15 26M14 -2Q19 12 15 26" stroke={NOSE} strokeWidth={3.2} fill="none" strokeLinecap="round" />
            <path d="M-9 10H9L0 20Z" fill={NOSE} strokeLinejoin="round" />
            <path d="M0 20V26M-11 29Q-5 34 0 27Q5 34 11 29" stroke={NOSE} strokeWidth={2.6} fill="none" strokeLinecap="round" />
            <path d={sleepyEyes(22, -6, 10)} stroke={NOSE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
    )
}

const PINK = '#F6C3C1'
const PINK_SHADE = '#E9A3A4'
const PINK_DEEP = '#D98386'

function PigHead() {
    return (
        <g>
            <path d="M-48-22L-62-66L-16-44Z" fill={PINK} />
            <path d="M48-22L62-66L16-44Z" fill={PINK} />
            <path d="M-46-30L-55-58L-26-44Z" fill={PINK_SHADE} />
            <path d="M46-30L55-58L26-44Z" fill={PINK_SHADE} />
            <ellipse rx={60} ry={50} fill={PINK} />
            <ellipse cx={0} cy={16} rx={24} ry={16} fill={PINK_SHADE} />
            <ellipse cx={-8} cy={16} rx={4} ry={6} fill={PINK_DEEP} />
            <ellipse cx={8} cy={16} rx={4} ry={6} fill={PINK_DEEP} />
            <path d={sleepyEyes(26, -8, 9)} stroke="#6E4048" strokeWidth={3.2} fill="none" strokeLinecap="round" />
            <circle cx={-38} cy={10} r={9} fill="#F29C9C" opacity={0.6} />
            <circle cx={38} cy={10} r={9} fill="#F29C9C" opacity={0.6} />
        </g>
    )
}

const WHITE_FUR = '#FBF8F2'
const FUR_LINE = '#D8CFC2'
const PATCH_BROWN = '#6B4630'

function PuppyHead() {
    return (
        <g>
            <circle r={50} fill={WHITE_FUR} />
            <path d="M-8-48Q30-56 46-22Q50-6 40 6Q26-22-8-48Z" fill={PATCH_BROWN} />
            <path d="M-40-30Q-70-28-66 14Q-62 36-44 30Q-48 4-30-22Z" fill={PATCH_BROWN} />
            <path d={sleepyEyes(18, -4, 9)} stroke={NOSE} strokeWidth={3.2} fill="none" strokeLinecap="round" />
            <ellipse cx={0} cy={16} rx={10} ry={7} fill={NOSE} />
            <path d="M0 22V28M-10 30Q-5 35 0 29Q5 35 10 30" stroke={NOSE} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
    )
}

const ELE = '#A9C9E5'
const ELE_SHADE = '#8BAFD0'
const EAR = '#9378C2'
const EAR_IN = '#B9A2DE'
const RAINBOW = ['#E5484D', '#F28C28', '#F5C518', '#4CAF50', '#3F8FD8']

function ElephantHead() {
    return (
        <g>
            <ellipse cx={-64} cy={2} rx={44} ry={54} fill={EAR} transform="rotate(-14 -64 2)" />
            <ellipse cx={64} cy={2} rx={44} ry={54} fill={EAR} transform="rotate(14 64 2)" />
            <ellipse cx={-60} cy={6} rx={28} ry={38} fill={EAR_IN} transform="rotate(-14 -60 6)" />
            <ellipse cx={60} cy={6} rx={28} ry={38} fill={EAR_IN} transform="rotate(14 60 6)" />
            <ellipse rx={62} ry={56} fill={ELE} />
            <path d={sleepyEyes(24, -4, 9)} stroke="#34405A" strokeWidth={3.2} fill="none" strokeLinecap="round" />
            <circle cx={-36} cy={18} r={8} fill="#F29C9C" opacity={0.5} />
            <circle cx={36} cy={18} r={8} fill="#F29C9C" opacity={0.5} />
            <path d="M0 18V82" stroke={ELE} strokeWidth={28} strokeLinecap="round" />
            {RAINBOW.map((color, i) => (
                <path key={color} d={`M-14 ${50 + i * 8}H14`} stroke={color} strokeWidth={8} />
            ))}
            <ellipse cx={0} cy={92} rx={14} ry={7} fill={ELE_SHADE} />
        </g>
    )
}

const SKIN = '#FCE2CF'
const HAT = '#C8466F'
const HAT_IN = '#E97EA0'

/** 戴兔耳帽睡觉的宝宝；躺在枕头上时兔耳朵压在下面，不画 */
function BabyHead({ ears = true }: { ears?: boolean }) {
    return (
        <g>
            {ears && (
                <>
                    <ellipse cx={-26} cy={-80} rx={16} ry={34} fill={HAT} transform="rotate(-12 -26 -80)" />
                    <ellipse cx={26} cy={-80} rx={16} ry={34} fill={HAT} transform="rotate(12 26 -80)" />
                    <ellipse cx={-26} cy={-78} rx={8} ry={24} fill={HAT_IN} transform="rotate(-12 -26 -78)" />
                    <ellipse cx={26} cy={-78} rx={8} ry={24} fill={HAT_IN} transform="rotate(12 26 -78)" />
                </>
            )}
            <circle r={60} fill={HAT} />
            <circle cy={4} r={47} fill={SKIN} />
            <path d="M-38-20Q-20-44 0-30Q20-46 38-20Q30-40 0-44Q-30-40-38-20Z" fill="#5A3A2A" />
            <path d={sleepyEyes(18, 2, 8)} stroke="#4A3028" strokeWidth={3} fill="none" strokeLinecap="round" />
            <circle cx={-27} cy={20} r={11} fill="#F49AA6" opacity={0.75} />
            <circle cx={27} cy={20} r={11} fill="#F49AA6" opacity={0.75} />
            <ellipse cx={0} cy={24} rx={4.5} ry={5.5} fill="#C8505E" />
        </g>
    )
}

/** 长长的睡帽，挂在头顶右边，原点在帽口中间 */
function Nightcap({ color = '#7FB2D9', flip = false }: { color?: string; flip?: boolean }) {
    return (
        <g transform={flip ? 'scale(-1 1)' : undefined}>
            <path d="M-40 6Q-30-40 20-44Q70-46 96 6Q76-14 50-16Q30-12 40 8Z" fill={color} />
            <path d="M-44 0Q0-14 44 4L42 16Q0 0-44 12Z" fill="#FFFFFF" />
            <circle cx={98} cy={10} r={12} fill="#FFFFFF" />
        </g>
    )
}

function Bone({ fill = '#F2B84B' }: { fill?: string }) {
    return (
        <g fill={fill}>
            <rect x={-46} y={-14} width={92} height={28} rx={10} />
            <circle cx={-48} cy={-14} r={18} />
            <circle cx={-48} cy={14} r={18} />
            <circle cx={48} cy={-14} r={18} />
            <circle cx={48} cy={14} r={18} />
        </g>
    )
}

// ===== 封面 =====

function Rocket({ x, y, turn }: { x: number; y: number; turn: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${turn})`}>
            <path d="M-26-8Q-10-14 22-8Q34 0 22 8Q-10 14-26 8Z" fill="#FFFFFF" stroke="#E05050" strokeWidth={2.4} />
            <path d="M-26-8L-36-16L-30 0L-36 16L-26 8Z" fill="#E05050" />
            <circle cx={6} r={4.5} fill="#7FB2D9" stroke="#E05050" strokeWidth={1.6} />
            <path d="M-36-4H-48M-36 4H-46" stroke="#F5A623" strokeWidth={3} strokeLinecap="round" />
        </g>
    )
}

const COVER_STARS: Array<[number, number, number, string]> = [
    [44, 70, 11, '#7FB2D9'],
    [300, 40, 9, '#F6C343'],
    [420, 26, 8, '#F6C343'],
    [760, 54, 10, '#F6C343'],
    [596, 70, 7, '#7FB2D9'],
    [36, 186, 7, '#F6C343'],
]

function Cover() {
    return (
        <g>
            <rect width={800} height={450} fill="#FFFDF7" />
            {COVER_STARS.map(([x, y, r, color]) => (
                <path key={`${x}`} d={starPath(x, y, r)} fill={color} />
            ))}
            <Rocket x={190} y={52} turn={-18} />
            <Rocket x={520} y={40} turn={-8} />
            <g transform="translate(150 222) rotate(-4)">
                <Bone />
            </g>
            <g transform="translate(150 190) scale(0.95)">
                <PuppyHead />
            </g>
            <g transform="translate(330 172) scale(1.1)">
                <BabyHead />
            </g>
            <g transform="translate(512 186)">
                <PigHead />
            </g>
            <g transform="translate(680 180)">
                <CheetahHead />
                <g transform="translate(4 -40) rotate(-6)">
                    <Nightcap color="#5BA3D0" />
                </g>
            </g>
            <defs>
                <clipPath id="cover-quilt">
                    <path d="M0 236Q100 222 200 232T400 230T600 234T800 226V450H0Z" />
                </clipPath>
            </defs>
            <g clipPath="url(#cover-quilt)">
                <Patchwork x={-10} y={220} cols={15} rows={5} s={56} />
            </g>
            <path d="M0 236Q100 222 200 232T400 230T600 234T800 226" fill="none" stroke="#FFF6E8" strokeWidth={12} />
            <path d="M0 244Q100 230 200 240T400 238T600 242T800 234" fill="none" stroke="#E7C9A6" strokeWidth={1.6} strokeDasharray="5 4" />
            <rect x={172} y={286} width={456} height={86} rx={22} fill="#FFE27A" stroke="#E0A21C" strokeWidth={4} />
            <rect x={182} y={296} width={436} height={66} rx={16} fill="none" stroke="#E0A21C" strokeWidth={1.6} strokeDasharray="6 4" />
        </g>
    )
}

// ===== 左页的小画 =====

function Paper() {
    return <rect width={400} height={450} fill={PAPER} />
}

/** 侧面的猎豹，朝右；run 是跑，stretch 是伸懒腰打哈欠 */
function CheetahSide({ pose }: { pose: 'run' | 'stretch' }) {
    if (pose === 'run') {
        return (
            <g strokeLinecap="round">
                <path d="M-150-34H-104M-140-18H-96" stroke="#C9BFB2" strokeWidth={2.5} />
                <path d="M-58-44Q-96-70-124-52" stroke={FUR} strokeWidth={10} fill="none" />
                <path d="M-112-60L-106-50M-120-56L-114-46" stroke={SPOT} strokeWidth={4} />
                <path d="M-44-32L-88-6M-34-30L-72 6" stroke={FUR_SHADE} strokeWidth={15} />
                <path d="M44-32L92-14M38-30L82 4" stroke={FUR_SHADE} strokeWidth={15} />
                <ellipse cx={0} cy={-42} rx={62} ry={23} fill={FUR} />
                <ellipse cx={4} cy={-30} rx={44} ry={9} fill={CREAM} />
                <Spots
                    spots={[
                        [-34, -50, 4],
                        [-14, -56, 4],
                        [8, -52, 4],
                        [28, -56, 3.5],
                        [-46, -38, 3.5],
                        [-22, -42, 3],
                        [18, -42, 3],
                        [40, -44, 3],
                    ]}
                />
                <circle cx={66} cy={-62} r={8} fill={FUR} />
                <circle cx={74} cy={-50} r={21} fill={FUR} />
                <ellipse cx={88} cy={-44} rx={10} ry={8} fill={CREAM} />
                <path d="M72-56Q77-52 82-56" stroke={NOSE} strokeWidth={2.6} fill="none" />
                <path d="M84-54Q88-46 86-38" stroke={NOSE} strokeWidth={2.2} fill="none" />
                <circle cx={96} cy={-46} r={3} fill={NOSE} />
            </g>
        )
    }
    return (
        <g strokeLinecap="round">
            <path d="M-58-86Q-92-104-110-82" stroke={FUR} strokeWidth={10} fill="none" />
            <path d="M-100-96L-98-86M-108-90L-104-80" stroke={SPOT} strokeWidth={4} />
            <path d="M-56-76L-64-2M-40-74L-42 0" stroke={FUR_SHADE} strokeWidth={16} />
            <ellipse cx={-8} cy={-56} rx={64} ry={23} fill={FUR} transform="rotate(30 -8 -56)" />
            <ellipse cx={0} cy={-46} rx={42} ry={9} fill={CREAM} transform="rotate(30 0 -46)" />
            <Spots
                spots={[
                    [-40, -84, 4],
                    [-20, -72, 4],
                    [0, -60, 4],
                    [18, -48, 3.5],
                    [-30, -66, 3],
                    [-6, -48, 3],
                ]}
            />
            <path d="M40-22L100-6M34-18L92 2" stroke={FUR_SHADE} strokeWidth={14} />
            <circle cx={48} cy={-38} r={8} fill={FUR} />
            <circle cx={62} cy={-26} r={21} fill={FUR} />
            <path d="M62-12Q80-10 86-24Q74-30 62-26Z" fill="#7A2E22" />
            <path d="M66-16Q74-14 80-20" stroke="#E86A5A" strokeWidth={4} fill="none" />
            <path d="M54-36Q58-32 63-36" stroke={NOSE} strokeWidth={2.6} fill="none" />
            <circle cx={84} cy={-30} r={3} fill={NOSE} />
            <g fill="#3E6E74">
                <circle cx={100} cy={-44} r={3} />
                <circle cx={106} cy={-56} r={3.5} />
                <circle cx={113} cy={-69} r={4} />
            </g>
        </g>
    )
}

/** 侧面坐着的小猪，朝右；eating 时两手捧着甜甜圈吃，否则捧着红苹果走 */
function PigSide({ eating }: { eating: boolean }) {
    return (
        <g>
            <path d="M-46-34Q-60-40-56-50Q-50-56-48-46" stroke={PINK_DEEP} strokeWidth={3} fill="none" strokeLinecap="round" />
            {eating ? (
                <>
                    <ellipse cx={-18} cy={-8} rx={20} ry={10} fill={PINK_SHADE} />
                    <ellipse cx={22} cy={-6} rx={14} ry={9} fill={PINK_SHADE} />
                </>
            ) : (
                <>
                    <path d="M-14-20L-26 4" stroke={PINK_SHADE} strokeWidth={16} strokeLinecap="round" />
                    <path d="M16-20L34 0" stroke={PINK_SHADE} strokeWidth={16} strokeLinecap="round" />
                    <ellipse cx={-28} cy={6} rx={9} ry={5} fill={PINK_DEEP} />
                    <ellipse cx={36} cy={3} rx={9} ry={5} fill={PINK_DEEP} />
                </>
            )}
            <ellipse cx={0} cy={-50} rx={48} ry={52} fill={PINK} />
            <path d="M14-120L22-148L40-124Z" fill={PINK_SHADE} />
            <ellipse cx={18} cy={-108} rx={34} ry={30} fill={PINK} />
            <ellipse cx={50} cy={-102} rx={9} ry={12} fill={PINK_SHADE} />
            <circle cx={50} cy={-105} r={1.8} fill={PINK_DEEP} />
            <circle cx={50} cy={-98} r={1.8} fill={PINK_DEEP} />
            <circle cx={30} cy={-114} r={3} fill="#5A3038" />
            <circle cx={26} cy={-96} r={6} fill="#F29C9C" opacity={0.6} />
            <g transform="translate(6 -132) rotate(-24) scale(0.7)">
                <Nightcap flip />
            </g>
            {eating ? (
                <>
                    <path d="M16-62Q40-70 56-90" stroke={PINK} strokeWidth={15} strokeLinecap="round" fill="none" />
                    <circle cx={58} cy={-92} r={13} fill="#C8772E" />
                    <circle cx={58} cy={-92} r={5} fill={PINK} />
                    <path d="M48-98Q58-106 68-98" stroke="#F06292" strokeWidth={5} fill="none" strokeLinecap="round" />
                </>
            ) : (
                <>
                    <circle cx={34} cy={-50} r={14} fill="#D7263D" />
                    <path d="M34-64Q36-70 40-72" stroke="#5D7A2A" strokeWidth={3} fill="none" />
                    <path d="M12-62Q30-58 34-42" stroke={PINK} strokeWidth={14} strokeLinecap="round" fill="none" />
                </>
            )}
        </g>
    )
}

function Cake() {
    return (
        <g>
            <ellipse cx={0} cy={0} rx={34} ry={9} fill="#3E5FAF" />
            <ellipse cx={0} cy={-2} rx={28} ry={6} fill="#FFFFFF" />
            <path d="M-20-4L-20-22L18-30L18-6Z" fill="#F6D58A" />
            <path d="M-20-22L18-30L18-24L-20-16Z" fill="#7A4A2A" />
            <path d="M-20-24L18-32" stroke="#FFF7E6" strokeWidth={4} />
            <circle cx={4} cy={-36} r={5} fill="#D7263D" />
        </g>
    )
}

function Banana() {
    return (
        <g>
            <path d="M-24-4Q0 18 26-10Q4 8-24-10Z" fill="#F5D23A" stroke="#C9A21E" strokeWidth={2} strokeLinejoin="round" />
            <path d="M26-10L30-14" stroke="#6B4A1E" strokeWidth={4} strokeLinecap="round" />
        </g>
    )
}

/** 坐在澡盆里洗澡的大象，原点在澡盆底部中间 */
function ElephantInTub() {
    return (
        <g>
            <path d="M-110 0Q-60 12 0 6Q70 12 110 2" stroke="#B9D9F2" strokeWidth={8} strokeLinecap="round" fill="none" />
            <g transform="translate(0 -150) scale(0.78)">
                <ellipse cx={0} cy={60} rx={70} ry={62} fill={ELE} />
                <ElephantHead />
            </g>
            <g fill="#8CC2EA">
                {[
                    [50, -150, 4],
                    [62, -136, 3],
                    [70, -160, 3.5],
                    [80, -144, 3],
                    [58, -170, 3],
                ].map(([x, y, r]) => (
                    <circle key={`${x}${y}`} cx={x} cy={y} r={r} />
                ))}
            </g>
            <g transform="translate(-30 -84)">
                <ellipse cx={0} cy={0} rx={16} ry={11} fill="#F5C518" />
                <circle cx={10} cy={-10} r={8} fill="#F5C518" />
                <path d="M16-11L24-8L16-6Z" fill="#F28C28" />
            </g>
            <path d="M-96-62H96L80 0H-80Z" fill="#E2662E" />
            <rect x={-104} y={-70} width={208} height={14} rx={7} fill="#C9521F" />
            <rect x={-26} y={-46} width={52} height={30} rx={3} fill="#F7D547" stroke="#B88A1E" strokeWidth={2} />
            <circle cx={0} cy={-31} r={7} fill={ELE} />
        </g>
    )
}

/** 拖着红点毛巾走的大象，侧面朝右 */
function ElephantWalking() {
    return (
        <g>
            <path d="M-48-36Q-80-20-96 4Q-70 0-52 6Q-60-8-40-24Z" fill="#D7263D" />
            <g fill="#FFFFFF">
                {[
                    [-80, -6],
                    [-66, -18],
                    [-56, -2],
                    [-72, 6],
                ].map(([x, y]) => (
                    <circle key={`${x}${y}`} cx={x} cy={y} r={2.4} />
                ))}
            </g>
            <path d="M-26-24V-4M20-24V-4" stroke={ELE_SHADE} strokeWidth={20} strokeLinecap="round" />
            <ellipse cx={0} cy={-46} rx={44} ry={34} fill={ELE} />
            <ellipse cx={30} cy={-74} rx={30} ry={28} fill={ELE} />
            <ellipse cx={18} cy={-76} rx={18} ry={24} fill={EAR} />
            <path d="M54-70Q66-50 60-30" stroke={ELE} strokeWidth={14} strokeLinecap="round" fill="none" />
            {RAINBOW.slice(0, 4).map((color, i) => (
                <path key={color} d={`M54 ${-52 + i * 6}H67`} stroke={color} strokeWidth={5} />
            ))}
            <path d="M38-82Q42-78 46-82" stroke="#34405A" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
    )
}

/** 抬起一条后腿的大白狗，只画肚子和腿，身子在页面上边外面；文字印在肚子上 */
function PuppyLegs() {
    const paw = (x: number, y: number) => (
        <g>
            <ellipse cx={x} cy={y} rx={24} ry={13} fill={WHITE_FUR} stroke={FUR_LINE} strokeWidth={2} />
            <path d={`M${x - 8} ${y - 4}v8M${x + 8} ${y - 4}v8`} stroke={FUR_LINE} strokeWidth={2} strokeLinecap="round" />
        </g>
    )
    return (
        <g>
            <path d="M48 150Q44 210 50 262H86Q90 210 94 152Z" fill="#E9E3DA" stroke={FUR_LINE} strokeWidth={2} />
            {paw(70, 266)}
            <path d="M-20-10H340Q360 70 340 150Q200 172 60 164Q-10 158-20 120Z" fill={WHITE_FUR} stroke={FUR_LINE} strokeWidth={2} />
            <path d="M250-10H346Q360 40 354 70Q300 40 250 44Z" fill={PATCH_BROWN} />
            <path d="M-20-10H70Q60 30 20 40Q-6 44-20 30Z" fill={PATCH_BROWN} />
            <path d="M110 160Q108 220 112 268H150Q152 220 156 160Z" fill={WHITE_FUR} stroke={FUR_LINE} strokeWidth={2} />
            {paw(132, 272)}
            <path d="M232 150Q236 214 238 266H276Q278 210 284 148Z" fill={WHITE_FUR} stroke={FUR_LINE} strokeWidth={2} />
            {paw(258, 270)}
            <path d="M300 120Q356 110 378 150Q386 176 362 190Q352 168 330 156Q310 150 296 154Z" fill={WHITE_FUR} stroke={FUR_LINE} strokeWidth={2} />
            <ellipse cx={372} cy={188} rx={14} ry={19} fill={WHITE_FUR} stroke={FUR_LINE} strokeWidth={2} transform="rotate(-30 372 188)" />
        </g>
    )
}

/** 圆框里的画：宝宝躺在床上睡着，妈妈从右上方俯身亲宝宝的额头，一只胳膊搂着宝宝 */
function KissPicture() {
    return (
        <g>
            <defs>
                <clipPath id="kiss-circle">
                    <circle cx={200} cy={215} r={146} />
                </clipPath>
            </defs>
            <circle cx={200} cy={215} r={152} fill="#D7E6F2" />
            <g clipPath="url(#kiss-circle)">
                <rect x={40} y={60} width={320} height={320} fill="#F6EBC8" />
                <ellipse cx={190} cy={230} rx={130} ry={70} fill="#FFF8E7" />
                <path d="M120 300Q190 268 270 296L290 380H100Z" fill="#5B8FD6" />
                <g fill="#FFFFFF">
                    <path d={starPath(160, 326, 8)} />
                    <path d={starPath(236, 318, 7)} />
                    <path d={starPath(204, 352, 7)} />
                </g>
                <Patchwork x={40} y={334} cols={7} rows={1} s={48} seed={5} />
                <g transform="translate(192 248) scale(0.92)">
                    <BabyHead ears={false} />
                </g>
                <path d="M250 56Q380 40 380 160Q360 200 320 180Q300 120 250 110Z" fill="#F08A3A" />
                <path d="M222 96Q260 60 320 80Q350 100 338 150Q320 176 296 170Q290 130 250 124Q230 120 222 96Z" fill="#5A3424" />
                <ellipse cx={262} cy={160} rx={36} ry={28} fill={SKIN} transform="rotate(32 262 160)" />
                <path d="M258 140Q266 148 276 146" stroke="#4A3028" strokeWidth={2.6} fill="none" strokeLinecap="round" />
                <circle cx={262} cy={172} r={6} fill="#F49AA6" opacity={0.7} />
                <path d="M236 182Q240 186 245 183" stroke="#C8505E" strokeWidth={3} fill="none" strokeLinecap="round" />
                <path d="M70 90Q40 220 120 312" stroke="#F08A3A" strokeWidth={56} strokeLinecap="round" fill="none" />
                <ellipse cx={148} cy={318} rx={26} ry={16} fill={SKIN} transform="rotate(-20 148 318)" />
                <path d="M134 312q8-6 16-2M140 322q8-5 16-1" stroke="#E2B89C" strokeWidth={2} fill="none" strokeLinecap="round" />
            </g>
            <circle cx={200} cy={215} r={146} fill="none" stroke="#9EC3E0" strokeWidth={4} />
        </g>
    )
}

// ===== 跨页 =====

/** 森林小树图案的绿色圆地毯上，猎豹仰面睡着，一只手枕在橙色枕头上 */
function CheetahSpread() {
    return (
        <g>
            <Paper />
            <g transform="translate(88 92) scale(-0.62 0.62)">
                <CheetahSide pose="run" />
            </g>
            <g transform="translate(244 118) scale(-0.74 0.74)">
                <CheetahSide pose="run" />
            </g>
            <g transform="translate(400 66) scale(-0.5 0.5)">
                <CheetahSide pose="run" />
            </g>
            <ellipse cx={200} cy={386} rx={90} ry={8} fill="#E9E0D0" />
            <g transform="translate(196 384)">
                <CheetahSide pose="stretch" />
            </g>

            <rect x={400} width={400} height={450} fill="#D92E45" />
            <circle cx={610} cy={236} r={262} fill="#E7A93B" />
            <circle cx={610} cy={236} r={248} fill="#5FA83A" />
            {[
                [450, 110],
                [470, 300],
                [520, 60],
                [760, 140],
                [770, 300],
                [540, 410],
                [700, 60],
                [440, 210],
            ].map(([x, y]) => (
                <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
                    <path d="M0 0V9" stroke="#5B3A1E" strokeWidth={3} />
                    <circle cy={-4} r={9} fill="#2F7A2A" />
                </g>
            ))}
            <path d="M664 392Q740 408 772 368Q790 342 786 318" stroke={FUR} strokeWidth={17} fill="none" strokeLinecap="round" />
            <path d="M780 330L792 334M778 344L790 350M770 360L780 368" stroke={SPOT} strokeWidth={5} strokeLinecap="round" />
            <path d="M560 380L520 432M690 392L726 438" stroke={FUR} strokeWidth={34} strokeLinecap="round" />
            <ellipse cx={516} cy={438} rx={22} ry={16} fill={FUR} />
            <ellipse cx={730} cy={442} rx={22} ry={16} fill={FUR} />
            <ellipse cx={620} cy={318} rx={98} ry={112} fill={FUR} />
            <ellipse cx={622} cy={322} rx={60} ry={84} fill={CREAM} />
            <Spots
                spots={[
                    [538, 290, 6],
                    [548, 330, 6],
                    [560, 370, 5],
                    [700, 290, 6],
                    [694, 336, 6],
                    [682, 380, 5],
                    [560, 250, 5],
                    [690, 250, 5],
                ]}
            />
            <g transform="translate(560 96) rotate(-18)">
                <rect x={-80} y={-46} width={160} height={92} rx={22} fill="#E8743B" />
                <rect x={-80} y={-46} width={160} height={14} rx={7} fill="#FFF4DA" />
                <g fill="#5B8FD6">
                    {[
                        [-50, -10],
                        [-10, 14],
                        [30, -12],
                        [56, 20],
                        [-40, 28],
                        [10, -22],
                    ].map(([x, y]) => (
                        <circle key={`${x}${y}`} cx={x} cy={y} r={6} />
                    ))}
                </g>
            </g>
            <path d="M566 260L548 112" stroke={FUR} strokeWidth={34} strokeLinecap="round" />
            <Spots
                spots={[
                    [560, 200, 4.5],
                    [552, 160, 4],
                ]}
            />
            <circle cx={546} cy={100} r={24} fill={FUR} />
            <ellipse cx={546} cy={106} rx={12} ry={10} fill="#8A5530" />
            <g fill="#8A5530">
                <circle cx={530} cy={88} r={5} />
                <circle cx={543} cy={82} r={5} />
                <circle cx={557} cy={84} r={5} />
            </g>
            <g transform="translate(640 158)">
                <CheetahHead />
            </g>
            <Gutter />
        </g>
    )
}

const SWIRL = 'M0 0a6 6 0 1 1 6 6a12 12 0 1 1-12-12'

/** 黄色卷纹床垫上，小猪趴着抱住红枕头，戴着蓝睡帽 */
function PigSpread() {
    return (
        <g>
            <Paper />
            <g transform="translate(96 168)">
                <PigSide eating />
            </g>
            <g transform="translate(148 176)">
                <Cake />
            </g>
            <g transform="translate(160 150) rotate(-10)">
                <Banana />
            </g>
            <circle cx={30} cy={168} r={14} fill="#D7263D" />
            <ellipse cx={300} cy={412} rx={56} ry={7} fill="#E9E0D0" />
            <g transform="translate(300 410) scale(1.12)">
                <PigSide eating={false} />
            </g>

            <rect x={400} width={400} height={450} fill="#B8CC3E" />
            <defs>
                <pattern id="pig-swirl" width={46} height={42} patternUnits="userSpaceOnUse">
                    <path d={SWIRL} transform="translate(14 14)" fill="none" stroke="#B98A2A" strokeWidth={1.6} opacity={0.7} />
                    <path d={SWIRL} transform="translate(37 35) rotate(90)" fill="none" stroke="#B98A2A" strokeWidth={1.6} opacity={0.7} />
                </pattern>
            </defs>
            <g transform="rotate(-6 610 260)">
                <rect x={436} y={56} width={350} height={430} rx={10} fill="#F3CF3A" stroke="#C2602A" strokeWidth={10} />
                <rect x={441} y={61} width={340} height={420} fill="url(#pig-swirl)" />
                <rect x={492} y={70} width={240} height={128} rx={40} fill="#D64A3C" />
                <g fill="#A83228" opacity={0.6}>
                    {[
                        [520, 100],
                        [560, 160],
                        [610, 96],
                        [680, 150],
                        [700, 100],
                        [530, 170],
                    ].map(([x, y]) => (
                        <circle key={`${x}${y}`} cx={x} cy={y} r={3} />
                    ))}
                </g>
            </g>
            <circle cx={772} cy={392} r={16} fill="#D7263D" />
            <ellipse cx={584} cy={430} rx={24} ry={16} fill={PINK_SHADE} />
            <ellipse cx={676} cy={432} rx={24} ry={16} fill={PINK_SHADE} />
            <ellipse cx={626} cy={318} rx={108} ry={122} fill={PINK} />
            <ellipse cx={640} cy={290} rx={60} ry={70} fill="#FAD6D3" opacity={0.6} />
            <path d="M706 416q14-4 12 8q-4 8-12 0q-4-8 6-10" stroke={PINK_DEEP} strokeWidth={3} fill="none" strokeLinecap="round" />
            <ellipse cx={544} cy={196} rx={19} ry={40} fill={PINK} transform="rotate(38 544 196)" />
            <ellipse cx={706} cy={194} rx={19} ry={40} fill={PINK} transform="rotate(-38 706 194)" />
            <g transform="translate(622 150)">
                <PigHead />
                <g transform="translate(20 -42) rotate(-10)">
                    <Nightcap />
                </g>
            </g>
            <Gutter />
        </g>
    )
}

const STRIPE_RED = '#D95A70'

/** 黄底绿点的懒人沙发上，大象靠着睡着了，腿上搭着红点毛巾 */
function ElephantSpread() {
    return (
        <g>
            <Paper />
            <g stroke="#E8B33A" strokeWidth={3.5} strokeLinecap="round">
                <path d="M84 52L64 40M80 92L58 98M316 50L338 38M320 92L344 98M200 14V2" />
            </g>
            <g transform="translate(200 294) scale(0.85)">
                <ElephantInTub />
            </g>
            <g transform="translate(320 424)">
                <ElephantWalking />
            </g>
            <path d="M200 430h40M250 434h20" stroke="#B9D9F2" strokeWidth={5} strokeLinecap="round" />

            <rect x={400} width={400} height={450} fill={STRIPE_RED} />
            {Array.from({ length: 16 }, (_, i) => (
                <rect key={i} x={404 + i * 26} y={0} width={12} height={300} fill="#E98395" />
            ))}
            <rect x={400} y={296} width={400} height={154} fill="#7C85C8" />
            <path d="M400 296H800" stroke="#5E66A8" strokeWidth={4} />
            <path d="M486 132Q470 60 560 46Q660 34 720 70Q790 110 780 240Q790 360 740 410Q620 446 500 420Q440 390 450 300Q456 200 486 132Z" fill="#F3D23A" />
            <g fill="#3D9A4E">
                {[
                    [500, 140],
                    [540, 80],
                    [620, 60],
                    [700, 84],
                    [756, 150],
                    [770, 240],
                    [760, 330],
                    [470, 260],
                    [480, 360],
                    [560, 420],
                    [680, 420],
                    [740, 390],
                ].map(([x, y]) => (
                    <circle key={`${x}${y}`} cx={x} cy={y} r={9} />
                ))}
            </g>
            <ellipse cx={540} cy={404} rx={44} ry={30} fill={ELE} />
            <ellipse cx={688} cy={408} rx={44} ry={30} fill={ELE} />
            <ellipse cx={520} cy={412} rx={18} ry={22} fill="#CFE2F3" />
            <ellipse cx={708} cy={416} rx={18} ry={22} fill="#CFE2F3" />
            <ellipse cx={612} cy={306} rx={104} ry={108} fill={ELE} />
            <path d="M520 400Q610 380 720 398L716 430Q610 414 516 432Z" fill="#D7263D" />
            <g transform="translate(612 140)">
                <ElephantHead />
            </g>
            <Gutter />
        </g>
    )
}

/** 蓝黄粉三色地毯上，小狗蜷着枕着骨头睡，旁边一个棒球 */
function PuppySpread() {
    return (
        <g>
            <Paper />
            <g transform="translate(14 0)">
                <PuppyLegs />
            </g>

            <path d="M400 0H800V120L400 236Z" fill="#3D8FD1" />
            <path d="M400 236L800 120V330L400 420Z" fill="#F4C832" />
            <path d="M400 420L800 330V450H400Z" fill="#E0517F" />
            <g stroke="#FFFFFF" strokeOpacity={0.18} strokeWidth={2}>
                {Array.from({ length: 14 }, (_, i) => (
                    <path key={i} d={`M${410 + i * 28} 20v14M${420 + i * 28} 300v14M${414 + i * 28} 430v10`} />
                ))}
            </g>
            <g transform="translate(470 392)">
                <circle r={26} fill="#FFFFFF" stroke="#D8CFC2" strokeWidth={2} />
                <path d="M-16-18Q-6 0-16 18M16-18Q6 0 16 18" stroke="#D7263D" strokeWidth={2} fill="none" strokeDasharray="3 3" />
            </g>
            <g transform="translate(706 138) rotate(-18)">
                <Bone />
            </g>
            <ellipse cx={640} cy={330} rx={124} ry={110} fill={WHITE_FUR} />
            <path d="M560 270Q600 220 660 236Q640 290 590 320Q560 312 560 270Z" fill={PATCH_BROWN} />
            <path d="M700 380Q740 370 756 330Q764 380 730 420Q700 420 700 380Z" fill={PATCH_BROWN} />
            <ellipse cx={540} cy={400} rx={34} ry={20} fill={WHITE_FUR} />
            <g transform="translate(690 186) rotate(-10)">
                <PuppyHead />
            </g>
            <Gutter />
        </g>
    )
}

/** 拼布上的一张空小床，等着把小被子放上来 */
function BabySpread() {
    return (
        <g>
            <Paper />
            <KissPicture />

            <Patchwork x={400} y={0} cols={8} rows={9} s={50} seed={11} />
            <rect x={446} y={62} width={338} height={336} rx={24} fill="#FFFFFF" stroke="#3654A0" strokeWidth={10} />
            <g fill="#FFFFFF">
                {Array.from({ length: 16 }, (_, i) => (
                    <circle key={`t${i}`} cx={466 + i * 20} cy={62} r={1.8} />
                ))}
                {Array.from({ length: 16 }, (_, i) => (
                    <circle key={`b${i}`} cx={466 + i * 20} cy={398} r={1.8} />
                ))}
            </g>
            <rect x={458} y={74} width={314} height={312} rx={16} fill="#F7F3EC" />
            <g transform="translate(520 88)">
                <rect width={190} height={56} rx={14} fill="#FFFFFF" stroke="#E7C27A" strokeWidth={3} />
                {Array.from({ length: 5 }, (_, r) =>
                    Array.from({ length: 10 }, (_, c) => ((r + c) % 2 ? null : <rect key={`${r}-${c}`} x={4 + c * 18.2} y={4 + r * 9.6} width={18.2} height={9.6} fill={c % 3 ? '#8FA9DB' : '#F3A6BC'} />))
                )}
            </g>
            <Gutter />
        </g>
    )
}

export const PULL_UP_A_BLANKET_ART: BookArt = {
    cover: { Base: Cover, flaps: {} },
    cheetah: {
        Base: CheetahSpread,
        flaps: { 'cheetah-blanket': [blanketPanel({ id: 'cheetah', x: 450, y: 196, w: 330, h: 254, left: 470, right: 764, top: [216, 210], bottom: 480 })] },
    },
    pig: {
        Base: PigSpread,
        flaps: { 'pig-blanket': [blanketPanel({ id: 'pig', x: 456, y: 198, w: 334, h: 252, left: 474, right: 776, top: [218, 212], bottom: 480 })] },
    },
    elephant: {
        Base: ElephantSpread,
        flaps: { 'elephant-blanket': [blanketPanel({ id: 'elephant', x: 456, y: 226, w: 324, h: 224, left: 474, right: 762, top: [248, 244], bottom: 480 })] },
    },
    puppy: {
        Base: PuppySpread,
        flaps: { 'puppy-blanket': [blanketPanel({ id: 'puppy', x: 496, y: 216, w: 300, h: 234, left: 512, right: 782, top: [240, 232], bottom: 480 })] },
    },
    baby: {
        Base: BabySpread,
        flaps: { 'baby-blanket': [blanketPanel({ id: 'baby', x: 468, y: 150, w: 294, h: 192, left: 486, right: 744, top: [168, 168], bottom: 332, whole: true })] },
    },
}

