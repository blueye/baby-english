import React from 'react'
import Bear from './Bear'
import { CountObject } from './countingObjects'
import { Pig } from './FarmAnimals'
import { Bird, Dog } from './Pets'
import { Bed, Blanket } from './socialScenes'
import { Ant, Drum, Igloo, Insect, Nest, Pan, Pin, Pit, Sip, Stool, Sun, Tin } from './phonicsObjects'
import { CHANT_AT, Sound, TAP_AT, Word } from './phonicsThings'
import { Bob, PopIn, RoomWalls, Scene, Shake, SlideIn } from './sceneKit'

/**
 * 自然拼读第 1 单元的动画。
 *
 * 本音动画（SoundSScene……）：右上角弹出大小写字母，主角在两遍字母音的时间（CHANT_AT.sounds）
 * 做出这个音的样子：太阳光芒一闪、蚂蚁跳一跳、小熊敲鼓、泡泡破掉、瓢虫钻进冰屋、小鸟哼歌。
 * 故事 "Nat and Pip"（NatSitsScene……）：小蚂蚁 Nat 和小猪 Pip 在厨房里，一幕一句可拼读的句子。
 * 认词动画（WORD_SCENES）：拼读前先认识词义，东西放大展示，动作词由小熊做出动作。
 */

const FONT = 'Nunito, Arial, sans-serif'
/** 字母牌和拼读关卡、字母卡图片用同一套字形 */
const LETTER_FONT = "'Andika Letters', Nunito, Arial, sans-serif"
const GROUND = 400
const VOWELS = new Set(['a', 'e', 'i', 'o', 'u'])
const [FIRST, SECOND] = CHANT_AT.sounds

function At({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: React.ReactNode }) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
}

/** 在 at 秒出现、停留 dur 秒后消失 */
function Flash({ at, dur = 0.8, children }: { at: number; dur?: number; children: React.ReactNode }) {
    return (
        <g opacity={0}>
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.75;1" begin={`${at}s`} dur={`${dur}s`} fill="freeze" />
            {children}
        </g>
    )
}

function SoundText({ x, y, text, size = 44, color = '#1B2B45' }: { x: number; y: number; text: string; size?: number; color?: string }) {
    return (
        <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="bold" fontStyle="italic" fill={color} stroke="#FFFFFF" strokeWidth={6} paintOrder="stroke" fontFamily={FONT}>
            {text}
        </text>
    )
}

/** 右上角的字母牌，读字母名时弹出 */
function LetterCard({ letter }: { letter: Sound }) {
    const color = VOWELS.has(letter) ? '#E53935' : '#1E5BB8'
    return (
        <PopIn x={690} y={92} begin={CHANT_AT.name}>
            <rect x={-82} y={-62} width={164} height={124} rx={26} fill="#00000018" transform="translate(0 6)" />
            <rect x={-82} y={-62} width={164} height={124} rx={26} fill="#FFFFFF" stroke={color} strokeWidth={6} />
            <text x={0} y={34} textAnchor="middle" fontSize={96} fontWeight="bold" fill={color} fontFamily={LETTER_FONT}>
                {letter.toUpperCase()}
                {letter}
            </text>
        </PopIn>
    )
}

/** behind 画在天空和山坡之间，比如从山后升起的太阳 */
function Meadow({ snow = false, behind }: { snow?: boolean; behind?: React.ReactNode }) {
    return (
        <g>
            <rect width={800} height={450} fill={snow ? '#DCEFFB' : '#CFEFFF'} />
            <g fill="#FFFFFF">
                <ellipse cx={330} cy={70} rx={46} ry={16} />
                <ellipse cx={360} cy={58} rx={30} ry={15} />
                <ellipse cx={520} cy={110} rx={36} ry={12} />
            </g>
            {behind}
            <ellipse cx={160} cy={340} rx={360} ry={80} fill={snow ? '#FFFFFF' : '#A8DC8E'} />
            <ellipse cx={680} cy={350} rx={340} ry={90} fill={snow ? '#F1F8FD' : '#9BD382'} />
            <rect y={330} width={800} height={120} fill={snow ? '#FFFFFF' : '#8BD17C'} />
            {!snow &&
                [80, 230, 610, 740].map((x) => (
                    <path key={x} d={`M ${x} 420 q -6 -18 -14 -22 M ${x} 420 q 2 -20 8 -26 M ${x} 420 q 8 -14 18 -16`} stroke="#5FA34E" strokeWidth={4} fill="none" strokeLinecap="round" />
                ))}
        </g>
    )
}

// ===== 本音动画 =====

/** 太阳从山后升起，两遍 /s/ 时光芒一闪 */
export function SoundSScene() {
    return (
        <Scene>
            <Meadow
                behind={
                    <SlideIn dx={0} dy={260} begin={0.1} dur={1.1}>
                        <At x={400} y={200} s={1.8}>
                            <g>
                                <animateTransform attributeName="transform" type="scale" values="1;1.15;1" dur="0.5s" begin={`${FIRST - 0.05}s;${SECOND - 0.05}s`} />
                                <Sun />
                            </g>
                        </At>
                    </SlideIn>
                }
            />
            {[FIRST, SECOND].map((at) => (
                <Flash key={at} at={at}>
                    <SoundText x={590} y={250} text="sss…" />
                </Flash>
            ))}
            <LetterCard letter="s" />
        </Scene>
    )
}

/** 三只小蚂蚁排队走向苹果，每读一遍 /æ/ 跳一下 */
export function SoundAScene() {
    return (
        <Scene>
            <Meadow />
            <At x={560} y={330} s={2.6}>
                <CountObject kind="apple" />
            </At>
            {[0, 1, 2].map((i) => (
                <SlideIn key={i} dx={-480} begin={0.1 + i * 0.15} dur={1.0}>
                    <At x={410 - i * 150} y={GROUND - 36} s={1.25}>
                        <Bob dy={22} dur={0.4} begin={FIRST} repeat={1} bounce>
                            <Bob dy={22} dur={0.4} begin={SECOND} repeat={1} bounce>
                                <Ant />
                            </Bob>
                        </Bob>
                    </At>
                </SlideIn>
            ))}
            {[FIRST, SECOND].map((at) => (
                <Flash key={at} at={at}>
                    <SoundText x={300} y={250} text="a!" color="#E53935" />
                </Flash>
            ))}
            <LetterCard letter="a" />
        </Scene>
    )
}

/** 小熊敲鼓，两遍 /t/ 各敲一下 */
export function SoundTScene() {
    const begins = [FIRST - 0.12, SECOND - 0.12]
    const hitL = { values: [[-64, -132], [-38, -86], [-64, -132]] as Array<[number, number]>, dur: 0.3, begins }
    const hitR = { values: [[64, -132], [38, -86], [64, -132]] as Array<[number, number]>, dur: 0.3, begins }
    return (
        <Scene>
            <RoomWalls />
            <At x={400} y={GROUND}>
                <Bear eyes="happy" mouth="open" pawL={[-64, -132]} pawR={[64, -132]} pawLMotion={hitL} pawRMotion={hitR} />
            </At>
            <At x={400} y={GROUND - 56} s={1.7}>
                <Drum sticks={false} />
            </At>
            {[FIRST, SECOND].map((at) => (
                <Flash key={at} at={at} dur={0.6}>
                    <path d="M 300 250 l -26 -18 M 296 280 l -32 0 M 500 250 l 26 -18 M 504 280 l 32 0" stroke="#FFB300" strokeWidth={6} strokeLinecap="round" />
                    <SoundText x={400} y={140} text="t!" />
                </Flash>
            ))}
            <LetterCard letter="t" />
        </Scene>
    )
}

function Bubble({ x, y, r, pop }: { x: number; y: number; r: number; pop: number }) {
    return (
        <g>
            <g opacity={1}>
                <set attributeName="opacity" to="0" begin={`${pop}s`} fill="freeze" />
                <circle cx={x} cy={y} r={r} fill="#E1F5FE" fillOpacity={0.5} stroke="#81D4FA" strokeWidth={3} />
                <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.25} ry={r * 0.14} fill="#FFFFFF" transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} />
            </g>
            <Flash at={pop} dur={0.6}>
                <path
                    d={`M ${x - r} ${y} h -14 M ${x + r} ${y} h 14 M ${x} ${y - r} v -14 M ${x - r * 0.7} ${y - r * 0.7} l -10 -10 M ${x + r * 0.7} ${y - r * 0.7} l 10 -10`}
                    stroke="#4FC3F7"
                    strokeWidth={5}
                    strokeLinecap="round"
                />
                <SoundText x={x} y={y + 14} text="p!" size={40} />
            </Flash>
        </g>
    )
}

/** 小猪吹泡泡，两遍 /p/ 各破一个泡泡 */
export function SoundPScene() {
    return (
        <Scene>
            <Meadow />
            <g transform={`translate(250 ${GROUND}) scale(-1.6 1.6)`}>
                <Pig animate />
            </g>
            <path d="M 380 318 L 420 270" stroke="#8D6E63" strokeWidth={6} strokeLinecap="round" />
            <circle cx={428} cy={260} r={14} fill="none" stroke="#8D6E63" strokeWidth={5} />
            <Bob dy={10} dur={1.6}>
                <Bubble x={520} y={220} r={40} pop={FIRST} />
                <Bubble x={640} y={280} r={32} pop={SECOND} />
                <Bubble x={560} y={130} r={24} pop={CHANT_AT.word + 0.3} />
            </Bob>
            <LetterCard letter="p" />
        </Scene>
    )
}

/** 瓢虫爬向冰屋，两遍 /ɪ/ 各停一下，最后钻进冰屋（in!） */
export function SoundIScene() {
    return (
        <Scene>
            <Meadow snow />
            <At x={520} y={GROUND - 70} s={2.6}>
                <Igloo />
            </At>
            <g>
                <animateTransform attributeName="transform" type="translate" values="-420 0;-260 0;-260 0;-120 0;-120 0;0 0" keyTimes="0;0.25;0.4;0.55;0.7;1" dur={`${CHANT_AT.word + 0.4}s`} fill="freeze" />
                <g transform={`translate(520 ${GROUND + 12})`}>
                    <g>
                        <animateTransform attributeName="transform" type="scale" values="0.9;0.9;0.15" keyTimes="0;0.85;1" dur={`${CHANT_AT.word + 0.8}s`} fill="freeze" />
                        <set attributeName="opacity" to="0" begin={`${CHANT_AT.word + 0.8}s`} fill="freeze" />
                        <g transform="rotate(90)">
                            <Insect />
                        </g>
                    </g>
                </g>
            </g>
            {[FIRST, SECOND].map((at) => (
                <Flash key={at} at={at}>
                    <SoundText x={240} y={220} text="i!" color="#E53935" />
                </Flash>
            ))}
            <LetterCard letter="i" />
        </Scene>
    )
}

/** 小鸟飞回树上的鸟窝，两遍 /n/ 时哼出 nnn */
export function SoundNScene() {
    return (
        <Scene>
            <Meadow />
            <rect x={150} y={150} width={36} height={260} rx={10} fill="#8B5E3C" />
            <circle cx={168} cy={130} r={90} fill="#66BB6A" />
            <path d="M 180 250 Q 300 240 420 262" stroke="#8B5E3C" strokeWidth={16} strokeLinecap="round" fill="none" />
            <At x={380} y={250} s={1.5}>
                <Nest />
            </At>
            <SlideIn dx={380} dy={-260} begin={0.2} dur={0.9}>
                <At x={380} y={250} s={0.95}>
                    <Bird animate />
                </At>
            </SlideIn>
            {[FIRST, SECOND].map((at) => (
                <Flash key={at} at={at}>
                    <path d="M 450 150 q 12 -10 24 0 t 24 0 t 24 0" stroke="#7E57C2" strokeWidth={5} fill="none" strokeLinecap="round" />
                    <SoundText x={510} y={210} text="nnn…" />
                </Flash>
            ))}
            <LetterCard letter="n" />
        </Scene>
    )
}

// ===== 故事 "Nat and Pip" =====

function Kitchen({ night = false }: { night?: boolean }) {
    return (
        <g>
            <RoomWalls />
            <rect x={520} y={60} width={200} height={130} rx={10} fill={night ? '#26365E' : '#BFE6FF'} stroke="#E3B77E" strokeWidth={8} />
            <path d="M 620 60 V 190 M 520 125 H 720" stroke="#E3B77E" strokeWidth={6} />
            {night && <circle cx={680} cy={95} r={18} fill="#FFF59D" />}
            <rect x={60} y={230} width={240} height={112} rx={8} fill="#E8C39E" />
            <rect x={50} y={218} width={260} height={18} rx={6} fill="#C68B59" />
            <rect x={90} y={252} width={80} height={70} rx={6} fill="#F3D9B5" />
            <rect x={190} y={252} width={80} height={70} rx={6} fill="#F3D9B5" />
            {night && <rect width={800} height={450} fill="#1A2340" opacity={0.4} />}
        </g>
    )
}

/** Nat 坐在罐子里，罐口挡住下半身；peek 越大探出得越多 */
function NatInTin({ x, sleeping = false, peek = 0 }: { x: number; sleeping?: boolean; peek?: number }) {
    return (
        <At x={x} y={GROUND - 92} s={1.9}>
            <Tin open>
                <g transform={`translate(-2 ${-40 - peek}) rotate(-10) scale(0.6)`}>
                    <Ant sleeping={sleeping} />
                </g>
            </Tin>
        </At>
    )
}

/** 大平底锅的侧面：back 是锅里，front 是锅沿和把手，中间画锅里的东西 */
function BigPan({ x, children }: { x: number; children?: React.ReactNode }) {
    return (
        <At x={x} y={GROUND}>
            <ellipse cx={0} cy={-46} rx={150} ry={26} fill="#455A64" />
            {children}
            <path d="M -150 -46 Q -146 -4 -100 0 H 100 Q 146 -4 150 -46 A 150 26 0 0 1 -150 -46 Z" fill="#37474F" />
            <path d="M -150 -46 A 150 26 0 0 0 150 -46" fill="none" stroke="#607D8B" strokeWidth={5} />
            <rect x={146} y={-52} width={120} height={18} rx={9} fill="#5D4037" transform="rotate(-8 146 -46)" />
        </At>
    )
}

/** 小猪闭上眼睛：用皮肤色盖住眼睛，再画一道弯线 */
function SleepyPig() {
    return (
        <g>
            <Pig />
            <circle cx={-56} cy={-70} r={6.5} fill="#F8A5C2" />
            <path d="M -62 -70 q 6 5 12 0" stroke="#2A1A12" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
    )
}

function Zzz({ x, y, begin = 0 }: { x: number; y: number; begin?: number }) {
    return (
        <g fontFamily={FONT} fontWeight="bold" fill="#9FA8DA">
            {[0, 1, 2].map((i) => (
                <text key={i} x={x + i * 22} y={y - i * 26} fontSize={22 + i * 8} opacity={0}>
                    <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${begin + i * 0.5}s`} repeatCount="indefinite" />z
                </text>
            ))}
        </g>
    )
}

export function NatSitsScene() {
    return (
        <Scene>
            <Kitchen />
            <At x={420} y={GROUND} s={1.4}>
                <rect x={-50} y={-70} width={100} height={18} rx={9} fill="#F2994A" />
                <path d="M -38 -52 L -46 0 M 38 -52 L 46 0" stroke="#B85F1E" strokeWidth={9} strokeLinecap="round" />
            </At>
            <PopIn x={420} y={GROUND - 148} begin={0.3}>
                <g transform="scale(1.9)">
                    <Ant />
                </g>
            </PopIn>
        </Scene>
    )
}

export function NatTinScene() {
    return (
        <Scene>
            <Kitchen />
            <NatInTin x={420} peek={14} />
        </Scene>
    )
}

export function PipPanScene() {
    return (
        <Scene>
            <Kitchen />
            <BigPan x={380}>
                <SlideIn dx={0} dy={-120} begin={0.3} dur={0.7}>
                    <At x={10} y={-10} s={1.6}>
                        <Pig animate />
                    </At>
                </SlideIn>
            </BigPan>
        </Scene>
    )
}

/** Pip 用勺子敲 Nat 的罐子，每声 Tap! 敲一下，Nat 探出头来 */
export function TapTinScene() {
    return (
        <Scene>
            <Kitchen />
            <NatInTin x={250} peek={10} />
            <At x={560} y={GROUND} s={1.4}>
                <Pig animate />
            </At>
            <g>
                <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values="0 470 300;-28 470 300;0 470 300"
                    dur="0.3s"
                    begin={TAP_AT.map((at) => `${at - 0.1}s`).join(';')}
                />
                <path d="M 470 300 L 352 234" stroke="#A1887F" strokeWidth={9} strokeLinecap="round" />
                <ellipse cx={340} cy={228} rx={18} ry={12} fill="#8D6E63" transform="rotate(30 340 228)" />
            </g>
            {TAP_AT.map((at, i) => (
                <Flash key={at} at={at} dur={0.55}>
                    <SoundText x={420 + (i - 1) * 130} y={110} text="Tap!" size={46} />
                    <path d="M 300 214 l 18 -14 M 306 236 l 24 -2" stroke="#FFB300" strokeWidth={5} strokeLinecap="round" />
                </Flash>
            ))}
        </Scene>
    )
}

/** Nat 从罐子里出来坐在地上，Pip 抬起前脚轻轻拍它的头，冒出爱心 */
export function PipPatsScene() {
    const pink = '#F8A5C2'
    return (
        <Scene>
            <Kitchen />
            <At x={160} y={GROUND - 92} s={1.9}>
                <Tin open />
            </At>
            <At x={290} y={GROUND - 36} s={1.4}>
                <Ant />
            </At>
            <At x={510} y={GROUND} s={1.6}>
                <Pig />
            </At>
            <g>
                <animateTransform attributeName="transform" type="rotate" values="0 466 350;-8 466 350;0 466 350" dur="0.6s" begin="0.6s" repeatCount="4" />
                <path d="M 466 350 Q 400 366 344 322" stroke={pink} strokeWidth={18} strokeLinecap="round" fill="none" />
                <ellipse cx={340} cy={318} rx={12} ry={9} fill="#B0577A" transform="rotate(40 340 318)" />
            </g>
            {[0, 1, 2].map((i) => (
                <PopIn key={i} x={290 + i * 46} y={230 - (i % 2) * 34} begin={1.0 + i * 0.35}>
                    <path d="M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z" fill="#F06292" />
                </PopIn>
            ))}
        </Scene>
    )
}

export function NatPipNapScene() {
    return (
        <Scene>
            <Kitchen night />
            <NatInTin x={220} sleeping />
            <Zzz x={250} y={180} />
            <BigPan x={540}>
                <At x={10} y={-10} s={1.4}>
                    <SleepyPig />
                </At>
            </BigPan>
            <Zzz x={520} y={170} begin={0.8} />
        </Scene>
    )
}

// ===== 认词动画 =====

function WordBackdrop({ children }: { children: React.ReactNode }) {
    return (
        <Scene>
            <RoomWalls />
            {children}
        </Scene>
    )
}

/** 东西从小弹出、轻轻上下浮动 */
function Showcase({ s, y = 250, children }: { s: number; y?: number; children: React.ReactNode }) {
    return (
        <PopIn x={420} y={y} begin={0.2}>
            <Bob dy={6} dur={1.6}>
                <g transform={`scale(${s})`}>{children}</g>
            </Bob>
        </PopIn>
    )
}

const BEATS = [0.6, 1.2, 1.8, 2.4, 3.0]

function AntWord() {
    return (
        <WordBackdrop>
            <SlideIn dx={-520} begin={0.1} dur={1.6}>
                <At x={420} y={GROUND - 70} s={2.8}>
                    <Bob dy={3} dur={0.3} repeat={5}>
                        <Ant />
                    </Bob>
                </At>
            </SlideIn>
        </WordBackdrop>
    )
}

function TinWord() {
    return (
        <WordBackdrop>
            <PopIn x={420} y={250} begin={0.2}>
                <g transform="scale(2.6)">
                    <Shake dx={3} dur={0.3} repeat={3}>
                        <Tin />
                    </Shake>
                </g>
            </PopIn>
        </WordBackdrop>
    )
}

function PitWord() {
    return (
        <WordBackdrop>
            <At x={420} y={300} s={3.0}>
                <Pit />
            </At>
            {BEATS.slice(0, 3).map((at, i) => (
                <Flash key={at} at={at} dur={0.5}>
                    <circle cx={520 + i * 20} cy={250 - i * 14} r={7} fill="#8D6E63" />
                    <circle cx={545 + i * 16} cy={265 - i * 10} r={5} fill="#A1887F" />
                </Flash>
            ))}
        </WordBackdrop>
    )
}

/** 小熊敲鼓，tap, tap, tap */
function TapWord() {
    const begins = BEATS.map((at) => at - 0.12)
    const hitL = { values: [[-64, -132], [-38, -86], [-64, -132]] as Array<[number, number]>, dur: 0.3, begins }
    const hitR = { values: [[64, -132], [38, -86], [64, -132]] as Array<[number, number]>, dur: 0.3, begins }
    return (
        <WordBackdrop>
            <At x={420} y={GROUND}>
                <Bear eyes="happy" mouth="open" pawL={[-64, -132]} pawR={[64, -132]} pawLMotion={hitL} pawRMotion={hitR} />
            </At>
            <At x={420} y={GROUND - 56} s={1.7}>
                <Drum sticks={false} />
            </At>
            {BEATS.map((at) => (
                <Flash key={at} at={at} dur={0.5}>
                    <path d="M 320 250 l -26 -18 M 316 280 l -32 0 M 520 250 l 26 -18 M 524 280 l 32 0" stroke="#FFB300" strokeWidth={6} strokeLinecap="round" />
                </Flash>
            ))}
        </WordBackdrop>
    )
}

/** 小熊轻轻拍小狗的头 */
function PatWord() {
    const motion = { values: [[118, -172], [118, -148], [118, -172]] as Array<[number, number]>, dur: 0.5, begins: BEATS }
    return (
        <WordBackdrop>
            <At x={330} y={GROUND}>
                <Bear eyes="happy" mouth="smile" pawR={[118, -172]} pawRMotion={motion} />
            </At>
            <At x={490} y={GROUND}>
                <Dog animate />
            </At>
            {[0, 1].map((i) => (
                <PopIn key={i} x={560 + i * 40} y={200 - i * 34} begin={1.4 + i * 0.5}>
                    <path d="M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z" fill="#F06292" />
                </PopIn>
            ))}
        </WordBackdrop>
    )
}

/** 小熊先站在凳子旁边，然后坐到凳子上 */
function SitWord() {
    return (
        <WordBackdrop>
            <At x={470} y={GROUND}>
                <Stool />
            </At>
            <g>
                <set attributeName="opacity" to="0" begin="1.3s" fill="freeze" />
                <At x={290} y={GROUND}>
                    <Bear eyes="open" mouth="smile" />
                </At>
            </g>
            <g opacity={0}>
                <set attributeName="opacity" to="1" begin="1.3s" fill="freeze" />
                <SlideIn dx={-150} dy={-30} begin={1.3} dur={0.5}>
                    <At x={470} y={GROUND - 58}>
                        <Bear sitting eyes="happy" mouth="smile" armL={12} armR={12} />
                    </At>
                </SlideIn>
            </g>
        </WordBackdrop>
    )
}

function SipWord() {
    return (
        <WordBackdrop>
            <At x={420} y={GROUND - 120} s={2.2}>
                <Sip drinking />
            </At>
            {[0.6, 1.5, 2.4].map((at) => (
                <Flash key={at} at={at} dur={0.6}>
                    <SoundText x={560} y={150} text="sip!" size={40} />
                </Flash>
            ))}
        </WordBackdrop>
    )
}

function NapWord() {
    return (
        <WordBackdrop>
            <rect width={800} height={450} fill="#1A2340" opacity={0.25} />
            <At x={440} y={GROUND} s={1.35}>
                <Bed />
                <g transform="translate(-92 0) scale(0.64) rotate(-12)">
                    <Bear headOnly eyes="happy" mouth="smile" />
                </g>
                <Blanket />
            </At>
            <Zzz x={300} y={190} begin={0.3} />
        </WordBackdrop>
    )
}

export const WORD_SCENES: Record<Word, React.FC> = {
    ant: AntWord,
    pan: () => (
        <WordBackdrop>
            <Showcase s={2.6}>
                <Pan />
            </Showcase>
        </WordBackdrop>
    ),
    pin: () => (
        <WordBackdrop>
            <Showcase s={2.4}>
                <Pin />
            </Showcase>
        </WordBackdrop>
    ),
    tin: TinWord,
    tap: TapWord,
    nap: NapWord,
    sit: SitWord,
    sip: SipWord,
    pat: PatWord,
    pit: PitWord,
}
