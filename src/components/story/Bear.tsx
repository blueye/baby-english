import React from 'react'

/**
 * 故事动画里的小熊。
 *
 * 坐标原点在两脚中间的地面上，站立时头顶约在 y = -230。
 * 手臂角度 0 表示自然下垂，正数向身体外侧抬起，负数收到胸前。
 * 动作用 SMIL（animateTransform）实现：旋转可以直接指定绕肩膀转，
 * 不受 CSS transform-origin 在 SVG 里的兼容性问题影响；begin 时间从所在 <svg> 挂载时算起。
 */

const BEAR_COLORS = {
    fur: '#7B4A28',
    limb: '#6B3F20',
    dark: '#55311A',
    light: '#9A6539',
    muzzle: '#D3AA79',
    earIn: '#B8895C',
    nose: '#2A1A12',
    mouth: '#7A2E22',
    tongue: '#E07A6A',
    cheek: '#E58A7A',
}
const C = BEAR_COLORS

export interface ArmMotion {
    /** 角度关键帧，含义同 armL / armR */
    values: number[]
    dur: number
    begin?: number
    /** 缺省为无限循环；给定次数时结束后停在最后一帧 */
    repeat?: number
}

export type Point = [number, number]

export interface PawMotion {
    /** 手掌位置的关键帧，坐标同 pawL / pawR */
    values: Point[]
    dur: number
    /** 每个时刻从头做一遍，做完回到 pawL / pawR；缺省为从 0 开始无限循环 */
    begins?: number[]
}

export type BearEyes = 'open' | 'happy' | 'squeeze' | 'down'
export type BearMouth = 'smile' | 'open' | 'o' | 'big' | 'cry'

interface BearProps {
    armL?: number
    armR?: number
    armLMotion?: ArmMotion
    armRMotion?: ArmMotion
    /**
     * 直接指定手掌位置，手臂画成从肩膀弯过去的粗线，盖在头上面，
     * 用于拍手、摸头、拍肚子这类转动直臂够不到的动作；给定后忽略同侧的 armL / armR。
     * 坐标同小熊，坐下时随上半身一起下移。
     */
    pawL?: Point
    pawR?: Point
    pawLMotion?: PawMotion
    pawRMotion?: PawMotion
    /** 肘部鼓出的程度：曲线控制点离开肩膀到手掌连线的距离与连线长度之比 */
    elbowBulge?: number
    sitting?: boolean
    eyes?: BearEyes
    mouth?: BearMouth
    slippers?: boolean
    /** 冬装：红围巾和毛线帽 */
    winterClothes?: boolean
    /** 画在手掌处、随手臂一起转动的物品；物品坐标里 +y 指向手臂延伸方向 */
    holdL?: React.ReactNode
    holdR?: React.ReactNode
    headOnly?: boolean
}

const SHOULDER_X = 46
const SHOULDER_Y = -118
/** 坐下时上半身下移的距离 */
const SIT_DROP = 18

function Arm({
    side,
    angle,
    motion,
    hold,
}: {
    side: 'L' | 'R'
    angle: number
    motion?: ArmMotion
    hold?: React.ReactNode
}) {
    const sx = side === 'L' ? -SHOULDER_X : SHOULDER_X
    // 左臂向外是顺时针，右臂向外是逆时针
    const sign = side === 'L' ? 1 : -1
    const rotate = (a: number) => `${sign * a} ${sx} ${SHOULDER_Y}`

    return (
        <g transform={`rotate(${rotate(angle)})`}>
            {motion && (
                <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values={motion.values.map(rotate).join(';')}
                    dur={`${motion.dur}s`}
                    begin={`${motion.begin ?? 0}s`}
                    repeatCount={motion.repeat ?? 'indefinite'}
                    fill={motion.repeat ? 'freeze' : 'remove'}
                />
            )}
            <ellipse cx={sx} cy={SHOULDER_Y + 30} rx={15} ry={34} fill={C.limb} />
            {hold && <g transform={`translate(${sx} ${SHOULDER_Y + 60})`}>{hold}</g>}
        </g>
    )
}

/** 肩膀到手掌的二次曲线，肘部朝身体外侧鼓出 */
function reachPath(sx: number, [px, py]: Point, bulge: number): string {
    const dx = px - sx
    const dy = py - SHOULDER_Y
    // 两条法线 ±(dy, -dx) 里取指向身体外侧的那条，手臂水平时取朝下的
    const outward = Math.sign(sx) * dy - 1e-6 * dx > 0 ? 1 : -1
    const cx = sx + dx / 2 + outward * dy * bulge
    const cy = SHOULDER_Y + dy / 2 - outward * dx * bulge
    const r = (n: number) => Math.round(n * 10) / 10
    return `M ${sx} ${SHOULDER_Y} Q ${r(cx)} ${r(cy)} ${r(px)} ${r(py)}`
}

function ReachArm({ side, paw, motion, bulge }: { side: 'L' | 'R'; paw: Point; motion?: PawMotion; bulge: number }) {
    const sx = side === 'L' ? -SHOULDER_X : SHOULDER_X
    const timing = motion && {
        dur: `${motion.dur}s`,
        begin: motion.begins ? motion.begins.map((t) => `${t}s`).join(';') : '0s',
        repeatCount: motion.begins ? 1 : 'indefinite',
    }

    const pathMotion = motion && (
        <animate attributeName="d" values={motion.values.map((p) => reachPath(sx, p, bulge)).join(';')} {...timing} />
    )
    const pawMotion = motion && (
        <>
            <animate attributeName="cx" values={motion.values.map((p) => p[0]).join(';')} {...timing} />
            <animate attributeName="cy" values={motion.values.map((p) => p[1]).join(';')} {...timing} />
        </>
    )

    // 手臂常常挡在身体前面，加一圈深色描边才分得清
    return (
        <g>
            <path d={reachPath(sx, paw, bulge)} stroke={C.dark} strokeWidth={36} strokeLinecap="round" fill="none">
                {pathMotion}
            </path>
            <circle cx={paw[0]} cy={paw[1]} r={20} fill={C.dark}>
                {pawMotion}
            </circle>
            <path d={reachPath(sx, paw, bulge)} stroke={C.limb} strokeWidth={30} strokeLinecap="round" fill="none">
                {pathMotion}
            </path>
            <circle cx={paw[0]} cy={paw[1]} r={17} fill={C.limb}>
                {pawMotion}
            </circle>
        </g>
    )
}

function Eyes({ variant }: { variant: BearEyes }) {
    if (variant === 'happy') {
        return (
            <path
                d="M -27 -176 Q -20 -185 -13 -176 M 13 -176 Q 20 -185 27 -176"
                stroke={C.nose}
                strokeWidth={3.5}
                strokeLinecap="round"
                fill="none"
            />
        )
    }
    if (variant === 'squeeze') {
        return (
            <path
                d="M -27 -183 L -15 -177 L -27 -171 M 27 -183 L 15 -177 L 27 -171"
                stroke={C.nose}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        )
    }

    const cy = variant === 'down' ? -174 : -178
    const blink = (
        <animate
            attributeName="ry"
            values="6.5;6.5;0.8;6.5"
            keyTimes="0;0.92;0.96;1"
            dur="4s"
            repeatCount="indefinite"
        />
    )
    return (
        <g>
            {[-20, 20].map((x) => (
                <g key={x}>
                    <ellipse cx={x} cy={cy} rx={6.5} ry={6.5} fill={C.nose}>
                        {blink}
                    </ellipse>
                    <circle cx={x + 2} cy={cy - 2.5} r={2.2} fill="#FFFFFF">
                        <animate
                            attributeName="opacity"
                            values="1;1;0;1"
                            keyTimes="0;0.92;0.96;1"
                            dur="4s"
                            repeatCount="indefinite"
                        />
                    </circle>
                </g>
            ))}
        </g>
    )
}

function Mouth({ variant }: { variant: BearMouth }) {
    const noseLine = <path d="M 0 -153 V -147" stroke={C.nose} strokeWidth={2.5} strokeLinecap="round" />

    switch (variant) {
        case 'open':
            return (
                <g>
                    {noseLine}
                    <path d="M -10 -145 Q 0 -128 10 -145 Z" fill={C.mouth} />
                    <ellipse cx={0} cy={-137} rx={4.5} ry={2.8} fill={C.tongue} />
                </g>
            )
        case 'o':
            return <ellipse cx={0} cy={-140} rx={5} ry={6.5} fill={C.mouth} />
        case 'big':
            return (
                <g>
                    <path d="M -16 -147 Q 0 -118 16 -147 Z" fill={C.mouth} />
                    <ellipse cx={0} cy={-133} rx={7} ry={4} fill={C.tongue} />
                </g>
            )
        case 'cry':
            return (
                <g>
                    <path d="M -17 -131 Q 0 -162 17 -131 Z" fill={C.mouth} />
                    <ellipse cx={0} cy={-135} rx={6} ry={3} fill={C.tongue} />
                </g>
            )
        default:
            return (
                <g>
                    {noseLine}
                    <path
                        d="M -11 -144 Q -5.5 -138 0 -146 Q 5.5 -138 11 -144"
                        stroke={C.nose}
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        fill="none"
                    />
                </g>
            )
    }
}

function Head({ eyes, mouth, beanie }: { eyes: BearEyes; mouth: BearMouth; beanie: boolean }) {
    return (
        <g>
            <circle cx={-40} cy={-213} r={18} fill={C.fur} />
            <circle cx={40} cy={-213} r={18} fill={C.fur} />
            <circle cx={-40} cy={-211} r={10} fill={C.earIn} />
            <circle cx={40} cy={-211} r={10} fill={C.earIn} />
            <circle cx={0} cy={-170} r={54} fill={C.fur} />
            <ellipse cx={-34} cy={-154} rx={8} ry={5} fill={C.cheek} opacity={0.35} />
            <ellipse cx={34} cy={-154} rx={8} ry={5} fill={C.cheek} opacity={0.35} />
            <Eyes variant={eyes} />
            <ellipse cx={0} cy={-150} rx={26} ry={20} fill={C.muzzle} />
            <ellipse cx={0} cy={-160} rx={9.5} ry={6.5} fill={C.nose} />
            <ellipse cx={-3} cy={-162} rx={3} ry={1.5} fill="#FFFFFF" opacity={0.4} />
            <Mouth variant={mouth} />
            {beanie && <Beanie />}
        </g>
    )
}

/** 毛线帽戴在两只耳朵之间，耳朵从帽檐两侧露出来 */
function Beanie() {
    return (
        <g>
            <path d="M -36 -198 Q -38 -240 0 -242 Q 38 -240 36 -198 Z" fill="#E4574B" />
            <path d="M -18 -236 V -204 M 0 -240 V -204 M 18 -236 V -204" stroke="#C94337" strokeWidth={3} />
            <rect x={-40} y={-206} width={80} height={14} rx={7} fill="#F6F1E7" />
            <circle cx={0} cy={-246} r={11} fill="#F6F1E7" />
        </g>
    )
}

/** 围巾绕在脖子上，画在身体之上、手臂和头之下 */
function Scarf() {
    return (
        <g>
            <rect x={-44} y={-126} width={88} height={22} rx={11} fill="#E4574B" />
            <rect x={14} y={-112} width={20} height={48} rx={6} fill="#E4574B" />
            <path d="M 16 -68 V -60 M 24 -68 V -58 M 32 -68 V -60" stroke="#E4574B" strokeWidth={3} strokeLinecap="round" />
            <path d="M -30 -124 V -106 M -10 -124 V -106 M 10 -124 V -106 M 30 -124 V -106" stroke="#C94337" strokeWidth={3} />
        </g>
    )
}

/** 小黄鸭拖鞋，(x, y) 为鞋底中心 */
export function Slipper({ x, y }: { x: number; y: number }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <ellipse cx={0} cy={0} rx={27} ry={12} fill="#F7C531" stroke="#E0A91B" strokeWidth={2} />
            <ellipse cx={0} cy={-7} rx={15} ry={9} fill="#F7C531" />
            <ellipse cx={0} cy={4} rx={10} ry={4.5} fill="#F08A24" />
            <circle cx={-6} cy={-9} r={2} fill={C.nose} />
            <circle cx={6} cy={-9} r={2} fill={C.nose} />
        </g>
    )
}

const Bear: React.FC<BearProps> = ({
    armL = 15,
    armR = 15,
    armLMotion,
    armRMotion,
    pawL,
    pawR,
    pawLMotion,
    pawRMotion,
    elbowBulge = 0.4,
    sitting = false,
    eyes = 'open',
    mouth = 'smile',
    slippers = false,
    winterClothes = false,
    holdL,
    holdR,
    headOnly = false,
}) => {
    if (headOnly) {
        return <Head eyes={eyes} mouth={mouth} beanie={winterClothes} />
    }

    const drop = sitting ? `translate(0 ${SIT_DROP})` : undefined

    // 站着时腿在身体后面；坐着时腿朝前伸，要盖在肚子前面，脚掌肉垫朝外
    const standingLegs = (
        <g>
            <ellipse cx={-26} cy={-24} rx={22} ry={24} fill={C.limb} />
            <ellipse cx={26} cy={-24} rx={22} ry={24} fill={C.limb} />
            <ellipse cx={-28} cy={-5} rx={24} ry={9} fill={C.dark} />
            <ellipse cx={28} cy={-5} rx={24} ry={9} fill={C.dark} />
            {slippers && (
                <>
                    <Slipper x={-28} y={-3} />
                    <Slipper x={28} y={-3} />
                </>
            )}
        </g>
    )
    const sittingLegs = (
        <g>
            {[-1, 1].map((s) => (
                <g key={s}>
                    <ellipse cx={s * 32} cy={-10} rx={27} ry={17} fill={C.limb} />
                    <ellipse cx={s * 42} cy={-8} rx={12} ry={13} fill={C.muzzle} />
                    <circle cx={s * 49} cy={-23} r={3.2} fill={C.muzzle} />
                    <circle cx={s * 42} cy={-25} r={3.2} fill={C.muzzle} />
                    <circle cx={s * 35} cy={-23} r={3.2} fill={C.muzzle} />
                </g>
            ))}
        </g>
    )

    return (
        <g>
            {!sitting && standingLegs}
            <g transform={drop}>
                <ellipse cx={0} cy={-80} rx={56} ry={60} fill={C.fur} />
                <ellipse cx={0} cy={-74} rx={36} ry={40} fill={C.light} />
            </g>
            {sitting && sittingLegs}
            <g transform={drop}>
                {winterClothes && <Scarf />}
                {!pawL && <Arm side="L" angle={armL} motion={armLMotion} hold={holdL} />}
                {!pawR && <Arm side="R" angle={armR} motion={armRMotion} hold={holdR} />}
                <Head eyes={eyes} mouth={mouth} beanie={winterClothes} />
                {pawL && <ReachArm side="L" paw={pawL} motion={pawLMotion} bulge={elbowBulge} />}
                {pawR && <ReachArm side="R" paw={pawR} motion={pawRMotion} bulge={elbowBulge} />}
            </g>
        </g>
    )
}

export default Bear
