import React from 'react'
import Bear from './Bear'
import { PaintPot } from './colorObjects'
import { ColorName } from './colorThings'
import { Dino, Easel, PaintingDino } from './dinoArt'
import { Brush, Palette } from './paintScenes'
import { BLANK_DINO, DINO_BOXES, DinoColors, DinoPart, STORY_DINO } from './playColorsThings'
import { Bob, Living, Scene, Sparkle } from './sceneKit'

/**
 * 故事 "Let's Play With Colors" 的动画，共 5 幕：
 * 小熊在画架上给白色的恐龙涂颜色，身子、尾巴、翅膀各一幕，颜色从左往右刷上去；
 * 恐龙活了过来，跳下画纸打招呼，背上一闪一闪地说 "My back is white."；最后扇着翅膀和小熊一起玩。
 * 每幕的台词见 playColorsThings.ts 的 STORY。
 */

/**
 * 每幕第二句台词开始的时间（秒），与 tools/generate_playcolors_audio.py 的 SLOTS 一致；
 * 涂色的幕在第一句说完、第二句开始前刷颜色。
 */
const T = { blue: 2.9, tail: 3.0, wings: 3.1, back: 2.2, play: 2.8 }
const PAINT_LEAD = 1.15
const PAINT_DUR = 1.0

/** 最后一幕小熊说 "Red, yellow, blue and white!" 时每个颜色词开始的时间，按 edge-tts 的词边界量出 */
const SAY_COLOR: Record<DinoPart, number> = { tail: 0.05, wings: 0.75, body: 1.55, back: 2.2 }

const GROUND = 405
/** 恐龙画在画架画纸上（dinoArt.tsx 的 PAPER）的位置和大小 */
const ON_PAPER = { x: 578, y: 318, s: 0.76 }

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

function At({ x, y = GROUND, s = 1, children }: { x: number; y?: number; s?: number; children: React.ReactNode }) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
}

/** 恐龙坐标里某一块的中心 */
function center(part: DinoPart): [number, number] {
    const [x0, y0, x1, y1] = DINO_BOXES[part]
    return [(x0 + x1) / 2, (y0 + y1) / 2]
}

/** 在恐龙坐标里，围着某一块冒三颗星星；放在恐龙的 transform 里面，size 要抵消恐龙的缩放 */
function PartSparkles({ part, begin, size = 1.4 }: { part: DinoPart; begin: number; size?: number }) {
    const [x, y] = center(part)
    return (
        <g>
            <Sparkle x={x - 50} y={y - 24} size={size} begin={begin} color="#FFD84D" />
            <Sparkle x={x + 46} y={y + 4} size={size * 0.8} begin={begin + 0.4} color="#FFD84D" />
            <Sparkle x={x + 4} y={y - 60} size={size * 0.7} begin={begin + 0.8} color="#FFD84D" />
        </g>
    )
}

/** 小熊脚边的四罐颜料 */
function Pots() {
    return (
        <g>
            {(['red', 'yellow', 'blue', 'white'] as ColorName[]).map((color, i) => (
                <At key={color} x={36 + i * 44} y={418} s={0.5}>
                    <PaintPot color={color} />
                </At>
            ))}
        </g>
    )
}

/**
 * 小熊站在画架左边，右手的画笔蘸着 color，在 T - PAINT_LEAD 时挥笔，画纸上的恐龙这一块从 from 刷成 to；
 * look 是第一句时恐龙身上冒星星的那一块，提示说的是哪里。
 */
function PaintingScene({ at, part, from, color, look }: { at: number; part: DinoPart; from: DinoColors; color: ColorName; look?: DinoPart }) {
    const begin = at - PAINT_LEAD
    return (
        <Scene>
            <Living rug={false} />
            <Easel />
            <At x={ON_PAPER.x} y={ON_PAPER.y} s={ON_PAPER.s}>
                <PaintingDino from={from} to={{ ...from, [part]: color }} part={part} begin={begin} dur={PAINT_DUR} />
                {look && <PartSparkles part={look} begin={0.3} />}
                <PartSparkles part={part} begin={at} />
            </At>
            <Pots />
            <At x={255} s={0.95}>
                <Before at={at}>
                    <Bear
                        mouth="open"
                        armR={80}
                        armRMotion={{ values: [80, 112, 80], dur: PAINT_DUR / 4, begin, repeat: 4 }}
                        holdR={<Brush color={color} />}
                        armL={25}
                        holdL={<Palette />}
                    />
                </Before>
                <After at={at}>
                    <Bear eyes="happy" mouth="big" armR={80} holdR={<Brush color={color} />} armL={25} holdL={<Palette />} />
                </After>
            </At>
        </Scene>
    )
}

/** blue：小熊说 "Let's play with colors!"，把画纸上白色的恐龙身子刷成蓝色，"A blue dinosaur!" */
export function BlueScene() {
    return <PaintingScene at={T.blue} part="body" from={BLANK_DINO} color="blue" />
}

/** tail：尾巴上冒星星，"The dinosaur has a tail."，刷成红色，"The tail is red!" */
export function TailScene() {
    return <PaintingScene at={T.tail} part="tail" from={{ ...BLANK_DINO, body: 'blue' }} color="red" look="tail" />
}

/** wings：翅膀上冒星星，"The dinosaur has wings!"，刷成黄色，"The wings are yellow." */
export function WingsScene() {
    return <PaintingScene at={T.wings} part="wings" from={{ ...BLANK_DINO, body: 'blue', tail: 'red' }} color="yellow" look="wings" />
}

/** 恐龙落地的位置 */
const LANDED = { x: 566, y: 412 }

/** back：恐龙从画纸上跳下来说 "Hello, Little Bear!"，到 T 时白色的后背一闪一闪，"My back is white." */
export function BackScene() {
    const { x, y, s } = ON_PAPER
    return (
        <Scene>
            <Living rug={false} />
            <Easel />
            <g transform={`translate(${x} ${y})`}>
                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`${x} ${y};${x - 4} ${y - 70};${LANDED.x} ${LANDED.y}`}
                    keyTimes="0;0.45;1"
                    calcMode="spline"
                    keySplines="0.2 0.6 0.4 1;0.6 0 0.8 0.4"
                    begin="0.1s"
                    dur="0.7s"
                    fill="freeze"
                />
                <g transform={`scale(${s})`}>
                    <Dino colors={STORY_DINO} glow={{ part: 'back', begin: T.back }} blink={[1.0, 2.0]} wag />
                    <PartSparkles part="back" begin={T.back} />
                </g>
            </g>
            <Pots />
            <At x={255} s={0.95}>
                <Before at={0.8}>
                    <Bear eyes="open" mouth="o" armR={80} holdR={<Brush color="yellow" />} armL={25} holdL={<Palette />} />
                </Before>
                <After at={0.8}>
                    <Bear eyes="happy" mouth="big" armL={25} holdL={<Palette />} armR={150} armRMotion={{ values: [150, 125, 150], dur: 0.5 }} />
                </After>
            </At>
        </Scene>
    )
}

/** play：恐龙扇着翅膀飞起来，小熊说 "Red, yellow, blue and white!"，说到哪个颜色哪一块冒星星，恐龙说 "Let's play with colors!" */
export function PlayScene() {
    return (
        <Scene>
            <Living rug={false} />
            <Easel />
            {/* 地上的影子说明恐龙飞在半空 */}
            <ellipse cx={500} cy={418} rx={110} ry={11} fill="#B07F4A" opacity={0.35} />
            <At x={520} y={290} s={0.7}>
                <Bob dy={22} dur={1.2}>
                    <Dino colors={STORY_DINO} eyes="happy" flap wag />
                    {(Object.keys(SAY_COLOR) as DinoPart[]).map((part) => (
                        <PartSparkles key={part} part={part} begin={SAY_COLOR[part]} size={1.6} />
                    ))}
                </Bob>
            </At>
            <Pots />
            <At x={230} s={0.95}>
                <Bob dy={14} dur={0.6} begin={T.play} bounce>
                    <Bear eyes="happy" mouth="big" armL={150} armR={150} armLMotion={{ values: [150, 120, 150], dur: 0.6 }} armRMotion={{ values: [150, 120, 150], dur: 0.6, begin: 0.3 }} />
                </Bob>
            </At>
        </Scene>
    )
}
