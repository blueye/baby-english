/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import BodyKid from '../src/components/story/BodyKid'
import { BODY_PARTS, BodyPart, MAP, PART_SPOTS } from '../src/components/story/bodyThings'

/**
 * 身体主题的图片，由 tools/generate_body_images.cjs 渲染到 public/images/body/：
 * - {part}.svg        单词卡：把小朋友身上这一块放大，用黄圈圈出来（成对的只圈画面右边那一个）
 * - count-{part}.svg  "数一数"：圈出所有的这个部位（两只眼睛、十个脚趾）
 * - body-map.svg      "点一点"的全身图，点击区域按 bodyThings 的 MAP 和 PART_SPOTS 计算
 */

/** 每个部位放大的中心和倍数：五官放大看脸，手臂看上身，膝盖和腿看下身，脚和脚趾看脚 */
const ZOOM: Record<BodyPart, { center: [number, number]; scale: number }> = {
    head: { center: [0, -300], scale: 1.7 },
    eye: { center: [0, -300], scale: 2.3 },
    ear: { center: [0, -300], scale: 2.3 },
    nose: { center: [0, -300], scale: 2.3 },
    mouth: { center: [0, -300], scale: 2.3 },
    shoulder: { center: [0, -200], scale: 1.25 },
    arm: { center: [0, -200], scale: 1.25 },
    hand: { center: [0, -200], scale: 1.25 },
    knee: { center: [0, -78], scale: 2.0 },
    leg: { center: [0, -78], scale: 2.0 },
    foot: { center: [0, -24], scale: 2.7 },
    toe: { center: [0, -24], scale: 2.7 },
}

/** 圈出来的形状 [cx, cy, rx, ry, 旋转角度]，圆的 rx = ry */
type Mark = [number, number, number, number, number]

/** 手臂、腿、脚是长条，用椭圆把整块圈住；其余部位用 PART_SPOTS 的圆 */
const LONG_MARKS: Partial<Record<BodyPart, Mark>> = {
    head: [0, -306, 64, 64, 0],
    arm: [57, -182, 18, 54, -11],
    leg: [20, -66, 19, 50, 0],
    foot: [30, -11, 31, 17, 0],
}

function marksFor(part: BodyPart, all: boolean): Mark[] {
    if (part === 'toe') {
        // 一个脚趾圈大脚趾，数脚趾时把两只脚的一排脚趾各圈起来
        return all
            ? [
                  [-23.5, -1.5, 19, 8, 0],
                  [23.5, -1.5, 19, 8, 0],
              ]
            : [[10, -1.5, 7, 7, 0]]
    }
    const long = LONG_MARKS[part]
    const marks: Mark[] = long ? [long, [-long[0], long[1], long[2], long[3], -long[4]]] : PART_SPOTS[part].map(([x, y, r]): Mark => [x, y, r + 3, r + 3, 0])
    const unique = marks.filter((m, i) => marks.findIndex((n) => n[0] === m[0] && n[1] === m[1]) === i)
    return all ? unique : unique.filter(([x]) => x >= 0)
}

function Glow({ marks, scale }: { marks: Mark[]; scale: number }) {
    return (
        <g>
            {marks.map(([x, y, rx, ry, deg]) => (
                <ellipse
                    key={`${x},${y}`}
                    cx={x}
                    cy={y}
                    rx={rx}
                    ry={ry}
                    transform={`rotate(${deg} ${x} ${y})`}
                    fill="#FFE082"
                    // 大圈只描边，不然整张脸都蒙上一层黄
                    fillOpacity={Math.max(rx, ry) > 30 ? 0 : 0.3}
                    stroke="#FFC107"
                    strokeWidth={5 / scale}
                />
            ))}
        </g>
    )
}

function PartCard({ part, all }: { part: BodyPart; all: boolean }) {
    const { center, scale } = ZOOM[part]
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#EAF6FF" />
            <g transform={`translate(200 150) scale(${scale}) translate(${-center[0]} ${-center[1]})`}>
                <BodyKid />
                <Glow marks={marksFor(part, all)} scale={scale} />
            </g>
        </svg>
    )
}

function BodyMap() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${MAP.width} ${MAP.height}`} width={MAP.width} height={MAP.height}>
            <rect width={MAP.width} height={MAP.height} fill="#EAF6FF" />
            <ellipse cx={MAP.x} cy={MAP.y + 2} rx={90} ry={10} fill="#CFE6F7" />
            <g transform={`translate(${MAP.x} ${MAP.y}) scale(${MAP.scale})`}>
                <BodyKid />
            </g>
        </svg>
    )
}

/** "数一数"用到的部位，与 src/data/lessons/body.ts 的 COUNT_ROUNDS 一致 */
const COUNTED: BodyPart[] = ['eye', 'ear', 'nose', 'mouth', 'hand', 'toe']

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {}
    for (const part of BODY_PARTS) cards[part] = <PartCard part={part} all={false} />
    for (const part of COUNTED) cards[`count-${part}`] = <PartCard part={part} all />
    cards['body-map'] = <BodyMap />
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
