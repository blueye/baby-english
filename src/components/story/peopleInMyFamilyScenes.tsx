import React from 'react'
import { ArmMotion } from './Bear'
import { FamilyFigure, PersonProps } from './Family'
import { FIGURE_BOX, FamilyPerson, SONG_PHOTO_LAYOUT } from './familyLayout'
import { CHORUS_AT, SONG_PERSON, SongWord, waveArm, wavePose } from './familySong'
import { Bob, Living, PopIn, Scene, Sparkle, SpeechBubble } from './sceneKit'

/**
 * 儿歌 "The People in My Family" 的 10 幕动画：小主人公站在左边唱，家人两位一段登场，
 * 唱到副歌 "Say hello to the people in my family!" 时大家一起挥手、冒出 "Hello!"；
 * 最后一幕全家一个接一个站出来，一起挥手。各幕的时间与 familySong.ts 的 CHORUS_AT 对齐。
 */

const GROUND = 400
const NARRATOR_X = 150
/** 一段里两位家人站的位置 */
const SLOT_X = [440, 640]
const ADULT_SCALE = 0.92
const KID_SCALE = 1.1

const KIDS: FamilyPerson[] = ['brother', 'sister', 'cousin', 'me']
const scaleOf = (who: FamilyPerson) => (KIDS.includes(who) ? KID_SCALE : ADULT_SCALE)

const HEART = 'M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z'
const FLAG_COLORS = ['#EB5757', '#F2C94C', '#56CCF2', '#6FCF97', '#BB6BD9']
const BANNER_TEXT = 'HELLO'

/** 墙上挂的彩旗，中间五面拼出 HELLO */
export function Bunting() {
    const count = 13
    const lineY = (x: number) => 10 + 18 * (1 - ((x - 400) / 400) ** 2)
    const first = Math.floor((count - BANNER_TEXT.length) / 2)
    return (
        <g>
            <path d="M 0 10 Q 400 46 800 10" stroke="#B5835A" strokeWidth={3} fill="none" />
            {Array.from({ length: count }, (_, i) => {
                const x = 30 + (i * 740) / (count - 1)
                const y = lineY(x)
                const letter = BANNER_TEXT[i - first]
                return (
                    <g key={i} transform={`translate(${x} ${y})`}>
                        <path d="M -22 0 L 22 0 L 0 34 Z" fill={FLAG_COLORS[i % FLAG_COLORS.length]} />
                        {letter && (
                            <text x={0} y={18} textAnchor="middle" fontSize={17} fontWeight="bold" fill="#FFFFFF" fontFamily="Nunito, Arial, sans-serif">
                                {letter}
                            </text>
                        )}
                    </g>
                )
            })}
        </g>
    )
}

/** 从手臂垂下抬到举起，挥三下后停在举起的位置 */
function waveMotion(begin: number): ArmMotion {
    return { values: [10, 150, 118, 150, 118, 150, 118, 150], dur: 2.4, begin, repeat: 1 }
}

/** 挥手，begin 之前手臂垂着；用哪只手见 waveArm */
function waveProps(who: FamilyPerson, begin: number, prefer?: 'L' | 'R'): PersonProps {
    return waveArm(who, prefer) === 'L' ? { armLMotion: waveMotion(begin) } : { armRMotion: waveMotion(begin) }
}

/** 一位家人：enter 时弹出来，waveAt 时挥手并冒出 "Hello!"；arm 是想用来挥手的那只手 */
function Member({ who, x, enter, waveAt, arm }: { who: FamilyPerson; x: number; enter?: number; waveAt?: number; arm?: 'L' | 'R' }) {
    const scale = scaleOf(who)
    const figure = (
        <g transform={`scale(${scale})`}>
            <FamilyFigure who={who} mouth="open" {...(waveAt !== undefined ? waveProps(who, waveAt, arm) : {})} />
        </g>
    )
    const top = GROUND - FIGURE_BOX[who].height * scale
    return (
        <g>
            {enter !== undefined ? (
                <PopIn x={x} y={GROUND} begin={enter}>
                    {figure}
                </PopIn>
            ) : (
                <g transform={`translate(${x} ${GROUND})`}>{figure}</g>
            )}
            {waveAt !== undefined && (
                <PopIn x={x + 56} y={top - 30} begin={waveAt + 0.3}>
                    <SpeechBubble x={0} y={0} text="Hello!" size={26} />
                </PopIn>
            )}
        </g>
    )
}

/** 唱歌的小主人公，站在左边指着家人；副歌时另一只手也挥起来 */
function Narrator({ waveAt }: { waveAt?: number }) {
    return (
        <g transform={`translate(${NARRATOR_X} ${GROUND}) scale(${KID_SCALE})`}>
            <FamilyFigure who="me" mouth="open" armR={70} {...(waveAt !== undefined ? { armLMotion: waveMotion(waveAt) } : {})} />
        </g>
    )
}

function SongRoom({ children }: { children: React.ReactNode }) {
    return (
        <Scene>
            <Living />
            <Bunting />
            {children}
        </Scene>
    )
}

/** 一段的第一幕：第一位家人登场，挥手打招呼 */
function FirstScene({ word }: { word: SongWord }) {
    return (
        <SongRoom>
            <Narrator />
            <Member who={SONG_PERSON[word]} x={SLOT_X[0]} enter={0.2} waveAt={0.8} arm="L" />
            <Sparkle x={SLOT_X[0] - 90} y={170} begin={0.6} color="#FFD84D" />
        </SongRoom>
    )
}

/** 一段的第二幕：第二位家人登场，唱到副歌两人一起挥手说 Hello */
function SecondScene({ first, second }: { first: SongWord; second: SongWord }) {
    return (
        <SongRoom>
            <Narrator waveAt={CHORUS_AT.pair} />
            <Member who={SONG_PERSON[first]} x={SLOT_X[0]} waveAt={CHORUS_AT.pair} arm="L" />
            <Member who={SONG_PERSON[second]} x={SLOT_X[1]} enter={0.2} waveAt={CHORUS_AT.pair} />
        </SongRoom>
    )
}

/** 全家站在一起，位置见 SONG_PHOTO_LAYOUT；popIn 时一个接一个弹出来，waveAt 时一起挥手，raised 时手举着不动 */
export function SongFamilyGroup({ popIn = false, waveAt, raised = false }: { popIn?: boolean; waveAt?: number; raised?: boolean }) {
    return (
        <g>
            {SONG_PHOTO_LAYOUT.map(({ who, x, y, scale }, i) => {
                const pose = raised ? wavePose(who) : waveAt !== undefined ? waveProps(who, waveAt) : {}
                const figure = (
                    <g transform={`scale(${scale})`}>
                        <FamilyFigure who={who} {...pose} />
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

export const MommyScene = () => <FirstScene word="mommy" />
export const DaddyScene = () => <SecondScene first="mommy" second="daddy" />
export const SisterScene = () => <FirstScene word="sister" />
export const BrotherScene = () => <SecondScene first="sister" second="brother" />
export const UncleScene = () => <FirstScene word="uncle" />
export const AuntScene = () => <SecondScene first="uncle" second="aunt" />
export const GrandmaScene = () => <FirstScene word="grandma" />
export const GrandpaScene = () => <SecondScene first="grandma" second="grandpa" />

/** cousin：表姐蹦蹦跳跳地跑出来挥手 */
export function CousinScene() {
    return (
        <SongRoom>
            <Narrator />
            <PopIn x={540} y={GROUND} begin={0.2}>
                <Bob dy={18} dur={0.5} begin={0.7} repeat={4} bounce>
                    <g transform={`scale(${KID_SCALE * 1.05})`}>
                        <FamilyFigure who="cousin" mouth="open" {...waveProps('cousin', 0.7)} />
                    </g>
                </Bob>
            </PopIn>
            <Sparkle x={430} y={180} begin={0.8} size={1.2} color="#FFD84D" />
            <Sparkle x={660} y={150} begin={1.2} color="#FFD84D" />
        </SongRoom>
    )
}

/** family：全家一个接一个站出来，唱到副歌一起挥手，满屏爱心 */
export function FamilyScene() {
    return (
        <Scene>
            <Living rug={false} />
            <Bunting />
            <SongFamilyGroup popIn waveAt={CHORUS_AT.family} />
            {/* 爱心落在后排大人的头之间，不挡住彩旗 */}
            {[
                [397, 92, 0],
                [275, 96, 0.3],
                [520, 96, 0.5],
                [157, 100, 0.7],
                [642, 100, 0.9],
            ].map(([x, y, delay]) => {
                const begin = CHORUS_AT.family + delay
                return (
                    <g key={delay} transform={`translate(${x} ${y})`}>
                        <Bob dy={8} dur={1.2} begin={begin}>
                            <PopIn x={0} y={0} begin={begin}>
                                <path d={HEART} transform="scale(1.2)" fill="#F07AA8" />
                            </PopIn>
                        </Bob>
                    </g>
                )
            })}
        </Scene>
    )
}
