import React from 'react'
import Bear, { Point } from './Bear'
import { ACTION_POSES, ActionId, BINGO_LETTERS } from './bingoPoses'
import { Dog } from './Pets'
import { Bob, PopIn, Scene, SlideIn, SpeechBubble } from './sceneKit'

/**
 * 儿歌 "Bingo" 的 6 幕动画：第一幕农夫小熊介绍小狗 Bingo，字母牌 B-I-N-G-O 按节拍一个个弹出；
 * 之后每幕一个动作，第 n 幕把前 n 个字母换成动作：被换掉的字母牌画成爪印，
 * 唱到那一拍时小熊做动作，音频里也是动作的声音。
 * 小熊在左边，Bingo 在右边，字母牌排在画面上方。
 */

const FONT = 'Nunito, Arial, sans-serif'

/**
 * 字母的节拍（秒），与 tools/generate_bingo_audio.py 的 BEAT、TIMELINES 一致：
 * 第一个字母从 letters 开始，每拍一个，最后一句 "And Bingo was his name-o!" 在 O 之后一拍。
 */
const BEAT = 0.7
const TIMELINES = { first: { letters: 4.3 }, verse: { letters: 1.8 } }
const beatAt = (start: number, i: number) => start + i * BEAT
const lastLineAt = (start: number) => beatAt(start, BINGO_LETTERS.length)

const TILE_COLORS = ['#EB5757', '#F2994A', '#F2C94C', '#27AE60', '#2D9CDB']

/** 字母牌，原点在牌中心 */
export function LetterTile({ letter, index, size = 64 }: { letter: string; index: number; size?: number }) {
    const half = size / 2
    return (
        <g>
            <rect x={-half} y={-half + 4} width={size} height={size} rx={size * 0.22} fill="#00000022" />
            <rect x={-half} y={-half} width={size} height={size} rx={size * 0.22} fill={TILE_COLORS[index % TILE_COLORS.length]} />
            <text x={0} y={size * 0.25} textAnchor="middle" fontSize={size * 0.7} fontWeight="bold" fill="#FFFFFF" fontFamily={FONT}>
                {letter}
            </text>
        </g>
    )
}

/** 换成动作的字母：白底爪印，颜色沿用原来的字母牌 */
function PawTile({ index, size = 64 }: { index: number; size?: number }) {
    const half = size / 2
    const color = TILE_COLORS[index % TILE_COLORS.length]
    return (
        <g>
            <rect x={-half} y={-half + 4} width={size} height={size} rx={size * 0.22} fill="#00000022" />
            <rect x={-half} y={-half} width={size} height={size} rx={size * 0.22} fill="#FFFFFF" stroke={color} strokeWidth={5} />
            <g transform={`scale(${size / 64})`} fill={color}>
                <ellipse cx={0} cy={7} rx={13} ry={11} />
                <circle cx={-14} cy={-7} r={5.5} />
                <circle cx={-5} cy={-15} r={5.5} />
                <circle cx={5} cy={-15} r={5.5} />
                <circle cx={14} cy={-7} r={5.5} />
            </g>
        </g>
    )
}

/** 拍头、拍腿、拍肚子时左手抬起的位置，右手左右对称 */
const PAT_LIFT: Record<'head' | 'legs' | 'tummy', Point> = {
    head: [-34, -262],
    legs: [-48, -78],
    tummy: [-46, -86],
}
/** 拍手前左手张开的位置 */
const CLAP_OPEN: Point = [-54, -96]
const ACTION_DUR = 0.3

const mirror = ([x, y]: Point): Point => [-x, y]

const BEAR_X = 250
const GROUND_Y = 392
const BEAR_SCALE = 0.95

/** 在 beats 的每个时刻做一次动作的小熊 */
function ActionBear({ action, beats }: { action: ActionId; beats: number[] }) {
    const pose = ACTION_POSES[action]

    if (action === 'jump') {
        // 起跳与弹簧声同时开始，上升减速、下落加速
        return (
            <g>
                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="0 0;0 -90;0 0"
                    keyTimes="0;0.5;1"
                    calcMode="spline"
                    keySplines="0.2 0.6 0.4 1;0.6 0 0.8 0.4"
                    begin={beats.map((t) => `${t}s`).join(';')}
                    dur="0.5s"
                />
                <Bear {...pose} />
            </g>
        )
    }

    if (action === 'clap') {
        // 两手在节拍那一刻合上
        const together = pose.pawL as Point
        const begins = beats.map((t) => t - ACTION_DUR / 2)
        return (
            <Bear
                {...pose}
                pawL={CLAP_OPEN}
                pawR={mirror(CLAP_OPEN)}
                pawLMotion={{ values: [CLAP_OPEN, together, CLAP_OPEN], dur: ACTION_DUR, begins }}
                pawRMotion={{ values: [mirror(CLAP_OPEN), mirror(together), mirror(CLAP_OPEN)], dur: ACTION_DUR, begins }}
            />
        )
    }

    // 平时手放在拍的位置上，节拍前抬起，节拍那一刻落下
    const rest = pose.pawL as Point
    const lift = PAT_LIFT[action]
    const begins = beats.map((t) => t - ACTION_DUR)
    return (
        <Bear
            {...pose}
            pawLMotion={{ values: [rest, lift, rest], dur: ACTION_DUR, begins }}
            pawRMotion={{ values: [mirror(rest), mirror(lift), mirror(rest)], dur: ACTION_DUR, begins }}
        />
    )
}

// ===== 布景 =====

/** 农场布景，农场主题的故事和全景图也用 */
export function FarmYard() {
    return (
        <g>
            <rect width={800} height={450} fill="#BFE6FF" />
            <circle cx={738} cy={60} r={32} fill="#FFD84D" />
            <g fill="#FFFFFF">
                <ellipse cx={110} cy={150} rx={46} ry={16} />
                <ellipse cx={140} cy={138} rx={30} ry={16} />
                <ellipse cx={660} cy={150} rx={40} ry={14} />
            </g>
            <ellipse cx={170} cy={350} rx={320} ry={96} fill="#A8DC8E" />
            <ellipse cx={660} cy={356} rx={330} ry={104} fill="#9BD382" />
            {/* 红色谷仓 */}
            <rect x={648} y={208} width={116} height={132} fill="#D9534F" />
            <polygon points="636,214 706,156 776,214" fill="#B83B37" />
            <rect x={682} y={262} width={48} height={78} fill="#FFF6E5" />
            <path d="M682 262 L730 340 M730 262 L682 340" stroke="#D9534F" strokeWidth={5} />
            <circle cx={706} cy={196} r={11} fill="#FFF6E5" />
            {/* 栅栏 */}
            <g fill="#FFF6E5" stroke="#D9C29A" strokeWidth={2}>
                <rect x={0} y={300} width={640} height={9} />
                <rect x={0} y={322} width={640} height={9} />
                {Array.from({ length: 11 }, (_, i) => (
                    <rect key={i} x={10 + i * 60} y={286} width={12} height={58} rx={3} />
                ))}
            </g>
            <rect y={340} width={800} height={110} fill="#8BD17C" />
            <path
                d="M40 380 l6 -12 l6 12 M150 420 l6 -12 l6 12 M330 432 l6 -12 l6 12 M470 400 l6 -12 l6 12 M640 428 l6 -12 l6 12 M740 386 l6 -12 l6 12"
                stroke="#6FBF63"
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </g>
    )
}

/** 农夫的草帽，坐标同小熊 */
export function StrawHat() {
    return (
        <g>
            <ellipse cx={0} cy={-212} rx={74} ry={15} fill="#E8B84A" />
            <path d="M -40 -214 Q -40 -262 0 -262 Q 40 -262 40 -214 Z" fill="#F2C94C" />
            <rect x={-40} y={-232} width={80} height={12} fill="#E4574B" />
        </g>
    )
}

const TILE_Y = 70
const tileX = (i: number) => 400 + (i - 2) * 82

/**
 * 上方一排字母牌，前 replaced 个换成爪印。
 * popOnBeat 时每块牌在自己的节拍弹出（第一幕）；否则开场依次摆好，节拍到时跳一下。
 */
function LetterRow({ start, replaced, popOnBeat }: { start: number; replaced: number; popOnBeat: boolean }) {
    return (
        <g>
            {BINGO_LETTERS.map((letter, i) => {
                const beat = beatAt(start, i)
                const tile = i < replaced ? <PawTile index={i} /> : <LetterTile letter={letter} index={i} />
                if (popOnBeat) {
                    return (
                        <PopIn key={letter} x={tileX(i)} y={TILE_Y} begin={beat - 0.15}>
                            {tile}
                        </PopIn>
                    )
                }
                return (
                    <PopIn key={letter} x={tileX(i)} y={TILE_Y} begin={0.2 + i * 0.12}>
                        <g>
                            <animateTransform attributeName="transform" type="scale" values="1;1.3;1" begin={`${beat - 0.1}s`} dur="0.35s" />
                            {tile}
                        </g>
                    </PopIn>
                )
            })}
        </g>
    )
}

/** 在 begins 的每个时刻闪现一下 */
function Flash({ begins, children }: { begins: number[]; children: React.ReactNode }) {
    return (
        <g opacity={0}>
            <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.15;0.7;1"
                begin={begins.map((t) => `${t}s`).join(';')}
                dur="0.65s"
            />
            {children}
        </g>
    )
}

/** Bingo：跟着节拍点头，唱到最后一句时开心地蹦几下，冒出爱心 */
function Bingo({ last, enter = false }: { last: number; enter?: boolean }) {
    const dog = (
        <Bob dy={22} dur={0.45} begin={last} repeat={3} bounce>
            <Bob dy={5} dur={BEAT}>
                <Dog animate />
            </Bob>
        </Bob>
    )
    return (
        <g>
            <g transform={`translate(560 ${GROUND_Y}) scale(1.15)`}>
                {enter ? (
                    <SlideIn dx={380} begin={0.2} dur={0.9}>
                        {dog}
                    </SlideIn>
                ) : (
                    dog
                )}
            </g>
            {[
                [600, 190, 0],
                [640, 160, 0.25],
                [580, 150, 0.5],
            ].map(([x, y, delay]) => (
                <PopIn key={delay} x={x} y={y} begin={last + delay}>
                    <path d="M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z" fill="#F07AA8" />
                </PopIn>
            ))}
        </g>
    )
}

// ===== 各幕 =====

/** bingo：戴草帽的农夫小熊指着小狗，字母牌一拍一个弹出来 */
export function BingoScene() {
    const { letters } = TIMELINES.first
    return (
        <Scene>
            <FarmYard />
            <LetterRow start={letters} replaced={0} popOnBeat />
            <g transform={`translate(${BEAR_X} ${GROUND_Y}) scale(${BEAR_SCALE})`}>
                <Bob dy={4} dur={BEAT}>
                    <Bear mouth="open" armR={60} />
                    <StrawHat />
                </Bob>
            </g>
            <Bingo last={lastLineAt(letters)} enter />
        </Scene>
    )
}

const ACTION_ORDER: ActionId[] = ['clap', 'jump', 'head', 'legs', 'tummy']
const ACTION_SHOUT: Record<ActionId, string> = {
    clap: 'Clap!',
    jump: 'Jump!',
    head: 'Pat!',
    legs: 'Pat!',
    tummy: 'Pat!',
}

/** 第 n 个动作的那一幕：前 n 个字母换成这个动作 */
function VerseScene({ action }: { action: ActionId }) {
    const { letters } = TIMELINES.verse
    const replaced = ACTION_ORDER.indexOf(action) + 1
    const beats = Array.from({ length: replaced }, (_, i) => beatAt(letters, i))

    return (
        <Scene>
            <FarmYard />
            <LetterRow start={letters} replaced={replaced} popOnBeat={false} />
            {action === 'jump' && (
                <ellipse cx={BEAR_X} cy={GROUND_Y + 2} rx={66} ry={10} fill="#6FAE5F" opacity={0.6}>
                    <animate attributeName="rx" values="66;38;66" keyTimes="0;0.5;1" begin={beats.map((t) => `${t}s`).join(';')} dur="0.5s" />
                </ellipse>
            )}
            <g transform={`translate(${BEAR_X} ${GROUND_Y}) scale(${BEAR_SCALE})`}>
                <Bob dy={4} dur={BEAT}>
                    <ActionBear action={action} beats={beats} />
                </Bob>
            </g>
            <Flash begins={beats.map((t) => t - 0.05)}>
                <SpeechBubble x={410} y={176} text={ACTION_SHOUT[action]} color="#D9472F" size={34} />
            </Flash>
            <Bingo last={lastLineAt(letters)} />
        </Scene>
    )
}

export const ClapScene = () => <VerseScene action="clap" />
export const JumpScene = () => <VerseScene action="jump" />
export const HeadScene = () => <VerseScene action="head" />
export const LegsScene = () => <VerseScene action="legs" />
export const TummyScene = () => <VerseScene action="tummy" />
