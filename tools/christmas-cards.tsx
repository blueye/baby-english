/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Bear from '../src/components/story/Bear'
import { ChristmasRoom, ChristmasTree, FitThing, Gifts, Santa, Thing, ThoughtBubble } from '../src/components/story/christmasArt'
import { ROOM_HEIGHT, ROOM_LAYOUT, ROOM_WIDTH, TOYS, Toy, WISH_PAWS } from '../src/components/story/christmasThings'
import { Bubble } from '../src/components/story/socialScenes'
import { Card, SceneCard, renderAll } from './cardKit'

/**
 * What Do You Want for Christmas? 主题的图片，由 `node tools/generate_cards.cjs christmas` 渲染到 public/images/christmas/：
 * - train.svg、robot.svg、teddy.svg、rocket.svg、santa.svg  单词卡，santa 也是贴纸
 * - want-train.svg 等  小熊想要的玩具出现在想法泡泡里，配 "I want a train."
 * - ask.svg  圣诞老人问 "What do you want for Christmas?"
 * - hi-santa.svg  圣诞老人来了，小熊举手喊 "Santa!"
 * - room.svg  "找一找"的客厅大图：圣诞老人站在左边，玩具摆在圣诞树下
 */

const WORD_BG: Record<Toy | 'santa', string> = {
    train: '#D6ECFF',
    robot: '#E3F2FD',
    teddy: '#FFE9D2',
    rocket: '#E8E4FF',
    santa: '#FFE0E0',
}

function WordCard({ who }: { who: Toy | 'santa' }) {
    const size = who === 'santa' ? 250 : who === 'train' ? 250 : 200
    return (
        <Card bg={WORD_BG[who]}>
            <g transform={`translate(200 ${who === 'santa' ? 158 : 152})`}>
                <FitThing who={who} size={size} />
            </g>
        </Card>
    )
}

const BEAR = { x: 230, s: 1.1 }

function WantCard({ toy }: { toy: Toy }) {
    return (
        <SceneCard id={`card-want-${toy}`}>
            <ChristmasRoom windowX={560} />
            <g transform={`translate(${BEAR.x} 400) scale(${BEAR.s})`}>
                <Bear eyes="happy" mouth="big" {...WISH_PAWS} />
            </g>
            <ThoughtBubble x={500} y={145} rx={145} ry={100} from={[BEAR.x + 45, 400 - 235 * BEAR.s]}>
                <FitThing who={toy} size={toy === 'train' ? 230 : 170} play={toy === 'rocket'} />
            </ThoughtBubble>
        </SceneCard>
    )
}

function AskCard() {
    return (
        <SceneCard id="card-ask">
            <ChristmasRoom windowX={420} />
            <g transform="translate(640 380) scale(0.85)">
                <ChristmasTree />
            </g>
            <g transform="translate(640 392)">
                <Gifts />
            </g>
            <g transform="translate(300 410)">
                <Santa mouth="open" armR={70} />
            </g>
            <Bubble x={480} y={96} text="?" tip={[380, 150]} size={72} />
        </SceneCard>
    )
}

function HiSantaCard() {
    return (
        <SceneCard id="card-hi-santa">
            <ChristmasRoom windowX={300} />
            <g transform="translate(700 380) scale(0.85)">
                <ChristmasTree />
            </g>
            <g transform="translate(220 400) scale(1.05)">
                <Bear eyes="happy" mouth="big" armL={150} armR={150} />
            </g>
            <g transform="translate(530 410)">
                <Santa mouth="open" armR={140} />
            </g>
        </SceneCard>
    )
}

/** 整幅 800 x 450 的客厅，"找一找"关卡的大图 */
function Room() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${ROOM_WIDTH} ${ROOM_HEIGHT}`} width={ROOM_WIDTH} height={ROOM_HEIGHT}>
            <ChristmasRoom windowX={300} />
            <g transform="translate(600 372)">
                <ChristmasTree />
            </g>
            {ROOM_LAYOUT.map(({ who, x, y, scale }) => (
                <g key={who} transform={`translate(${x} ${y}) scale(${scale})`}>
                    <Thing who={who} />
                </g>
            ))}
        </svg>
    )
}

const CARDS: Record<string, React.ReactElement> = {
    ...Object.fromEntries([...TOYS, 'santa' as const].map((who) => [who, <WordCard key={who} who={who} />])),
    ...Object.fromEntries(TOYS.map((toy) => [`want-${toy}`, <WantCard key={toy} toy={toy} />])),
    ask: <AskCard />,
    'hi-santa': <HiSantaCard />,
}

export function renderCards(): Record<string, string> {
    return { ...renderAll(CARDS), room: renderToStaticMarkup(<Room />) }
}
