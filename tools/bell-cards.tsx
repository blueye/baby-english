/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { Point } from '../src/components/story/Bear'
import { Bell, RingingBear } from '../src/components/story/bellArt'
import { ACTIONS, Action, ringOf } from '../src/components/story/bellThings'
import { RoomWalls, Rug } from '../src/components/story/sceneKit'
import { Card, SceneCard, renderAll } from './cardKit'

/**
 * Jingle Jingle Little Bell 主题的图片，由 `node tools/generate_cards.cjs bell` 渲染到 public/images/bell/：
 * - bell.svg  小铃铛，也是贴纸
 * - fast.svg、slow.svg、high.svg、low.svg、here.svg、there.svg  小熊照着句子摇铃的样子
 * 快和慢的卡片一直在摇（img 里的 SVG 也会播 SMIL 动画），静止的画面也画出快慢：
 * 快是两个残影和速度线，慢是一条长长的虚线弧。
 */

const BEAR_SCALE = 1.25

/** 画面坐标里小熊右手的位置，残影和箭头画在这里 */
function pawAt(x: number, paw: Point): Point {
    return [x + paw[0] * BEAR_SCALE, 400 + paw[1] * BEAR_SCALE]
}

function FastTrail({ x }: { x: number }) {
    const [px, py] = pawAt(x, ACTIONS.fast.paw)
    return (
        <g>
            {[-1, 1].map((side) => (
                <g key={side} transform={`translate(${px + side * 72} ${py - 6}) scale(${BEAR_SCALE}) rotate(${side * 34})`} opacity={0.35}>
                    <Bell />
                </g>
            ))}
            <path
                d={`M ${px + 120} ${py + 40} h 44 M ${px + 126} ${py + 68} h 56 M ${px + 120} ${py + 96} h 44`}
                stroke="#D99A1E"
                strokeWidth={7}
                strokeLinecap="round"
            />
        </g>
    )
}

function SlowArc({ x }: { x: number }) {
    const [px, py] = pawAt(x, ACTIONS.slow.paw)
    return <path d={`M ${px - 80} ${py + 70} Q ${px} ${py + 150} ${px + 80} ${py + 70}`} stroke="#D99A1E" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" fill="none" />
}

/** 身边原来的位置留一个淡淡的铃铛，虚线箭头从那里横到另一边；画在小熊上面 */
function ThereArrow({ x }: { x: number }) {
    const [hx, hy] = pawAt(x, ACTIONS.here.paw)
    const [px, py] = pawAt(x, ACTIONS.there.paw)
    const [fromX, toX, y] = [hx - 10, px + 44, py + 62]
    return (
        <g>
            <g transform={`translate(${hx} ${hy}) scale(${BEAR_SCALE})`} opacity={0.3}>
                <Bell />
            </g>
            <g stroke="#E53935" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d={`M ${fromX} ${y} Q ${(fromX + toX) / 2} ${y + 40} ${toX} ${y}`} strokeDasharray="14 12" />
                <path d={`M ${toX + 22} ${y - 14} L ${toX} ${y} L ${toX + 24} ${y + 12}`} />
            </g>
        </g>
    )
}

/** 每张卡里小熊站的位置，让小熊和铃铛一起居中；behind 画在小熊后面，front 画在前面 */
const LAYOUT: Record<Action, { x: number; behind?: (x: number) => React.ReactNode; front?: (x: number) => React.ReactNode }> = {
    fast: { x: 340, front: (x) => <FastTrail x={x} /> },
    slow: { x: 340, behind: (x) => <SlowArc x={x} /> },
    high: { x: 350 },
    low: { x: 340 },
    here: { x: 350 },
    there: { x: 460, front: (x) => <ThereArrow x={x} /> },
}

function ActionCard({ action }: { action: Action }) {
    const { paw, reach, swing, bear } = ACTIONS[action]
    const { x, behind, front } = LAYOUT[action]
    const loops = action === 'fast' || action === 'slow'
    return (
        <SceneCard id={`card-${action}`}>
            <RoomWalls />
            <Rug />
            {behind?.(x)}
            <g transform={`translate(${x} 400) scale(${BEAR_SCALE})`}>
                <RingingBear paw={paw} reach={reach} swing={swing} ring={loops ? { ...ringOf(action, 0), count: 2, loop: true } : undefined} {...bear} />
            </g>
            {front?.(x)}
        </SceneCard>
    )
}

const ACTION_NAMES: Action[] = ['fast', 'slow', 'high', 'low', 'here', 'there']

const CARDS: Record<string, React.ReactElement> = {
    bell: (
        <Card bg="#FFF1C9">
            <g transform="translate(200 46) scale(2.6)">
                <Bell />
            </g>
        </Card>
    ),
    ...Object.fromEntries(ACTION_NAMES.map((action) => [action, <ActionCard key={action} action={action} />])),
}

export function renderCards(): Record<string, string> {
    return renderAll(CARDS)
}
