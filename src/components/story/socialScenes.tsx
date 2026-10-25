import React from 'react'
import Bear from './Bear'
import { CountObject } from './countingObjects'
import { Dog } from './Pets'
import { Bob, Living, PopIn, RoomWalls, Scene, SlideIn } from './sceneKit'
import { DIALOGUES, Expression, LINE_SLOTS } from './socialThings'

/**
 * 礼貌用语故事 "Little Bear's Day" 的 9 幕动画：早上和熊妈妈说早上好，小狗来玩说你好，
 * 要饼干说请、拿到说谢谢、妈妈说不客气，碰倒积木说对不起、小狗说没关系，小狗回家说再见，晚上说晚安。
 * 每幕的对话气泡按 LINE_SLOTS 弹出，和音频对上。道具和熊妈妈也给单词卡用。
 */

const FONT = 'Nunito, Arial, sans-serif'
const GROUND = 400

type BearProps = React.ComponentProps<typeof Bear>

/** 熊妈妈：比小熊大一号，右耳戴粉色蝴蝶结，戴珍珠项链；只画站姿 */
export function MamaBear(props: BearProps) {
    return (
        <g transform="scale(1.15)">
            <Bear {...props} />
            <g transform="translate(38 -222) rotate(20)">
                <polygon points="0,0 -18,-11 -18,11" fill="#F06292" />
                <polygon points="0,0 18,-11 18,11" fill="#F06292" />
                <circle r={5} fill="#D81B60" />
            </g>
            <g fill="#FFFFFF" stroke="#E0D6C8" strokeWidth={1}>
                {Array.from({ length: 9 }, (_, i) => {
                    const t = i / 8
                    return <circle key={i} cx={-28 + t * 56} cy={-114 + Math.sin(t * Math.PI) * 9} r={4} />
                })}
            </g>
        </g>
    )
}

/**
 * 对话气泡，(x, y) 为气泡中心，尾巴指向 tip（说话的人）。
 * 文字较长时气泡跟着变宽。
 */
export function Bubble({ x, y, text, tip, size = 26 }: { x: number; y: number; text: string; tip: [number, number]; size?: number }) {
    const width = Math.max(110, text.length * size * 0.56 + 40)
    const height = size + 30
    const left = x - width / 2
    const below = tip[1] > y
    const edgeY = below ? y + height / 2 : y - height / 2
    const baseX = Math.min(Math.max(tip[0], left + 30), left + width - 30)
    return (
        <g>
            <path
                d={`M ${baseX - 13} ${edgeY - (below ? 3 : -3)} L ${tip[0]} ${tip[1]} L ${baseX + 13} ${edgeY - (below ? 3 : -3)} Z`}
                fill="#FFFFFF"
                stroke="#9DB4C0"
                strokeWidth={3}
                strokeLinejoin="round"
            />
            <rect x={left} y={y - height / 2} width={width} height={height} rx={height / 2} fill="#FFFFFF" stroke="#9DB4C0" strokeWidth={3} />
            <rect x={baseX - 11} y={edgeY - (below ? 6 : 0)} width={22} height={6} fill="#FFFFFF" />
            <text x={x} y={y + size * 0.36} textAnchor="middle" fontSize={size} fontWeight="bold" fill="#1B2B45" fontFamily={FONT}>
                {text}
            </text>
        </g>
    )
}

/** 在 begin 时从气泡中心弹出的对话气泡，参数同 Bubble */
export function PopBubble({ x, y, text, tip, size, begin }: { x: number; y: number; text: string; tip: [number, number]; size?: number; begin: number }) {
    return (
        <PopIn x={x} y={y} begin={begin}>
            <Bubble x={0} y={0} text={text} tip={[tip[0] - x, tip[1] - y]} size={size} />
        </PopIn>
    )
}

/** 窗户，白天有正在升起的太阳，晚上有月亮和星星；(x, y) 为左上角 */
export function SkyWindow({ x, y, night }: { x: number; y: number; night: boolean }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect width={170} height={130} rx={10} fill={night ? '#2C3E70' : '#BFE6FF'} stroke="#E3B77E" strokeWidth={8} />
            {night ? (
                <g>
                    <path d="M 120 26 A 22 22 0 1 0 146 64 A 18 18 0 1 1 120 26 Z" fill="#FFF3B0" />
                    {[
                        [32, 30],
                        [62, 76],
                        [96, 40],
                        [40, 104],
                    ].map(([sx, sy]) => (
                        <path key={`${sx}`} d={`M ${sx} ${sy - 6} L ${sx + 2} ${sy - 2} L ${sx + 6} ${sy} L ${sx + 2} ${sy + 2} L ${sx} ${sy + 6} L ${sx - 2} ${sy + 2} L ${sx - 6} ${sy} L ${sx - 2} ${sy - 2} Z`} fill="#FFF3B0" />
                    ))}
                </g>
            ) : (
                <g>
                    <clipPath id="sky-window-sun">
                        <rect width={170} height={130} rx={10} />
                    </clipPath>
                    <g clipPath="url(#sky-window-sun)">
                        <circle cx={85} cy={118} r={34} fill="#FFD84D" />
                        <g stroke="#F2B200" strokeWidth={5} strokeLinecap="round">
                            {[-60, -30, 0, 30, 60].map((deg) => {
                                const a = ((deg - 90) * Math.PI) / 180
                                return <line key={deg} x1={85 + Math.cos(a) * 44} y1={118 + Math.sin(a) * 44} x2={85 + Math.cos(a) * 58} y2={118 + Math.sin(a) * 58} />
                            })}
                        </g>
                    </g>
                </g>
            )}
            <path d="M 85 0 V 130 M 0 65 H 170" stroke="#E3B77E" strokeWidth={6} />
        </g>
    )
}

/** 床：原点在床底中间的地面上，枕头在左边；被子另外画，盖在小熊身上 */
export function Bed() {
    return (
        <g>
            <rect x={-150} y={-170} width={22} height={170} rx={8} fill="#A0703F" />
            <rect x={128} y={-118} width={22} height={118} rx={8} fill="#A0703F" />
            <rect x={-140} y={-70} width={280} height={40} rx={10} fill="#C68B59" />
            <rect x={-136} y={-92} width={272} height={26} rx={10} fill="#FFFFFF" />
            <ellipse cx={-96} cy={-98} rx={34} ry={16} fill="#E3F2FD" stroke="#BBDEFB" strokeWidth={2} />
        </g>
    )
}

export function Blanket() {
    return (
        <g>
            <path d="M -66 -104 Q 40 -118 138 -100 L 138 -50 L -66 -50 Z" fill="#81C784" />
            <path d="M -66 -104 Q 40 -118 138 -100 L 138 -88 Q 40 -104 -66 -92 Z" fill="#A5D6A7" />
            <g fill="#FFFFFF" opacity={0.6}>
                <circle cx={0} cy={-78} r={5} />
                <circle cx={50} cy={-70} r={5} />
                <circle cx={100} cy={-80} r={5} />
            </g>
        </g>
    )
}

/** 桌子，原点在桌腿中间的地面上，桌面高 110 */
export function Table() {
    return (
        <g>
            <rect x={-80} y={-110} width={160} height={14} rx={5} fill="#A0703F" />
            <rect x={-68} y={-96} width={12} height={96} fill="#8B5E3C" />
            <rect x={56} y={-96} width={12} height={96} fill="#8B5E3C" />
        </g>
    )
}

/** 饼干罐，原点在罐底中间 */
export function CookieJar() {
    return (
        <g>
            <rect x={-34} y={-78} width={68} height={78} rx={14} fill="#E3F2FD" stroke="#90CAF9" strokeWidth={3} />
            <g transform="translate(-12 -22) scale(0.42)">
                <CountObject kind="cookie" />
            </g>
            <g transform="translate(13 -26) scale(0.42)">
                <CountObject kind="cookie" />
            </g>
            <g transform="translate(0 -50) scale(0.42)">
                <CountObject kind="cookie" />
            </g>
            <rect x={-38} y={-90} width={76} height={14} rx={6} fill="#F06292" />
            <circle cx={0} cy={-94} r={7} fill="#D81B60" />
        </g>
    )
}

/** 拿在手里的饼干，物品坐标里 +y 指向手臂延伸方向 */
export function HeldCookie() {
    return (
        <g transform="translate(0 14) scale(0.5)">
            <CountObject kind="cookie" />
        </g>
    )
}

const BLOCK_COLORS = ['#EB5757', '#2D9CDB', '#F2C94C']
const BLOCK_LETTERS = ['A', 'B', 'C']

function Block({ index }: { index: number }) {
    return (
        <g>
            <rect x={-24} y={-24} width={48} height={48} rx={6} fill={BLOCK_COLORS[index]} />
            <text y={12} textAnchor="middle" fontSize={32} fontWeight="bold" fill="#FFFFFF" fontFamily={FONT}>
                {BLOCK_LETTERS[index]}
            </text>
        </g>
    )
}

/** 倒在地上的三块积木相对 (0, 地面) 的位置和角度 */
const FALLEN: Array<[number, number, number]> = [
    [-46, -24, -18],
    [16, -24, 24],
    [76, -24, 70],
]

/** 积木：叠成一摞，或倒在地上；falling 时开场从叠着的样子倒下来 */
export function Blocks({ fallen, falling = false }: { fallen: boolean; falling?: boolean }) {
    if (!fallen) {
        return (
            <g>
                {[0, 1, 2].map((i) => (
                    <g key={i} transform={`translate(0 ${-24 - i * 48})`}>
                        <Block index={i} />
                    </g>
                ))}
            </g>
        )
    }
    return (
        <g>
            {FALLEN.map(([x, y, deg], i) => {
                const dx = -x
                const dy = -24 - i * 48 - y
                return (
                    <g key={i} transform={`translate(${x} ${y})`}>
                        {falling ? (
                            <SlideIn dx={dx} dy={dy} begin={0.1 + i * 0.05} dur={0.5} linear>
                                <g transform={`rotate(${deg})`}>
                                    <animateTransform attributeName="transform" type="rotate" values={`0;${deg}`} begin={`${0.1 + i * 0.05}s`} dur="0.5s" fill="freeze" />
                                    <Block index={i} />
                                </g>
                            </SlideIn>
                        ) : (
                            <g transform={`rotate(${deg})`}>
                                <Block index={i} />
                            </g>
                        )}
                    </g>
                )
            })}
        </g>
    )
}

/** 敞开的门，原点在门框底边中间 */
export function OpenDoor() {
    return (
        <g>
            <rect x={-62} y={-250} width={124} height={250} fill="#BFE6FF" />
            <rect x={-62} y={-60} width={124} height={60} fill="#8BD17C" />
            <path d="M -70 0 V -258 H 70 V 0" stroke="#9C6231" strokeWidth={12} fill="none" />
            <path d="M 62 0 L 62 -250 L 104 -232 L 104 16 Z" fill="#C8885A" />
            <circle cx={94} cy={-118} r={5} fill="#F2C94C" />
        </g>
    )
}

function Puppy({ x, scale = 1.15 }: { x: number; scale?: number }) {
    return (
        <g transform={`translate(${x} ${GROUND}) scale(${scale})`}>
            <Dog animate />
        </g>
    )
}

const HEART = 'M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z'

function Hearts({ x, y, begin }: { x: number; y: number; begin: number }) {
    return (
        <g>
            {[
                [0, 0, 0],
                [34, -24, 0.25],
                [-26, -34, 0.5],
            ].map(([dx, dy, delay]) => (
                <PopIn key={delay} x={x + dx} y={y + dy} begin={begin + delay}>
                    <path d={HEART} transform="scale(1.1)" fill="#F07AA8" />
                </PopIn>
            ))}
        </g>
    )
}

/** 一幕的对话气泡：第 i 句在 LINE_SLOTS[i] 弹出，气泡的位置和尾巴指向由各幕给出 */
function Lines({ id, spots }: { id: Expression; spots: Array<{ x: number; y: number; tip: [number, number] }> }) {
    return (
        <g>
            {DIALOGUES[id].map((line, i) => (
                <PopBubble key={i} x={spots[i].x} y={spots[i].y} text={line.en} tip={spots[i].tip} begin={LINE_SLOTS[i]} />
            ))}
        </g>
    )
}

const wave = (begin: number) => ({ values: [150, 120, 150], dur: 0.6, begin })

// ===== 各幕 =====

/** 早上：小熊在床上伸懒腰，和熊妈妈互道早上好 */
export function GoodMorningScene() {
    return (
        <Scene>
            <RoomWalls />
            <SkyWindow x={300} y={60} night={false} />
            <g transform={`translate(560 ${GROUND})`}>
                <Bed />
                <g transform="translate(-46 -60) scale(0.82)">
                    <Bear sitting eyes="happy" mouth="open" armL={150} armR={150} armLMotion={{ values: [150, 165, 150], dur: 1.2 }} armRMotion={{ values: [150, 165, 150], dur: 1.2 }} />
                </g>
                <Blanket />
            </g>
            <g transform={`translate(170 ${GROUND}) scale(0.85)`}>
                <MamaBear mouth="smile" armR={20} />
            </g>
            <Lines
                id="good-morning"
                spots={[
                    { x: 620, y: 96, tip: [530, 170] },
                    { x: 230, y: 70, tip: [180, 140] },
                ]}
            />
        </Scene>
    )
}

/** 小狗来了，先说你好，小熊挥手回答 */
export function HelloScene() {
    return (
        <Scene>
            <Living />
            <g transform={`translate(240 ${GROUND})`}>
                <Bear mouth="open" armR={150} armRMotion={wave(LINE_SLOTS[1])} />
            </g>
            <SlideIn dx={380} begin={0} dur={0.8}>
                <Puppy x={570} />
            </SlideIn>
            <Lines
                id="hello"
                spots={[
                    { x: 610, y: 110, tip: [580, 200] },
                    { x: 270, y: 70, tip: [250, 150] },
                ]}
            />
        </Scene>
    )
}

/** 小熊双手合十想要饼干，妈妈递过来一块 */
export function PleaseScene() {
    return (
        <Scene>
            <Living />
            <g transform={`translate(560 ${GROUND})`}>
                <Table />
                <g transform="translate(0 -110)">
                    <CookieJar />
                </g>
            </g>
            <g transform={`translate(680 ${GROUND}) scale(0.85)`}>
                <MamaBear
                    mouth="smile"
                    armL={70}
                    holdL={
                        <PopIn x={0} y={0} begin={LINE_SLOTS[1]}>
                            <HeldCookie />
                        </PopIn>
                    }
                />
            </g>
            <g transform={`translate(270 ${GROUND})`}>
                <Bear mouth="open" pawL={[-15, -100]} pawR={[15, -100]} elbowBulge={1.8} />
            </g>
            <Lines
                id="please"
                spots={[
                    { x: 250, y: 80, tip: [260, 150] },
                    { x: 620, y: 80, tip: [670, 150] },
                ]}
            />
        </Scene>
    )
}

/** 小熊拿到饼干，说谢谢妈妈 */
export function ThankYouScene() {
    return (
        <Scene>
            <Living />
            <g transform={`translate(600 ${GROUND}) scale(0.85)`}>
                <MamaBear mouth="smile" eyes="happy" />
            </g>
            <g transform={`translate(290 ${GROUND})`}>
                <Bear eyes="happy" mouth="open" armR={45} holdR={<HeldCookie />} />
            </g>
            <Hearts x={430} y={200} begin={1.0} />
            <Lines id="thank-you" spots={[{ x: 290, y: 80, tip: [290, 150] }]} />
        </Scene>
    )
}

/** 熊妈妈笑着说不客气，小熊在一边吃饼干 */
export function YoureWelcomeScene() {
    return (
        <Scene>
            <Living />
            <g transform={`translate(250 ${GROUND})`}>
                <Bear eyes="happy" mouth="smile" armR={-30} holdR={<HeldCookie />} />
            </g>
            <g transform={`translate(520 ${GROUND}) scale(0.9)`}>
                <MamaBear eyes="happy" mouth="open" armL={55} />
            </g>
            <Lines id="youre-welcome" spots={[{ x: 560, y: 70, tip: [530, 130] }]} />
        </Scene>
    )
}

/** 小熊碰倒了小狗的积木，赶紧说对不起 */
export function SorryScene() {
    return (
        <Scene>
            <Living />
            <g transform={`translate(470 ${GROUND})`}>
                <Blocks fallen falling />
            </g>
            <Puppy x={640} scale={1.05} />
            <g transform={`translate(280 ${GROUND})`}>
                <Bear eyes="down" mouth="o" pawL={[-15, -100]} pawR={[15, -100]} elbowBulge={1.8} />
            </g>
            <Lines id="sorry" spots={[{ x: 300, y: 80, tip: [290, 150] }]} />
        </Scene>
    )
}

/** 小狗摇着尾巴说没关系 */
export function ThatsOkScene() {
    return (
        <Scene>
            <Living />
            <g transform={`translate(440 ${GROUND})`}>
                <Blocks fallen />
            </g>
            <g transform={`translate(260 ${GROUND})`}>
                <Bear eyes="happy" mouth="smile" />
            </g>
            <g transform={`translate(620 ${GROUND}) scale(1.2)`}>
                <Bob dy={8} dur={0.6}>
                    <Dog animate />
                </Bob>
            </g>
            <Hearts x={560} y={180} begin={1.0} />
            <Lines id="thats-ok" spots={[{ x: 650, y: 100, tip: [630, 190] }]} />
        </Scene>
    )
}

/** 小狗站在门口说再见，说完走出门 */
export function GoodbyeScene() {
    return (
        <Scene>
            <Living rug={false} />
            <g transform={`translate(680 ${GROUND})`}>
                <OpenDoor />
            </g>
            <g>
                <animateTransform attributeName="transform" type="translate" values="0 0;220 0" begin="4.2s" dur="1s" fill="freeze" />
                <Puppy x={670} scale={1.0} />
            </g>
            <g transform={`translate(280 ${GROUND})`}>
                <Bear mouth="open" armR={150} armRMotion={wave(LINE_SLOTS[1])} />
            </g>
            <Lines
                id="goodbye"
                spots={[
                    { x: 590, y: 120, tip: [660, 250] },
                    { x: 220, y: 56, tip: [270, 150] },
                ]}
            />
        </Scene>
    )
}

/** 晚上：小熊躺在床上，和熊妈妈互道晚安，然后睡着了 */
export function GoodNightScene() {
    return (
        <Scene>
            <RoomWalls />
            <rect width={800} height={450} fill="#1A2340" opacity={0.35} />
            <SkyWindow x={300} y={60} night />
            <g transform={`translate(560 ${GROUND})`}>
                <Bed />
                <g transform="translate(-92 0) scale(0.64) rotate(-12)">
                    <Bear headOnly eyes="happy" mouth="smile" />
                </g>
                <Blanket />
            </g>
            <g transform={`translate(190 ${GROUND}) scale(0.85)`}>
                <MamaBear eyes="happy" mouth="smile" />
            </g>
            <Lines
                id="good-night"
                spots={[
                    { x: 600, y: 140, tip: [470, 230] },
                    { x: 260, y: 90, tip: [200, 150] },
                ]}
            />
            {[0, 0.5, 1].map((delay, i) => (
                <text key={delay} x={470 + i * 26} y={220 - i * 26} fontSize={26 + i * 8} fontWeight="bold" fill="#FFFFFF" fontFamily={FONT} opacity={0}>
                    z
                    <animate attributeName="opacity" values="0;1;0" dur="2s" begin={`${4 + delay}s`} repeatCount="indefinite" />
                </text>
            ))}
        </Scene>
    )
}
