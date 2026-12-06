/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import Bear from '../src/components/story/Bear'
import { RoomWalls, Rug } from '../src/components/story/sceneKit'
import { Cookie, HeartBalloon, Kite, Sandwich, ShapeFriend, WallClock } from '../src/components/story/shapesArt'
import { AirTrace } from '../src/components/story/shapesScenes'
import { CIRCLE_ARMS, SHAPE_COLORS, ShapeName } from '../src/components/story/shapesThings'
import { Card, SceneCard, renderAll } from './cardKit'

/**
 * The Shape Song 主题的图片，由 `node tools/generate_cards.cjs shapes` 渲染到 public/images/shapes/：
 * - circle.svg、diamond.svg、heart.svg、square.svg  形状单词卡，heart 也是贴纸
 * - clock.svg、kite.svg、sandwich.svg、balloon.svg  家里对应四种形状的东西
 * - cookie-{形状}.svg  四种形状的饼干，只有形状不同
 * - make-{形状}.svg  小熊用手比出形状：圆形两臂在头顶围圈，其余在空中画出来
 */

const SHAPES: ShapeName[] = ['circle', 'diamond', 'heart', 'square']

function MakeCard({ shape }: { shape: ShapeName }) {
    return (
        <SceneCard id={`card-make-${shape}`}>
            <RoomWalls />
            <Rug />
            <g transform={`translate(${shape === 'circle' ? 400 : 330} 410)`}>
                {shape === 'circle' ? <Bear eyes="happy" mouth="big" {...CIRCLE_ARMS} /> : <AirTrace shape={shape} center={[180, -250]} r={62} />}
            </g>
        </SceneCard>
    )
}

const CARDS: Record<string, React.ReactElement> = {
    ...Object.fromEntries(
        SHAPES.map((shape) => [
            shape,
            <Card key={shape} bg={SHAPE_COLORS[shape].light}>
                <g transform="translate(200 150)">
                    <ShapeFriend shape={shape} r={shape === 'diamond' ? 78 : 84} />
                </g>
            </Card>,
        ]),
    ),
    ...Object.fromEntries(
        SHAPES.map((shape) => [
            `cookie-${shape}`,
            <Card key={shape} bg="#FFF1DA">
                <g transform="translate(200 150)">
                    <Cookie shape={shape} r={shape === 'diamond' ? 76 : 82} />
                </g>
            </Card>,
        ]),
    ),
    ...Object.fromEntries(SHAPES.map((shape) => [`make-${shape}`, <MakeCard key={shape} shape={shape} />])),
    clock: (
        <Card bg="#FDE3CC">
            <g transform="translate(200 150)">
                <WallClock r={88} />
            </g>
        </Card>
    ),
    kite: (
        <Card bg="#A6DDFB">
            <g transform="translate(200 112)">
                <Kite r={56} />
            </g>
        </Card>
    ),
    sandwich: (
        <Card bg="#D7E8FB">
            <g transform="translate(200 150)">
                <Sandwich r={84} />
            </g>
        </Card>
    ),
    balloon: (
        <Card bg="#FCDCE4">
            <g transform="translate(200 118)">
                <HeartBalloon r={70} string={70} />
            </g>
        </Card>
    ),
}

export function renderCards(): Record<string, string> {
    return renderAll(CARDS)
}
