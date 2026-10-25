/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Bear from '../src/components/story/Bear'
import { Dog } from '../src/components/story/Pets'
import { Blanket, Blocks, Bed, Bubble, CookieJar, HeldCookie, MamaBear, OpenDoor, SkyWindow, Table } from '../src/components/story/socialScenes'
import { Expression, REPLY_ROUNDS, Speaker } from '../src/components/story/socialThings'

/**
 * 礼貌用语主题的图片，由 tools/generate_social_images.cjs 渲染到 public/images/social/：
 * - {id}.svg      单词卡：这句话用在什么场合，人物和道具与故事动画相同
 * - say-{id}.svg  "接一接"的题图：小狗或熊妈妈说出上一句
 * 卡片上不写字，场合本身就是提示；感谢和不客气、对不起和没关系的画面主角不同，分得开。
 */

const HEART = 'M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z'

function Card({ night = false, children }: { night?: boolean; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFF3DC" />
            <rect y={236} width={400} height={64} fill="#EFC690" />
            <rect y={230} width={400} height={8} fill="#F1D3A2" />
            {children}
            {night && <rect width={400} height={300} fill="#1A2340" opacity={0.25} />}
        </svg>
    )
}

function At({ x, y = 270, s, children }: { x: number; y?: number; s: number; children: React.ReactNode }) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
}

function Hearts({ x, y }: { x: number; y: number }) {
    return (
        <g fill="#F07AA8">
            <path d={HEART} transform={`translate(${x} ${y}) scale(1.1)`} />
            <path d={HEART} transform={`translate(${x + 30} ${y - 20}) scale(0.8)`} />
            <path d={HEART} transform={`translate(${x - 22} ${y - 28}) scale(0.7)`} />
        </g>
    )
}

const SITUATIONS: Record<Expression, React.ReactElement> = {
    'good-morning': (
        <Card>
            <g transform="translate(26 26) scale(0.62)">
                <SkyWindow x={0} y={0} night={false} />
            </g>
            <At x={250} s={0.72}>
                <Bed />
                <g transform="translate(-46 -60) scale(0.82)">
                    <Bear sitting eyes="happy" mouth="open" armL={150} armR={150} />
                </g>
                <Blanket />
            </At>
        </Card>
    ),
    hello: (
        <Card>
            <At x={130} s={0.82}>
                <Bear mouth="open" armR={150} />
            </At>
            <At x={290} s={1.05}>
                <Dog />
            </At>
        </Card>
    ),
    please: (
        <Card>
            <At x={120} s={0.82}>
                <Bear mouth="open" pawL={[-15, -100]} pawR={[15, -100]} elbowBulge={1.8} />
            </At>
            <At x={300} s={0.95}>
                <Table />
                <g transform="translate(0 -110)">
                    <CookieJar />
                </g>
            </At>
        </Card>
    ),
    'thank-you': (
        <Card>
            <At x={150} s={0.95}>
                <Bear eyes="happy" mouth="open" armR={45} holdR={<HeldCookie />} />
            </At>
            <At x={340} s={0.62}>
                <MamaBear eyes="happy" mouth="smile" />
            </At>
            <Hearts x={268} y={70} />
        </Card>
    ),
    'youre-welcome': (
        <Card>
            <At x={95} s={0.62}>
                <Bear eyes="happy" mouth="smile" armR={-30} holdR={<HeldCookie />} />
            </At>
            <At x={250} s={0.8}>
                <MamaBear eyes="happy" mouth="open" armL={55} />
            </At>
        </Card>
    ),
    sorry: (
        <Card>
            <At x={105} s={0.85}>
                <Bear eyes="down" mouth="o" pawL={[-15, -100]} pawR={[15, -100]} elbowBulge={1.8} />
            </At>
            <At x={228} s={0.8}>
                <Blocks fallen />
            </At>
            <At x={350} s={0.7}>
                <Dog />
            </At>
        </Card>
    ),
    'thats-ok': (
        <Card>
            <At x={80} s={0.6}>
                <Bear eyes="happy" mouth="smile" />
            </At>
            <At x={180} s={0.7}>
                <Blocks fallen />
            </At>
            <At x={300} s={1.25}>
                <Dog />
            </At>
            <Hearts x={230} y={80} />
        </Card>
    ),
    goodbye: (
        <Card>
            <At x={110} s={0.8}>
                <Bear mouth="open" armR={150} />
            </At>
            <At x={300} y={272} s={0.86}>
                <OpenDoor />
                <g transform="translate(-6 0) scale(0.95)">
                    <Dog />
                </g>
            </At>
        </Card>
    ),
    'good-night': (
        <Card night>
            <g transform="translate(26 26) scale(0.62)">
                <SkyWindow x={0} y={0} night />
            </g>
            <At x={240} s={0.8}>
                <Bed />
                <g transform="translate(-92 0) scale(0.64) rotate(-12)">
                    <Bear headOnly eyes="happy" mouth="smile" />
                </g>
                <Blanket />
            </At>
            <text x={160} y={150} fontSize={30} fontWeight="bold" fill="#5C6BC0" fontFamily="Nunito, Arial, sans-serif">
                z z z
            </text>
        </Card>
    ),
}

function Speaking({ who, text }: { who: Speaker; text: string }) {
    return (
        <Card>
            <At x={110} s={who === 'puppy' ? 1.2 : 0.72}>
                {who === 'puppy' ? <Dog /> : <MamaBear eyes="happy" mouth="open" />}
            </At>
            <Bubble x={262} y={74} text={text} tip={[150, who === 'puppy' ? 120 : 108]} size={30} />
        </Card>
    )
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = { ...SITUATIONS }
    for (const round of REPLY_ROUNDS) {
        cards[`say-${round.id}`] = <Speaking who={round.who} text={round.say} />
    }
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
