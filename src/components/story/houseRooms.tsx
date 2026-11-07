import React from 'react'
import Bear from './Bear'
import { Bird, Cat, Dog, Fish } from './Pets'
import { Living } from './sceneKit'
import { Animal, HOUSE_HEIGHT, HOUSE_ROOMS, HOUSE_ROOM_SCALE, HOUSE_WIDTH, HOUSE_ANIMAL_BOOST, HouseRoom, PLACE, ROOMS, Room } from './houseThings'

/**
 * 捉迷藏主题的房间：卧室、卫生间、厨房，以及把它们和客厅装在一起的房子剖面图。
 * 每个房间按 800 x 450 的场景画（地面从 y = 340 开始），儿歌动画直接用，
 * 单词卡和房子图把它缩小。动物的位置见 houseThings.ts 的 PLACE。
 */

function Walls({ wall, stripe, base, floor, seam }: { wall: string; stripe?: string; base: string; floor: string; seam: string }) {
    return (
        <g>
            <rect width={800} height={450} fill={wall} />
            {stripe && Array.from({ length: 20 }, (_, i) => <rect key={i} x={i * 40} y={0} width={20} height={340} fill={stripe} />)}
            <rect y={332} width={800} height={10} fill={base} />
            <rect y={340} width={800} height={110} fill={floor} />
            <path
                d="M0 375 H800 M0 412 H800 M150 340 V375 M420 340 V375 M680 340 V375 M60 375 V412 M300 375 V412 M560 375 V412 M220 412 V450 M500 412 V450 M740 412 V450"
                stroke={seam}
                strokeWidth={2.5}
            />
        </g>
    )
}

/** 圆鱼缸，原点在缸底中间，高约 108；小鱼在水里上下浮动 */
export function FishBowl({ swim = false }: { swim?: boolean }) {
    return (
        <g>
            <circle cx={0} cy={-54} r={50} fill="#EAF8FF" stroke="#9ED8F0" strokeWidth={4} />
            <path d="M -34.9 -84 A 46 46 0 1 0 34.9 -84 Z" fill="#9FDCF7" opacity={0.75} />
            <path d="M -18 -10 Q -24 -34 -14 -56 M -10 -10 Q -4 -30 -12 -46" stroke="#4CAF50" strokeWidth={5} strokeLinecap="round" fill="none" />
            {[
                [-20, -12, '#F2C94C'],
                [-6, -10, '#EB5757'],
                [10, -11, '#9B6BD6'],
                [22, -14, '#F2994A'],
            ].map(([x, y, color]) => (
                <circle key={color} cx={x} cy={y} r={5} fill={color as string} />
            ))}
            <g transform="translate(8 -34)">
                {swim && <animateTransform attributeName="transform" type="translate" values="8 -34;12 -40;8 -34" dur="1.6s" repeatCount="indefinite" />}
                <g transform="scale(0.5)">
                    <Fish />
                </g>
            </g>
            <path d="M -30 -80 Q -38 -60 -32 -40" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.8} />
            <ellipse cx={0} cy={-100} rx={28} ry={6} fill="#F5FCFF" stroke="#9ED8F0" strokeWidth={4} />
            <rect x={-26} y={-8} width={52} height={8} rx={3} fill="#9ED8F0" />
        </g>
    )
}

/** 动物的画，鱼带着鱼缸；原点都在底部中间 */
export function AnimalArt({ animal, animate = false }: { animal: Animal; animate?: boolean }) {
    if (animal === 'cat') return <Cat animate={animate} />
    if (animal === 'dog') return <Dog animate={animate} />
    if (animal === 'bird') return <Bird animate={animate} />
    return <FishBowl swim={animate} />
}

export function Placed({ animal, room, boost = 1, children }: { animal: Animal; room: Room; boost?: number; children?: React.ReactNode }) {
    const { x, y, scale } = PLACE[room][animal]
    return <g transform={`translate(${x} ${y}) scale(${scale * boost})`}>{children ?? <AnimalArt animal={animal} />}</g>
}

/** 拿在手里的放大镜，给小熊的 holdR 用：+y 指向手臂延伸方向 */
export function Magnifier() {
    return (
        <g>
            <rect x={-6} y={-12} width={12} height={36} rx={5} fill="#8B5E3C" />
            <circle cx={0} cy={46} r={25} fill="#E3F6FF" fillOpacity={0.7} stroke="#455A64" strokeWidth={7} />
            <path d="M -12 38 Q -8 28 4 27" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
    )
}

// ===== 卧室 =====

/** 床：原点在床底中间的地面上，床头在左边 */
function Bed() {
    return (
        <g>
            <rect x={-160} y={-175} width={26} height={175} rx={10} fill="#A0703F" />
            <circle cx={-147} cy={-175} r={16} fill="#A0703F" />
            <rect x={134} y={-120} width={26} height={120} rx={10} fill="#A0703F" />
            <rect x={-150} y={-70} width={300} height={38} rx={10} fill="#C68B59" />
            <rect x={-146} y={-94} width={292} height={28} rx={10} fill="#FFFFFF" />
            <ellipse cx={-104} cy={-100} rx={36} ry={17} fill="#FFF8E1" stroke="#F3E0B5" strokeWidth={2} />
            <path d="M -60 -104 Q 40 -114 146 -102 L 146 -46 L -60 -46 Z" fill="#9FA8DA" />
            <path d="M -60 -104 Q 40 -114 146 -102 L 146 -90 Q 40 -102 -60 -92 Z" fill="#C5CAE9" />
            <g fill="#FFF59D">
                {[
                    [-20, -72],
                    [40, -62],
                    [100, -76],
                ].map(([x, y]) => (
                    <path key={x} transform={`translate(${x} ${y})`} d="M0 -8 L2.4 -2.4 L8 -2.4 L3.6 1.2 L5 7 L0 3.6 L-5 7 L-3.6 1.2 L-8 -2.4 L-2.4 -2.4 Z" />
                ))}
            </g>
        </g>
    )
}

const BED_X = 500
const GROUND = 398

/** 卧室窗户，带两片窗帘；窗户中心 (505, 120) */
export function BedroomWindow() {
    return (
        <g>
            <rect x={430} y={62} width={150} height={116} rx={8} fill="#BFE6FF" stroke="#FFFFFF" strokeWidth={8} />
            <ellipse cx={478} cy={96} rx={22} ry={9} fill="#FFFFFF" />
            <ellipse cx={540} cy={146} rx={16} ry={7} fill="#FFFFFF" />
            <path d="M505 62 V178 M430 120 H580" stroke="#FFFFFF" strokeWidth={6} />
            <rect x={400} y={48} width={210} height={8} rx={4} fill="#B39DDB" />
        </g>
    )
}

export function Curtain({ side }: { side: 'L' | 'R' }) {
    const d =
        side === 'L'
            ? 'M406 52 H448 Q440 110 452 196 Q430 204 408 198 Q414 120 406 52 Z'
            : 'M604 52 H562 Q570 110 558 196 Q580 204 602 198 Q596 120 604 52 Z'
    return <path d={d} fill="#F48FB1" stroke="#EC6F9C" strokeWidth={3} strokeLinejoin="round" />
}

export function Bedroom({ curtains = true }: { curtains?: boolean }) {
    return (
        <g>
            <Walls wall="#F1E8FB" stripe="#EADDF8" base="#D8C4EE" floor="#EDC995" seam="#D9AE72" />
            <rect x={110} y={80} width={90} height={76} rx={6} fill="#FFFFFF" stroke="#B39DDB" strokeWidth={6} />
            <path transform="translate(155 120) scale(2.2)" d="M0 -8 L2.4 -2.4 L8 -2.4 L3.6 1.2 L5 7 L0 3.6 L-5 7 L-3.6 1.2 L-8 -2.4 L-2.4 -2.4 Z" fill="#FFC94A" />
            <BedroomWindow />
            {curtains && (
                <g>
                    <Curtain side="L" />
                    <Curtain side="R" />
                </g>
            )}
            <ellipse cx={470} cy={420} rx={210} ry={24} fill="#CE93D8" opacity={0.7} />
            {/* 床头柜和台灯 */}
            <rect x={222} y={296} width={108} height={76} rx={6} fill="#C68B59" />
            <rect x={234} y={316} width={84} height={20} rx={4} fill="#D9A877" />
            <rect x={234} y={342} width={84} height={20} rx={4} fill="#D9A877" />
            <circle cx={276} cy={326} r={3} fill="#8B5E3C" />
            <circle cx={276} cy={352} r={3} fill="#8B5E3C" />
            <ellipse cx={244} cy={294} rx={16} ry={5} fill="#7E57C2" />
            <rect x={241} y={250} width={6} height={44} fill="#7E57C2" />
            <path d="M222 252 L232 214 H256 L266 252 Z" fill="#FFE082" stroke="#F2B200" strokeWidth={2} />
            <g transform={`translate(${BED_X} ${GROUND})`}>
                <Bed />
            </g>
        </g>
    )
}

// ===== 卫生间 =====

function Toilet() {
    const line = { stroke: '#B9D0D8', strokeWidth: 3 }
    return (
        <g>
            <rect x={110} y={232} width={80} height={56} rx={8} fill="#FFFFFF" {...line} />
            <rect x={140} y={224} width={20} height={8} rx={3} fill="#B9D0D8" />
            <path d="M102 300 H198 Q196 340 166 350 H134 Q104 340 102 300 Z" fill="#FFFFFF" {...line} />
            <ellipse cx={150} cy={298} rx={51} ry={10} fill="#FFFFFF" {...line} />
            <rect x={132} y={346} width={36} height={22} rx={4} fill="#FFFFFF" {...line} />
        </g>
    )
}

/**
 * 卫生间。tub 画在浴缸里（缸壁挡住下半身），sink 画在洗手池里；
 * 泡泡盖在浴缸沿上，躲在浴缸里的动物像泡在泡泡里。
 */
export function Bathroom({ tub, sink, bubbles = true }: { tub?: React.ReactNode; sink?: React.ReactNode; bubbles?: boolean }) {
    const tiles = [
        ...Array.from({ length: 16 }, (_, i) => `M${i * 50} 0 V332`),
        ...Array.from({ length: 7 }, (_, i) => `M0 ${i * 50} H800`),
    ].join(' ')
    const line = { stroke: '#B9D0D8', strokeWidth: 3 }
    return (
        <g>
            <rect width={800} height={450} fill="#E4F4F8" />
            <path d={tiles} stroke="#CBE7EF" strokeWidth={2} />
            <rect y={332} width={800} height={10} fill="#BFDDE6" />
            <rect y={340} width={800} height={110} fill="#D2E6EE" />
            <path d="M0 380 H800 M0 420 H800 M100 340 V450 M250 340 V450 M400 340 V450 M550 340 V450 M700 340 V450" stroke="#BBD3DC" strokeWidth={2} />
            {/* 毛巾 */}
            <rect x={212} y={136} width={70} height={7} rx={3} fill="#9DB4C0" />
            <rect x={222} y={140} width={50} height={84} rx={6} fill="#F7A6B8" />
            <rect x={222} y={200} width={50} height={9} fill="#F38BA3" />
            <Toilet />
            {/* 镜子和洗手池 */}
            <rect x={288} y={100} width={84} height={96} rx={16} fill="#D9F1FA" stroke="#9DB4C0" strokeWidth={5} />
            <path d="M304 128 L326 112 M304 146 L340 118" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
            <path d="M330 262 V240 Q330 232 342 232 H346" stroke="#9DB4C0" strokeWidth={7} strokeLinecap="round" fill="none" />
            <ellipse cx={330} cy={262} rx={52} ry={12} fill="#BFE3EE" />
            {sink}
            <rect x={318} y={296} width={24} height={76} rx={6} fill="#FFFFFF" {...line} />
            <path d="M278 262 Q282 300 330 304 Q378 300 382 262 Z" fill="#FFFFFF" {...line} />
            <path d="M278 262 A 52 12 0 0 0 382 262" fill="none" {...line} />
            {/* 淋浴喷头 */}
            <path d="M712 0 V146 Q712 162 696 162 H684" stroke="#9DB4C0" strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M664 160 L700 152 L704 172 L668 180 Z" fill="#B0C4CE" />
            {/* 浴缸 */}
            <ellipse cx={575} cy={268} rx={145} ry={16} fill="#BFE3EE" />
            {tub}
            <circle cx={480} cy={372} r={9} fill="#F2C94C" />
            <circle cx={670} cy={372} r={9} fill="#F2C94C" />
            <path d="M430 268 H720 Q718 360 680 368 H470 Q432 360 430 268 Z" fill="#FFFFFF" {...line} />
            <rect x={424} y={260} width={302} height={16} rx={8} fill="#FFFFFF" {...line} />
            {bubbles && (
                <g fill="#FFFFFF" stroke="#CDE6EF" strokeWidth={2}>
                    {[
                        [466, 258, 14],
                        [492, 254, 18],
                        [524, 258, 13],
                        [600, 256, 16],
                        [628, 252, 20],
                        [656, 258, 12],
                    ].map(([x, y, r]) => (
                        <circle key={x} cx={x} cy={y} r={r} />
                    ))}
                </g>
            )}
            {/* 小黄鸭 */}
            <g transform="translate(700 250)">
                <ellipse cx={0} cy={0} rx={14} ry={9} fill="#FFD84D" />
                <circle cx={6} cy={-12} r={8} fill="#FFD84D" />
                <polygon points="13,-13 21,-10 13,-8" fill="#F2994A" />
                <circle cx={8} cy={-14} r={1.8} fill="#2A1A12" />
            </g>
        </g>
    )
}

// ===== 厨房 =====

/** 锅里冒的热气，不停地往上飘 */
function Steam({ x, y }: { x: number; y: number }) {
    return (
        <g>
            {[0, 0.6, 1.2].map((begin, i) => (
                <path key={begin} d={`M${x - 14 + i * 14} ${y} q -8 -12 0 -24 q 8 -12 0 -24`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0}>
                    <animate attributeName="opacity" values="0;0.9;0" dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" />
                </path>
            ))}
        </g>
    )
}

export function Kitchen() {
    const door = '#A5D6A7'
    const doorLine = '#81C784'
    return (
        <g>
            <Walls wall="#FFF6DA" base="#E9D3A5" floor="#F3E3C3" seam="#E0C796" />
            {/* 窗户 */}
            <rect x={90} y={64} width={130} height={110} rx={8} fill="#BFE6FF" stroke="#E3B77E" strokeWidth={8} />
            <path d="M155 64 V174 M90 119 H220" stroke="#E3B77E" strokeWidth={6} />
            <ellipse cx={126} cy={92} rx={18} ry={7} fill="#FFFFFF" />
            {/* 吊柜 */}
            <rect x={250} y={50} width={320} height={90} rx={6} fill={door} />
            {[0, 1, 2, 3].map((i) => (
                <g key={i}>
                    <rect x={258 + i * 78} y={58} width={70} height={74} rx={5} fill="none" stroke={doorLine} strokeWidth={3} />
                    <rect x={i % 2 ? 266 + i * 78 : 312 + i * 78} y={112} width={6} height={16} rx={3} fill="#FFFFFF" />
                </g>
            ))}
            {/* 瓷砖墙 */}
            <rect x={250} y={140} width={320} height={88} fill="#FFFFFF" />
            <path
                d={[...Array.from({ length: 9 }, (_, i) => `M${250 + i * 40} 140 V228`), 'M250 169 H570 M250 198 H570'].join(' ')}
                stroke="#E6EEF2"
                strokeWidth={2}
            />
            {/* 地柜和台面 */}
            <rect x={250} y={238} width={320} height={106} fill={door} />
            {[0, 1].map((i) => (
                <g key={i}>
                    <rect x={260 + i * 92} y={250} width={82} height={84} rx={5} fill="none" stroke={doorLine} strokeWidth={3} />
                    <rect x={i ? 360 : 326} y={282} width={6} height={18} rx={3} fill="#FFFFFF" />
                </g>
            ))}
            <rect x={452} y={248} width={108} height={88} rx={6} fill="#546E7A" />
            <rect x={464} y={272} width={84} height={52} rx={5} fill="#263238" />
            <rect x={470} y={256} width={72} height={6} rx={3} fill="#B0BEC5" />
            <rect x={244} y={226} width={332} height={14} rx={5} fill="#C68B59" />
            {/* 水池和龙头 */}
            <rect x={272} y={224} width={74} height={6} rx={3} fill="#90A4AE" />
            <path d="M312 226 V196 Q312 186 324 186 Q334 186 334 196 V204" stroke="#90A4AE" strokeWidth={7} strokeLinecap="round" fill="none" />
            {/* 灶台和锅 */}
            <ellipse cx={478} cy={226} rx={20} ry={4} fill="#37474F" />
            <ellipse cx={534} cy={226} rx={20} ry={4} fill="#37474F" />
            <path d="M506 190 H562 V214 Q562 224 552 224 H516 Q506 224 506 214 Z" fill="#E57373" />
            <rect x={500} y={184} width={68} height={9} rx={4} fill="#EF5350" />
            <rect x={528} y={176} width={12} height={8} rx={3} fill="#C62828" />
            <rect x={566} y={196} width={20} height={6} rx={3} fill="#C62828" />
            <Steam x={534} y={168} />
            {/* 冰箱 */}
            <rect x={590} y={100} width={100} height={246} rx={12} fill="#E3F2FD" stroke="#B0C4D8" strokeWidth={4} />
            <path d="M590 186 H690" stroke="#B0C4D8" strokeWidth={4} />
            <rect x={602} y={140} width={8} height={34} rx={4} fill="#90A4AE" />
            <rect x={602} y={200} width={8} height={50} rx={4} fill="#90A4AE" />
            <circle cx={650} cy={226} r={8} fill="#EB5757" />
            <circle cx={668} cy={254} r={7} fill="#F2C94C" />
            <rect x={636} y={262} width={22} height={16} rx={3} fill="#6FBF73" />
        </g>
    )
}

// ===== 客厅（只在房子图里）=====

function LivingRoom() {
    return (
        <g>
            <Living />
            <rect x={440} y={230} width={300} height={70} rx={24} fill="#64B5F6" />
            <rect x={430} y={286} width={320} height={60} rx={18} fill="#42A5F5" />
            <rect x={418} y={262} width={44} height={96} rx={18} fill="#64B5F6" />
            <rect x={718} y={262} width={44} height={96} rx={18} fill="#64B5F6" />
            <rect x={460} y={356} width={12} height={20} fill="#8B5E3C" />
            <rect x={708} y={356} width={12} height={20} fill="#8B5E3C" />
            <rect x={490} y={250} width={60} height={42} rx={12} fill="#FFD54F" />
        </g>
    )
}

/** 卫生间里浴缸和洗手池会挡住一部分身子，其余动物画在房间最上面 */
const BATHROOM_SLOT: Partial<Record<Animal, 'tub' | 'sink'>> = { dog: 'tub', cat: 'sink' }

/** 一个房间连同放在里面的动物；boost 是动物额外的放大倍数 */
export function RoomScene({ room, animals = [], boost = 1 }: { room: HouseRoom; animals?: Animal[]; boost?: number }) {
    if (room === 'living') return <LivingRoom />
    const place = (animal: Animal) => <Placed key={animal} animal={animal} room={room} boost={boost} />
    if (room === 'bathroom') {
        const slot = (name: 'tub' | 'sink') => animals.filter((a) => BATHROOM_SLOT[a] === name).map(place)
        return (
            <g>
                <Bathroom tub={slot('tub')} sink={slot('sink')} />
                {animals.filter((a) => !BATHROOM_SLOT[a]).map(place)}
            </g>
        )
    }
    return (
        <g>
            {room === 'bedroom' ? <Bedroom /> : <Kitchen />}
            {animals.map(place)}
        </g>
    )
}

// ===== 房子剖面图 =====

const ROOM_W = 800 * HOUSE_ROOM_SCALE
const ROOM_H = 450 * HOUSE_ROOM_SCALE

/**
 * 两层小房子的剖面：楼上卧室和卫生间，楼下厨房和客厅，客厅里小熊拿着放大镜找。
 * animals 给出每只动物藏在哪个房间。画布 HOUSE_WIDTH x HOUSE_HEIGHT。
 */
export function House({ animals }: { animals: Partial<Record<Animal, Room>> }) {
    const inRoom = (room: Room) => (Object.keys(animals) as Animal[]).filter((a) => animals[a] === room)
    const cells: HouseRoom[] = [...ROOMS, 'living']
    return (
        <g>
            <rect width={HOUSE_WIDTH} height={HOUSE_HEIGHT} fill="#CDEBFF" />
            <circle cx={90} cy={70} r={34} fill="#FFD84D" />
            <ellipse cx={690} cy={60} rx={46} ry={16} fill="#FFFFFF" />
            <ellipse cx={720} cy={50} rx={28} ry={14} fill="#FFFFFF" />
            <rect y={556} width={HOUSE_WIDTH} height={44} fill="#8BC98B" />
            <rect x={590} y={40} width={44} height={70} fill="#B5524A" />
            <polygon points="12,138 400,18 788,138" fill="#E57373" stroke="#C94F4F" strokeWidth={8} strokeLinejoin="round" />
            <circle cx={400} cy={92} r={24} fill="#BFE6FF" stroke="#FFFFFF" strokeWidth={6} />
            <path d="M400 68 V116 M376 92 H424" stroke="#FFFFFF" strokeWidth={4} />
            <rect x={28} y={126} width={744} height={436} fill="#F6D7A7" />
            {cells.map((room) => {
                const { x, y } = HOUSE_ROOMS[room]
                return (
                    <g key={room}>
                        <clipPath id={`house-${room}`}>
                            <rect x={x} y={y} width={ROOM_W} height={ROOM_H} />
                        </clipPath>
                        <g clipPath={`url(#house-${room})`}>
                            <g transform={`translate(${x} ${y}) scale(${HOUSE_ROOM_SCALE})`}>
                                <RoomScene room={room} animals={room === 'living' ? [] : inRoom(room)} boost={HOUSE_ANIMAL_BOOST} />
                                {room === 'living' && (
                                    <g transform="translate(250 400) scale(0.95)">
                                        <Bear eyes="open" mouth="smile" armR={100} armRMotion={{ values: [85, 115, 85], dur: 1.6 }} holdR={<Magnifier />} />
                                    </g>
                                )}
                            </g>
                        </g>
                        <rect x={x} y={y} width={ROOM_W} height={ROOM_H} fill="none" stroke="#C68B59" strokeWidth={6} />
                    </g>
                )
            })}
            <rect x={28} y={HOUSE_ROOMS.bedroom.y + ROOM_H + 3} width={744} height={HOUSE_ROOMS.kitchen.y - HOUSE_ROOMS.bedroom.y - ROOM_H - 6} fill="#C68B59" />
        </g>
    )
}
