import React from 'react'
import { Aunt, Baby, Brother, Dad, Grandma, Grandpa, Me, Mom, PersonProps, Sister, Uncle } from './Family'
import { FamilyPerson, PHOTO_LAYOUT } from './familyLayout'
import { Bob, Living, PopIn, Scene, SlideIn, Sparkle } from './sceneKit'

/**
 * 故事书 "My Family" 的 10 幕动画：小主人公站在左边指着右边，每幕一位家人登场，
 * 配上他的小动作；最后一幕全家站在一起拍全家福，冒出爱心，对应 "I love my family!"。
 */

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
    me: Me,
}

const GROUND = 400
const MEMBER_X = 545
const ADULT_SCALE = 0.92
const KID_SCALE = 1.1

const HEART = 'M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z'

function Hearts({ x, y, begin }: { x: number; y: number; begin: number }) {
    return (
        <g>
            {[
                [0, 0, 1, 0],
                [44, -30, 0.75, 0.25],
                [-30, -40, 0.6, 0.5],
            ].map(([dx, dy, size, delay]) => (
                <PopIn key={delay} x={x + dx} y={y + dy} begin={begin + delay}>
                    <path d={HEART} transform={`scale(${size * 1.3})`} fill="#F07AA8" />
                </PopIn>
            ))}
        </g>
    )
}

/** 讲故事的小主人公，站在左边指着登场的家人 */
function Narrator() {
    return (
        <g transform={`translate(190 ${GROUND}) scale(${KID_SCALE})`}>
            <Me mouth="open" armR={70} />
        </g>
    )
}

const wave = (begin = 0.9) => ({ values: [150, 118, 150], dur: 0.6, begin })

/** 全家合影，人物位置见 PHOTO_LAYOUT；popIn 时一个接一个弹出来 */
export function FamilyGroup({ popIn = false }: { popIn?: boolean }) {
    return (
        <g>
            {PHOTO_LAYOUT.map(({ who, x, y, scale }, i) => {
                const Person = FIGURES[who]
                const figure = (
                    <g transform={`scale(${scale})`}>
                        <Person />
                    </g>
                )
                return popIn ? (
                    <PopIn key={who} x={x} y={y} begin={0.2 + i * 0.15}>
                        {figure}
                    </PopIn>
                ) : (
                    <g key={who} transform={`translate(${x} ${y})`}>
                        {figure}
                    </g>
                )
            })}
        </g>
    )
}

// ===== 各幕 =====

/** dad：爸爸走进来，举手打招呼 */
export function DadScene() {
    return (
        <Scene>
            <Living />
            <Narrator />
            <g transform={`translate(${MEMBER_X} ${GROUND}) scale(${ADULT_SCALE})`}>
                <SlideIn dx={420} begin={0.1} dur={1.0}>
                    <Dad mouth="open" armR={150} armRMotion={wave(1.1)} />
                </SlideIn>
            </g>
            <Hearts x={430} y={160} begin={1.4} />
        </Scene>
    )
}

/** mom：妈妈出现，挥手，身边冒出爱心 */
export function MomScene() {
    return (
        <Scene>
            <Living />
            <Narrator />
            <PopIn x={MEMBER_X} y={GROUND} begin={0.2}>
                <g transform={`scale(${ADULT_SCALE})`}>
                    <Mom mouth="open" armR={150} armRMotion={wave()} />
                </g>
            </PopIn>
            <Hearts x={430} y={160} begin={0.9} />
        </Scene>
    )
}

/** brother：哥哥在拍篮球 */
export function BrotherScene() {
    return (
        <Scene>
            <Living />
            <Narrator />
            <g transform={`translate(${MEMBER_X} ${GROUND}) scale(${KID_SCALE * 1.06})`}>
                <SlideIn dx={380} begin={0.1} dur={0.8}>
                    <Brother mouth="open" armR={34} armRMotion={{ values: [34, 14, 34], dur: 0.6 }} />
                    <g transform="translate(66 -22)">
                        <Bob dy={58} dur={0.6} bounce>
                            <circle r={20} fill="#F28C28" />
                            <path d="M -20 0 H 20 M 0 -20 V 20 M -14 -14 Q 0 0 -14 14 M 14 -14 Q 0 0 14 14" stroke="#9C4A12" strokeWidth={2} fill="none" />
                        </Bob>
                    </g>
                </SlideIn>
            </g>
        </Scene>
    )
}

/** sister：姐姐开心地蹦蹦跳跳 */
export function SisterScene() {
    return (
        <Scene>
            <Living />
            <Narrator />
            <PopIn x={MEMBER_X} y={GROUND} begin={0.2}>
                <g transform={`scale(${KID_SCALE})`}>
                    <Bob dy={16} dur={0.5} begin={0.7} bounce>
                        <Sister mouth="open" armL={140} armR={140} />
                    </Bob>
                </g>
            </PopIn>
            <Sparkle x={470} y={170} size={1.2} color="#FFD84D" />
            <Sparkle x={640} y={190} begin={0.6} color="#FFD84D" />
        </Scene>
    )
}

/** baby：小妹妹坐在地毯上摇拨浪鼓 */
export function BabyScene() {
    const rattle = (
        <g>
            <rect x={-3} y={0} width={6} height={20} rx={3} fill="#F2994A" />
            <circle cx={0} cy={30} r={12} fill="#FFD54F" />
            <circle cx={-4} cy={27} r={2.5} fill="#EB5757" />
            <circle cx={5} cy={33} r={2.5} fill="#2D9CDB" />
        </g>
    )
    return (
        <Scene>
            <Living />
            <Narrator />
            <PopIn x={MEMBER_X} y={GROUND - 4} begin={0.2}>
                <g transform="scale(1.35)">
                    <Baby armR={120} armRMotion={{ values: [120, 150, 120], dur: 0.35 }} holdR={rattle} />
                </g>
            </PopIn>
            {[0, 0.6, 1.2].map((begin, i) => (
                <text key={begin} x={630 + i * 26} y={200} fontSize={34} fill="#9B6BD6" opacity={0}>
                    ♪
                    <animate attributeName="opacity" values="0;1;0" dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" />
                    <animateTransform attributeName="transform" type="translate" values="0 0;10 -50" dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" />
                </text>
            ))}
        </Scene>
    )
}

/** grandpa：爷爷拄着拐杖慢慢走进来，另一只手挥手 */
export function GrandpaScene() {
    return (
        <Scene>
            <Living />
            <Narrator />
            <g transform={`translate(${MEMBER_X} ${GROUND}) scale(${ADULT_SCALE})`}>
                <SlideIn dx={360} begin={0.1} dur={2.0} linear>
                    <Bob dy={5} dur={0.5} repeat={4}>
                        <Grandpa mouth="open" armL={140} armLMotion={{ values: [140, 112, 140], dur: 0.7 }} />
                    </Bob>
                </SlideIn>
            </g>
            <Hearts x={430} y={160} begin={2.2} />
        </Scene>
    )
}

/** grandma：奶奶笑眯眯地挥手 */
export function GrandmaScene() {
    return (
        <Scene>
            <Living />
            <Narrator />
            <PopIn x={MEMBER_X} y={GROUND} begin={0.2}>
                <g transform={`scale(${ADULT_SCALE})`}>
                    <Grandma mouth="open" armR={150} armRMotion={wave()} />
                </g>
            </PopIn>
            <Hearts x={430} y={160} begin={0.9} />
        </Scene>
    )
}

/** uncle：叔叔走进来，两只手都在挥 */
export function UncleScene() {
    return (
        <Scene>
            <Living />
            <Narrator />
            <g transform={`translate(${MEMBER_X} ${GROUND}) scale(${ADULT_SCALE})`}>
                <SlideIn dx={420} begin={0.1} dur={1.0}>
                    <Uncle mouth="open" armL={150} armR={150} armLMotion={wave(1.1)} armRMotion={wave(1.4)} />
                </SlideIn>
            </g>
            <Sparkle x={440} y={140} begin={1.2} color="#FFD84D" />
            <Sparkle x={660} y={130} begin={1.5} size={1.2} color="#FFD84D" />
        </Scene>
    )
}

/** aunt：阿姨拎着包来了，还带来一份礼物 */
export function AuntScene() {
    return (
        <Scene>
            <Living />
            <Narrator />
            <PopIn x={MEMBER_X} y={GROUND} begin={0.2}>
                <g transform={`scale(${ADULT_SCALE})`}>
                    <Aunt mouth="open" armR={150} armRMotion={wave()} />
                </g>
            </PopIn>
            <PopIn x={392} y={GROUND - 26} begin={1.2}>
                <rect x={-30} y={-26} width={60} height={52} rx={6} fill="#5DADE2" />
                <rect x={-34} y={-34} width={68} height={14} rx={4} fill="#85C1E9" />
                <rect x={-6} y={-34} width={12} height={60} fill="#F06292" />
                <ellipse cx={-12} cy={-40} rx={12} ry={7} fill="#F06292" />
                <ellipse cx={12} cy={-40} rx={12} ry={7} fill="#F06292" />
            </PopIn>
            <Sparkle x={392} y={300} begin={1.6} color="#FFD84D" />
        </Scene>
    )
}

/** family：全家一个接一个站到一起拍全家福，满屏爱心 */
export function FamilyScene() {
    return (
        <Scene>
            <Living rug={false} />
            <FamilyGroup popIn />
            {[
                [400, 44, 1.9],
                [275, 54, 2.2],
                [525, 54, 2.4],
                [155, 50, 2.6],
                [645, 50, 2.8],
            ].map(([x, y, begin]) => (
                <g key={begin} transform={`translate(${x} ${y})`}>
                    <Bob dy={8} dur={1.2} begin={begin}>
                        <PopIn x={0} y={0} begin={begin}>
                            <path d={HEART} transform="scale(1.6)" fill="#F07AA8" />
                        </PopIn>
                    </Bob>
                </g>
            ))}
        </Scene>
    )
}
