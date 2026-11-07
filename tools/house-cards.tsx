/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { House, RoomScene } from '../src/components/story/houseRooms'
import { Animal, HOUSE_HEIGHT, HOUSE_LAYOUTS, HOUSE_WIDTH, ROOMS, Room, SAY_ROUNDS } from '../src/components/story/houseThings'

/**
 * 捉迷藏主题的图片，由 tools/generate_house_images.cjs 渲染到 public/images/house/：
 * - {room}.svg            房间单词卡：圆角框里是整个房间
 * - {animal}-in-{room}.svg "说一说"的看图：房间里有一只动物
 * - house-{n}.svg         "找一找"的房子剖面图，动物按 HOUSE_LAYOUTS 第 n 种藏法摆放
 * 四种动物的单词卡沿用宠物主题的 public/images/pet/。
 */

/** 房间画面高度撑满框，左右各裁掉一点 */
const FRAME = { x: 16, y: 16, w: 368, h: 268 }
const FRAME_SCALE = FRAME.h / 450
const FRAME_DX = FRAME.x + (FRAME.w - 800 * FRAME_SCALE) / 2

function RoomCard({ id, room, animal }: { id: string; room: Room; animal?: Animal }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <clipPath id={id}>
                <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} rx={22} />
            </clipPath>
            <g clipPath={`url(#${id})`}>
                <g transform={`translate(${FRAME_DX} ${FRAME.y}) scale(${FRAME_SCALE})`}>
                    <RoomScene room={room} animals={animal ? [animal] : []} boost={animal ? 1.15 : 1} />
                </g>
            </g>
            <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} rx={22} fill="none" stroke="#E3D3BC" strokeWidth={4} />
        </svg>
    )
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {}
    for (const room of ROOMS) cards[room] = <RoomCard id={`card-${room}`} room={room} />
    for (const { animal, room } of SAY_ROUNDS) cards[`${animal}-in-${room}`] = <RoomCard id={`card-${animal}-${room}`} room={room} animal={animal} />
    HOUSE_LAYOUTS.forEach((layout, index) => {
        cards[`house-${index + 1}`] = (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${HOUSE_WIDTH} ${HOUSE_HEIGHT}`} width={HOUSE_WIDTH} height={HOUSE_HEIGHT}>
                <House animals={layout} />
            </svg>
        )
    })
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
