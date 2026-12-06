import sun from '@/data/sun.json'
import Bear from './Bear'
import { After, At, Before } from './cueKit'
import { BearInBed, Snore } from './picnicArt'
import { Bob, PopIn, RoomWalls, Scene, SlideIn, Sparkle } from './sceneKit'
import { Cloud, Outdoor, SunFace } from './seasonsArt'
import { MamaBear, SkyWindow } from './socialScenes'

/**
 * 故事 "Good Morning, Sun"（Unit 1）的 4 幕动画：妈妈叫醒小熊；小熊和升起的太阳互道早上好；
 * 飘来一朵云；天上冒出五朵云，小熊数一数。每幕两句台词，第二句从 sun.json 的 answerAt 开始。
 */

const FONT = 'Nunito, Arial, sans-serif'

const answerAt = Object.fromEntries(sun.scenes.map((scene) => [scene.id, scene.answerAt]))

export function MorningScene() {
    const at = answerAt.morning
    return (
        <Scene>
            <RoomWalls />
            <SkyWindow x={300} y={60} night={false} />
            <At x={560}>
                <Before at={at}>
                    <BearInBed awake={false} />
                </Before>
                <After at={at}>
                    <BearInBed awake />
                </After>
            </At>
            <Before at={at}>
                <Snore x={570} y={200} />
            </Before>
            <At x={170} s={0.85}>
                <MamaBear eyes="happy" mouth="open" armR={60} armRMotion={{ values: [60, 90, 60], dur: 0.8, begin: 0.3, repeat: 2 }} />
            </At>
            <Sparkle x={385} y={120} begin={at} color="#FFE27A" />
        </Scene>
    )
}

/** Outdoor 里山坡的轮廓以上的天空，太阳从山后升起时只露出这一部分 */
const SKY_ABOVE_HILL = 'M0 0 H800 V280 Q730 262 640 285 Q470 235 300 290 Q140 240 0 300 Z'

export function SunScene() {
    const at = answerAt.sun
    return (
        <Scene>
            <Outdoor season="summer" />
            <clipPath id="sun-sky">
                <path d={SKY_ABOVE_HILL} />
            </clipPath>
            <g clipPath="url(#sun-sky)">
                <SlideIn dx={0} dy={230} begin={0.1} dur={1.6}>
                    <g transform="translate(590 110)">
                        <Bob dy={14} dur={0.5} begin={at} repeat={4}>
                            <SunFace r={48} />
                        </Bob>
                    </g>
                </SlideIn>
            </g>
            <Cloud x={160} y={90} size={0.8} />
            <At x={300} s={0.9}>
                <Before at={at}>
                    <Bear eyes="happy" mouth="open" armR={140} armRMotion={{ values: [140, 170, 140], dur: 0.6, begin: 0.4, repeat: 3 }} />
                </Before>
                <After at={at}>
                    <Bear eyes="happy" mouth="big" armL={150} armR={150} />
                </After>
            </At>
            <Sparkle x={500} y={80} begin={at} color="#FFE27A" />
            <Sparkle x={680} y={170} size={0.7} begin={at + 0.3} color="#FFE27A" />
        </Scene>
    )
}

export function CloudScene() {
    const at = answerAt.cloud
    return (
        <Scene>
            <Outdoor season="summer" />
            <g transform="translate(690 85)">
                <SunFace r={36} />
            </g>
            <SlideIn dx={-560} begin={0.2} dur={2}>
                <Cloud x={380} y={120} size={1.6} drift={20} />
            </SlideIn>
            <At x={270} s={0.85}>
                <Before at={at}>
                    <Bear eyes="open" mouth="o" />
                </Before>
                <After at={at}>
                    <Bear eyes="happy" mouth="big" armR={145} />
                </After>
            </At>
            <At x={540} s={0.9}>
                <MamaBear eyes="open" mouth="open" armL={150} />
            </At>
            <Sparkle x={300} y={70} begin={at} />
            <Sparkle x={470} y={90} size={0.8} begin={at + 0.3} />
        </Scene>
    )
}

/** 左上角留给故事的单词卡，云也不挡住两只熊的头 */
const FIVE_CLOUDS: Array<[number, number]> = [
    [210, 80],
    [340, 150],
    [460, 75],
    [600, 115],
    [700, 175],
]

export function FiveScene() {
    const at = answerAt.five
    return (
        <Scene>
            <Outdoor season="summer" />
            <g transform="translate(740 60)">
                <SunFace r={26} />
            </g>
            {FIVE_CLOUDS.map(([x, y], i) => (
                <PopIn key={i} x={x} y={y} begin={0.3 + i * 0.35}>
                    <Cloud x={0} y={0} size={1.1} drift={8} dur={6 + i} />
                </PopIn>
            ))}
            {/* 小熊说 "five" 时依次给五朵云标上 1 到 5 */}
            {FIVE_CLOUDS.map(([x, y], i) => (
                <PopIn key={`n${i}`} x={x} y={y + 30} begin={at + 0.2 + i * 0.25}>
                    <circle r={16} fill="#F6A623" stroke="#FFFFFF" strokeWidth={3} />
                    <text y={7} textAnchor="middle" fontFamily={FONT} fontWeight="bold" fontSize={20} fill="#FFFFFF">
                        {i + 1}
                    </text>
                </PopIn>
            ))}
            <At x={250} s={0.8}>
                <Before at={at}>
                    <Bear eyes="open" mouth="o" />
                </Before>
                <After at={at}>
                    <Bob dy={24} dur={0.55} begin={at + 1.6} repeat={2} bounce>
                        <Bear eyes="happy" mouth="big" armR={145} />
                    </Bob>
                </After>
            </At>
            <At x={540} s={0.85}>
                <MamaBear eyes="happy" mouth="open" armL={140} />
            </At>
        </Scene>
    )
}
