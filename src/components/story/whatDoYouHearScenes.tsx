import React from 'react'
import Bear from './Bear'
import { FarmYard } from './bingoScenes'
import { Cat, Dog } from './Pets'
import { Duck, Pig, Rooster } from './FarmAnimals'
import { Elephant } from './ZooAnimals'
import { ANIMAL_INFO, Animal, SLOTS } from './hearThings'
import { Bob, PopIn, Scene, Sparkle } from './sceneKit'
import { Bubble, PopBubble } from './socialScenes'

/**
 * 儿歌 "What Do You Hear?" 的 6 幕动画，一幕一种动物：
 * 老师问 "Listen, listen. What do you hear?"，小熊把手放在耳朵边听；
 * 灌木丛后面传来叫声，灌木丛跟着抖，声波飘向小熊；
 * 小熊答 "I hear a dog!" 时灌木丛向两边分开，动物露出来，再叫一声。
 * Bush 和 HiddenCall 也用来画"听一听""说一说"的看图（tools/hear-cards.tsx）。
 */

const FONT = 'Nunito, Arial, sans-serif'

const BEAR_X = 150
const GROUND = 405
const BUSH_X = 545

const ANIMAL_ART: Record<Animal, React.FC<{ animate?: boolean }>> = {
    dog: Dog,
    cat: Cat,
    duck: Duck,
    rooster: Rooster,
    pig: Pig,
    elephant: Elephant,
}

/** 动物在灌木丛后的缩放和水平偏移（让身体居中），head 是叫声气泡尾巴指向的位置（未缩放） */
const STAGE: Record<Animal, { scale: number; dx: number; head: [number, number] }> = {
    dog: { scale: 1.15, dx: -10, head: [20, -130] },
    cat: { scale: 1.1, dx: -10, head: [20, -140] },
    duck: { scale: 1.8, dx: 0, head: [-30, -70] },
    rooster: { scale: 1.3, dx: -20, head: [-36, -118] },
    pig: { scale: 1.35, dx: 0, head: [-56, -80] },
    elephant: { scale: 1.05, dx: -2, head: [-60, -150] },
}

function Before({ at, children }: { at: number; children: React.ReactNode }) {
    return (
        <g>
            <set attributeName="opacity" to="0" begin={`${at}s`} fill="freeze" />
            {children}
        </g>
    )
}

function After({ at, children }: { at: number; children: React.ReactNode }) {
    return (
        <g opacity={0}>
            <set attributeName="opacity" to="1" begin={`${at}s`} fill="freeze" />
            {children}
        </g>
    )
}

/** 每半边灌木的叶团 (x, y, r)，原点在整丛灌木底部中间；右半边是左半边的镜像 */
const LEAVES: Array<[number, number, number]> = [
    [-98, -54, 58],
    [-64, -126, 60],
    [-28, -66, 66],
    [-12, -164, 54],
]

const BERRIES: Array<[number, number]> = [
    [-100, -96],
    [-52, -170],
    [-40, -40],
]

/** 半边灌木：左半边 side = -1，右半边 side = 1 */
function BushHalf({ side }: { side: -1 | 1 }) {
    return (
        <g transform={`scale(${-side} 1)`}>
            {LEAVES.map(([x, y, r]) => (
                <circle key={`o${x}`} cx={x} cy={y} r={r + 4} fill="#4A9440" />
            ))}
            <rect x={-150} y={-44} width={152} height={44} fill="#4A9440" />
            {LEAVES.map(([x, y, r]) => (
                <circle key={`f${x}`} cx={x} cy={y} r={r} fill="#62B455" />
            ))}
            <rect x={-146} y={-40} width={150} height={40} fill="#62B455" />
            {LEAVES.map(([x, y, r]) => (
                <ellipse key={`h${x}`} cx={x - r * 0.25} cy={y - r * 0.35} rx={r * 0.45} ry={r * 0.3} fill="#7CC66A" />
            ))}
            {BERRIES.map(([x, y]) => (
                <circle key={`b${x}`} cx={x} cy={y} r={7} fill="#F06292" />
            ))}
        </g>
    )
}

/** 整丛灌木，原点在底部中间，宽约 310、高约 220；open 给定时从这个时刻起向两边分开 */
export function Bush({ open, shake }: { open?: number; shake?: { begin: number; dur: number } }) {
    const half = (side: -1 | 1) => (
        <g>
            {open !== undefined && (
                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`0 0;${side * 165} 0`}
                    begin={`${open}s`}
                    dur="0.6s"
                    fill="freeze"
                    calcMode="spline"
                    keySplines="0.3 0 0.2 1"
                />
            )}
            <BushHalf side={side} />
        </g>
    )
    return (
        <g>
            {shake && (
                <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values="-2 0 0;2 0 0;-2 0 0"
                    begin={`${shake.begin}s`}
                    dur="0.25s"
                    repeatCount={Math.round(shake.dur / 0.25)}
                />
            )}
            {half(-1)}
            {half(1)}
        </g>
    )
}

/** 一道弧形声波，弧的凸面朝向 dir（-1 朝左，1 朝右）；at 给定时从这个时刻起一圈圈往外飘 */
function Waves({ x, y, dir, at, repeat = 2 }: { x: number; y: number; dir: -1 | 1; at?: number; repeat?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
            {[0, 1, 2].map((i) => (
                <path
                    key={i}
                    d={`M ${i * 18} -${22 + i * 10} Q ${i * 18 + 16 + i * 4} 0 ${i * 18} ${22 + i * 10}`}
                    stroke="#4FA3E0"
                    strokeWidth={6}
                    strokeLinecap="round"
                    fill="none"
                    opacity={at === undefined ? 1 : 0}
                >
                    {at !== undefined && (
                        <animate attributeName="opacity" values="0;1;0" dur="0.9s" begin={`${at + i * 0.2}s`} repeatCount={repeat} />
                    )}
                </path>
            ))}
        </g>
    )
}

/**
 * 看不见是谁、只听见叫声的样子：灌木丛两边冒声波，上面是叫声气泡。原点同 Bush。
 * 用在"听一听""说一说"的看图和翻牌的另一面。
 */
export function HiddenCall({ animal }: { animal: Animal }) {
    return (
        <g>
            <Bush />
            <Waves x={-172} y={-110} dir={-1} />
            <Waves x={172} y={-110} dir={1} />
            <Bubble x={0} y={-262} text={ANIMAL_INFO[animal].call} tip={[0, -206]} size={30} />
        </g>
    )
}

/** 小熊：先把手放在耳朵边听，听到叫声时头上冒问号，答出来时指着动物欢呼 */
function Listener() {
    return (
        <g>
            <g transform={`translate(${BEAR_X} 400) scale(0.9)`}>
                <Before at={SLOTS.answer}>
                    <Bear eyes="open" mouth="o" pawR={[64, -200]} />
                </Before>
                <After at={SLOTS.answer}>
                    <Bear eyes="happy" mouth="big" armR={85} armL={150} armLMotion={{ values: [150, 125, 150], dur: 0.5 }} />
                </After>
            </g>
            <Before at={SLOTS.answer}>
                {[0, 0.4].map((delay, i) => (
                    <PopIn key={delay} x={BEAR_X - 40 - i * 34} y={150 - i * 28} begin={SLOTS.call + 0.6 + delay}>
                        <text x={0} y={16} textAnchor="middle" fontSize={44 + i * 8} fontWeight="bold" fill="#9B6BD6" fontFamily={FONT}>
                            ?
                        </text>
                    </PopIn>
                ))}
            </Before>
            <PopIn x={BEAR_X - 50} y={140} begin={SLOTS.answer}>
                <text x={0} y={18} textAnchor="middle" fontSize={56} fontWeight="bold" fill="#EB5757" fontFamily={FONT}>
                    !
                </text>
            </PopIn>
        </g>
    )
}

function HearScene({ animal }: { animal: Animal }) {
    const { scale, dx, head } = STAGE[animal]
    const Art = ANIMAL_ART[animal]
    const { call } = ANIMAL_INFO[animal]
    const tip: [number, number] = [BUSH_X + dx + head[0] * scale, GROUND + head[1] * scale]
    // 与 socialScenes 的 Bubble 算法一致，长叫声的气泡不超出画面右边
    const bubbleWidth = Math.max(110, call.length * 32 * 0.56 + 40)
    return (
        <Scene>
            <FarmYard />
            <g transform={`translate(${BUSH_X + dx} ${GROUND})`}>
                <Bob dy={8} dur={0.5} begin={SLOTS.again} repeat={3}>
                    <g transform={`scale(${scale})`}>
                        <Art animate />
                    </g>
                </Bob>
            </g>
            <g transform={`translate(${BUSH_X} ${GROUND + 4})`}>
                <Bush open={SLOTS.answer} shake={{ begin: SLOTS.call, dur: 1.75 }} />
            </g>
            <Before at={SLOTS.answer}>
                <Waves x={BUSH_X - 175} y={260} dir={-1} at={SLOTS.call} />
                <Waves x={BEAR_X + 110} y={214} dir={-1} at={SLOTS.call + 0.4} />
                <PopBubble x={BUSH_X + 40} y={95} text={call} tip={[BUSH_X + 10, 180]} size={32} begin={SLOTS.call} />
            </Before>
            <Sparkle x={tip[0] - 60} y={tip[1] - 10} begin={SLOTS.answer} color="#FFD84D" />
            <Sparkle x={tip[0] + 70} y={tip[1] + 20} size={0.8} begin={SLOTS.answer + 0.4} color="#FFD84D" />
            <PopBubble x={Math.min(790 - bubbleWidth / 2, tip[0] + 110)} y={Math.max(70, tip[1] - 70)} text={call} tip={tip} size={32} begin={SLOTS.again} />
            <Listener />
        </Scene>
    )
}

export const DogScene = () => <HearScene animal="dog" />
export const CatScene = () => <HearScene animal="cat" />
export const DuckScene = () => <HearScene animal="duck" />
export const RoosterScene = () => <HearScene animal="rooster" />
export const PigScene = () => <HearScene animal="pig" />
export const ElephantScene = () => <HearScene animal="elephant" />
