/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Duck } from '../src/components/story/FarmAnimals'
import { Dog, Fish } from '../src/components/story/Pets'
import { MuddyDog, PoolSide, RainCloud, RainUmbrella, Splashes, SwimmingBear, WATER, WaterCover } from '../src/components/story/waterArt'

/**
 * 玩水主题的图片，由 tools/generate_water_images.cjs 渲染到 public/images/water/：
 * - pool.svg       圆角框里的场景：露天游泳池（"It is a pool."）
 * - swim.svg       套着游泳圈在水里扑腾的小熊（"I can swim."），也是贴纸
 * - fish.svg       水里游的小鱼和气泡（"Fish can swim."）
 * - duck-swim.svg / dog-swim.svg  在水里游的鸭子和小狗，"翻一翻"第二轮用
 * - rainy.svg / sunny.svg、umbrella.svg / blue-umbrella.svg、dirty.svg / clean-dog.svg  第 3 单元的听辨图片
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

/** 圆形衬底上半是天空、下半是池水，line 是水面高度；children 自己负责把水下的部分盖住 */
function WaterCard({ id, line, children }: { id: string; line: number; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <clipPath id={id}>
                <circle cx={200} cy={150} r={118} />
            </clipPath>
            <g clipPath={`url(#${id})`}>
                <rect width={400} height={300} fill="#E1F5FE" />
                <rect y={line} width={400} height={300 - line} fill={WATER} />
                {children}
            </g>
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

/** 动物露在水面上的部分，waterline 是动物自己坐标里水面的高度 */
function Afloat({ x, line, scale, waterline, children }: { x: number; line: number; scale: number; waterline: number; children: React.ReactNode }) {
    return (
        <g>
            <g transform={`translate(${x} ${line - waterline * scale}) scale(${scale})`}>{children}</g>
            <g transform={`translate(200 ${line})`}>
                <WaterCover />
            </g>
        </g>
    )
}

const BUBBLES = [
    [282, 92, 9],
    [300, 64, 6],
    [118, 200, 7],
    [270, 214, 5],
]

function UmbrellaCard({ color }: { color: 'yellow' | 'blue' }) {
    return (
        <Card bg="#E6F4FC">
            <g transform="translate(200 145)">
                <RainUmbrella color={color} />
            </g>
        </Card>
    )
}

function DogCard({ dirty = false }: { dirty?: boolean }) {
    return (
        <Card bg="#F8E7CB">
            <g transform="translate(191 248) scale(1.38)">
                {dirty ? <MuddyDog /> : <Dog />}
            </g>
        </Card>
    )
}

const CARDS: Record<string, React.ReactElement> = {
    pool: (
        <SceneCard id="card-pool">
            <g transform="translate(-90 0)">
                <PoolSide />
            </g>
        </SceneCard>
    ),
    swim: (
        <WaterCard id="card-swim" line={186}>
            <g transform="translate(200 186) scale(0.85)">
                <SwimmingBear paddle={false} ripple={false} />
                <Splashes />
            </g>
        </WaterCard>
    ),
    fish: (
        <Card bg={WATER}>
            {[150, 250].map((x) => (
                <path key={x} d={`M${x} 262 q-16 -34 0 -62 q16 -28 0 -58`} stroke="#43A047" strokeWidth={9} strokeLinecap="round" fill="none" />
            ))}
            {BUBBLES.map(([x, y, r]) => (
                <circle key={x} cx={x} cy={y} r={r} fill="none" stroke="#FFFFFF" strokeWidth={3} />
            ))}
            <g transform="translate(222 232) scale(1.9)">
                <Fish />
            </g>
        </Card>
    ),
    'duck-swim': (
        <WaterCard id="card-duck-swim" line={196}>
            <Afloat x={204} line={196} scale={1.7} waterline={-20}>
                <Duck />
            </Afloat>
        </WaterCard>
    ),
    'dog-swim': (
        <WaterCard id="card-dog-swim" line={200}>
            <Afloat x={200} line={200} scale={1.6} waterline={-70}>
                <Dog />
            </Afloat>
        </WaterCard>
    ),
    rainy: (
        <Card bg="#E6F4FC">
            <g transform="translate(200 143) scale(1.25)">
                <RainCloud />
            </g>
        </Card>
    ),
    sunny: (
        <Card bg="#E6F4FC">
            <circle cx={200} cy={150} r={50} fill="#FFD84D" stroke="#E1A72B" strokeWidth={4} />
            <g transform="translate(200 150)" stroke="#F1B22C" strokeWidth={7} strokeLinecap="round">
                {Array.from({ length: 8 }, (_, i) => (
                    <path key={i} d="M0 -69 V-88" transform={`rotate(${i * 45})`} />
                ))}
            </g>
        </Card>
    ),
    umbrella: <UmbrellaCard color="yellow" />,
    'blue-umbrella': <UmbrellaCard color="blue" />,
    dirty: <DogCard dirty />,
    'clean-dog': <DogCard />,
}

export function renderCards(): Record<string, string> {
    return Object.fromEntries(Object.entries(CARDS).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
