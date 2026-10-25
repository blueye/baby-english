/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ZOO_ANIMALS, ZOO_HEIGHT, ZOO_WIDTH, ZooAnimal } from '../src/components/story/animalThings'
import { Elephant, Giraffe, Goldfish, Hamster, Hippo, Leopard, Monkey, Panda, Turtle, Zebra } from '../src/components/story/ZooAnimals'
import { ZooPanorama } from '../src/components/story/zooScenes'

/**
 * 动物主题的图片，由 tools/generate_animals_images.cjs 渲染到 public/images/animals/：
 * - {animal}.svg         单词卡：白底、淡色圆形衬底、动物居中
 * - shadow-{animal}.svg  "猜影子"：同一张图压成深色剪影，构图与单词卡完全一样
 * - zoo.svg              动物园全景图，"动物园"关卡在上面点动物
 */

const ANIMALS: Record<ZooAnimal, React.FC> = {
    elephant: Elephant,
    monkey: Monkey,
    giraffe: Giraffe,
    zebra: Zebra,
    panda: Panda,
    hippo: Hippo,
    leopard: Leopard,
    turtle: Turtle,
    hamster: Hamster,
    goldfish: Goldfish,
}

/** 单词卡的衬底颜色、脚底位置和缩放：大动物缩小、小动物放大，都占满卡片 */
const CARD: Record<ZooAnimal, { bg: string; x: number; y: number; scale: number }> = {
    elephant: { bg: '#E3E8EE', x: 210, y: 268, scale: 1.25 },
    monkey: { bg: '#F3E1CC', x: 194, y: 278, scale: 1.55 },
    giraffe: { bg: '#FFF1C9', x: 214, y: 290, scale: 0.98 },
    zebra: { bg: '#E8EEF2', x: 214, y: 274, scale: 1.3 },
    panda: { bg: '#E5F3E1', x: 200, y: 280, scale: 1.5 },
    hippo: { bg: '#ECE6F4', x: 212, y: 248, scale: 1.4 },
    leopard: { bg: '#FFEBC9', x: 214, y: 236, scale: 1.3 },
    turtle: { bg: '#E3F2D7', x: 214, y: 214, scale: 2.1 },
    hamster: { bg: '#FFE9D4', x: 200, y: 246, scale: 2.5 },
    goldfish: { bg: '#D6F2FF', x: 206, y: 236, scale: 2.3 },
}

function Card({ who, shadow }: { who: ZooAnimal; shadow: boolean }) {
    const { bg, x, y, scale } = CARD[who]
    const Animal = ANIMALS[who]
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <defs>
                {/* 剪影：颜色全部压成同一种深蓝灰，只留外形 */}
                <filter id="shadow">
                    <feColorMatrix type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.2  0 0 0 0 0.3  0 0 0 1 0" />
                </filter>
            </defs>
            <rect width={400} height={300} fill="#FFFFFF" />
            <circle cx={200} cy={150} r={118} fill={shadow ? '#EDEDF2' : bg} />
            <g transform={`translate(${x} ${y}) scale(${scale})`} filter={shadow ? 'url(#shadow)' : undefined}>
                <Animal />
            </g>
        </svg>
    )
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {}
    for (const who of ZOO_ANIMALS) {
        cards[who] = <Card who={who} shadow={false} />
        cards[`shadow-${who}`] = <Card who={who} shadow />
    }
    cards.zoo = (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${ZOO_WIDTH} ${ZOO_HEIGHT}`} width={ZOO_WIDTH} height={ZOO_HEIGHT}>
            <ZooPanorama />
        </svg>
    )
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
