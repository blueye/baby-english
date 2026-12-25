import React from 'react'
import Bear, { Point } from './Bear'
import { Ring } from './bellThings'

/**
 * 儿歌 Jingle Jingle Little Bell 的小铃铛和摇铃的小熊，bellScenes.tsx 和 tools/bell-cards.tsx 共用。
 */

type BearProps = React.ComponentProps<typeof Bear>

const GOLD = '#F7C948'
const GOLD_DARK = '#D99A1E'
const RED = '#E53935'
const RED_DARK = '#B71C1C'

/** 系着红蝴蝶结的金色小铃铛；原点在提绳顶端（手抓的地方），铃铛朝 +y 挂下来，高约 82 */
export function Bell({ size = 1 }: { size?: number }) {
    return (
        <g transform={`scale(${size})`}>
            <ellipse cx={0} cy={9} rx={6} ry={10} fill="none" stroke={RED} strokeWidth={4} />
            <circle cx={0} cy={75} r={7} fill={GOLD_DARK} />
            <path
                d="M -14 24 Q -22 26 -22 46 Q -22 58 -30 64 Q -33 70 -24 71 L 24 71 Q 33 70 30 64 Q 22 58 22 46 Q 22 26 14 24 Q 0 19 -14 24 Z"
                fill={GOLD}
                stroke={GOLD_DARK}
                strokeWidth={3}
                strokeLinejoin="round"
            />
            <path d="M -13 32 Q -17 44 -15 56" stroke="#FFF1A8" strokeWidth={5} strokeLinecap="round" fill="none" />
            <ellipse cx={0} cy={68} rx={27} ry={4} fill={GOLD_DARK} />
            <path d="M 0 21 L -17 12 Q -21 21 -17 30 Z" fill={RED} stroke={RED_DARK} strokeWidth={2} strokeLinejoin="round" />
            <path d="M 0 21 L 17 12 Q 21 21 17 30 Z" fill={RED} stroke={RED_DARK} strokeWidth={2} strokeLinejoin="round" />
            <circle cx={0} cy={21} r={5} fill={RED_DARK} />
        </g>
    )
}

/** 半拍一个关键帧：每拍摇到一侧，铃声在这时响起；首尾停在原位 */
function swingKeys<T>(count: number, rest: T, right: T, left: T): T[] {
    return [rest, ...Array.from({ length: count }, (_, i) => [i % 2 ? left : right, rest]).flat()]
}

/** 铃铛两侧的叮铃线，每下铃声闪一次 */
function JingleMarks({ ring }: { ring: Ring }) {
    return (
        <g stroke={GOLD_DARK} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0}>
            <animate
                attributeName="opacity"
                values="1;0"
                dur={`${ring.every}s`}
                begin={`${ring.loop ? 0 : ring.begin}s`}
                repeatCount={ring.loop ? 'indefinite' : ring.count}
            />
            <path d="M -42 34 Q -50 48 -42 62 M -54 26 Q -66 48 -54 70" />
            <path d="M 42 34 Q 50 48 42 62 M 54 26 Q 66 48 54 70" />
        </g>
    )
}

/**
 * 右手提着铃铛的小熊；paw 是右手掌的位置（小熊坐标），铃铛挂在手下面。
 * 摇铃时手左右摆 reach，铃铛跟着甩 swing 度：慢摇幅度大，快摇幅度小。
 */
export function RingingBear({ paw, ring, reach = 12, swing = 20, ...bear }: { paw: Point; ring?: Ring; reach?: number; swing?: number } & Omit<BearProps, 'pawR' | 'pawRMotion'>) {
    const paws = ring && swingKeys<Point>(ring.count, paw, [paw[0] + reach, paw[1]], [paw[0] - reach, paw[1]])
    const timing = ring && {
        dur: `${ring.count * ring.every}s`,
        begin: `${ring.loop ? 0 : ring.begin - ring.every / 2}s`,
        repeatCount: ring.loop ? 'indefinite' : 1,
    }
    return (
        <g>
            <Bear
                {...bear}
                pawR={paw}
                pawRMotion={ring && paws && { values: paws, dur: ring.count * ring.every, begins: ring.loop ? undefined : [ring.begin - ring.every / 2] }}
            />
            <g transform={`translate(${paw[0]} ${paw[1]})`}>
                {paws && <animateTransform attributeName="transform" type="translate" values={paws.map((p) => p.join(' ')).join(';')} {...timing} />}
                <g>
                    {ring && <animateTransform attributeName="transform" type="rotate" values={swingKeys(ring.count, 0, swing, -swing).join(';')} {...timing} />}
                    <Bell />
                </g>
                {ring && <JingleMarks ring={ring} />}
            </g>
        </g>
    )
}
