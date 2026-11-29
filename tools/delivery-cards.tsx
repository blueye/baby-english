/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import Bear from '../src/components/story/Bear'
import { Bus, Comb, DeliveryBear, DeliveryCap, Motorcycle, Rocket, Scarf, Ship, Train, Truck, WornScarf } from '../src/components/story/deliveryArt'
import { Snowflake } from '../src/components/story/seasonsArt'
import { Card, renderAll } from './cardKit'

/**
 * 交通主题（故事 Happy Delivery）的单词卡，由 `node tools/generate_cards.cjs delivery` 渲染到 public/images/delivery/：
 * deliver（抱着包裹的小熊，也是贴纸）、bus、train、rocket、motorcycle（车上都坐着小熊，"说一说"也用这几张）、comb；
 * 第 3 单元的 scarf、truck、ship，以及围着围巾在雪里的小熊 warm（"This scarf keeps me warm."）。
 */

const CARDS: Record<string, React.ReactElement> = {
    deliver: (
        <Card bg="#FFE9D6">
            <g transform="translate(200 262) scale(0.8)">
                <DeliveryBear />
            </g>
        </Card>
    ),
    bus: (
        <Card bg="#E3F2FD">
            <g transform="translate(200 212) scale(0.72)">
                <Bus passenger />
            </g>
        </Card>
    ),
    train: (
        <Card bg="#FFF3DC">
            <g transform="translate(196 212) scale(0.6)">
                <Train passenger />
            </g>
        </Card>
    ),
    motorcycle: (
        <Card bg="#E8F5E9">
            <g transform="translate(196 232) scale(0.88)">
                <Motorcycle />
            </g>
        </Card>
    ),
    rocket: (
        <Card bg="#E8EAF6">
            <g transform="translate(200 238) scale(0.68)">
                <Rocket passenger flame />
            </g>
        </Card>
    ),
    scarf: (
        <Card bg="#E0F2F1">
            <g transform="translate(200 160) scale(1.05)">
                <Scarf />
            </g>
        </Card>
    ),
    warm: (
        <Card bg="#E3F2FD">
            {[
                [112, 92],
                [292, 82],
                [92, 192],
                [312, 196],
            ].map(([x, y]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                    <Snowflake color="#90CAF9" size={0.8} />
                </g>
            ))}
            <g transform="translate(200 300) scale(0.98)">
                <Bear headOnly eyes="happy" mouth="big" />
                <WornScarf />
                <DeliveryCap />
            </g>
        </Card>
    ),
    truck: (
        <Card bg="#FFF3E0">
            <g transform="translate(196 214) scale(0.62)">
                <Truck passenger />
            </g>
        </Card>
    ),
    ship: (
        <Card bg="#E1F5FE">
            <clipPath id="card-ship-sea">
                <circle cx={200} cy={150} r={118} />
            </clipPath>
            <rect x={82} y={190} width={236} height={80} fill="#4FC3F7" clipPath="url(#card-ship-sea)" />
            <g transform="translate(200 200) scale(0.58)">
                <Ship />
            </g>
        </Card>
    ),
    comb: (
        <Card bg="#FCE4EC">
            <g transform="translate(200 140) scale(1.3) rotate(-12)">
                <Comb />
            </g>
        </Card>
    ),
}

export function renderCards(): Record<string, string> {
    return renderAll(CARDS)
}
