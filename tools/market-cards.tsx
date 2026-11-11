/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Bear from '../src/components/story/Bear'
import { ColorItem } from '../src/components/story/colorObjects'
import { CarInHand, GoCast, HuggingBear } from '../src/components/story/goToTheMarketScenes'
import { Apple, Bananas, Carrot, Market, Milk, Orange, Puzzle, ShoppingBag, ShoppingList, Street, ToyCar, Upright } from '../src/components/story/marketArt'
import { ToyCarColor } from '../src/components/story/marketThings'
import { MamaBear } from '../src/components/story/socialScenes'

/**
 * 去市场主题的图片，由 tools/generate_market_images.cjs 渲染到 public/images/market/：
 * - bag.svg / list.svg      单词卡：白底、淡色圆形衬底、东西居中
 * - market.svg / go.svg     圆角框里的场景：市场；去市场的路上
 * - big-bag.svg             小熊旁边一个比他还高的袋子（"I can see a big bag."）
 * - small-bag.svg           小熊手里提着一个小袋子，"听一听"里和大袋子比较
 * Unit 4：
 * - car.svg / puzzle.svg    单词卡；car.svg 是红色小汽车，也当 "I want a red car!" 的答案
 * - blue-car.svg / yellow-car.svg  "听一听"里和红色小汽车比较，blue-car 也是购物清单上的一样
 * - car-blank.svg           没上色的小汽车，"涂一涂"用
 * - want-car.svg            小熊指着红色小汽车（"I want a red car!"）
 * - here-car.svg            妈妈把红色小汽车递给小熊（"Here you are!"）
 * - love-puzzle.svg         小熊抱着拼图，冒出爱心（"I love this puzzle!"）
 * - apple.svg / banana.svg / orange.svg / carrot.svg / milk.svg  购物清单上可以挑的东西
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

/** 几辆小汽车的底色一样，"听一听"时只能靠颜色分 */
const CAR_BG = '#E8EEF3'

function CarCard({ color }: { color: ToyCarColor | 'white' }) {
    return (
        <Card bg={CAR_BG}>
            <g transform="translate(200 222) scale(2.3)">
                {color === 'white' ? (
                    <g transform="translate(0 -33)">
                        <ColorItem kind="car" color="white" />
                    </g>
                ) : (
                    <ToyCar color={color} />
                )}
            </g>
        </Card>
    )
}

/** 静止的爱心，故事里的 Hearts 是弹出来的，静态图上看不到 */
const HEART = 'M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z'

function ItemCard({ bg, scale, children }: { bg: string; scale: number; children: React.ReactNode }) {
    return (
        <Card bg={bg}>
            <g transform={`translate(200 150) scale(${scale})`}>{children}</g>
        </Card>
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
    car: <CarCard color="red" />,
    'blue-car': <CarCard color="blue" />,
    'yellow-car': <CarCard color="yellow" />,
    'car-blank': <CarCard color="white" />,
    puzzle: (
        <Card bg="#FFF1C9">
            <g transform="translate(190 142) scale(1.3)">
                <Puzzle />
            </g>
        </Card>
    ),
    'want-car': (
        <Card bg="#FDE3E1">
            <g transform="translate(140 282) scale(0.78)">
                <Bear eyes="happy" mouth="big" armR={100} />
            </g>
            <g transform="translate(290 236) scale(1.5)">
                <ToyCar color="red" />
            </g>
        </Card>
    ),
    'here-car': (
        <Card bg="#FDE3E1">
            <g transform="translate(130 284) scale(0.64)">
                <MamaBear eyes="happy" mouth="open" armR={80} holdR={<CarInHand side="R" angle={80} scale={1.5} />} />
            </g>
            <g transform="translate(300 284) scale(0.7)">
                <Bear eyes="happy" mouth="smile" armL={50} />
            </g>
        </Card>
    ),
    'love-puzzle': (
        <Card bg="#FFF1C9">
            <g transform="translate(190 286) scale(0.95)">
                <HuggingBear />
            </g>
            {[
                [292, 92, 1.5],
                [318, 140, 1.1],
                [100, 110, 1.2],
            ].map(([x, y, size]) => (
                <path key={x} d={HEART} transform={`translate(${x} ${y}) scale(${size})`} fill="#F07AA8" />
            ))}
        </Card>
    ),
    apple: (
        <ItemCard bg="#FDE3E1" scale={4.4}>
            <Apple />
        </ItemCard>
    ),
    banana: (
        <ItemCard bg="#FFF6D0" scale={3}>
            <g transform="translate(4 -2)">
                <Bananas />
            </g>
        </ItemCard>
    ),
    orange: (
        <ItemCard bg="#FFE9CC" scale={4.6}>
            <Orange />
        </ItemCard>
    ),
    carrot: (
        <ItemCard bg="#FFE9CC" scale={3.6}>
            <g transform="translate(0 4) rotate(20)">
                <Carrot />
            </g>
        </ItemCard>
    ),
    milk: (
        <ItemCard bg="#E3F2FD" scale={3.6}>
            <g transform="translate(0 -2)">
                <Milk />
            </g>
        </ItemCard>
    ),
}

export function renderCards(): Record<string, string> {
    return Object.fromEntries(Object.entries(CARDS).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
