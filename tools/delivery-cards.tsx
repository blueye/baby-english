/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { Bus, Comb, DeliveryBear, Motorcycle, Rocket, Train } from '../src/components/story/deliveryArt'
import { Card, renderAll } from './cardKit'

/**
 * 交通主题（故事 Happy Delivery）的单词卡，由 `node tools/generate_cards.cjs delivery` 渲染到 public/images/delivery/：
 * deliver（抱着包裹的小熊，也是贴纸）、bus、train、rocket、motorcycle（车上都坐着小熊，"说一说"也用这几张）、comb。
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
