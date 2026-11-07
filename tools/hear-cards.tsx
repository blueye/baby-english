/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Rooster } from '../src/components/story/FarmAnimals'
import { ANIMALS } from '../src/components/story/hearThings'
import { HiddenCall } from '../src/components/story/whatDoYouHearScenes'

/**
 * 儿歌 "What Do You Hear?" 的图片，由 tools/generate_hear_images.cjs 渲染到 public/images/hear/：
 * - rooster.svg          公鸡单词卡，构图同农场主题的单词卡
 * - sound-{animal}.svg   只听见叫声的看图：灌木丛冒声波，上面是叫声气泡
 * 其余五种动物的单词卡沿用宠物、农场、动物主题（见 hearThings.ts 的 ANIMAL_INFO.source）。
 */

function Card({ bg, children }: { bg: string; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <circle cx={200} cy={150} r={118} fill={bg} />
            {children}
        </svg>
    )
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {
        rooster: (
            <Card bg="#FFE3D3">
                <g transform="translate(172 262) scale(1.65)">
                    <Rooster />
                </g>
            </Card>
        ),
    }
    for (const animal of ANIMALS) {
        cards[`sound-${animal}`] = (
            <Card bg="#E3F2D7">
                <g transform="translate(200 280) scale(0.8)">
                    <HiddenCall animal={animal} />
                </g>
            </Card>
        )
    }
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
