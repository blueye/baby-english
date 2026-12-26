import React from 'react'
import { ArmMotion, Point } from './Bear'
import { Rocket, Smoke, Train } from './deliveryArt'
import { Robot } from './phonicsObjects'
import { Bob, RoomWalls, Shake, Sway } from './sceneKit'
import { EXTENT, Spot } from './christmasThings'

/**
 * 儿歌 What Do You Want for Christmas? 的人物和道具：圣诞老人、泰迪熊、圣诞树、礼物盒、彩灯和想法泡泡。
 * 火车、火箭借用 Happy Delivery 的，机器人借用拼读课的。
 * christmasScenes.tsx 和 tools/christmas-cards.tsx 共用。
 */

const INK = '#2A1A12'
const SKIN = '#FFD8B8'
const SKIN_SHADE = '#F2BE97'
const RED = '#E53935'
const RED_DARK = '#C62828'
const WHITE = '#FFFFFF'
const FUR_SHADE = '#ECEFF1'
const GOLD = '#FFC107'

const SHOULDER_X = 66
const SHOULDER_Y = -190

/** 红袖子、白袖口、黑手套，绕肩膀转；角度含义同小熊：0 自然下垂，正数向外抬起 */
function SantaArm({ side, angle, motion }: { side: 'L' | 'R'; angle: number; motion?: ArmMotion }) {
    const sx = side === 'L' ? -SHOULDER_X : SHOULDER_X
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
            <ellipse cx={sx} cy={SHOULDER_Y + 40} rx={19} ry={44} fill={RED} />
            <ellipse cx={sx} cy={SHOULDER_Y + 82} rx={21} ry={9} fill={WHITE} />
            <circle cx={sx} cy={SHOULDER_Y + 98} r={16} fill={INK} />
        </g>
    )
}

/** 圣诞老人，风格同家人主题（平涂、无描边）；原点在两脚中间的地面上，帽尖约在 y = -340 */
export function Santa({
    mouth = 'smile',
    armL = 10,
    armR = 10,
    armLMotion,
    armRMotion,
}: {
    mouth?: 'smile' | 'open'
    armL?: number
    armR?: number
    armLMotion?: ArmMotion
    armRMotion?: ArmMotion
}) {
    return (
        <g>
            <ellipse cx={-32} cy={-11} rx={30} ry={13} fill={INK} />
            <ellipse cx={32} cy={-11} rx={30} ry={13} fill={INK} />
            <rect x={-50} y={-76} width={36} height={62} rx={8} fill={RED_DARK} />
            <rect x={14} y={-76} width={36} height={62} rx={8} fill={RED_DARK} />
            <SantaArm side="L" angle={armL} motion={armLMotion} />
            <SantaArm side="R" angle={armR} motion={armRMotion} />
            <ellipse cx={0} cy={-132} rx={80} ry={82} fill={RED} />
            <rect x={-10} y={-206} width={20} height={140} fill={WHITE} />
            <rect x={-78} y={-76} width={156} height={22} rx={11} fill={WHITE} />
            <rect x={-78} y={-60} width={156} height={6} rx={3} fill={FUR_SHADE} />
            <rect x={-78} y={-128} width={156} height={24} rx={8} fill={INK} />
            <rect x={-17} y={-133} width={34} height={34} rx={5} fill="none" stroke={GOLD} strokeWidth={6} />
            <circle cx={-40} cy={-244} r={10} fill={SKIN_SHADE} />
            <circle cx={40} cy={-244} r={10} fill={SKIN_SHADE} />
            <circle cx={0} cy={-244} r={40} fill={SKIN} />
            <g fill={WHITE}>
                {[
                    [-34, -216, 22],
                    [34, -216, 22],
                    [-22, -192, 26],
                    [22, -192, 26],
                    [0, -180, 28],
                    [0, -206, 26],
                ].map(([x, y, r]) => (
                    <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
                ))}
            </g>
            {mouth === 'open' ? (
                <ellipse cx={0} cy={-209} rx={9} ry={8} fill="#7A2E22" />
            ) : (
                <path d="M -8 -212 Q 0 -205 8 -212" stroke="#7A2E22" strokeWidth={3.5} strokeLinecap="round" fill="none" />
            )}
            <ellipse cx={-14} cy={-222} rx={17} ry={9} fill={FUR_SHADE} transform="rotate(-12 -14 -222)" />
            <ellipse cx={14} cy={-222} rx={17} ry={9} fill={FUR_SHADE} transform="rotate(12 14 -222)" />
            <circle cx={0} cy={-232} r={8} fill="#F29C8A" />
            <circle cx={-25} cy={-234} r={8} fill="#F79A9A" opacity={0.8} />
            <circle cx={25} cy={-234} r={8} fill="#F79A9A" opacity={0.8} />
            <path d="M -21 -248 Q -15 -254 -9 -248 M 9 -248 Q 15 -254 21 -248" stroke={INK} strokeWidth={3.5} strokeLinecap="round" fill="none" />
            <ellipse cx={-16} cy={-259} rx={10} ry={4.5} fill={WHITE} />
            <ellipse cx={16} cy={-259} rx={10} ry={4.5} fill={WHITE} />
            <path d="M -40 -274 C -36 -326 30 -350 76 -306 L 64 -294 C 52 -308 36 -312 28 -306 C 36 -296 40 -286 40 -274 Z" fill={RED} />
            <rect x={-46} y={-282} width={92} height={20} rx={10} fill={WHITE} />
            <circle cx={72} cy={-298} r={13} fill={WHITE} />
        </g>
    )
}

const HONEY = '#D9A15B'
const HONEY_LIGHT = '#F3D3A0'
const HONEY_DARK = '#3E2723'

/** 坐着的泰迪熊玩具：浅蜂蜜色、红领结、肚子上缝一颗心，和深棕色的小熊分得开；原点在底部中间 */
export function TeddyBear() {
    return (
        <g>
            <ellipse cx={-30} cy={-17} rx={24} ry={17} fill={HONEY} />
            <ellipse cx={30} cy={-17} rx={24} ry={17} fill={HONEY} />
            <ellipse cx={-36} cy={-15} rx={11} ry={9} fill={HONEY_LIGHT} />
            <ellipse cx={36} cy={-15} rx={11} ry={9} fill={HONEY_LIGHT} />
            <ellipse cx={-44} cy={-60} rx={13} ry={26} fill={HONEY} transform="rotate(30 -44 -60)" />
            <ellipse cx={44} cy={-60} rx={13} ry={26} fill={HONEY} transform="rotate(-30 44 -60)" />
            <ellipse cx={0} cy={-52} rx={42} ry={40} fill={HONEY} />
            <ellipse cx={0} cy={-46} rx={25} ry={24} fill={HONEY_LIGHT} />
            <path d="M 0 -36 C -14 -46 -10 -58 0 -51 C 10 -58 14 -46 0 -36 Z" fill="#F06292" stroke="#C2185B" strokeWidth={1.5} strokeDasharray="3 2" />
            <circle cx={-30} cy={-138} r={14} fill={HONEY} />
            <circle cx={30} cy={-138} r={14} fill={HONEY} />
            <circle cx={-30} cy={-138} r={8} fill={HONEY_LIGHT} />
            <circle cx={30} cy={-138} r={8} fill={HONEY_LIGHT} />
            <circle cx={0} cy={-110} r={38} fill={HONEY} />
            <ellipse cx={0} cy={-98} rx={17} ry={13} fill={HONEY_LIGHT} />
            <ellipse cx={0} cy={-104} rx={7} ry={5} fill={HONEY_DARK} />
            <path d="M -7 -94 Q 0 -88 7 -94" stroke={HONEY_DARK} strokeWidth={2.5} strokeLinecap="round" fill="none" />
            <circle cx={-14} cy={-118} r={5} fill={HONEY_DARK} />
            <circle cx={14} cy={-118} r={5} fill={HONEY_DARK} />
            <circle cx={-12.5} cy={-119.5} r={1.6} fill={WHITE} />
            <circle cx={15.5} cy={-119.5} r={1.6} fill={WHITE} />
            <polygon points="0,-76 -18,-86 -18,-66" fill={RED} />
            <polygon points="0,-76 18,-86 18,-66" fill={RED} />
            <circle cx={0} cy={-76} r={5} fill={RED_DARK} />
        </g>
    )
}

/** 一样东西，原点在它自己的坐标里（玩具和圣诞老人都在底部中间，机器人在中间）；play 时动起来 */
export function Thing({ who, play = false }: { who: Spot; play?: boolean }) {
    switch (who) {
        case 'train':
            return (
                <g>
                    {play && (
                        <g transform="translate(150 -150)">
                            <Smoke />
                        </g>
                    )}
                    {play ? (
                        <Shake dx={6} dur={0.5}>
                            <Train spin />
                        </Shake>
                    ) : (
                        <Train />
                    )}
                </g>
            )
        case 'robot':
            return play ? (
                <Bob dy={10} dur={0.6}>
                    <Robot />
                </Bob>
            ) : (
                <Robot />
            )
        case 'teddy':
            return play ? (
                <g transform="translate(0 -76)">
                    <Sway deg={8} dur={1.4}>
                        <g transform="translate(0 76)">
                            <TeddyBear />
                        </g>
                    </Sway>
                </g>
            ) : (
                <TeddyBear />
            )
        case 'rocket':
            return play ? (
                <Bob dy={14} dur={0.8}>
                    <Rocket flame />
                </Bob>
            ) : (
                <Rocket />
            )
        case 'santa':
            return <Santa />
    }
}

/** 把一样东西缩放到最长边为 size、中心放在原点，用于想法泡泡和卡片 */
export function FitThing({ who, size, play = false }: { who: Spot; size: number; play?: boolean }) {
    const [left, top, right, bottom] = EXTENT[who]
    const s = size / Math.max(right - left, bottom - top)
    return (
        <g transform={`scale(${s}) translate(${-(left + right) / 2} ${-(top + bottom) / 2})`}>
            <Thing who={who} play={play} />
        </g>
    )
}

const TREE = { fill: '#2E8B57', edge: '#21704A' }
const ORNAMENTS: Array<[number, number, string]> = [
    [-60, -76, '#E53935'],
    [8, -92, '#FFC107'],
    [70, -72, '#42A5F5'],
    [-34, -146, '#FFC107'],
    [40, -150, '#E53935'],
    [-10, -196, '#F06292'],
    [28, -228, '#42A5F5'],
    [-24, -244, '#E53935'],
]
const TWINKLES: Array<[number, number]> = [
    [-84, -66],
    [-26, -104],
    [40, -110],
    [92, -62],
    [-60, -140],
    [66, -142],
    [12, -170],
    [-40, -212],
    [44, -206],
    [4, -258],
]

function Star({ r }: { r: number }) {
    const points = Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5 - Math.PI / 2
        const d = i % 2 ? r * 0.45 : r
        return `${(Math.cos(a) * d).toFixed(1)},${(Math.sin(a) * d).toFixed(1)}`
    }).join(' ')
    return <polygon points={points} fill="#FFD54F" stroke="#F2B200" strokeWidth={3} strokeLinejoin="round" />
}

/** 圣诞树：原点在花盆底部中间，树顶的星星约在 y = -310；小彩灯一闪一闪 */
export function ChristmasTree() {
    return (
        <g strokeLinejoin="round">
            <rect x={-12} y={-60} width={24} height={30} fill="#8D5A2B" />
            {[
                'M -112 -56 L 0 -176 L 112 -56 Z',
                'M -90 -128 L 0 -232 L 90 -128 Z',
                'M -66 -196 L 0 -288 L 66 -196 Z',
            ].map((d) => (
                <path key={d} d={d} fill={TREE.fill} stroke={TREE.edge} strokeWidth={10} />
            ))}
            <path d="M -86 -86 Q 0 -60 82 -98 M -62 -158 Q 0 -134 60 -166 M -40 -222 Q 4 -206 38 -230" stroke="#FFE082" strokeWidth={4} fill="none" />
            {ORNAMENTS.map(([x, y, color]) => (
                <g key={`${x} ${y}`}>
                    <circle cx={x} cy={y} r={9} fill={color} />
                    <circle cx={x - 3} cy={y - 3} r={2.5} fill={WHITE} opacity={0.8} />
                </g>
            ))}
            {TWINKLES.map(([x, y], i) => (
                <circle key={`${x} ${y}`} cx={x} cy={y} r={4.5} fill="#FFF59D">
                    <animate attributeName="opacity" values="1;0.25;1" dur="1.2s" begin={`${-(i % 4) * 0.3}s`} repeatCount="indefinite" />
                </circle>
            ))}
            <g transform="translate(0 -296)">
                <Star r={26} />
            </g>
            <path d="M -32 -34 H 32 L 26 0 H -26 Z" fill={RED} stroke={RED_DARK} strokeWidth={4} />
            <rect x={-36} y={-40} width={72} height={12} rx={4} fill={GOLD} />
        </g>
    )
}

/** 系着丝带的礼物盒，原点在底部中间 */
export function Gift({ w, h, color, ribbon }: { w: number; h: number; color: string; ribbon: string }) {
    return (
        <g>
            <rect x={-w / 2} y={-h} width={w} height={h} rx={4} fill={color} />
            <rect x={-w / 2 - 4} y={-h - 4} width={w + 8} height={14} rx={4} fill={color} />
            <rect x={-6} y={-h - 4} width={12} height={h + 4} fill={ribbon} />
            <path d={`M 0 ${-h - 4} C -22 ${-h - 26} -26 ${-h - 4} 0 ${-h - 4} C 26 ${-h - 4} 22 ${-h - 26} 0 ${-h - 4} Z`} fill={ribbon} />
        </g>
    )
}

/** 树下的一堆礼物，原点在中间的地面上 */
export function Gifts() {
    return (
        <g>
            <g transform="translate(-70 0)">
                <Gift w={56} h={40} color="#42A5F5" ribbon="#FFEB3B" />
            </g>
            <g transform="translate(70 0)">
                <Gift w={50} h={52} color="#AB47BC" ribbon="#FFFFFF" />
            </g>
            <g transform="translate(0 6)">
                <Gift w={64} h={34} color={RED} ribbon={GOLD} />
            </g>
        </g>
    )
}

const BULBS = ['#E53935', '#FFC107', '#43A047', '#42A5F5', '#F06292']

/** 挂在墙顶的一串彩灯，从 (x1, y) 到 (x2, y)，中间垂下 sag */
export function Lights({ x1 = 0, x2 = 800, y = 18, sag = 36 }: { x1?: number; x2?: number; y?: number; sag?: number }) {
    const count = Math.round((x2 - x1) / 50)
    const at = (t: number): Point => [x1 + (x2 - x1) * t, y + sag * 4 * t * (1 - t)]
    return (
        <g>
            <path d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} stroke="#2E7D32" strokeWidth={3} fill="none" />
            {Array.from({ length: count }, (_, i) => {
                const [bx, by] = at((i + 0.5) / count)
                return (
                    <g key={i} transform={`translate(${bx} ${by})`}>
                        <rect x={-4} y={0} width={8} height={6} fill="#546E7A" />
                        <ellipse cx={0} cy={14} rx={7} ry={10} fill={BULBS[i % BULBS.length]}>
                            <animate attributeName="opacity" values="1;0.45;1" dur="1.6s" begin={`${-(i % 3) * 0.5}s`} repeatCount="indefinite" />
                        </ellipse>
                    </g>
                )
            })}
        </g>
    )
}

/**
 * 想法泡泡：(x, y) 为中心、rx / ry 为半宽半高，两个小圆点连到 from（想事情的人的头顶）。
 * 先画一遍带描边的圆，再在上面画一遍白色的圆，描边只留在外轮廓上。
 */
export function ThoughtBubble({ x, y, rx, ry, from, children }: { x: number; y: number; rx: number; ry: number; from: Point; children?: React.ReactNode }) {
    const bump = Math.min(rx, ry) * 0.42
    const circles: Array<[number, number, number]> = [
        [x, y, 0],
        ...Array.from({ length: 10 }, (_, i): [number, number, number] => {
            const a = (i * Math.PI) / 5
            return [x + Math.cos(a) * rx * 0.72, y + Math.sin(a) * ry * 0.68, bump]
        }),
    ]
    const edge = (dx: number, dy: number) => {
        const d = Math.hypot(dx / rx, dy / ry)
        return [x + dx / d, y + dy / d]
    }
    const [ex, ey] = edge(from[0] - x, from[1] - y)
    const trail: Array<[number, number, number]> = [
        [ex + (from[0] - ex) * 0.3, ey + (from[1] - ey) * 0.3, bump * 0.32],
        [ex + (from[0] - ex) * 0.75, ey + (from[1] - ey) * 0.75, bump * 0.2],
    ]
    const shape = (stroke: boolean) => (
        <g fill={WHITE} stroke={stroke ? '#B0BEC5' : 'none'} strokeWidth={stroke ? 8 : 0}>
            {circles.map(([cx, cy, r], i) => (i === 0 ? <ellipse key={i} cx={cx} cy={cy} rx={rx * 0.8} ry={ry * 0.78} /> : <circle key={i} cx={cx} cy={cy} r={r} />))}
        </g>
    )
    return (
        <g>
            {trail.map(([cx, cy, r], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} fill={WHITE} stroke="#B0BEC5" strokeWidth={5} />
            ))}
            {shape(true)}
            {shape(false)}
            <g transform={`translate(${x} ${y})`}>{children}</g>
        </g>
    )
}

/** 圣诞夜的客厅：墙上挂彩灯；给了 windowX 就开一扇窗，窗外是夜空，否则在 wreathX 挂一个花环 */
export function ChristmasRoom({ windowX, wreathX = 200 }: { windowX?: number; wreathX?: number }) {
    return (
        <g>
            <RoomWalls />
            {windowX === undefined ? (
                <g transform={`translate(${wreathX} 120)`}>
                    <Wreath />
                </g>
            ) : (
                <NightWindow x={windowX} y={70} />
            )}
            <Lights />
        </g>
    )
}

/** 挂在墙上的圣诞花环，原点在环的中心，外半径约 46 */
function Wreath() {
    const leaves = Array.from({ length: 14 }, (_, i) => (i * Math.PI * 2) / 14)
    return (
        <g>
            {leaves.map((a, i) => (
                <circle key={i} cx={Math.cos(a) * 32} cy={Math.sin(a) * 32} r={15} fill={i % 2 ? TREE.fill : TREE.edge} />
            ))}
            {[0.6, 2.4, 4.2].map((a) => (
                <circle key={a} cx={Math.cos(a) * 34} cy={Math.sin(a) * 34} r={5} fill={RED} />
            ))}
            <path d="M 0 30 L -22 18 Q -26 30 -22 42 Z M 0 30 L 22 18 Q 26 30 22 42 Z" fill={RED} stroke={RED_DARK} strokeWidth={2} strokeLinejoin="round" />
            <path d="M -4 32 L -14 62 M 4 32 L 14 62" stroke={RED} strokeWidth={7} strokeLinecap="round" />
            <circle cx={0} cy={30} r={6} fill={RED_DARK} />
        </g>
    )
}

/** 夜里的窗户，外面下着雪；(x, y) 为左上角 */
function NightWindow({ x, y }: { x: number; y: number }) {
    const flakes: Array<[number, number]> = [
        [24, 14],
        [66, 36],
        [102, 16],
        [40, 64],
        [104, 70],
        [150, 74],
        [14, 44],
        [80, 80],
    ]
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect width={170} height={130} rx={10} fill="#2C3E70" stroke="#E3B77E" strokeWidth={8} />
            <path d="M 4 112 Q 50 98 90 110 Q 130 120 166 104 V 126 H 4 Z" fill="#FFFFFF" />
            <path d="M 128 26 A 18 18 0 1 0 150 56 A 14 14 0 1 1 128 26 Z" fill="#FFF3B0" />
            {flakes.map(([fx, fy], i) => (
                <circle key={i} cx={fx} cy={fy} r={3.5} fill="#FFFFFF">
                    <animate attributeName="cy" values={`${fy};${fy + 20};${fy}`} dur={`${3 + (i % 3)}s`} repeatCount="indefinite" />
                </circle>
            ))}
            <path d="M 85 0 V 130 M 0 65 H 170" stroke="#E3B77E" strokeWidth={6} />
        </g>
    )
}

