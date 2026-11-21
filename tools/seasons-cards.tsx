/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { BirchTree, Cloud, LittleFlower, MapleLeaf, Outdoor, Snowflake, Snowman, SnowyHouse, SunFace, Tree, Tulip } from '../src/components/story/seasonsArt'
import { LEAF_COLORS } from '../src/components/story/seasonsThings'

/**
 * 儿歌 The Seasons Song 的单词卡，由 tools/generate_seasons_song_images.cjs 渲染到 public/images/seasons/song-*.svg：
 * - song-spring / song-summer / song-fall / song-winter  圆角框里的季节风景，各自只画本季节的东西：
 *   只有夏天有太阳、只有春天有花、只有秋天有落叶、只有冬天有雪，"Where is the sun?" 这类题不会有两个答案
 * - song-flowers / song-sun / song-leaves / song-snow    圆形衬底上的单个东西，song-sun 也是贴纸
 */

/** ring 是圆形衬底的描边，衬底下沿是白色时用来和白底分开 */
function Card({ id, bg, ring, children }: { id: string; bg: string; ring?: string; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <clipPath id={id}>
                <circle cx={200} cy={150} r={118} />
            </clipPath>
            <g clipPath={`url(#${id})`}>
                <rect width={400} height={300} fill={bg} />
                {children}
            </g>
            {ring && <circle cx={200} cy={150} r={118} fill="none" stroke={ring} strokeWidth={4} />}
        </svg>
    )
}

/** 场景画面高度撑满框，左右各裁掉一点（画布 x < 90 和 x > 710 的部分看不到） */
const FRAME = { x: 16, y: 16, w: 368, h: 268 }
const FRAME_SCALE = FRAME.h / 450
const FRAME_DX = FRAME.x + (FRAME.w - 800 * FRAME_SCALE) / 2

function SceneCard({ id, children }: { id: string; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <clipPath id={id}>
                <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} rx={22} />
            </clipPath>
            <g clipPath={`url(#${id})`}>
                <g transform={`translate(${FRAME_DX} ${FRAME.y}) scale(${FRAME_SCALE})`}>{children}</g>
            </g>
            <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} rx={22} fill="none" stroke="#E3D3BC" strokeWidth={4} />
        </svg>
    )
}

const GROUND_FLOWERS: Array<[number, number, string]> = [
    [130, 400, '#FFFFFF'],
    [330, 420, '#F7C948'],
    [370, 380, '#FF8FB3'],
]

const TULIPS: Array<[number, number, string]> = [
    [430, 400, '#F07AA8'],
    [490, 384, '#EB5757'],
    [550, 404, '#B98AE0'],
    [610, 386, '#F7C948'],
    [670, 402, '#F07AA8'],
]

/** 秋天风景里正在飘的叶子 */
const FALLING_LEAVES: Array<[number, number, number]> = [
    [250, 250, 30],
    [400, 190, 200],
    [450, 300, 120],
    [620, 220, 300],
    [180, 300, 80],
]

const LEAF_PILE: Array<[number, number, number]> = [
    [240, 400, 20],
    [300, 418, 110],
    [360, 404, 200],
    [420, 424, 60],
    [520, 410, 300],
    [580, 428, 160],
]

/** 冬天风景里的雪花，位置按序号错开 */
const SNOW_DOTS = Array.from({ length: 40 }, (_, i) => [100 + ((i * 157) % 600), 20 + ((i * 97) % 300), 3 + (i % 3) * 1.5])

/** 一束花和三片叶子：x, y, 颜色, 旋转角度 */
const BUNCH: Array<[number, number, string, number]> = [
    [150, 262, '#B98AE0', -12],
    [250, 262, '#F7C948', 12],
    [200, 256, '#F07AA8', 0],
]

const LEAVES: Array<[number, number, string, number]> = [
    [150, 120, '#E4572E', -20],
    [258, 128, '#F29A3A', 25],
    [204, 206, '#F7C948', 5],
]

const CARDS: Record<string, React.ReactElement> = {
    'song-spring': (
        <SceneCard id="card-spring">
            <Outdoor season="spring" />
            <Cloud x={330} y={80} />
            <Cloud x={590} y={70} size={0.7} />
            <Tree x={230} y={348} leaf="#FFCFE0" spots={['#FF8FB3', '#FFFFFF', '#FFB0CB']} />
            {GROUND_FLOWERS.map(([x, y, color]) => (
                <LittleFlower key={x} x={x} y={y} color={color} />
            ))}
            {TULIPS.map(([x, y, color]) => (
                <g key={x} transform={`translate(${x} ${y}) scale(1.4)`}>
                    <Tulip color={color} />
                </g>
            ))}
        </SceneCard>
    ),
    'song-summer': (
        <SceneCard id="card-summer">
            <Outdoor season="summer" />
            <Cloud x={300} y={70} size={0.8} />
            <Tree x={230} y={350} leaf="#5FB45A" spots={['#4A9A47', '#7CCB6E']} />
            <Tree x={660} y={352} size={0.7} leaf="#5FB45A" spots={['#4A9A47', '#7CCB6E']} />
            <g transform="translate(500 130)">
                <SunFace r={60} />
            </g>
            {[400, 470, 540].map((x) => (
                <path key={x} d={`M${x} 320 q8 -10 0 -20 q-8 -10 0 -20 q8 -10 0 -20`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
            ))}
        </SceneCard>
    ),
    'song-fall': (
        <SceneCard id="card-fall">
            <Outdoor season="fall" />
            <Cloud x={560} y={70} size={0.8} />
            <Tree x={320} y={348} size={1.1} leaf="#F7C948" spots={LEAF_COLORS} />
            <Tree x={590} y={346} size={0.8} leaf="#F29A3A" spots={['#F7C948', '#E4572E']} />
            {[...FALLING_LEAVES, ...LEAF_PILE].map(([x, y, rotate], i) => (
                <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate})`}>
                    <MapleLeaf color={LEAF_COLORS[i % LEAF_COLORS.length]} size={1.4} />
                </g>
            ))}
        </SceneCard>
    ),
    'song-winter': (
        <SceneCard id="card-winter">
            <Outdoor season="winter" />
            <BirchTree x={190} />
            <SnowyHouse x={600} y={332} />
            <g transform="translate(400 412)">
                <Snowman />
            </g>
            {SNOW_DOTS.map(([x, y, r]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#FFFFFF" />
            ))}
        </SceneCard>
    ),
    'song-flowers': (
        <Card id="card-flowers" bg="#E8F6E0">
            {BUNCH.map(([x, y, color, tilt]) => (
                <g key={x} transform={`translate(${x} ${y}) rotate(${tilt}) scale(1.7)`}>
                    <Tulip color={color} />
                </g>
            ))}
        </Card>
    ),
    'song-sun': (
        <Card id="card-sun" bg="#DDEFFC">
            <g transform="translate(200 150)">
                <SunFace r={56} />
            </g>
        </Card>
    ),
    'song-leaves': (
        <Card id="card-leaves" bg="#FFF1DC">
            {LEAVES.map(([x, y, color, rotate]) => (
                <g key={x} transform={`translate(${x} ${y}) rotate(${rotate})`}>
                    <MapleLeaf color={color} size={3} />
                </g>
            ))}
        </Card>
    ),
    'song-snow': (
        <Card id="card-snow" bg="#DCEEFB" ring="#A9CDEA">
            <ellipse cx={200} cy={290} rx={170} ry={70} fill="#FFFFFF" />
            <g transform="translate(200 130)">
                <Snowflake color="#4F98CF" size={4} />
            </g>
            {[
                [118, 100],
                [288, 92],
                [300, 186],
                [104, 190],
            ].map(([x, y]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                    <Snowflake color="#8CC3EA" size={1.6} />
                </g>
            ))}
        </Card>
    ),
}

export function renderCards(): Record<string, string> {
    return Object.fromEntries(Object.entries(CARDS).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
