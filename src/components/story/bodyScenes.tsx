import BodyKid, { BodyKidProps } from './BodyKid'
import { BodyPart, PART_SPOTS, Point, SONG_LINES, SQUAT_DROP, SongToken, tokenAt } from './bodyThings'
import { Living, Scene } from './sceneKit'

/**
 * 儿歌 "Head, Shoulders, Knees and Toes" 的 4 幕动画。
 * 唱到哪个部位，小朋友就摸哪里（摸膝盖、脚趾时蹲下），那个部位亮起黄圈，右边弹出这个词；
 * 姿势按 SONG_LINES 的节拍切换，和音频对上。
 */

const FONT = 'Nunito, Arial, sans-serif'
const KID_X = 300
const KID_Y = 430
const KID_SCALE = 1.05

const pair = (hand: Point, elbow?: Point): BodyKidProps => ({
    handL: [-hand[0], hand[1]],
    handR: hand,
    ...(elbow ? { elbowL: [-elbow[0], elbow[1]] as Point, elbowR: elbow } : {}),
})

/** 摸每个部位的姿势；摸鼻子、嘴巴只用右手 */
const POSES: Record<BodyPart, BodyKidProps> = {
    head: { ...pair([28, -352]), mouth: 'open' },
    shoulder: { ...pair([42, -238], [80, -168]), mouth: 'open' },
    knee: { ...pair([64, -60]), squat: true, mouth: 'open' },
    toe: { ...pair([20, -6]), squat: true, mouth: 'open' },
    eye: { ...pair([20, -306], [86, -246]) },
    ear: { ...pair([60, -300], [94, -236]), mouth: 'open' },
    mouth: { handR: [6, -266], elbowR: [62, -196] },
    nose: { handR: [10, -288], elbowR: [64, -214], mouth: 'open' },
    arm: { ...pair([134, -330]), mouth: 'open' },
    leg: { ...pair([24, -110], [70, -168]), mouth: 'open' },
    hand: { ...pair([98, -262], [92, -192]), openHands: true, mouth: 'open' },
    foot: { mouth: 'open' },
}

/** 亮圈的位置：蹲下时膝盖在两边 */
function glowSpots(part: BodyPart): Array<[number, number, number]> {
    if (part === 'knee') {
        return [
            [-66, -56, 17],
            [66, -56, 17],
        ]
    }
    // 举起来的手臂和张开的手不在站好时的位置
    if (part === 'arm') {
        return [
            [-91, -279, 20],
            [91, -279, 20],
        ]
    }
    if (part === 'hand') {
        return [
            [-98, -268, 26],
            [98, -268, 26],
        ]
    }
    return PART_SPOTS[part].map(([x, y, r]) => [x, y + (POSES[part].squat ? SQUAT_DROP : 0), r + 4])
}

interface Window {
    part?: BodyPart
    token: SongToken
    from: number
    to: number
}

/** 每个部位词从它开始唱，到下一个部位词开始为止；"and" 不切换 */
function windows(tokens: SongToken[]): Window[] {
    const parts = tokens.filter((t) => t.part)
    return parts.map((token, i) => ({
        part: token.part,
        token,
        from: tokenAt(token) - 0.05,
        to: i + 1 < parts.length ? tokenAt(parts[i + 1]) - 0.05 : tokenAt(token) + 1.2,
    }))
}

/** 在 [from, to) 时间段里显示，其余时间隐藏 */
function Show({ spans, children }: { spans: Array<[number, number]>; children: React.ReactNode }) {
    return (
        <g opacity={0}>
            {spans.map(([from, to]) => (
                <set key={from} attributeName="opacity" to="1" begin={`${from}s`} end={`${to}s`} />
            ))}
            {children}
        </g>
    )
}

function SongScene({ line }: { line: number }) {
    const spans = windows(SONG_LINES[line])
    const used = [...new Set(spans.map((s) => s.part!))]
    const first = spans[0].from
    const last = spans[spans.length - 1].to

    return (
        <Scene>
            <Living />
            <g transform={`translate(${KID_X} ${KID_Y}) scale(${KID_SCALE})`}>
                {/* 开头和结尾站好 */}
                <g opacity={1}>
                    <set attributeName="opacity" to="0" begin={`${first}s`} end={`${last}s`} />
                    <BodyKid />
                </g>
                {used.map((part) => {
                    const own = spans.filter((s) => s.part === part).map((s): [number, number] => [s.from, s.to])
                    return (
                        <Show key={part} spans={own}>
                            <BodyKid {...POSES[part]} />
                            {glowSpots(part).map(([x, y, r]) => (
                                <circle key={`${x}`} cx={x} cy={y} r={r} fill="#FFE082" fillOpacity={0.35} stroke="#FFC107" strokeWidth={5} />
                            ))}
                        </Show>
                    )
                })}
            </g>
            {spans.map((s) => (
                <Show key={s.from} spans={[[s.from, s.to]]}>
                    <text x={600} y={250} textAnchor="middle" fontSize={84} fontWeight="bold" fill="#F2994A" stroke="#FFFFFF" strokeWidth={6} paintOrder="stroke" fontFamily={FONT}>
                        {s.token.word.toLowerCase()}
                    </text>
                </Show>
            ))}
        </Scene>
    )
}

export const HeadShouldersScene = () => <SongScene line={0} />
export const EyesEarsScene = () => <SongScene line={1} />
export const ArmsLegsScene = () => <SongScene line={2} />
export const HeadShouldersAgainScene = () => <SongScene line={3} />
