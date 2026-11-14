import React from 'react'
import { ArmMotion } from './Bear'
import { FamilyPerson } from './familyLayout'

/**
 * 家人主题的人物，风格与小熊、宠物一致（平涂、无描边）。
 *
 * 坐标原点在两脚中间的地面上。高度大约：大人 300、爷爷奶奶 285、小孩 200、坐着的宝宝 140。
 * 年龄和身份靠一眼能看出的特征区分：大人高、小孩矮、宝宝坐着含奶嘴；
 * 爷爷奶奶白发戴眼镜，爷爷拄拐杖；爸爸胡子领带，叔叔帽子络腮胡，妈妈长发连衣裙，阿姨短发拎包；
 * 表姐是姜黄色卷发、条纹 T 恤，和哥哥姐姐一眼能分开。
 * 手臂角度含义同小熊：0 自然下垂，正数向身体外侧抬起，动作同样用 SMIL 实现。
 */

const INK = '#2A1A12'
const SKIN = '#FFD8B8'
const SKIN_SHADE = '#F2BE97'
const CHEEK = '#F79A9A'
const BROWN_HAIR = '#4A2C1D'
const BLACK_HAIR = '#2B2321'
const WHITE_HAIR = '#EEEEF2'
const GREY_HAIR = '#CFCFD8'

export type PersonMouth = 'smile' | 'open' | 'none'

export interface PersonProps {
    armL?: number
    armR?: number
    armLMotion?: ArmMotion
    armRMotion?: ArmMotion
    mouth?: PersonMouth
    /** 画在手掌处、随手臂一起转动的物品；物品坐标里 +y 指向手臂延伸方向 */
    holdL?: React.ReactNode
    holdR?: React.ReactNode
}

interface Look {
    head: { cy: number; r: number }
    /** 右肩位置，左肩左右对称 */
    shoulder: [number, number]
    arm: { length: number; width: number; sleeve: string; sleeveRatio: number; angle: number }
    /** 最先画，在所有部件后面（拐杖等） */
    under?: React.ReactNode
    hairBack?: React.ReactNode
    legs: React.ReactNode
    body: React.ReactNode
    hairFront?: React.ReactNode
    face?: { lashes?: boolean; glasses?: boolean; brow?: string; mouthDy?: number; mouthColor?: string }
    /** 最后画，在脸和头发上面（胡子、奶嘴、帽子等） */
    over?: React.ReactNode
}

function Arm({
    side,
    look,
    angle,
    motion,
    hold,
}: {
    side: 'L' | 'R'
    look: Look
    angle: number
    motion?: ArmMotion
    hold?: React.ReactNode
}) {
    const { length, width, sleeve, sleeveRatio } = look.arm
    const [shoulderX, sy] = look.shoulder
    const sx = side === 'L' ? -shoulderX : shoulderX
    // 左臂向外是顺时针，右臂向外是逆时针
    const sign = side === 'L' ? 1 : -1
    const rotate = (a: number) => `${sign * a} ${sx} ${sy}`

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
            <line x1={sx} y1={sy} x2={sx} y2={sy + length} stroke={SKIN} strokeWidth={width} strokeLinecap="round" />
            <line x1={sx} y1={sy} x2={sx} y2={sy + length * sleeveRatio} stroke={sleeve} strokeWidth={width + 3} strokeLinecap="round" />
            <circle cx={sx} cy={sy + length} r={width * 0.62} fill={SKIN} />
            {hold && <g transform={`translate(${sx} ${sy + length})`}>{hold}</g>}
        </g>
    )
}

function Face({ cy, r, mouth, look }: { cy: number; r: number; mouth: PersonMouth; look: Look }) {
    const { lashes = false, glasses = false, brow = BROWN_HAIR, mouthDy = 0, mouthColor = '#B5413A' } = look.face ?? {}
    const ex = r * 0.38
    const ey = cy + r * 0.05
    const my = cy + r * 0.5 + mouthDy
    const blink = (
        <animate attributeName="ry" values={`${r * 0.13};${r * 0.13};1;${r * 0.13}`} keyTimes="0;0.93;0.96;1" dur="4.5s" repeatCount="indefinite" />
    )

    return (
        <g>
            {[-1, 1].map((s) => (
                <g key={s}>
                    <ellipse cx={s * r * 0.6} cy={cy + r * 0.38} rx={r * 0.17} ry={r * 0.1} fill={CHEEK} opacity={0.55} />
                    <ellipse cx={s * ex} cy={ey} rx={r * 0.11} ry={r * 0.13} fill={INK}>
                        {blink}
                    </ellipse>
                    <circle cx={s * ex + r * 0.04} cy={ey - r * 0.05} r={r * 0.04} fill="#FFFFFF" />
                    <path
                        d={`M ${s * (ex - r * 0.14)} ${cy - r * 0.22} Q ${s * ex} ${cy - r * 0.3} ${s * (ex + r * 0.14)} ${cy - r * 0.22}`}
                        stroke={brow}
                        strokeWidth={r * 0.08}
                        strokeLinecap="round"
                        fill="none"
                    />
                    {lashes && (
                        <path
                            d={`M ${s * (ex + r * 0.1)} ${ey - r * 0.1} l ${s * r * 0.1} ${-r * 0.07}`}
                            stroke={INK}
                            strokeWidth={r * 0.05}
                            strokeLinecap="round"
                        />
                    )}
                </g>
            ))}
            <path d={`M ${-r * 0.06} ${cy + r * 0.28} Q 0 ${cy + r * 0.34} ${r * 0.06} ${cy + r * 0.28}`} stroke={SKIN_SHADE} strokeWidth={r * 0.07} strokeLinecap="round" fill="none" />
            {mouth === 'smile' && (
                <path
                    d={`M ${-r * 0.2} ${my - r * 0.03} Q 0 ${my + r * 0.16} ${r * 0.2} ${my - r * 0.03}`}
                    stroke={mouthColor}
                    strokeWidth={r * 0.07}
                    strokeLinecap="round"
                    fill="none"
                />
            )}
            {mouth === 'open' && (
                <g>
                    <path d={`M ${-r * 0.2} ${my - r * 0.04} Q 0 ${my + r * 0.3} ${r * 0.2} ${my - r * 0.04} Z`} fill={mouthColor} />
                    <ellipse cx={0} cy={my + r * 0.12} rx={r * 0.09} ry={r * 0.05} fill="#F08A8A" />
                </g>
            )}
            {glasses && (
                <g stroke="#7A5233" strokeWidth={r * 0.06} fill="#FFFFFF" fillOpacity={0.25}>
                    <circle cx={-ex} cy={ey} r={r * 0.24} />
                    <circle cx={ex} cy={ey} r={r * 0.24} />
                    <path d={`M ${-ex + r * 0.24} ${ey} Q 0 ${ey - r * 0.08} ${ex - r * 0.24} ${ey}`} fill="none" />
                </g>
            )}
        </g>
    )
}

function Figure({ look, armL, armR, armLMotion, armRMotion, mouth = 'smile', holdL, holdR }: PersonProps & { look: Look }) {
    const { cy, r } = look.head
    const neckTop = cy + r * 0.7
    const neckW = r * 0.45
    return (
        <g>
            {look.under}
            {look.hairBack}
            {look.legs}
            <rect x={-neckW / 2} y={neckTop} width={neckW} height={look.shoulder[1] - neckTop + 8} fill={SKIN_SHADE} />
            {look.body}
            <Arm side="L" look={look} angle={armL ?? look.arm.angle} motion={armLMotion} hold={holdL} />
            <Arm side="R" look={look} angle={armR ?? look.arm.angle} motion={armRMotion} hold={holdR} />
            <circle cx={-r} cy={cy + 4} r={r * 0.2} fill={SKIN} />
            <circle cx={r} cy={cy + 4} r={r * 0.2} fill={SKIN} />
            <circle cx={0} cy={cy} r={r} fill={SKIN} />
            <Face cy={cy} r={r} mouth={mouth} look={look} />
            {look.hairFront}
            {look.over}
        </g>
    )
}

// ===== 共用的衣着部件 =====

function Shoes({ x, y = -6, rx, color }: { x: number; y?: number; rx: number; color: string }) {
    return (
        <g fill={color}>
            <ellipse cx={-x} cy={y} rx={rx} ry={rx * 0.45} />
            <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.45} />
        </g>
    )
}

/** 两条裤腿，top 到 bottom，内侧留缝 */
function Trousers({ top, bottom = -8, half, color }: { top: number; bottom?: number; half: number; color: string }) {
    return (
        <g fill={color}>
            <rect x={-half} y={top} width={half - 2} height={bottom - top} rx={half * 0.35} />
            <rect x={2} y={top} width={half - 2} height={bottom - top} rx={half * 0.35} />
        </g>
    )
}

function BareLegs({ top, bottom = -8, gap, width }: { top: number; bottom?: number; gap: number; width: number }) {
    return (
        <g fill={SKIN}>
            <rect x={-gap - width} y={top} width={width} height={bottom - top} rx={width / 2} />
            <rect x={gap} y={top} width={width} height={bottom - top} rx={width / 2} />
        </g>
    )
}

function Pearls({ cy, half, count }: { cy: number; half: number; count: number }) {
    return (
        <g fill="#FFFFFF" stroke="#E0D6C8" strokeWidth={1}>
            {Array.from({ length: count }, (_, i) => {
                const t = i / (count - 1)
                const x = -half + t * half * 2
                return <circle key={i} cx={x} cy={cy + Math.sin(t * Math.PI) * half * 0.45} r={3.4} />
            })}
        </g>
    )
}

// ===== 各位家人 =====

const DAD: Look = {
    head: { cy: -250, r: 40 },
    shoulder: [40, -196],
    arm: { length: 88, width: 20, sleeve: '#5B9BD5', sleeveRatio: 0.82, angle: 8 },
    legs: (
        <g>
            <Trousers top={-118} half={30} color="#36476B" />
            <Shoes x={17} rx={20} color="#3B2A20" />
        </g>
    ),
    body: (
        <g>
            <rect x={-46} y={-210} width={92} height={110} rx={24} fill="#5B9BD5" />
            <path d="M -18 -210 L 0 -188 L 18 -210 Z" fill="#FFFFFF" />
            <rect x={-6} y={-196} width={12} height={9} rx={2} fill="#D9473B" />
            <polygon points="-6,-188 6,-188 10,-140 0,-128 -10,-140" fill="#E4574B" />
            <rect x={-46} y={-118} width={92} height={10} fill="#5A3B26" />
        </g>
    ),
    hairFront: (
        <path
            d="M -41 -248 Q -46 -298 2 -296 Q 46 -294 41 -248 Q 38 -268 24 -272 Q 4 -266 -12 -276 Q -34 -272 -41 -248 Z"
            fill={BROWN_HAIR}
        />
    ),
    face: { mouthDy: 5 },
    over: <path d="M -15 -236 Q -8 -244 0 -238 Q 8 -244 15 -236 Q 8 -231 0 -234 Q -8 -231 -15 -236 Z" fill={BROWN_HAIR} />,
}

const MOM_HAIR = '#7A4527'
const MOM: Look = {
    head: { cy: -252, r: 40 },
    shoulder: [36, -198],
    arm: { length: 84, width: 17, sleeve: '#F48FB1', sleeveRatio: 0.3, angle: 8 },
    hairBack: (
        <path d="M -45 -250 Q -52 -302 0 -300 Q 52 -302 45 -250 L 50 -194 Q 50 -180 36 -182 L 24 -198 L -24 -198 L -36 -182 Q -50 -180 -50 -194 Z" fill={MOM_HAIR} />
    ),
    legs: (
        <g>
            <BareLegs top={-70} gap={6} width={14} />
            <Shoes x={14} rx={15} color="#D94C7F" />
        </g>
    ),
    body: (
        <g>
            <path d="M -38 -150 L -66 -62 Q 0 -50 66 -62 L 38 -150 Z" fill="#EC6F9E" />
            <rect x={-40} y={-210} width={80} height={72} rx={22} fill="#F48FB1" />
            <rect x={-40} y={-152} width={80} height={8} fill="#D94C7F" />
            <Pearls cy={-206} half={14} count={7} />
        </g>
    ),
    hairFront: <path d="M -41 -254 Q -34 -298 6 -294 Q 42 -290 42 -254 Q 30 -278 6 -276 Q -18 -272 -41 -254 Z" fill={MOM_HAIR} />,
    face: { lashes: true, mouthColor: '#D9473B' },
    over: (
        <g fill="#F2C94C">
            <circle cx={-40} cy={-238} r={4} />
            <circle cx={40} cy={-238} r={4} />
        </g>
    ),
}

const BROTHER: Look = {
    head: { cy: -162, r: 38 },
    shoulder: [30, -114],
    arm: { length: 56, width: 15, sleeve: '#43A047', sleeveRatio: 0.38, angle: 10 },
    legs: (
        <g>
            <BareLegs top={-56} gap={4} width={15} />
            <rect x={-20} y={-20} width={13} height={10} fill="#FFFFFF" />
            <rect x={7} y={-20} width={13} height={10} fill="#FFFFFF" />
            <Shoes x={14} y={-6} rx={15} color="#E4574B" />
            <Trousers top={-76} bottom={-46} half={31} color="#3E7CB1" />
        </g>
    ),
    body: (
        <g>
            <rect x={-34} y={-126} width={68} height={58} rx={16} fill="#43A047" />
            <path d="M0 -112 l4 9 l10 1 l-7 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -7 l10 -1 Z" fill="#FFD54F" />
        </g>
    ),
    hairFront: (
        <path
            d="M -39 -160 Q -42 -194 -22 -198 L -16 -212 L -4 -200 L 8 -213 L 15 -199 L 30 -205 L 29 -191 Q 42 -184 39 -160 Q 32 -178 14 -182 Q -10 -176 -39 -160 Z"
            fill={BROWN_HAIR}
        />
    ),
}

const SISTER: Look = {
    head: { cy: -158, r: 37 },
    shoulder: [26, -112],
    arm: { length: 52, width: 14, sleeve: '#FFB74D', sleeveRatio: 0.32, angle: 10 },
    hairBack: (
        <g>
            <circle cx={-45} cy={-166} r={16} fill={BROWN_HAIR} />
            <circle cx={45} cy={-166} r={16} fill={BROWN_HAIR} />
        </g>
    ),
    legs: (
        <g>
            <BareLegs top={-56} gap={4} width={13} />
            <Shoes x={12} y={-5} rx={13} color="#8E5BB5" />
        </g>
    ),
    body: (
        <g>
            <path d="M -28 -124 L -46 -48 Q 0 -40 46 -48 L 28 -124 Q 0 -130 -28 -124 Z" fill="#FFB74D" />
            <g fill="#FFFFFF" opacity={0.8}>
                <circle cx={-16} cy={-96} r={4} />
                <circle cx={12} cy={-84} r={4} />
                <circle cx={-24} cy={-62} r={4} />
                <circle cx={20} cy={-58} r={4} />
                <circle cx={-2} cy={-66} r={4} />
            </g>
        </g>
    ),
    hairFront: (
        <g>
            <path d="M -38 -160 Q -40 -198 0 -197 Q 40 -198 38 -160 Q 30 -180 12 -178 Q 0 -186 -12 -178 Q -30 -180 -38 -160 Z" fill={BROWN_HAIR} />
            {[-1, 1].map((s) => (
                <g key={s} fill="#F06292">
                    <polygon points={`${s * 34},-186 ${s * 50},-196 ${s * 50},-176`} />
                    <polygon points={`${s * 34},-186 ${s * 20},-198 ${s * 22},-176`} />
                    <circle cx={s * 34} cy={-186} r={4} />
                </g>
            ))}
        </g>
    ),
    face: { lashes: true },
}

/** 讲故事的小主人公 "me" */
const ME: Look = {
    head: { cy: -160, r: 38 },
    shoulder: [30, -114],
    arm: { length: 56, width: 15, sleeve: '#FFD54F', sleeveRatio: 0.38, angle: 10 },
    legs: (
        <g>
            <Trousers top={-84} half={28} color="#3D6FB6" />
            <Shoes x={14} rx={15} color="#FF7043" />
        </g>
    ),
    body: (
        <g>
            <rect x={-34} y={-126} width={68} height={52} rx={16} fill="#FFD54F" />
            <rect x={-22} y={-112} width={44} height={36} rx={6} fill="#3D6FB6" />
            <path d="M -22 -110 L -26 -124 M 22 -110 L 26 -124" stroke="#3D6FB6" strokeWidth={7} strokeLinecap="round" />
            <circle cx={-14} cy={-104} r={3} fill="#FFD54F" />
            <circle cx={14} cy={-104} r={3} fill="#FFD54F" />
        </g>
    ),
    hairFront: (
        <g fill={BLACK_HAIR}>
            <path d="M -39 -158 Q -41 -200 0 -199 Q 41 -200 39 -158 Q 30 -184 0 -181 Q -30 -184 -39 -158 Z" />
            <path d="M -4 -198 Q 2 -216 16 -212 Q 6 -206 6 -198 Z" />
        </g>
    ),
}

/** 小妹妹：坐着，粉色连体衣，头顶一撮头发扎小蝴蝶结，含着奶嘴 */
const BABY: Look = {
    head: { cy: -100, r: 34 },
    shoulder: [24, -64],
    arm: { length: 30, width: 13, sleeve: '#F8BBD0', sleeveRatio: 0.55, angle: 40 },
    legs: (
        <g>
            <ellipse cx={-24} cy={-12} rx={20} ry={13} fill="#F8BBD0" />
            <ellipse cx={24} cy={-12} rx={20} ry={13} fill="#F8BBD0" />
            <circle cx={-41} cy={-11} r={9} fill={SKIN} />
            <circle cx={41} cy={-11} r={9} fill={SKIN} />
        </g>
    ),
    body: (
        <g>
            <ellipse cx={0} cy={-38} rx={33} ry={32} fill="#F8BBD0" />
            <path d="M -18 -68 Q 0 -44 18 -68 Z" fill="#FFFFFF" />
        </g>
    ),
    hairFront: (
        <g>
            <path d="M -2 -133 Q 4 -150 15 -142 Q 13 -132 4 -136" stroke={BROWN_HAIR} strokeWidth={4} strokeLinecap="round" fill="none" />
            <g fill="#F06292">
                <polygon points="-6,-136 -18,-143 -18,-129" />
                <polygon points="-6,-136 6,-143 6,-129" />
            </g>
        </g>
    ),
    // 奶嘴盖住嘴
    over: (
        <g>
            <ellipse cx={0} cy={-82} rx={11} ry={7} fill="#8FD3F4" />
            <circle cx={0} cy={-80} r={5} fill="none" stroke="#5DB7E0" strokeWidth={3} />
        </g>
    ),
}

const GRANDPA: Look = {
    head: { cy: -240, r: 39 },
    shoulder: [38, -186],
    arm: { length: 84, width: 19, sleeve: '#A0703F', sleeveRatio: 0.82, angle: 8 },
    // 右手拄着拐杖，手臂默认角度让手掌落在拐杖柄上
    under: (
        <g stroke="#7A4A26" strokeWidth={7} strokeLinecap="round" fill="none">
            <path d="M 52 -106 Q 52 -120 64 -120 Q 76 -120 74 -106" />
            <path d="M 52 -106 L 56 -4" />
        </g>
    ),
    legs: (
        <g>
            <Trousers top={-110} half={28} color="#7D8597" />
            <Shoes x={16} rx={19} color="#5A3B26" />
        </g>
    ),
    body: (
        <g>
            <rect x={-44} y={-200} width={88} height={104} rx={22} fill="#A0703F" />
            <path d="M -16 -200 L 0 -160 L 16 -200 Z" fill="#FFFFFF" />
            <polygon points="-10,-196 0,-191 10,-196 10,-184 0,-189 -10,-184" fill="#E4574B" />
            <g fill="#6E4A27">
                <circle cx={0} cy={-148} r={3.5} />
                <circle cx={0} cy={-130} r={3.5} />
                <circle cx={0} cy={-112} r={3.5} />
            </g>
        </g>
    ),
    // 头顶秃，两鬓一圈白发
    hairBack: <path d="M -43 -236 Q -46 -270 -30 -274 L 30 -274 Q 46 -270 43 -236 Z" fill={WHITE_HAIR} />,
    hairFront: <ellipse cx={-12} cy={-268} rx={9} ry={5} fill="#FFFFFF" opacity={0.6} />,
    face: { glasses: true, brow: '#D8D8DE', mouthDy: 5 },
    over: <path d="M -18 -225 Q -9 -236 0 -228 Q 9 -236 18 -225 Q 9 -219 0 -223 Q -9 -219 -18 -225 Z" fill={WHITE_HAIR} />,
}

const GRANDMA: Look = {
    head: { cy: -238, r: 39 },
    shoulder: [36, -184],
    arm: { length: 80, width: 17, sleeve: '#9575CD', sleeveRatio: 0.82, angle: 8 },
    legs: (
        <g>
            <BareLegs top={-60} gap={6} width={13} />
            <Shoes x={14} rx={15} color="#5E3C8F" />
        </g>
    ),
    body: (
        <g>
            <path d="M -42 -118 L -52 -48 Q 0 -40 52 -48 L 42 -118 Z" fill="#7E57C2" />
            <rect x={-42} y={-198} width={84} height={88} rx={22} fill="#9575CD" />
            <path d="M -8 -198 L -8 -110 M 8 -198 L 8 -110" stroke="#7E57C2" strokeWidth={3} />
            <Pearls cy={-194} half={13} count={7} />
        </g>
    ),
    hairFront: (
        <g fill={GREY_HAIR}>
            <circle cx={0} cy={-286} r={17} />
            <path d="M -41 -236 Q -45 -282 0 -280 Q 45 -282 41 -236 Q 36 -258 18 -262 Q 0 -256 -18 -262 Q -36 -258 -41 -236 Z" />
        </g>
    ),
    face: { glasses: true, brow: '#B9B9C4' },
}

const UNCLE: Look = {
    head: { cy: -250, r: 40 },
    shoulder: [40, -196],
    arm: { length: 88, width: 20, sleeve: '#FF8A65', sleeveRatio: 0.85, angle: 8 },
    legs: (
        <g>
            <Trousers top={-118} half={30} color="#4A6FA5" />
            <Shoes x={17} rx={20} color="#ECEFF1" />
            <Shoes x={17} y={-3} rx={14} color="#B0BEC5" />
        </g>
    ),
    body: (
        <g>
            <rect x={-46} y={-210} width={92} height={110} rx={24} fill="#FF8A65" />
            <rect x={-26} y={-142} width={52} height={26} rx={8} fill="#F4704A" />
            <path d="M -10 -206 L -12 -176 M 10 -206 L 12 -176" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
        </g>
    ),
    over: (
        <g>
            {/* 络腮胡，嘴露在胡子上方 */}
            <path d="M -40 -252 Q -40 -206 0 -203 Q 40 -206 40 -252 Q 32 -224 0 -222 Q -32 -224 -40 -252 Z" fill={BROWN_HAIR} />
            <path d="M -14 -237 Q -7 -243 0 -238 Q 7 -243 14 -237 Q 7 -233 0 -235 Q -7 -233 -14 -237 Z" fill={BROWN_HAIR} />
            {/* 棒球帽 */}
            <path d="M -42 -262 Q -42 -304 0 -304 Q 42 -304 42 -262 Z" fill="#43A047" />
            <ellipse cx={0} cy={-262} rx={48} ry={8} fill="#2E7D32" />
            <circle cx={0} cy={-303} r={5} fill="#2E7D32" />
        </g>
    ),
    face: { mouthDy: 3 },
}

const COUSIN_HAIR = '#D2722E'
const COUSIN_CURLS_BACK: Array<[number, number, number]> = [
    [-42, -168, 15],
    [42, -168, 15],
    [-32, -194, 18],
    [0, -205, 19],
    [32, -194, 18],
]
const COUSIN_CURLS_FRONT: Array<[number, number, number]> = [
    [-36, -178, 10],
    [-25, -190, 11],
    [-9, -196, 11],
    [8, -196, 11],
    [24, -190, 11],
    [36, -178, 10],
]

/** 表姐：卷发上别一个星星发卡，红白条纹 T 恤，深蓝短裤，黄色运动鞋，脸上有雀斑 */
const COUSIN: Look = {
    head: { cy: -160, r: 38 },
    shoulder: [30, -114],
    arm: { length: 56, width: 15, sleeve: '#E53935', sleeveRatio: 0.38, angle: 10 },
    hairBack: (
        <g fill={COUSIN_HAIR}>
            {COUSIN_CURLS_BACK.map(([cx, cy, r]) => (
                <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={r} />
            ))}
        </g>
    ),
    legs: (
        <g>
            <BareLegs top={-60} gap={4} width={15} />
            <rect x={-20} y={-20} width={13} height={10} fill="#FFFFFF" />
            <rect x={7} y={-20} width={13} height={10} fill="#FFFFFF" />
            <Shoes x={14} y={-6} rx={15} color="#FFB300" />
            <Trousers top={-78} bottom={-50} half={30} color="#2E3F6E" />
        </g>
    ),
    body: (
        <g>
            <rect x={-34} y={-126} width={68} height={56} rx={16} fill="#E53935" />
            {/* 条纹在圆角以内，不会伸出衣服 */}
            <g fill="#FFFFFF">
                <rect x={-34} y={-114} width={68} height={6} />
                <rect x={-34} y={-102} width={68} height={6} />
                <rect x={-34} y={-90} width={68} height={6} />
            </g>
        </g>
    ),
    hairFront: (
        <g>
            <g fill={COUSIN_HAIR}>
                {COUSIN_CURLS_FRONT.map(([cx, cy, r]) => (
                    <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={r} />
                ))}
            </g>
            <path d="M30 -204 l4 9 l10 1 l-7 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -7 l10 -1 Z" fill="#FFD54F" />
        </g>
    ),
    face: { lashes: true },
    over: (
        <g fill="#C9774A" opacity={0.7}>
            {[-1, 1].map((s) => (
                <g key={s}>
                    <circle cx={s * 20} cy={-150} r={1.8} />
                    <circle cx={s * 26} cy={-153} r={1.8} />
                    <circle cx={s * 24} cy={-147} r={1.8} />
                </g>
            ))}
        </g>
    ),
}

const AUNT_HAIR = BLACK_HAIR
const AUNT: Look = {
    head: { cy: -252, r: 40 },
    shoulder: [36, -198],
    arm: { length: 84, width: 17, sleeve: '#26A69A', sleeveRatio: 0.82, angle: 8 },
    hairBack: (
        <path d="M -47 -252 Q -52 -302 0 -300 Q 52 -302 47 -252 L 47 -220 Q 40 -210 32 -218 L -32 -218 Q -40 -210 -47 -220 Z" fill={AUNT_HAIR} />
    ),
    legs: (
        <g>
            <Trousers top={-122} half={27} color="#00796B" />
            <Shoes x={15} rx={17} color="#263238" />
        </g>
    ),
    body: <rect x={-40} y={-210} width={80} height={100} rx={22} fill="#26A69A" />,
    hairFront: (
        <g>
            <path d="M -43 -256 Q -42 -300 0 -298 Q 42 -300 43 -256 L 32 -266 L -32 -266 Z" fill={AUNT_HAIR} />
            <path d="M -40 -270 Q 0 -300 40 -270" stroke="#E4574B" strokeWidth={7} strokeLinecap="round" fill="none" />
        </g>
    ),
    face: { lashes: true, mouthColor: '#C2185B' },
    over: (
        <g fill="none" stroke="#F2C94C" strokeWidth={3}>
            <circle cx={-41} cy={-232} r={7} />
            <circle cx={41} cy={-232} r={7} />
        </g>
    ),
}

/** 阿姨的手提包，拿在手里 */
export function Handbag() {
    return (
        <g>
            <path d="M -10 0 Q 0 -14 10 0" stroke="#8E3B5F" strokeWidth={3} fill="none" />
            <rect x={-16} y={0} width={32} height={24} rx={6} fill="#C2185B" />
            <rect x={-4} y={6} width={8} height={5} rx={1} fill="#F2C94C" />
        </g>
    )
}

export const Dad = (props: PersonProps) => <Figure look={DAD} {...props} />
export const Mom = (props: PersonProps) => <Figure look={MOM} {...props} />
export const Brother = (props: PersonProps) => <Figure look={BROTHER} {...props} />
export const Sister = (props: PersonProps) => <Figure look={SISTER} {...props} />
export const Me = (props: PersonProps) => <Figure look={ME} {...props} />
export const Baby = (props: PersonProps) => <Figure look={BABY} mouth="none" {...props} />
export const Grandpa = (props: PersonProps) => <Figure look={GRANDPA} armR={GRANDPA.arm.angle + 6} {...props} />
export const Grandma = (props: PersonProps) => <Figure look={GRANDMA} {...props} />
export const Uncle = (props: PersonProps) => <Figure look={UNCLE} {...props} />
export const Aunt = (props: PersonProps) => <Figure look={AUNT} holdL={<Handbag />} {...props} />
export const Cousin = (props: PersonProps) => <Figure look={COUSIN} {...props} />

const FIGURES: Record<FamilyPerson, React.FC<PersonProps>> = {
    dad: Dad,
    mom: Mom,
    brother: Brother,
    sister: Sister,
    baby: Baby,
    grandpa: Grandpa,
    grandma: Grandma,
    uncle: Uncle,
    aunt: Aunt,
    cousin: Cousin,
    me: Me,
}

/** 按身份画人，单词卡、全家福和动画共用 */
export function FamilyFigure({ who, ...props }: PersonProps & { who: FamilyPerson }) {
    const Figure = FIGURES[who]
    return <Figure {...props} />
}
