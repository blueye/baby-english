/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Bear from '../src/components/story/Bear'
import { GoCast } from '../src/components/story/goToTheMarketScenes'
import { Market, ShoppingBag, ShoppingList, Street, Upright } from '../src/components/story/marketArt'

/**
 * 去市场主题的图片，由 tools/generate_market_images.cjs 渲染到 public/images/market/：
 * - bag.svg / list.svg      单词卡：白底、淡色圆形衬底、东西居中
 * - market.svg / go.svg     圆角框里的场景：市场；去市场的路上
 * - big-bag.svg             小熊旁边一个比他还高的袋子（"I can see a big bag."）
 * - small-bag.svg           小熊手里提着一个小袋子，"听一听"里和大袋子比较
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

/** 场景画面高度撑满框，左右各裁掉一点 */
const FRAME = { x: 16, y: 16, w: 368, h: 268 }
const FRAME_SCALE = FRAME.h / 450
const FRAME_DX = FRAME.x + (FRAME.w - 800 * FRAME_SCALE) / 2

function SceneCard({ id, children }: { id: string; children: React.ReactNode }) {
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

const CARDS: Record<string, React.ReactElement> = {
    bag: (
        <Card bg="#E3F2D7">
            <g transform="translate(200 258) scale(1.4)">
                <ShoppingBag />
            </g>
        </Card>
    ),
    list: (
        <Card bg="#FFF1C9">
            <g transform="translate(200 150) scale(1.6)">
                <ShoppingList />
            </g>
        </Card>
    ),
    market: (
        <SceneCard id="card-market">
            <Market />
        </SceneCard>
    ),
    go: (
        <SceneCard id="card-go">
            <Street />
            <GoCast />
        </SceneCard>
    ),
    'big-bag': (
        <Card bg="#E3F2D7">
            <g transform="translate(120 282) scale(0.78)">
                <Bear eyes="happy" mouth="open" armR={100} />
            </g>
            <g transform="translate(280 284) scale(1.4)">
                <ShoppingBag />
            </g>
        </Card>
    ),
    'small-bag': (
        <Card bg="#E3F2D7">
            <g transform="translate(180 282) scale(0.78)">
                <Bear
                    eyes="happy"
                    mouth="smile"
                    armR={40}
                    holdR={
                        <Upright side="R" angle={40}>
                            <g transform="translate(0 52) scale(0.4)">
                                <ShoppingBag />
                            </g>
                        </Upright>
                    }
                />
            </g>
        </Card>
    ),
}

export function renderCards(): Record<string, string> {
    return Object.fromEntries(Object.entries(CARDS).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
