import React from 'react'
import Bear from './Bear'
import { Bob, PopIn, Scene, Sparkle, SpeechBubble, Sway } from './sceneKit'
import { BirchTree, Butterfly, Cloud, Label, LittleFlower, MapleLeaf, Outdoor, Snowfall, Snowflake, Snowman, SnowyHouse, SunFace, Tree, Tulip } from './seasonsArt'
import { CHORUS_AT, CHORUS_ORDER, FEATURE_AT, LEAF_COLORS, Season } from './seasonsThings'

/**
 * 儿歌 The Seasons Song 的 6 幕动画：副歌、春夏秋冬各一段、结尾。
 * 季节那四段先唱 "In the spring I love the flowers."，FEATURE_AT 起唱季节特点，
 * 动画跟着第二句演：春天花开，夏天太阳变大、小熊热得扇扇子，秋天树叶变黄再飘落，冬天下起大雪、小熊冻得发抖。
 * 下面各幕里 FEATURE_AT 之后的偏移对齐第二句里关键词的读音（bloom、hot、yellow / down、snows），换了配音要重新量。
 * 布景和道具在 seasonsArt.tsx。
 */

const FONT = 'Nunito, Arial, sans-serif'

/** at 秒时把 before 换成 after，用于小熊换动作 */
function Switch({ at, before, after }: { at: number; before: React.ReactNode; after: React.ReactNode }) {
    return (
        <g>
            <g>
                <set attributeName="opacity" to="0" begin={`${at}s`} fill="freeze" />
                {before}
            </g>
            <g opacity={0}>
                <set attributeName="opacity" to="1" begin={`${at}s`} fill="freeze" />
                {after}
            </g>
        </g>
    )
}

// ===== 副歌 =====

const BADGE: Record<Season, { bg: string; ring: string }> = {
    winter: { bg: '#DCEEFB', ring: '#4F98CF' },
    spring: { bg: '#FCE4EE', ring: '#E0609A' },
    summer: { bg: '#FFF3C4', ring: '#E39B1B' },
    fall: { bg: '#FBE1C6', ring: '#D0682A' },
}

/** 圆形的季节徽章，下面写着季节名 */
function SeasonBadge({ season }: { season: Season }) {
    const { bg, ring } = BADGE[season]
    return (
        <g>
            <circle r={66} fill={bg} stroke={ring} strokeWidth={6} />
            {season === 'winter' && <Snowflake color="#5AA9E6" size={3.2} />}
            {season === 'spring' && (
                <g transform="translate(0 48)">
                    <Tulip color="#F07AA8" />
                </g>
            )}
            {season === 'summer' && <SunFace r={28} />}
            {season === 'fall' && (
                <g transform="translate(0 -6)">
                    <MapleLeaf color="#F29A3A" size={2.4} />
                </g>
            )}
            <text y={104} textAnchor="middle" fontSize={32} fontWeight="bold" fill={ring} fontFamily={FONT}>
                {season}
            </text>
        </g>
    )
}

const BADGE_X = [130, 310, 490, 670]

/** 四个季节随着歌词一个个弹出来，唱第二遍时轮流跳一下 */
function Badges({ bounce }: { bounce: boolean }) {
    return (
        <g>
            {CHORUS_ORDER.map((season, i) => (
                <PopIn key={season} x={BADGE_X[i]} y={130} begin={CHORUS_AT[i]}>
                    {bounce ? (
                        <Bob dy={18} dur={0.5} begin={CHORUS_AT[i + 4]} repeat={1}>
                            <SeasonBadge season={season} />
                        </Bob>
                    ) : (
                        <SeasonBadge season={season} />
                    )}
                </PopIn>
            ))}
        </g>
    )
}

function Meadow() {
    return (
        <g>
            <rect width={800} height={450} fill="#E3F2FD" />
            <path d="M0 338 Q400 318 800 338 V450 H0 Z" fill="#A5D88A" />
            <path d="M0 338 Q400 318 800 338" stroke="#8CC670" strokeWidth={3} fill="none" />
        </g>
    )
}

/** 副歌：冬、春、夏、秋四个徽章随着歌词弹出来，小熊挥手 */
export function ChorusScene() {
    return (
        <Scene>
            <Meadow />
            <Badges bounce />
            <g transform="translate(400 440) scale(0.78)">
                <Sway deg={3} dur={1.6}>
                    <Bear
                        eyes="happy"
                        mouth="open"
                        armLMotion={{ values: [150, 110, 150], dur: 1 }}
                        armRMotion={{ values: [110, 150, 110], dur: 1 }}
                    />
                </Sway>
            </g>
        </Scene>
    )
}

/** 结尾：四季再唱一遍，小熊跳起来说 "I love them all!" */
export function EndScene() {
    const loveAt = CHORUS_AT[4]
    return (
        <Scene>
            <Meadow />
            <Badges bounce={false} />
            <g transform="translate(400 440) scale(0.78)">
                <Bob dy={26} dur={0.7} bounce>
                    <Bear eyes="happy" mouth="big" armL={140} armR={140} armLMotion={{ values: [140, 160, 140], dur: 0.7 }} armRMotion={{ values: [140, 160, 140], dur: 0.7 }} />
                </Bob>
            </g>
            <PopIn x={0} y={0} begin={loveAt}>
                <SpeechBubble x={600} y={300} text="I love them all!" color="#E0609A" size={26} />
            </PopIn>
            {[
                [190, 300, 0],
                [250, 380, 0.4],
                [560, 390, 0.8],
            ].map(([x, y, delay]) => (
                <Sparkle key={x} x={x} y={y} begin={loveAt + delay} color="#FFC94A" />
            ))}
        </Scene>
    )
}

// ===== 春天 =====

/** 花芽：stem 先长高，begin 秒起花苞张开成郁金香 */
function Bloom({ x, y, color, begin }: { x: number; y: number; color: string; begin: number }) {
    const grow = { begin: `${begin}s`, dur: '0.6s', fill: 'freeze' as const }
    return (
        <g transform={`translate(${x} ${y}) scale(1.3)`}>
            <g transform="scale(1 0.4)">
                <animateTransform attributeName="transform" type="scale" values="1 0.4;1 1" {...grow} />
                <path d="M0 0 V-60" stroke="#4E9F45" strokeWidth={5} strokeLinecap="round" />
                <path d="M0 -14 Q-22 -26 -24 -50 Q-6 -38 0 -22 Z" fill="#5DB55A" />
            </g>
            {/* 花头跟着花茎一起升高：花茎缩到 0.4 时顶端在 -24，长满后在 -60 */}
            <g transform="translate(0 36)">
                <animateTransform attributeName="transform" type="translate" values="0 36;0 0" {...grow} />
                <ellipse cx={0} cy={-68} rx={8} ry={12} fill="#7CC36E">
                    <set attributeName="opacity" to="0" begin={`${begin + 0.6}s`} fill="freeze" />
                </ellipse>
                <PopIn x={0} y={-76} begin={begin + 0.6}>
                    <g transform="translate(0 76)">
                        <Tulip color={color} />
                    </g>
                </PopIn>
            </g>
        </g>
    )
}

const GROUND_FLOWERS: Array<[number, number, string]> = [
    [80, 390, '#FFFFFF'],
    [200, 425, '#F7C948'],
    [380, 430, '#FF8FB3'],
]

const BLOOMS: Array<[number, number, string]> = [
    [470, 402, '#F07AA8'],
    [530, 386, '#EB5757'],
    [590, 404, '#B98AE0'],
    [650, 388, '#F7C948'],
    [710, 404, '#F07AA8'],
]

/** spring：小熊拿着一朵花闻，唱到 "the flowers bloom" 时一排花芽长高开花 */
export function SpringScene() {
    const bloomAt = FEATURE_AT + 1
    return (
        <Scene>
            <Outdoor season="spring" />
            <Cloud x={330} y={70} />
            <Cloud x={580} y={110} size={0.75} drift={-24} dur={9} />
            <Tree x={110} leaf="#FFCFE0" spots={['#FF8FB3', '#FFFFFF', '#FFB0CB']} />
            {GROUND_FLOWERS.map(([x, y, color]) => (
                <LittleFlower key={x} x={x} y={y} color={color} />
            ))}
            {BLOOMS.map(([x, y, color], i) => (
                <Bloom key={x} x={x} y={y} color={color} begin={bloomAt + i * 0.2} />
            ))}
            <g transform="translate(270 395) scale(0.92)">
                <Sway deg={3} dur={2}>
                    <Bear
                        eyes="happy"
                        mouth="open"
                        armL={20}
                        armR={120}
                        holdR={
                            // 抵消手臂的旋转，让花保持竖直
                            <g transform="rotate(120) scale(1.1)">
                                <Tulip color="#F07AA8" />
                            </g>
                        }
                    />
                </Sway>
            </g>
            {[0, 0.8, 1.6].map((delay, i) => (
                <path key={delay} d="M0 6 C-13 -3 -9 -15 0 -9 C9 -15 13 -3 0 6 Z" fill="#F07AA8" opacity={0}>
                    <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${delay + 0.6}s`} repeatCount="indefinite" />
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values={`${330 + i * 22} 200;${350 + i * 30} 110`}
                        dur="2.4s"
                        begin={`${delay + 0.6}s`}
                        repeatCount="indefinite"
                    />
                </path>
            ))}
            <Butterfly path="M470 230 Q560 170 650 240 Q700 280 600 290 Q520 290 470 230 Z" dur={5} color="#56CCF2" begin={bloomAt + 1} />
        </Scene>
    )
}

// ===== 夏天 =====

function HandFan() {
    return (
        <g>
            <rect x={-3} y={-24} width={6} height={28} rx={3} fill="#8B5A2B" />
            <path d="M0 -20 L-30 -56 A40 40 0 0 1 30 -56 Z" fill="#FF8FB3" stroke="#E0607E" strokeWidth={3} strokeLinejoin="round" />
            <path d="M0 -20 L-15 -64 M0 -20 L0 -66 M0 -20 L15 -64" stroke="#E0607E" strokeWidth={2.5} />
        </g>
    )
}

/** summer：小熊朝太阳挥手，唱到 "it's hot" 时太阳变大、冒出热气，小熊满头大汗地扇扇子 */
export function SummerScene() {
    const hotAt = FEATURE_AT + 1.2
    return (
        <Scene>
            <Outdoor season="summer" />
            <Cloud x={330} y={80} size={0.8} />
            <Tree x={120} y={350} size={0.9} leaf="#5FB45A" spots={['#4A9A47', '#7CCB6E']} />
            <Tree x={720} y={352} size={0.75} leaf="#5FB45A" spots={['#4A9A47', '#7CCB6E']} />
            <PopIn x={590} y={110} begin={0.3}>
                <g>
                    <animateTransform attributeName="transform" type="scale" values="1;1.35;1.2" keyTimes="0;0.6;1" begin={`${hotAt}s`} dur="0.6s" fill="freeze" />
                    <SunFace r={46} />
                </g>
            </PopIn>
            {[250, 470, 560].map((x, i) => (
                <path key={x} d={`M${x} 330 q8 -10 0 -20 q-8 -10 0 -20 q8 -10 0 -20`} stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0}>
                    <animate attributeName="opacity" values="0;0.9;0" dur="1.6s" begin={`${hotAt + i * 0.5}s`} repeatCount="indefinite" />
                    <animateTransform attributeName="transform" type="translate" values="0 0;0 -50" dur="1.6s" begin={`${hotAt + i * 0.5}s`} repeatCount="indefinite" />
                </path>
            ))}
            <g transform="translate(370 395) scale(0.95)">
                <Switch
                    at={hotAt}
                    before={<Bear eyes="happy" mouth="open" armL={20} armR={140} armRMotion={{ values: [140, 165, 140], dur: 0.6 }} />}
                    after={
                        <g>
                            <Bear
                                mouth="open"
                                armL={20}
                                armR={120}
                                armRMotion={{ values: [105, 135, 105], dur: 0.35 }}
                                holdR={
                                    <g transform="rotate(120) scale(1.3)">
                                        <HandFan />
                                    </g>
                                }
                            />
                            {[
                                [-58, -200, 0],
                                [60, -214, 0.5],
                                [-52, -150, 1],
                            ].map(([dx, dy, delay]) => (
                                <path key={delay} d={`M${dx} ${dy} q6 10 0 14 q-6 -4 0 -14 Z`} fill="#7CC7F2" opacity={0}>
                                    <animate attributeName="opacity" values="0;1;0" dur="1.5s" begin={`${hotAt + delay}s`} repeatCount="indefinite" />
                                    <animateTransform attributeName="transform" type="translate" values="0 0;0 26" dur="1.5s" begin={`${hotAt + delay}s`} repeatCount="indefinite" />
                                </path>
                            ))}
                        </g>
                    }
                />
            </g>
            <PopIn x={220} y={170} begin={hotAt + 0.2}>
                <Label text="Hot!" color="#E4572E" />
            </PopIn>
        </Scene>
    )
}

// ===== 秋天 =====

/** 一片叶子从树冠上 (x, y) 处飘落到地面 ground，落地后消失，再从树上落下一片 */
function DropLeaf({ x, y, ground, begin, dur, color, sway }: { x: number; y: number; ground: number; begin: number; dur: number; color: string; sway: number }) {
    const fall = ground - y
    const timing = { begin: `${begin}s`, dur: `${dur}s`, repeatCount: 'indefinite' }
    return (
        <g transform={`translate(${x} ${y})`}>
            <g opacity={0}>
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.85;1" {...timing} />
                <animateTransform attributeName="transform" type="translate" values={`0 0;${sway} ${fall / 3};${-sway} ${(fall * 2) / 3};${sway / 2} ${fall}`} {...timing} />
                <g>
                    <animateTransform attributeName="transform" type="rotate" values="0;260" {...timing} />
                    <MapleLeaf color={color} size={1.2} />
                </g>
            </g>
        </g>
    )
}

/** 叶子在大树树冠上的出发点，树根在 (560, 348)，放大 1.15 倍 */
const CROWN: Array<[number, number]> = [
    [500, 200],
    [610, 190],
    [540, 140],
    [590, 230],
    [520, 240],
    [640, 230],
    [565, 110],
]

/** 落叶堆，在 GROUND 上一片片变多 */
const PILE: Array<[number, number, number]> = [
    [470, 420, 20],
    [520, 432, 110],
    [600, 426, 200],
    [650, 418, 60],
    [560, 410, 300],
    [690, 432, 160],
    [430, 434, 240],
]

/** fall：小熊拿着一片红叶，唱到 "turn yellow" 时绿树变黄，唱到 "fall down" 时叶子一片片飘下来 */
export function FallScene() {
    const yellowAt = FEATURE_AT + 1.5
    const dropAt = FEATURE_AT + 2.6
    const green = { leaf: '#6DBE57', spots: ['#4A9A47', '#8FD16E'] }
    return (
        <Scene>
            <Outdoor season="fall" />
            <Cloud x={330} y={76} size={0.9} />
            <Tree x={560} y={348} size={1.15} {...green} turn={{ to: '#F7C948', toSpots: LEAF_COLORS, begin: yellowAt, dur: 1 }} />
            <Tree x={730} y={346} size={0.7} {...green} turn={{ to: '#F29A3A', toSpots: ['#F7C948', '#E4572E'], begin: yellowAt + 0.3, dur: 1 }} />
            {PILE.map(([x, y, rotate], i) => (
                <PopIn key={x} x={x} y={y} begin={dropAt + 1.2 + i * 0.45}>
                    <g transform={`rotate(${rotate})`}>
                        <MapleLeaf color={LEAF_COLORS[i % LEAF_COLORS.length]} size={1.2} />
                    </g>
                </PopIn>
            ))}
            {CROWN.map(([x, y], i) => (
                <DropLeaf key={x} x={x} y={y} ground={425} begin={dropAt + i * 0.45} dur={3 + (i % 3) * 0.5} color={LEAF_COLORS[i % LEAF_COLORS.length]} sway={18 + (i % 2) * 10} />
            ))}
            <g transform="translate(250 395) scale(0.92)">
                <Switch
                    at={dropAt}
                    before={
                        <Sway deg={3} dur={2}>
                            <Bear
                                eyes="happy"
                                mouth="open"
                                armL={20}
                                armR={120}
                                holdR={
                                    <g transform="rotate(120) translate(0 -24)">
                                        <MapleLeaf color="#E4572E" size={1.8} />
                                    </g>
                                }
                            />
                        </Sway>
                    }
                    after={
                        <Bear mouth="o" armL={120} armR={120} armLMotion={{ values: [120, 140, 120], dur: 1.2 }} armRMotion={{ values: [140, 120, 140], dur: 1.2 }} />
                    }
                />
            </g>
        </Scene>
    )
}

// ===== 冬天 =====

/** winter：小熊张开手接雪，唱到 "it snows" 时雪越下越大，雪人冒出来，小熊冻得抱着身子发抖 */
export function WinterScene() {
    const snowAt = FEATURE_AT + 1.2
    return (
        <Scene>
            <Outdoor season="winter" />
            <BirchTree x={100} size={0.95} />
            <SnowyHouse x={660} y={330} />
            <PopIn x={530} y={410} begin={snowAt + 1}>
                <g transform="scale(0.8)">
                    <Snowman />
                </g>
            </PopIn>
            <g transform="translate(320 395) scale(0.92)">
                <Switch
                    at={snowAt}
                    before={
                        <Bob dy={10} dur={0.9}>
                            <Bear winterClothes eyes="happy" mouth="big" armL={140} armR={140} armLMotion={{ values: [140, 120, 140], dur: 1.2 }} armRMotion={{ values: [120, 140, 120], dur: 1.2 }} />
                        </Bob>
                    }
                    after={
                        <g>
                            <animateTransform attributeName="transform" type="translate" values="-3 0;3 0;-3 0" begin={`${snowAt}s`} dur="0.16s" repeatCount="indefinite" />
                            <Bear winterClothes eyes="squeeze" mouth="o" armL={-25} armR={-25} />
                        </g>
                    }
                />
            </g>
            <PopIn x={470} y={180} begin={snowAt + 0.3}>
                <Label text="Brrr!" color="#2F80ED" />
            </PopIn>
            <Snowfall count={12} />
            <Snowfall count={36} start={snowAt} />
        </Scene>
    )
}
