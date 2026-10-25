import React from 'react'
import Bear from './Bear'
import { Bob, Living, PopIn, Scene, Shake, Sparkle, SpeechBubble } from './sceneKit'

/**
 * 儿歌 "Are You Hungry?" 的 5 幕动画：第一幕小熊肚子饿得咕咕叫，
 * 之后每幕一种水果：问 "Are you hungry?"，小熊答 "Yes, I am."，
 * 指着盘子里的水果说 "I like ..."，再一口一口吃掉，说 "Yummy!"。
 * 小熊在左边，桌子和盘子在右边，问句挂在画面上方。
 */

const FONT = 'Nunito, Arial, sans-serif'

/**
 * 每句台词开始的时间（秒），与 tools/generate_fruits_song_audio.py 的 SLOTS 一致，
 * 气泡和吃水果的动作按这个时间出现，跟音频对上。
 */
const T = { answer: 1.5, like: 3.0, yummy: 4.6 }

/** 小熊站的位置，水果飞到嘴边时用 */
const BEAR_X = 270
const BEAR_Y = 392
const BEAR_SCALE = 0.95
/** 盘子中心，水果放在盘子上方 */
const PLATE_X = 565
const PLATE_Y = 302
/** 盘子里的水果放大一些，孩子看得清 */
const FRUIT_SCALE = 1.3

// ===== 水果，原点在水果中心，底部大约在 y = 34 =====

function Apple() {
    return (
        <g>
            <path d="M0 -26 C-18 -40 -44 -30 -42 0 C-40 28 -20 40 0 32 C20 40 40 28 42 0 C44 -30 18 -40 0 -26 Z" fill="#E74C3C" />
            <ellipse cx={-18} cy={-8} rx={8} ry={13} fill="#FFFFFF" opacity={0.35} />
            <path d="M0 -26 Q2 -38 6 -44" stroke="#795548" strokeWidth={5} strokeLinecap="round" fill="none" />
            <ellipse cx={18} cy={-40} rx={13} ry={6} fill="#4CAF50" transform="rotate(-25 18 -40)" />
        </g>
    )
}

/** 一串三根香蕉，从左上角的果柄散开 */
function Bananas() {
    const banana = 'M-38 -16 Q-6 40 42 -8 Q46 -14 40 -17 Q0 18 -32 -22 Z'
    return (
        <g>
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

/** 半圆形的西瓜片 */
function Watermelon() {
    return (
        <g>
            <path d="M-48 -12 A48 48 0 0 0 48 -12 Z" fill="#43A047" />
            <path d="M-42 -12 A42 42 0 0 0 42 -12 Z" fill="#F1F8E9" />
            <path d="M-37 -12 A37 37 0 0 0 37 -12 Z" fill="#EF5350" />
            {[
                [-18, -2],
                [0, 4],
                [18, -2],
                [-8, 14],
                [10, 14],
            ].map(([x, y]) => (
                <ellipse key={`${x}${y}`} cx={x} cy={y} rx={2.6} ry={4.2} fill="#2C3E50" />
            ))}
        </g>
    )
}

const GRAPE_ROWS: Array<[number, number[]]> = [
    [-20, [-24, -8, 8, 24]],
    [-6, [-16, 0, 16]],
    [8, [-8, 8]],
    [22, [0]],
]

/** 一串葡萄，上宽下窄 */
function Grapes() {
    return (
        <g>
            <path d="M0 -30 Q-2 -40 2 -46" stroke="#795548" strokeWidth={5} strokeLinecap="round" fill="none" />
            <path d="M4 -36 Q22 -46 32 -38 Q24 -28 4 -36 Z" fill="#4CAF50" />
            {GRAPE_ROWS.flatMap(([y, xs]) =>
                xs.map((x) => (
                    <g key={`${x},${y}`}>
                        <circle cx={x} cy={y} r={10} fill="#8E44AD" stroke="#7D3C98" strokeWidth={1.5} />
                        <circle cx={x - 3} cy={y - 3} r={3} fill="#FFFFFF" opacity={0.5} />
                    </g>
                ))
            )}
        </g>
    )
}

// ===== 布景 =====

function Table() {
    return (
        <g>
            <path d="M478 312 V392 M652 312 V392" stroke="#B0835A" strokeWidth={12} strokeLinecap="round" />
            <rect x={450} y={300} width={230} height={16} rx={6} fill="#C88B4A" />
            <ellipse cx={PLATE_X} cy={PLATE_Y} rx={62} ry={11} fill="#FFFFFF" stroke="#9ED8F0" strokeWidth={4} />
        </g>
    )
}

/** 挂在画面上方的问句，由画面外的声音问出来 */
function Question() {
    return (
        <PopIn x={400} y={58} begin={0.1}>
            <rect x={-150} y={-28} width={300} height={56} rx={28} fill="#F2994A" />
            <text x={0} y={10} textAnchor="middle" fontSize={30} fontWeight="bold" fill="#FFFFFF" fontFamily={FONT}>
                Are you hungry?
            </text>
        </PopIn>
    )
}

/** 小熊说的话，从 begin 到 end 之间显示；尾巴指向左下方的小熊 */
function BearSays({ text, begin, end, color = '#1B2B45' }: { text: string; begin: number; end?: number; color?: string }) {
    return (
        <g>
            {end !== undefined && <set attributeName="opacity" to="0" begin={`${end}s`} fill="freeze" />}
            <PopIn x={460} y={150} begin={begin}>
                <SpeechBubble x={0} y={0} text={text} color={color} />
            </PopIn>
        </g>
    )
}

function Heart({ color }: { color: string }) {
    return <path d="M0 10 C-20 -4 -14 -22 0 -13 C14 -22 20 -4 0 10 Z" fill={color} />
}

/** 吃完之后从小熊头上飘起的爱心 */
function FloatingHearts({ begin, color }: { begin: number; color: string }) {
    return (
        <g>
            {[0, 0.6, 1.2].map((delay, i) => (
                <g key={delay} opacity={0}>
                    <animate attributeName="opacity" values="0;1;0" dur="1.8s" begin={`${begin + delay}s`} repeatCount="indefinite" />
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values={`${330 + i * 22} 220;${350 + i * 30} 130`}
                        dur="1.8s"
                        begin={`${begin + delay}s`}
                        repeatCount="indefinite"
                    />
                    <g transform="scale(0.8)">
                        <Heart color={color} />
                    </g>
                </g>
            ))}
        </g>
    )
}

/** 果篮，第一幕里预告接下来要吃的四种水果 */
function FruitBasket() {
    return (
        <g>
            <g transform="translate(-30 -40) scale(0.55)">
                <Grapes />
            </g>
            <g transform="translate(30 -42) scale(0.55) rotate(15)">
                <Bananas />
            </g>
            <g transform="translate(-6 -30) scale(0.6)">
                <Apple />
            </g>
            <g transform="translate(28 -24) scale(0.5)">
                <Watermelon />
            </g>
            <path d="M-56 -26 Q0 -96 56 -26" stroke="#A0703C" strokeWidth={7} fill="none" />
            <path d="M-60 -26 H60 L48 14 H-48 Z" fill="#C88B4A" />
            <path d="M-56 -12 H56 M-52 2 H52 M-30 -26 L-26 14 M0 -26 V14 M30 -26 L26 14" stroke="#A0703C" strokeWidth={3} />
        </g>
    )
}

// ===== 5 幕 =====

/** hungry：小熊捂着肚子，肚子咕咕叫，答完 "Yes, I am!" 桌上出现一篮水果 */
export function HungryScene() {
    return (
        <Scene>
            <Living rug={false} />
            <Table />
            <Question />
            <g transform={`translate(${BEAR_X} ${BEAR_Y}) scale(${BEAR_SCALE})`}>
                <Shake dx={2.5} dur={0.16} repeat={8}>
                    <Bear eyes="squeeze" mouth="o" armL={-30} armR={-30} />
                    {/* 回答时抬起头：同一位置叠一张开心的头像，到时间再显示 */}
                    <g opacity={0}>
                        <set attributeName="opacity" to="1" begin={`${T.answer}s`} fill="freeze" />
                        <Bear headOnly eyes="happy" mouth="open" />
                    </g>
                </Shake>
            </g>
            <PopIn x={370} y={330} begin={0.4}>
                <Shake dx={3} dur={0.2}>
                    <text x={0} y={0} textAnchor="middle" fontSize={26} fontWeight="bold" fill="#9A5B2E" fontFamily={FONT}>
                        Grrr~
                    </text>
                </Shake>
            </PopIn>
            <BearSays text="Yes, I am!" begin={T.answer} />
            <PopIn x={PLATE_X} y={PLATE_Y - 16} begin={2.3}>
                <FruitBasket />
            </PopIn>
            <Sparkle x={505} y={210} begin={2.6} color="#FFE27A" />
            <Sparkle x={630} y={225} size={0.8} begin={2.9} color="#FFE27A" />
        </Scene>
    )
}

/**
 * 水果幕：答 "Yes, I am." → 伸手指向盘子里的水果说 "I like ..." →
 * 水果飞到嘴边一口一口吃掉，换成笑脸说 "Yummy!"，一边摸肚子一边冒爱心。
 */
function FruitSongScene({ fruit, color }: { fruit: React.ReactNode; color: string }) {
    // 水果中心从盘子上方飞到嘴前
    const mouthX = BEAR_X + 34
    const mouthY = BEAR_Y - 140 * BEAR_SCALE
    const restY = PLATE_Y - 34 * FRUIT_SCALE
    const flyStart = T.like + 0.9
    return (
        <Scene>
            <Living rug={false} />
            <Table />
            <Question />
            <g transform={`translate(${BEAR_X} ${BEAR_Y}) scale(${BEAR_SCALE})`}>
                <Bear
                    armRMotion={{ values: [15, 60, 60, -20], dur: 1.5, begin: T.like, repeat: 1 }}
                    armLMotion={{ values: [-35, -20, -35], dur: 0.6, begin: T.yummy }}
                />
                <g opacity={0}>
                    <set attributeName="opacity" to="1" begin={`${T.answer}s`} fill="freeze" />
                    <set attributeName="opacity" to="0" begin={`${T.yummy}s`} fill="freeze" />
                    <Bear headOnly eyes="open" mouth="open" />
                </g>
                <g opacity={0}>
                    <set attributeName="opacity" to="1" begin={`${T.yummy}s`} fill="freeze" />
                    <Bear headOnly eyes="happy" mouth="big" />
                </g>
            </g>
            <BearSays text="Yes, I am." begin={T.answer} end={T.like} />
            {/* "I like ..." 时盘子上冒出爱心和闪光，水果被拿走时一起消失 */}
            <g>
                <set attributeName="opacity" to="0" begin={`${flyStart}s`} fill="freeze" />
                <PopIn x={PLATE_X} y={restY - 70} begin={T.like}>
                    <Bob dy={6} dur={0.6}>
                        <Heart color="#F07AA8" />
                    </Bob>
                </PopIn>
                <Sparkle x={PLATE_X - 60} y={restY - 40} begin={T.like} color="#FFE27A" />
                <Sparkle x={PLATE_X + 62} y={restY - 20} size={0.8} begin={T.like + 0.3} color="#FFE27A" />
            </g>
            <g transform={`translate(${PLATE_X} ${restY})`}>
                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`${PLATE_X} ${restY};${(PLATE_X + mouthX) / 2} ${mouthY - 60};${mouthX} ${mouthY}`}
                    begin={`${flyStart}s`}
                    dur="0.6s"
                    fill="freeze"
                />
                <PopIn x={0} y={0} begin={0.3}>
                    <g transform={`scale(${FRUIT_SCALE})`}>
                        {/* 飞到嘴边时缩小，之后每咬一口小一圈，最后吃光 */}
                        <animateTransform
                            attributeName="transform"
                            type="scale"
                            values={[1, 0.4, 0.4, 0.3, 0.3, 0.18, 0.18, 0].map((k) => k * FRUIT_SCALE).join(';')}
                            keyTimes="0;0.25;0.45;0.5;0.68;0.73;0.9;1"
                            begin={`${flyStart}s`}
                            dur="1.6s"
                            fill="freeze"
                        />
                        {fruit}
                    </g>
                </PopIn>
            </g>
            {/* 每咬一口嘴边掉下一点碎屑 */}
            {[0, 0.35, 0.7].map((delay, i) => (
                <circle key={delay} cx={mouthX + 26} cy={mouthY + (i % 2) * 10} r={4} fill={color} opacity={0}>
                    <animate attributeName="opacity" values="1;0" begin={`${T.yummy + delay}s`} dur="0.5s" fill="freeze" />
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values={`0 0;${14 + i * 6} 30`}
                        begin={`${T.yummy + delay}s`}
                        dur="0.5s"
                        fill="freeze"
                    />
                </circle>
            ))}
            <BearSays text="Yummy!" begin={T.yummy} color="#E4574B" />
            <FloatingHearts begin={T.yummy + 0.3} color={color} />
        </Scene>
    )
}

export function AppleScene() {
    return <FruitSongScene fruit={<Apple />} color="#E74C3C" />
}

export function BananaScene() {
    return <FruitSongScene fruit={<Bananas />} color="#F7C531" />
}

export function WatermelonScene() {
    return <FruitSongScene fruit={<Watermelon />} color="#EF5350" />
}

export function GrapesScene() {
    return <FruitSongScene fruit={<Grapes />} color="#8E44AD" />
}
