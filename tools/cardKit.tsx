/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的辅助模块，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

/**
 * 单词卡（400 x 300）的两种外框，tools/generate_cards.cjs 渲染的各主题卡片共用。
 * 卡片是静态图，不要放 PopIn 这类从 0 开始的 SMIL 动画，否则渲染出来是空的。
 */

/** 白底上一个彩色圆形衬底 */
export function Card({ bg, children }: { bg: string; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <circle cx={200} cy={150} r={118} fill={bg} />
            {children}
        </svg>
    )
}

const FRAME = { x: 16, y: 16, w: 368, h: 268 }
const FRAME_SCALE = FRAME.h / 450
const FRAME_DX = FRAME.x + (FRAME.w - 800 * FRAME_SCALE) / 2

/** 圆角框里的一幅 800 x 450 场景画面，高度撑满框，左右各裁掉一点 */
export function SceneCard({ id, children }: { id: string; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <clipPath id={id}>
                <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} rx={22} />
            </clipPath>
            <g clipPath={`url(#${id})`}>
                <g transform={`translate(${FRAME_DX} ${FRAME.y}) scale(${FRAME_SCALE})`}>{children}</g>
            </g>
            <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} rx={22} fill="none" stroke="#E3D3BC" strokeWidth={4} />
        </svg>
    )
}

export function renderAll(cards: Record<string, React.ReactElement>): Record<string, string> {
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
