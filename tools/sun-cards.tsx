/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import Bear from '../src/components/story/Bear'
import { Cloud, Outdoor, SunFace } from '../src/components/story/seasonsArt'
import { Card, SceneCard, renderAll } from './cardKit'

/**
 * Good Morning, Sun 主题（Unit 1）的图片，由 `node tools/generate_cards.cjs sun` 渲染到 public/images/sun/：
 * - sun.svg、cloud.svg、moon.svg  单词卡，sun 也是贴纸
 * - morning.svg  小熊向太阳招手，单词 morning 和句子 Good morning!
 * - clouds-2.svg、clouds-3.svg、clouds-5.svg  天上两朵、三朵、五朵云
 * 晚上睡觉的图沿用 public/images/picnic/sleep.svg。
 */

const NIGHT = '#2C3E70'
const MOON = '#FFF3B0'

const STARS: Array<[number, number, number]> = [
    [120, 110, 1],
    [270, 95, 0.8],
    [285, 205, 1.1],
    [140, 200, 0.7],
]

/** 云朵摆得互不重叠，数的时候一朵一朵分得清 */
const CLOUDS: Record<number, Array<[number, number]>> = {
    2: [
        [250, 140],
        [550, 150],
    ],
    3: [
        [190, 120],
        [400, 200],
        [610, 120],
    ],
    5: [
        [180, 95],
        [400, 85],
        [620, 95],
        [290, 205],
        [510, 205],
    ],
}

function CloudsCard({ n }: { n: number }) {
    return (
        <SceneCard id={`card-clouds-${n}`}>
            <Outdoor season="summer" />
            {CLOUDS[n].map(([x, y], i) => (
                <Cloud key={i} x={x} y={y} size={1.35} drift={0} />
            ))}
        </SceneCard>
    )
}

const CARDS: Record<string, React.ReactElement> = {
    sun: (
        <Card bg="#DCEFFB">
            <g transform="translate(200 150) scale(1.7)">
                <SunFace r={40} />
            </g>
        </Card>
    ),
    cloud: (
        <Card bg="#A6DDFB">
            <Cloud x={200} y={172} size={2.3} drift={0} />
        </Card>
    ),
    moon: (
        <Card bg={NIGHT}>
            <circle cx={192} cy={150} r={64} fill={MOON} />
            <circle cx={222} cy={128} r={56} fill={NIGHT} />
            {STARS.map(([x, y, s], i) => (
                <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill={MOON} />
            ))}
        </Card>
    ),
    morning: (
        <SceneCard id="card-morning">
            <Outdoor season="summer" />
            <g transform="translate(540 120)">
                <SunFace r={50} />
            </g>
            <Cloud x={230} y={90} size={0.9} drift={0} />
            <g transform="translate(320 430) scale(1.05)">
                <Bear eyes="happy" mouth="big" armR={150} />
            </g>
        </SceneCard>
    ),
    'clouds-2': <CloudsCard n={2} />,
    'clouds-3': <CloudsCard n={3} />,
    'clouds-5': <CloudsCard n={5} />,
}

export function renderCards(): Record<string, string> {
    return renderAll(CARDS)
}
