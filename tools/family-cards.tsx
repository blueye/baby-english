/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Aunt, Baby, Brother, Dad, Grandma, Grandpa, Me, Mom, PersonProps, Sister, Uncle } from '../src/components/story/Family'
import { FIGURE_BOX, FamilyPerson, PHOTO_HEIGHT, PHOTO_WIDTH } from '../src/components/story/familyLayout'
import { FamilyGroup } from '../src/components/story/myFamilyScenes'
import { Living } from '../src/components/story/sceneKit'

/**
 * 家人主题的图片，人物与故事动画共用 src/components/story/Family.tsx：
 * - {member}.svg  单词卡：白底、淡色圆形衬底、人物居中
 * - family.svg    单词卡：一家人站在一起
 * - photo.svg     全家福（800 x 450），"全家福"关卡在上面点人
 * - peek-{member}.svg  猜一猜：家人从门后探出头
 * 由 tools/generate_family_images.cjs 渲染到 public/images/family/。
 */

const FIGURES: Record<FamilyPerson, React.FC<PersonProps>> = {
    dad: Dad,
    mom: Mom,
    brother: Brother,
    sister: Sister,
    baby: Baby,
    grandpa: Grandpa,
    grandma: Grandma,
    uncle: Uncle,
    aunt: Aunt,
    me: Me,
}

function Card({ bg, children }: { bg: string; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width="400" height="300" fill="#FFFFFF" />
            <circle cx="200" cy="150" r="118" fill={bg} />
            {children}
        </svg>
    )
}

function Person({ who, x, y, scale, rotate = 0 }: { who: FamilyPerson; x: number; y: number; scale: number; rotate?: number }) {
    const Figure = FIGURES[who]
    return (
        <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
            <Figure />
        </g>
    )
}

/** 单词卡的衬底颜色、脚底位置和缩放：大人缩小、小孩和宝宝放大，都占满卡片 */
const MEMBER_CARDS: Record<string, { bg: string; y: number; scale: number }> = {
    dad: { bg: '#DCEBFA', y: 292, scale: 0.86 },
    mom: { bg: '#FFE0EC', y: 292, scale: 0.86 },
    brother: { bg: '#DFF5D8', y: 290, scale: 1.12 },
    sister: { bg: '#FFEBCC', y: 290, scale: 1.12 },
    baby: { bg: '#FFE4EE', y: 282, scale: 1.4 },
    grandpa: { bg: '#F3E5D3', y: 292, scale: 0.88 },
    grandma: { bg: '#EDE7F6', y: 292, scale: 0.84 },
    uncle: { bg: '#FFE5DC', y: 292, scale: 0.84 },
    aunt: { bg: '#D9F2EF', y: 292, scale: 0.86 },
}

const HEART = 'M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z'

/** 一家人：后排爷爷奶奶爸爸妈妈，前排哥哥、我、姐姐和宝宝 */
function FamilyCard() {
    const back: Array<[FamilyPerson, number]> = [
        ['grandpa', 92],
        ['grandma', 158],
        ['dad', 242],
        ['mom', 308],
    ]
    const front: Array<[FamilyPerson, number, number]> = [
        ['brother', 128, 0.56],
        ['me', 188, 0.56],
        ['sister', 250, 0.56],
        ['baby', 310, 0.62],
    ]
    return (
        <Card bg="#FFE7C2">
            {back.map(([who, x]) => (
                <Person key={who} who={who} x={x} y={218} scale={0.48} />
            ))}
            {front.map(([who, x, scale]) => (
                <Person key={who} who={who} x={x} y={292} scale={scale} />
            ))}
            <path d={HEART} transform="translate(200 46) scale(1.5)" fill="#EB5757" />
        </Card>
    )
}

function PhotoCard() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${PHOTO_WIDTH} ${PHOTO_HEIGHT}`} width={PHOTO_WIDTH} height={PHOTO_HEIGHT}>
            <Living rug={false} />
            <FamilyGroup />
        </svg>
    )
}

/** 门后探头：人整体向左歪，头露出门边，身体藏在门后，一只手扶着门 */
const PEEK_TILT = (28 * Math.PI) / 180
const DOOR_X = 250
/** 宝宝坐着，探头时比单词卡小一点 */
const PEEK_SCALE: Partial<Record<FamilyPerson, number>> = { baby: 1.3 }

function PeekCard({ who }: { who: FamilyPerson }) {
    const { bg } = MEMBER_CARDS[who]
    const scale = PEEK_SCALE[who] ?? MEMBER_CARDS[who].scale
    const head = FIGURE_BOX[who].head * scale
    const feetX = 200 + head * Math.sin(PEEK_TILT)
    const headY = 290 - head * Math.cos(PEEK_TILT)

    return (
        <Card bg={bg}>
            <Person who={who} x={feetX} y={290} scale={scale} rotate={(-PEEK_TILT * 180) / Math.PI} />
            <rect x={DOOR_X - 8} y={14} width={150} height={290} fill="#9C6231" />
            <rect x={DOOR_X} y={22} width={134} height={282} fill="#C8885A" />
            <rect x={DOOR_X + 16} y={40} width={102} height={100} rx={8} fill="#D69A6B" />
            <rect x={DOOR_X + 16} y={160} width={102} height={120} rx={8} fill="#D69A6B" />
            <circle cx={DOOR_X + 18} cy={168} r={7} fill="#F2C94C" />
            <circle cx={DOOR_X - 4} cy={headY + 58} r={11} fill="#FFD8B8" />
            <text x={DOOR_X + 67} y={118} textAnchor="middle" fontSize={64} fontWeight="bold" fill="#FFFFFF" fontFamily="Nunito, Arial, sans-serif">
                ?
            </text>
        </Card>
    )
}

/** 猜一猜用到的家人，只选头部特征明显的 */
const PEEK_MEMBERS: FamilyPerson[] = ['grandpa', 'grandma', 'dad', 'mom', 'brother', 'sister', 'baby']

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {}
    for (const [who, { bg, y, scale }] of Object.entries(MEMBER_CARDS)) {
        cards[who] = (
            <Card bg={bg}>
                <Person who={who as FamilyPerson} x={200} y={y} scale={scale} />
            </Card>
        )
    }
    cards.family = <FamilyCard />
    cards.photo = <PhotoCard />
    for (const who of PEEK_MEMBERS) {
        cards[`peek-${who}`] = <PeekCard who={who} />
    }
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
