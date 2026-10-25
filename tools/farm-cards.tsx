/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FARM_ANIMALS, FARM_HEIGHT, FARM_WIDTH, FarmAnimal } from '../src/components/story/farmThings'
import { Chicken, Cow, Duck, FarmDog, Goat, Horse, Pig, Sheep } from '../src/components/story/FarmAnimals'
import { FarmPanorama } from '../src/components/story/farmScenes'

/**
 * 农场主题的图片，由 tools/generate_farm_images.cjs 渲染到 public/images/farm/：
 * - {animal}.svg  单词卡：白底、淡色圆形衬底、动物居中，卡片上不写字
 * - farm.svg      农场全景图，"农场"关卡在上面找动物
 */

const ANIMALS: Record<FarmAnimal, React.FC> = {
    cow: Cow,
    pig: Pig,
    sheep: Sheep,
    horse: Horse,
    chicken: Chicken,
    duck: Duck,
    goat: Goat,
    dog: FarmDog,
}

/** 单词卡的衬底颜色、脚底位置和缩放 */
const CARD: Record<FarmAnimal, { bg: string; x: number; y: number; scale: number }> = {
    cow: { bg: '#E3F2D7', x: 208, y: 250, scale: 1.4 },
    pig: { bg: '#FFE0EC', x: 210, y: 228, scale: 1.6 },
    sheep: { bg: '#E8EEF2', x: 208, y: 236, scale: 1.65 },
    horse: { bg: '#F3E5D3', x: 212, y: 274, scale: 1.25 },
    chicken: { bg: '#FFF1C9', x: 204, y: 252, scale: 2.2 },
    duck: { bg: '#D6F2FF', x: 204, y: 236, scale: 2.4 },
    goat: { bg: '#EDE7F6', x: 212, y: 262, scale: 1.45 },
    dog: { bg: '#FFE7C2', x: 200, y: 282, scale: 1.62 },
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {}
    for (const who of FARM_ANIMALS) {
        const { bg, x, y, scale } = CARD[who]
        const Animal = ANIMALS[who]
        cards[who] = (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
                <rect width={400} height={300} fill="#FFFFFF" />
                <circle cx={200} cy={150} r={118} fill={bg} />
                <g transform={`translate(${x} ${y}) scale(${scale})`}>
                    <Animal />
                </g>
            </svg>
        )
    }
    cards.farm = (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${FARM_WIDTH} ${FARM_HEIGHT}`} width={FARM_WIDTH} height={FARM_HEIGHT}>
            <FarmPanorama />
        </svg>
    )
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
