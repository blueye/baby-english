import React, { useId } from 'react'
import { COLOR_HEX, ColorName } from './colorThings'
import { BLANK_DINO, DINO_BOXES, DinoColors, DinoPart } from './playColorsThings'

/**
 * 玩颜色主题的恐龙和画架。
 *
 * 恐龙面朝右，原点在两脚中间的地面上，头顶约在 y = -250，翅膀尖约在 y = -300，尾巴尖在 x = -243。
 * 身子（含头、脖子和腿）、尾巴、翅膀、后背四块分别上色；后背是身子顶上的一条，连着几片小背刺，
 * 翅膀从背中间竖起来。没涂的部分是白色加深色描边，像涂色本上的画。
 */

const OUTLINE = '#4E5A65'
const DIM_FILL = '#F4F5F6'
const DIM_OUTLINE = '#C9CFD5'
const GLOW = '#FFD54F'

/** 远侧的翅膀和腿稍暗一点；白色用浅灰，否则和近侧分不开；黄色的深色偏橙，换成暗一点的黄 */
const FAR: Partial<Record<ColorName, string>> = { white: '#E4E7EA', yellow: '#EDC225' }
/** 肚皮比身子浅 */
const BELLY: Partial<Record<ColorName, string>> = { blue: '#90CAF9', red: '#EF9A9A', yellow: '#FFF59D' }

const BODY = { cx: -10, cy: -105, rx: 100, ry: 70 }
const TAIL = 'M -90 -140 C -150 -138 -205 -110 -238 -66 Q -243 -56 -231 -57 C -185 -66 -140 -60 -92 -70 Z'
/** 身子椭圆在 y = -132 以上的部分，下沿略往下弯 */
const BACK = 'M -102.3 -132 A 100 70 0 0 1 82.3 -132 Q -10 -110 -102.3 -132 Z'
/** 上沿是从肩膀伸出去的翅骨，下沿是三道弧形的膜 */
const WING = 'M 10 -168 Q 0 -240 -40 -262 Q -95 -285 -150 -262 Q -128 -248 -122 -226 Q -100 -230 -86 -206 Q -66 -210 -50 -184 Q -30 -184 -22 -168 Z'
const WING_RIBS = 'M -40 -262 L -122 -226 M -40 -262 L -86 -206 M -40 -262 L -50 -184'
const WING_ROOT = '-6 -168'
const FAR_WING = 'translate(30 -16) rotate(6 -6 -168)'
const NECK = 'M 40 -140 C 70 -160 86 -182 98 -208 L 142 -192 C 130 -160 112 -122 76 -84 Z'
const HEAD = { cx: 135, cy: -212, rx: 54, ry: 40 }
const NEAR_LEGS = [-50, 40]
const FAR_LEGS = [-24, 66]
/** 背刺立在身子椭圆的边上，翅膀根部两侧各两片 */
const SPIKE_XS = [-94, -74, 20, 42]

/** 椭圆上横坐标为 x 的点，以及该处朝外的法线方向（度，0 为正上方） */
function onBody(x: number): { y: number; angle: number } {
    const dx = x - BODY.cx
    const dy = -BODY.ry * Math.sqrt(1 - (dx / BODY.rx) ** 2)
    const angle = (Math.atan2(dx / BODY.rx ** 2, -dy / BODY.ry ** 2) * 180) / Math.PI
    return { y: BODY.cy + dy, angle }
}

interface Look {
    fill: string
    far: string
    stroke: string
}

function look(color: ColorName, dim: boolean): Look {
    if (dim) return { fill: DIM_FILL, far: '#E9EBED', stroke: DIM_OUTLINE }
    const { fill, dark } = COLOR_HEX[color]
    return { fill, far: FAR[color] ?? dark, stroke: OUTLINE }
}

const LINE = { strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

/** 同一块形状画一圈黄色光晕，画在这块的下面 */
function Halo({ children }: { children: React.ReactNode }) {
    return (
        <g fill={GLOW} stroke={GLOW} strokeWidth={22} strokeLinejoin="round">
            {children}
        </g>
    )
}

function Spikes({ fill }: { fill?: string }) {
    return (
        <>
            {SPIKE_XS.map((x) => {
                const { y, angle } = onBody(x)
                return <path key={x} d="M -11 6 Q -6 -10 0 -22 Q 6 -10 11 6 Z" transform={`translate(${x} ${y}) rotate(${angle})`} fill={fill} />
            })}
        </>
    )
}

function BackShape({ fill }: { fill?: string }) {
    return (
        <>
            <Spikes fill={fill} />
            <path d={BACK} fill={fill} />
        </>
    )
}

function Leg({ x }: { x: number }) {
    return <rect x={x - 20} y={-62} width={40} height={62} rx={16} />
}

function Face({ eyes, dim, blink }: { eyes: 'open' | 'happy'; dim: boolean; blink?: number[] }) {
    const ink = dim ? '#A9B1B9' : '#2B2B2B'
    return (
        <g>
            {eyes === 'open' ? (
                <g>
                    <ellipse cx={150} cy={-224} rx={9} ry={11} fill={ink}>
                        {blink && <animate attributeName="ry" values="11;1;11" dur="0.25s" begin={blink.map((t) => `${t}s`).join(';')} />}
                    </ellipse>
                    <circle cx={153} cy={-228} r={3.5} fill="#FFFFFF" />
                </g>
            ) : (
                <path d="M 140 -222 Q 150 -234 160 -222" stroke={ink} strokeWidth={5} strokeLinecap="round" fill="none" />
            )}
            <circle cx={178} cy={-214} r={3} fill={ink} />
            <path d="M 148 -192 Q 166 -180 182 -196" stroke={ink} strokeWidth={4} strokeLinecap="round" fill="none" />
            {!dim && <ellipse cx={128} cy={-196} rx={10} ry={6} fill="#F48FB1" opacity={0.6} />}
        </g>
    )
}

export interface DinoProps {
    colors?: DinoColors
    /** 只突出这一块：其余部分画成浅灰的线稿，这一块加黄色光晕 */
    focus?: DinoPart
    /** 给这一块加黄色光晕，其余照常；begin 给定时从那一刻起光晕一闪一闪 */
    glow?: { part: DinoPart; begin?: number }
    eyes?: 'open' | 'happy'
    /** 这些时刻眨一下眼 */
    blink?: number[]
    /** 扇翅膀、摇尾巴 */
    flap?: boolean
    wag?: boolean
}

export function Dino({ colors = BLANK_DINO, focus, glow, eyes = 'open', blink, flap = false, wag = false }: DinoProps) {
    const lookOf = (part: DinoPart) => look(colors[part], !!focus && focus !== part)
    const body = lookOf('body')
    const tail = lookOf('tail')
    const wings = lookOf('wings')
    const back = lookOf('back')
    const glowPart = focus ?? glow?.part
    const haloBegin = focus ? undefined : glow?.begin

    const halo = (part: DinoPart, shape: React.ReactNode) =>
        glowPart === part && (
            <g opacity={haloBegin === undefined ? 1 : 0}>
                {haloBegin !== undefined && <animate attributeName="opacity" values="0;1;0.4;1" keyTimes="0;0.2;0.6;1" dur="1.2s" begin={`${haloBegin}s`} fill="freeze" repeatCount={3} />}
                <Halo>{shape}</Halo>
            </g>
        )

    const wingMotion = (pivot: string) =>
        flap && <animateTransform attributeName="transform" type="rotate" values={`0 ${pivot};-22 ${pivot};0 ${pivot}`} dur="0.5s" repeatCount="indefinite" additive="sum" />

    const bellyFill = focus && focus !== 'body' ? DIM_FILL : BELLY[colors.body] ?? body.fill

    return (
        <g>
            {/* 远侧的翅膀和腿在身子后面 */}
            <g transform={FAR_WING}>
                {wingMotion(WING_ROOT)}
                {halo('wings', <path d={WING} />)}
                <path d={WING} fill={wings.far} stroke={wings.stroke} {...LINE} />
            </g>
            {halo('body', FAR_LEGS.map((x) => <Leg key={x} x={x} />))}
            <g fill={body.far} stroke={body.stroke} {...LINE}>
                {FAR_LEGS.map((x) => (
                    <Leg key={x} x={x} />
                ))}
            </g>

            <g>
                {wag && <animateTransform attributeName="transform" type="rotate" values="-6 -95 -105;9 -95 -105;-6 -95 -105" dur="0.8s" repeatCount="indefinite" />}
                {halo('tail', <path d={TAIL} />)}
                <path d={TAIL} fill={tail.fill} stroke={tail.stroke} {...LINE} />
            </g>

            {halo(
                'body',
                <>
                    <ellipse {...BODY} />
                    <path d={NECK} />
                    <ellipse {...HEAD} transform={`rotate(-6 ${HEAD.cx} ${HEAD.cy})`} />
                </>,
            )}
            {/* 脖子在身子后面，接口处只露出身子的轮廓 */}
            <path d={NECK} fill={body.fill} stroke={body.stroke} {...LINE} />
            <g stroke={back.stroke} {...LINE}>
                <Spikes fill={back.fill} />
            </g>
            <ellipse {...BODY} fill={body.fill} stroke={body.stroke} {...LINE} />
            <ellipse cx={4} cy={-70} rx={66} ry={27} fill={bellyFill} />
            {/* 后背和身子的上沿重合，光晕要画在身子上面才看得见 */}
            {halo('back', <BackShape />)}
            <path d={BACK} fill={back.fill} stroke={back.stroke} {...LINE} />
            <g fill={body.fill} stroke={body.stroke} {...LINE}>
                <ellipse {...HEAD} transform={`rotate(-6 ${HEAD.cx} ${HEAD.cy})`} />
                {NEAR_LEGS.map((x) => (
                    <Leg key={x} x={x} />
                ))}
            </g>
            <Face eyes={eyes} dim={!!focus && focus !== 'body'} blink={blink} />

            <g>
                {wingMotion(WING_ROOT)}
                {halo('wings', <path d={WING} />)}
                <path d={WING} fill={wings.fill} stroke={wings.stroke} {...LINE} />
                <path d={WING_RIBS} stroke={wings.stroke} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
            </g>
        </g>
    )
}

/**
 * 画好的样子从左往右刷到这一块上：底下是 from，上面是裁剪着的 to，裁剪框按这一块的横向范围从左往右展开。
 * 两只恐龙只差这一块，所以看起来就是这一块被刷上了颜色。
 */
export function PaintingDino({ from, to, part, begin, dur }: { from: DinoColors; to: DinoColors; part: DinoPart; begin: number; dur: number }) {
    // 两幕交叉淡入时会同时在页面上，裁剪区域的 id 不能重复
    const uid = useId().replace(/:/g, '')
    const [x0, , x1] = DINO_BOXES[part]
    return (
        <g>
            <defs>
                <clipPath id={`${uid}-paint`}>
                    <rect x={x0} y={-320} width={0} height={340}>
                        <animate attributeName="width" from={0} to={x1 - x0} begin={`${begin}s`} dur={`${dur}s`} fill="freeze" />
                    </rect>
                </clipPath>
            </defs>
            <Dino colors={from} />
            <g clipPath={`url(#${uid}-paint)`}>
                <Dino colors={to} />
            </g>
        </g>
    )
}

/** 画架上的画纸 */
const PAPER = { x: 350, y: 36, w: 420, h: 300 }

export function Easel() {
    const { x, y, w, h } = PAPER
    return (
        <g>
            <path d={`M ${x + 70} ${y + h - 6} L ${x + 30} 410 M ${x + w - 70} ${y + h - 6} L ${x + w - 30} 410 M ${x + w / 2} ${y + h} L ${x + w / 2} 418`} stroke="#A0703F" strokeWidth={11} strokeLinecap="round" />
            <rect x={x - 12} y={y + h - 4} width={w + 24} height={14} rx={4} fill="#8B5E3C" />
            <rect x={x} y={y} width={w} height={h} rx={8} fill="#FFFDF5" stroke="#C8A27A" strokeWidth={8} />
        </g>
    )
}
