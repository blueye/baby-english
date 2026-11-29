/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import Bear from '../src/components/story/Bear'
import { BearInBed, BreakfastBowl, MilkGlass, PicnicBasket, PicnicBlanket, Sunrise, Toothbrush } from '../src/components/story/picnicArt'
import { RoomWalls } from '../src/components/story/sceneKit'
import { SkyWindow } from '../src/components/story/socialScenes'
import { Card, SceneCard, renderAll } from './cardKit'

/**
 * 野餐主题（Picnic Unit 1）的图片，由 `node tools/generate_cards.cjs picnic` 渲染到 public/images/picnic/：
 * - morning.svg  日出，单词 morning，也是贴纸
 * - wake.svg / sleep.svg  白天在床上伸懒腰的小熊和晚上睡着的小熊
 * - face.svg、milk.svg、teeth.svg、breakfast.svg  早上做的事
 * - picnic.svg  野餐布和野餐篮
 * 晴天和雨天沿用 public/images/water/ 的 sunny.svg、rainy.svg。
 */

function Bedroom({ id, night, children }: { id: string; night: boolean; children: React.ReactNode }) {
    return (
        <SceneCard id={id}>
            <RoomWalls />
            <SkyWindow x={150} y={60} night={night} />
            <g transform="translate(530 420) scale(1.2)">{children}</g>
        </SceneCard>
    )
}

const DROPS: Array<[number, number]> = [
    [-78, -6],
    [80, -14],
    [-64, 52],
    [70, 46],
]

const CARDS: Record<string, React.ReactElement> = {
    morning: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <clipPath id="card-morning">
                <rect x={16} y={16} width={368} height={268} rx={22} />
            </clipPath>
            <g clipPath="url(#card-morning)">
                <Sunrise />
            </g>
            <rect x={16} y={16} width={368} height={268} rx={22} fill="none" stroke="#E3D3BC" strokeWidth={4} />
        </svg>
    ),
    wake: (
        <Bedroom id="card-wake" night={false}>
            <BearInBed awake stretch={false} />
        </Bedroom>
    ),
    sleep: (
        <Bedroom id="card-sleep" night>
            <BearInBed awake={false} />
            <g fontFamily="Nunito, Arial, sans-serif" fontWeight="bold" fill="#7C8FC9">
                <text x={0} y={-190} fontSize={34}>Z</text>
                <text x={28} y={-222} fontSize={44}>Z</text>
            </g>
        </Bedroom>
    ),
    face: (
        <Card bg="#DDF1FA">
            <g transform="translate(200 315) scale(1.05)">
                <Bear headOnly eyes="squeeze" mouth="big" />
            </g>
            <g transform="translate(200 137)">
                {DROPS.map(([x, y], i) => (
                    <path key={i} d={`M${x} ${y - 14} Q${x + 10} ${y} ${x} ${y + 7} Q${x - 10} ${y} ${x} ${y - 14} Z`} fill="#5BB8E8" />
                ))}
                {[
                    [-34, -76, 13],
                    [30, -84, 10],
                    [2, -104, 15],
                ].map(([x, y, r], i) => (
                    <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" fillOpacity={0.8} stroke="#9CD3EE" strokeWidth={2.5} />
                ))}
            </g>
        </Card>
    ),
    milk: (
        <Card bg="#E3F2FD">
            <g transform="translate(200 250) scale(2.6)">
                <MilkGlass />
            </g>
        </Card>
    ),
    teeth: (
        <Card bg="#E4F6EA">
            <g transform="translate(196 168) scale(1.25)">
                <Toothbrush />
            </g>
        </Card>
    ),
    breakfast: (
        <Card bg="#FFF1D6">
            <g transform="translate(190 220) scale(1.2)">
                <BreakfastBowl />
            </g>
        </Card>
    ),
    picnic: (
        <Card bg="#DDF2D0">
            <g transform="translate(200 205) scale(0.78)">
                <PicnicBlanket />
            </g>
            <g transform="translate(200 214) scale(1.45)">
                <PicnicBasket />
            </g>
        </Card>
    ),
}

export function renderCards(): Record<string, string> {
    return renderAll(CARDS)
}
