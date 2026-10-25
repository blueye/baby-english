/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ThingArt } from '../src/components/story/thingsObjects'
import { ROOM_HEIGHT, ROOM_WIDTH, THINGS, Thing } from '../src/components/story/thingsThings'
import { ThingsRoom } from '../src/components/story/thingsScenes'

/**
 * 物品主题的图片，由 tools/generate_things_images.cjs 渲染到 public/images/things/：
 * - {thing}.svg  单词卡：白底、淡色圆形衬底、东西居中
 * - room.svg     摆满东西的房间，"找一找"关卡在上面找东西
 */

const CARD: Record<Thing, { bg: string; scale: number }> = {
    basketball: { bg: '#FFE5CC', scale: 2.2 },
    football: { bg: '#E3F2D7', scale: 2.2 },
    book: { bg: '#DDF0FB', scale: 2.3 },
    toy: { bg: '#FFE0EC', scale: 2.1 },
    chair: { bg: '#FFF1C9', scale: 1.55 },
    table: { bg: '#F3E5D3', scale: 1.05 },
    bag: { bg: '#FDE2E2', scale: 2.0 },
    pencil: { bg: '#FFF8D6', scale: 2.2 },
    cup: { bg: '#D5F3F3', scale: 2.2 },
    hat: { bg: '#DDEBFA', scale: 2.2 },
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {}
    for (const thing of THINGS) {
        const { bg, scale } = CARD[thing]
        cards[thing] = (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
                <rect width={400} height={300} fill="#FFFFFF" />
                <circle cx={200} cy={150} r={118} fill={bg} />
                <g transform={`translate(200 ${thing === 'table' ? 156 : 150}) scale(${scale})`}>
                    <ThingArt thing={thing} />
                </g>
            </svg>
        )
    }
    cards.room = (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${ROOM_WIDTH} ${ROOM_HEIGHT}`} width={ROOM_WIDTH} height={ROOM_HEIGHT}>
            <ThingsRoom />
        </svg>
    )
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
