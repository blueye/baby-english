import React from 'react'
import { ColorItem } from './colorObjects'
import { FRUIT_STALL, LIST_ITEMS, ListItem, TOY_STALL, ToyCarColor } from './marketThings'

/**
 * 去市场主题的道具和布景：购物清单、购物袋、蔬菜水果、小汽车、拼图、街道、市场、玩具摊。
 * 布景按 800 x 450 的场景画，地面从 y = 340 开始；道具的原点见各自的注释。
 */

const FONT = 'Nunito, Arial, sans-serif'

// ===== 蔬菜水果，原点在中心，大约 40 x 40 =====

export function Apple() {
    return (
        <g>
            <path d="M0 -12 C-9 -19 -22 -14 -21 0 C-20 14 -10 20 0 16 C10 20 20 14 21 0 C22 -14 9 -19 0 -12 Z" fill="#E74C3C" />
            <ellipse cx={-9} cy={-4} rx={4} ry={6} fill="#FFFFFF" opacity={0.35} />
            <path d="M0 -12 Q1 -19 3 -22" stroke="#795548" strokeWidth={3} strokeLinecap="round" fill="none" />
            <ellipse cx={9} cy={-20} rx={6} ry={3} fill="#4CAF50" transform="rotate(-25 9 -20)" />
        </g>
    )
}

/** 一串三根香蕉 */
export function Bananas() {
    const banana = 'M-38 -16 Q-6 40 42 -8 Q46 -14 40 -17 Q0 18 -32 -22 Z'
    return (
        <g transform="scale(0.55)">
            {[-14, 0, 14].map((angle, i) => (
                <path
                    key={angle}
                    d={banana}
                    transform={`rotate(${angle} -36 -20)`}
                    fill={i === 1 ? '#FFE14D' : '#F7C531'}
                    stroke="#E0A91B"
                    strokeWidth={2}
                    strokeLinejoin="round"
                />
            ))}
            <path d="M-36 -20 L-44 -30" stroke="#6B4A2B" strokeWidth={7} strokeLinecap="round" />
        </g>
    )
}

export function Carrot() {
    return (
        <g>
            <path d="M-4 -14 L-10 -28 M0 -14 L0 -30 M4 -14 L10 -28" stroke="#4CAF50" strokeWidth={4} strokeLinecap="round" />
            <path d="M-9 -14 Q0 -18 9 -14 L1 22 Q0 24 -1 22 Z" fill="#F2994A" />
            <path d="M-5 -4 H1 M-3 6 H3" stroke="#D9772B" strokeWidth={2} strokeLinecap="round" />
        </g>
    )
}

export function Orange() {
    return (
        <g>
            <circle r={16} fill="#FFA726" />
            <circle cx={-6} cy={-5} r={4} fill="#FFFFFF" opacity={0.35} />
            <ellipse cx={5} cy={-17} rx={6} ry={3} fill="#4CAF50" transform="rotate(-20 5 -17)" />
        </g>
    )
}

export function Lettuce() {
    return (
        <g>
            <circle cx={-8} cy={2} r={13} fill="#8BC34A" />
            <circle cx={8} cy={2} r={13} fill="#8BC34A" />
            <circle cx={0} cy={-6} r={14} fill="#9CCC65" />
            <path d="M0 -14 V8 M-8 -2 L0 4 M8 -2 L0 4" stroke="#C5E1A5" strokeWidth={2.5} strokeLinecap="round" />
        </g>
    )
}

export function Milk() {
    return (
        <g>
            <path d="M-12 -10 L0 -22 L12 -10 Z" fill="#E3F2FD" stroke="#90CAF9" strokeWidth={2} strokeLinejoin="round" />
            <rect x={-12} y={-10} width={24} height={32} rx={2} fill="#FFFFFF" stroke="#90CAF9" strokeWidth={2} />
            <rect x={-12} y={0} width={24} height={10} fill="#64B5F6" />
        </g>
    )
}

const ITEM_ART: Record<ListItem, () => React.ReactElement> = { apple: Apple, banana: Bananas, carrot: Carrot, milk: Milk }

/** 按顺序在 checkAt 的各个时间（秒）打上勾；checked 是一开始就打好勾的项数 */
export function ShoppingList({ checked = 0, checkAt = [] }: { checked?: number; checkAt?: number[] }) {
    return (
        <g>
            <rect x={-55} y={-70} width={110} height={140} rx={6} fill="#FFFDF5" stroke="#E0D6C0" strokeWidth={3} />
            <path d="M-55 -50 H55" stroke="#F48FB1" strokeWidth={3} />
            <path d="M-34 -62 q8 -6 16 0 t16 0 t16 0" stroke="#7E57C2" strokeWidth={3} fill="none" strokeLinecap="round" />
            {LIST_ITEMS.map((item, i) => {
                const y = -30 + i * 28
                const Art = ITEM_ART[item]
                const at = checkAt[i - checked]
                return (
                    <g key={item}>
                        <g transform={`translate(-34 ${y}) scale(0.5)`}>
                            <Art />
                        </g>
                        <path d={`M-16 ${y} q6 -5 12 0 t12 0 t12 0`} stroke="#90A4AE" strokeWidth={3} fill="none" strokeLinecap="round" />
                        <rect x={26} y={y - 8} width={16} height={16} rx={3} fill="#FFFFFF" stroke="#B0BEC5" strokeWidth={2} />
                        {(i < checked || at !== undefined) && (
                            <path d={`M28 ${y} L33 ${y + 5} L44 ${y - 8}`} stroke="#43A047" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={i < checked ? 1 : 0}>
                                {at !== undefined && <set attributeName="opacity" to="1" begin={`${at}s`} fill="freeze" />}
                            </path>
                        )}
                    </g>
                )
            })}
        </g>
    )
}

/**
 * 布购物袋，原点在袋底中间，袋身 110 x 100，提手顶端在 y = -150。
 * full 为真时袋口露出买到的东西。
 */
export function ShoppingBag({ full = false }: { full?: boolean }) {
    return (
        <g>
            <path d="M-32 -98 Q-32 -150 0 -150 Q32 -150 32 -98" stroke="#2E7D32" strokeWidth={8} fill="none" strokeLinecap="round" />
            {full && (
                <g>
                    <g transform="translate(-24 -104) rotate(-20)">
                        <Carrot />
                    </g>
                    <g transform="translate(20 -112) rotate(10)">
                        <Bananas />
                    </g>
                    <g transform="translate(-4 -104)">
                        <Apple />
                    </g>
                    <g transform="translate(30 -100)">
                        <Apple />
                    </g>
                </g>
            )}
            <path d="M-55 -100 H55 L48 0 H-48 Z" fill="#66BB6A" stroke="#43A047" strokeWidth={3} strokeLinejoin="round" />
            <rect x={-55} y={-104} width={110} height={12} rx={4} fill="#43A047" />
            <circle cx={0} cy={-46} r={24} fill="#FFFFFF" opacity={0.9} />
            <path d="M0 -36 C-14 -46 -10 -58 0 -52 C10 -58 14 -46 0 -36 Z" fill="#EF5350" />
        </g>
    )
}

/** 玩具小汽车，借用颜色主题的小汽车；原点在车轮底部中间，车宽 84 */
export function ToyCar({ color }: { color: ToyCarColor }) {
    return (
        <g transform="translate(0 -33)">
            <ColorItem kind="car" color={color} />
        </g>
    )
}

/** 拼图块的轮廓：边长 s 的正方形，edges 依次是上、右、下、左边，1 凸出、-1 凹进、0 平边 */
function piecePath(s: number, edges: number[]): string {
    const r = s * 0.17
    const neck = r * 0.7
    const corners = [
        [0, 0],
        [s, 0],
        [s, s],
        [0, s],
    ]
    let d = 'M0 0'
    edges.forEach((edge, i) => {
        const [x0, y0] = corners[i]
        const [x1, y1] = corners[(i + 1) % 4]
        const [ux, uy] = [(x1 - x0) / s, (y1 - y0) / s]
        const [mx, my] = [(x0 + x1) / 2, (y0 + y1) / 2]
        // 顺时针走边，凸出的圆弧也是顺时针
        if (edge) d += ` L${mx - ux * neck} ${my - uy * neck} A${r} ${r} 0 1 ${edge > 0 ? 1 : 0} ${mx + ux * neck} ${my + uy * neck}`
        d += ` L${x1} ${y1}`
    })
    return `${d} Z`
}

const PIECE = 50
const PIECES = [
    { col: 0, row: 0, edges: [0, 1, 1, 0], fill: '#EF5350', dark: '#C62828' },
    { col: 1, row: 0, edges: [0, 0, 1, -1], fill: '#FFCA28', dark: '#E0A000' },
    { col: 0, row: 1, edges: [-1, -1, 0, 0], fill: '#42A5F5', dark: '#1E6FB8' },
    { col: 1, row: 1, edges: [-1, 0, 0, 1], fill: '#66BB6A', dark: '#388E3C' },
]

/** 四块的木框拼图，右下角一块拿了出来，看得出是拼图；原点在木框中心，木框 116 x 116 */
export function Puzzle() {
    const piece = ({ edges, fill, dark }: (typeof PIECES)[number]) => (
        <g>
            <path d={piecePath(PIECE, edges)} fill={fill} stroke={dark} strokeWidth={2.5} strokeLinejoin="round" />
            <circle cx={PIECE / 2} cy={PIECE / 2} r={7} fill="#FFFFFF" opacity={0.55} />
        </g>
    )
    const [out, ...placed] = [PIECES[3], ...PIECES.slice(0, 3)]
    return (
        <g>
            <rect x={-58} y={-58} width={116} height={116} rx={10} fill="#C68B59" stroke="#A0703F" strokeWidth={3} />
            <rect x={-50} y={-50} width={100} height={100} rx={3} fill="#8D6E63" />
            {placed.map((p) => (
                <g key={p.fill} transform={`translate(${p.col * PIECE - PIECE} ${p.row * PIECE - PIECE})`}>
                    {piece(p)}
                </g>
            ))}
            <g transform="translate(26 28) rotate(16)">{piece(out)}</g>
        </g>
    )
}

/** 让拿在手里的东西保持正立：抵消 Bear 手臂的旋转（见 Bear.tsx 的 Arm） */
export function Upright({ side, angle, children }: { side: 'L' | 'R'; angle: number; children: React.ReactNode }) {
    return <g transform={`rotate(${side === 'L' ? -angle : angle})`}>{children}</g>
}

// ===== 布景 =====

function Sky() {
    return (
        <g>
            <rect width={800} height={450} fill="#CDEBFF" />
            <ellipse cx={130} cy={62} rx={44} ry={15} fill="#FFFFFF" />
            <ellipse cx={160} cy={52} rx={26} ry={13} fill="#FFFFFF" />
            <ellipse cx={620} cy={80} rx={52} ry={16} fill="#FFFFFF" />
        </g>
    )
}

function House({ x, width, wall, roof }: { x: number; width: number; wall: string; roof: string }) {
    return (
        <g>
            <rect x={x} y={180} width={width} height={160} fill={wall} />
            <polygon points={`${x - 12},184 ${x + width / 2},118 ${x + width + 12},184`} fill={roof} />
            <rect x={x + width / 2 - 18} y={276} width={36} height={64} rx={4} fill="#A0703F" />
            <rect x={x + 16} y={206} width={34} height={30} rx={3} fill="#BFE6FF" stroke="#FFFFFF" strokeWidth={4} />
            <rect x={x + width - 50} y={206} width={34} height={30} rx={3} fill="#BFE6FF" stroke="#FFFFFF" strokeWidth={4} />
        </g>
    )
}

function Tree({ x }: { x: number }) {
    return (
        <g>
            <rect x={x - 9} y={250} width={18} height={92} fill="#8B5E3C" />
            <circle cx={x} cy={236} r={42} fill="#66BB6A" />
            <circle cx={x - 26} cy={258} r={28} fill="#5DAE60" />
            <circle cx={x + 26} cy={258} r={28} fill="#5DAE60" />
        </g>
    )
}

/** 写着 MARKET 的路牌，箭头指向右边；原点在杆子底部 */
export function Signpost() {
    return (
        <g>
            <rect x={-6} y={-170} width={12} height={170} rx={4} fill="#8B5E3C" />
            <path d="M-50 -170 H58 L80 -147 L58 -124 H-50 Z" fill="#FFCA28" stroke="#E0A000" strokeWidth={4} strokeLinejoin="round" />
            <text x={4} y={-139} textAnchor="middle" fontSize={24} fontWeight="bold" fill="#5D4037" fontFamily={FONT}>
                MARKET
            </text>
        </g>
    )
}

/** 家门口的街道，右边有指向市场的路牌 */
export function Street() {
    return (
        <g>
            <Sky />
            <House x={40} width={150} wall="#FFE0B2" roof="#E57373" />
            <Tree x={270} />
            <House x={360} width={130} wall="#E1F5FE" roof="#7986CB" />
            <rect y={340} width={800} height={110} fill="#E0D5C5" />
            <rect y={334} width={800} height={10} fill="#BCAAA4" />
            <path d="M0 395 H800 M80 344 V395 M240 344 V395 M400 344 V395 M560 344 V395 M720 344 V395 M160 395 V450 M320 395 V450 M480 395 V450 M640 395 V450" stroke="#CDBFAE" strokeWidth={2.5} />
            <g transform="translate(660 350)">
                <Signpost />
            </g>
        </g>
    )
}

/** 市场地面的石板路 */
function Pavement() {
    return (
        <g>
            <rect y={340} width={800} height={110} fill="#E8DCC8" />
            <path d="M0 380 H800 M0 420 H800 M100 340 V380 M300 340 V380 M500 340 V380 M700 340 V380 M200 380 V420 M400 380 V420 M600 380 V420" stroke="#D6C6AC" strokeWidth={2.5} />
        </g>
    )
}

/** 横挂在上方的一串三角彩旗 */
function Bunting() {
    const flags = Array.from({ length: 13 }, (_, i) => i)
    const colors = ['#EF5350', '#FFCA28', '#42A5F5', '#66BB6A']
    return (
        <g>
            <path d="M0 26 Q400 70 800 26" stroke="#8D6E63" strokeWidth={3} fill="none" />
            {flags.map((i) => {
                const fx = 30 + i * 62
                const fy = 26 + 44 * (1 - ((fx - 400) / 400) ** 2)
                return <polygon key={i} points={`${fx - 14},${fy} ${fx + 14},${fy} ${fx},${fy + 26}`} fill={colors[i % colors.length]} />
            })}
        </g>
    )
}

/** 招牌，(x, y) 为中心 */
function Sign({ x, y, text }: { x: number; y: number; text: string }) {
    return (
        <g>
            <rect x={x - 100} y={y - 25} width={200} height={50} rx={10} fill="#8D6E63" />
            <rect x={x - 92} y={y - 19} width={184} height={38} rx={7} fill="#FFF3E0" />
            <text x={x} y={y + 10} textAnchor="middle" fontSize={30} fontWeight="bold" fill="#D84315" fontFamily={FONT}>
                {text}
            </text>
        </g>
    )
}

const PRODUCE: Record<string, () => React.ReactElement> = { apple: Apple, banana: Bananas, carrot: Carrot, orange: Orange, lettuce: Lettuce }

/** 一筐东西，原点在筐底中间，筐宽 80 */
function Crate({ item }: { item: string }) {
    const Art = PRODUCE[item]
    return (
        <g>
            {[-24, 0, 24].map((dx) => (
                <g key={dx} transform={`translate(${dx} -38)`}>
                    <Art />
                </g>
            ))}
            <g transform="translate(-12 -54)">
                <Art />
            </g>
            <g transform="translate(12 -54)">
                <Art />
            </g>
            <rect x={-40} y={-34} width={80} height={34} rx={3} fill="#D7A86E" />
            <path d="M-40 -22 H40 M-40 -10 H40" stroke="#B9874C" strokeWidth={3} />
        </g>
    )
}

/** 柜台面的高度，货摆在这上面 */
export const COUNTER_TOP = 286

/** 摊位的架子：条纹遮阳篷、柱子和柜台，children 是摆在柜台上的货；x 是左边，宽 width */
function StallFrame({ x, width, stripe, stripes = 6, children }: { x: number; width: number; stripe: string; stripes?: number; children: React.ReactNode }) {
    const w = width / stripes
    return (
        <g>
            <rect x={x + 8} y={150} width={10} height={210} fill="#8B5E3C" />
            <rect x={x + width - 18} y={150} width={10} height={210} fill="#8B5E3C" />
            {Array.from({ length: stripes }, (_, i) => (
                <path
                    key={i}
                    d={`M${x + i * w} 120 H${x + (i + 1) * w} V168 Q${x + (i + 0.5) * w} 186 ${x + i * w} 168 Z`}
                    fill={i % 2 ? '#FFFFFF' : stripe}
                />
            ))}
            <rect x={x - 6} y={112} width={width + 12} height={12} rx={5} fill={stripe} />
            <rect x={x} y={290} width={width} height={70} rx={4} fill="#C68B59" />
            <rect x={x - 6} y={284} width={width + 12} height={12} rx={4} fill="#A0703F" />
            {children}
        </g>
    )
}

/** 卖蔬菜水果的摊位，柜台上两筐货 */
function Stall({ x, width, stripe, items }: { x: number; width: number; stripe: string; items: [string, string] }) {
    return (
        <StallFrame x={x} width={width} stripe={stripe}>
            {items.map((item, i) => (
                <g key={item} transform={`translate(${x + width * (i ? 0.72 : 0.28)} ${COUNTER_TOP})`}>
                    <Crate item={item} />
                </g>
            ))}
        </StallFrame>
    )
}

/** 露天市场：上方挂着彩旗和 MARKET 招牌，三个摊位卖水果和蔬菜 */
export function Market() {
    return (
        <g>
            <Sky />
            <Pavement />
            <Bunting />
            <Sign x={400} y={83} text="MARKET" />
            <Stall x={30} width={220} stripe="#EF5350" items={['apple', 'orange']} />
            <Stall x={300} width={210} stripe="#42A5F5" items={['carrot', 'lettuce']} />
            <Stall x={FRUIT_STALL.x} width={FRUIT_STALL.width} stripe="#66BB6A" items={['banana', 'apple']} />
        </g>
    )
}

/**
 * 市场里的玩具摊（Unit 4）：彩旗下挂着 TOYS 招牌，柜台上按 TOY_STALL 摆着小汽车和拼图。
 * cars 是还摆在柜台上的车，puzzle 为假时拼图已经拿走；要单独做动作的东西由场景自己画。
 */
export function ToyStall({ cars = ['blue', 'red', 'yellow'], puzzle = true }: { cars?: ToyCarColor[]; puzzle?: boolean }) {
    const { x, width } = TOY_STALL
    return (
        <g>
            <Sky />
            <Pavement />
            <Bunting />
            <StallFrame x={x} width={width} stripe="#AB47BC" stripes={8}>
                {cars.map((color) => (
                    <g key={color} transform={`translate(${TOY_STALL.cars[color]} ${COUNTER_TOP})`}>
                        <ToyCar color={color} />
                    </g>
                ))}
                {puzzle && (
                    <g transform={`translate(${TOY_STALL.puzzle} ${COUNTER_TOP - 50}) scale(0.8)`}>
                        <Puzzle />
                    </g>
                )}
            </StallFrame>
            <Sign x={x + width / 2} y={83} text="TOYS" />
        </g>
    )
}
