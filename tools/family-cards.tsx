/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FamilyFigure, PersonProps } from '../src/components/story/Family'
import { FIGURE_BOX, FamilyPerson, PHOTO_HEIGHT, PHOTO_WIDTH } from '../src/components/story/familyLayout'
import { LIKES, Like, SONG_PERSON, wavePose } from '../src/components/story/familySong'
import { FamilyGroup } from '../src/components/story/myFamilyScenes'
import { Bunting, SongFamilyGroup } from '../src/components/story/peopleInMyFamilyScenes'
import { Living, SpeechBubble } from '../src/components/story/sceneKit'

/**
 * 家人主题的图片，人物与故事动画共用 src/components/story/Family.tsx：
 * - {member}.svg  单词卡：白底、淡色圆形衬底、人物居中
 * - family.svg    单词卡：一家人站在一起
 * - photo.svg     全家福（800 x 450），"全家福"关卡在上面点人
 * - peek-{member}.svg  猜一猜：家人从门后探出头
 * 儿歌 The People in My Family 另用：
 * - cousin.svg       单词卡：表姐
 * - hello.svg        说一说：一家人举手打招呼
 * - photo-hello.svg  全家福（800 x 450），家庭活动在上面点人
 * - like-{activity}.svg  家庭活动：家人在做喜欢的事（read, cook, sing, play）
 * 由 tools/generate_family_images.cjs 渲染到 public/images/family/。
 */

function Card({ bg, children }: { bg: string; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width="400" height="300" fill="#FFFFFF" />
            <circle cx="200" cy="150" r="118" fill={bg} />
            {children}
        </svg>
    )
}

/** children 画在人物自己的坐标里（原点在脚底），用来给人加帽子之类的道具 */
function Person({
    who,
    x,
    y,
    scale,
    rotate = 0,
    pose,
    children,
}: {
    who: FamilyPerson
    x: number
    y: number
    scale: number
    rotate?: number
    pose?: PersonProps
    children?: React.ReactNode
}) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
            <FamilyFigure who={who} {...pose} />
            {children}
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
    cousin: { bg: '#F6E3F7', y: 290, scale: 1.1 },
}

const HEART = 'M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z'

/** 一家人：后排爷爷奶奶爸爸妈妈，前排哥哥、我、姐姐和宝宝；hello 时宝宝换成表姐，大家举手打招呼 */
function FamilyCard({ hello = false }: { hello?: boolean }) {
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
        hello ? ['cousin', 310, 0.56] : ['baby', 310, 0.62],
    ]
    const pose = (who: FamilyPerson) => (hello ? wavePose(who) : undefined)
    return (
        <Card bg="#FFE7C2">
            {back.map(([who, x]) => (
                <Person key={who} who={who} x={x} y={218} scale={0.48} pose={pose(who)} />
            ))}
            {front.map(([who, x, scale]) => (
                <Person key={who} who={who} x={x} y={292} scale={scale} pose={pose(who)} />
            ))}
            {hello ? <SpeechBubble x={200} y={40} text="Hello!" /> : <path d={HEART} transform="translate(200 46) scale(1.5)" fill="#EB5757" />}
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

function HelloPhotoCard() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${PHOTO_WIDTH} ${PHOTO_HEIGHT}`} width={PHOTO_WIDTH} height={PHOTO_HEIGHT}>
            <Living rug={false} />
            <Bunting />
            <SongFamilyGroup raised />
        </svg>
    )
}

// ===== 家人喜欢做的事 =====
// 道具拿在手里时画在手掌的坐标里，先转回手臂的角度，让道具保持正着

function OpenBook() {
    return (
        <g>
            <path d="M -38 -26 L 0 -20 L 38 -26 L 38 22 L 0 28 L -38 22 Z" fill="#5B8DEF" />
            <path d="M -33 -21 Q -16 -25 0 -17 L 0 23 Q -16 15 -33 19 Z" fill="#FFFFFF" />
            <path d="M 33 -21 Q 16 -25 0 -17 L 0 23 Q 16 15 33 19 Z" fill="#FFFFFF" />
            <path d="M -27 -10 Q -15 -13 -6 -7 M -27 0 Q -15 -3 -6 3 M -27 10 Q -15 7 -6 13 M 6 -7 Q 15 -13 27 -10 M 6 3 Q 15 -3 27 0 M 6 13 Q 15 7 27 10" stroke="#C5CAE9" strokeWidth={3} strokeLinecap="round" fill="none" />
        </g>
    )
}

function FryingPan() {
    return (
        <g>
            <rect x={0} y={-5} width={36} height={10} rx={4} fill="#6D4C41" />
            <ellipse cx={64} cy={0} rx={32} ry={11} fill="#37474F" />
            <ellipse cx={64} cy={-2} rx={27} ry={7} fill="#546E7A" />
            <path d="M 50 -4 Q 52 -12 62 -10 Q 72 -14 76 -6 Q 74 0 62 0 Q 50 2 50 -4 Z" fill="#FFFFFF" />
            <ellipse cx={63} cy={-6} rx={6} ry={4} fill="#FFC107" />
        </g>
    )
}

/** 厨师帽，画在爸爸的坐标里，帽檐压在头发上 */
function ChefHat() {
    const puffs: Array<[number, number, number]> = [
        [-24, -306, 18],
        [0, -316, 22],
        [24, -306, 18],
    ]
    return (
        <g>
            {puffs.map(([cx, cy, r]) => (
                <circle key={cx} cx={cx} cy={cy} r={r + 2} fill="#D6DCE4" />
            ))}
            {puffs.map(([cx, cy, r]) => (
                <circle key={cx} cx={cx} cy={cy} r={r} fill="#FFFFFF" />
            ))}
            <rect x={-38} y={-298} width={76} height={22} rx={6} fill="#FFFFFF" stroke="#D6DCE4" strokeWidth={2} />
        </g>
    )
}

function Note({ x, y, color }: { x: number; y: number; color: string }) {
    return (
        <g transform={`translate(${x} ${y})`} fill={color}>
            <ellipse cx={0} cy={0} rx={9} ry={6.5} transform="rotate(-20)" />
            <rect x={5.5} y={-34} width={4} height={34} />
            <path d="M 9.5 -34 Q 22 -27 18 -13 Q 16 -22 9.5 -24 Z" />
        </g>
    )
}

function BeachBall({ r }: { r: number }) {
    return (
        <g>
            <circle r={r} fill="#F2C94C" />
            <path d={`M 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} Q ${-r * 0.9} 0 0 ${-r} Z`} fill="#EB5757" />
            <path d={`M 0 ${-r} A ${r} ${r} 0 0 1 0 ${r} Q ${r * 0.9} 0 0 ${-r} Z`} fill="#2D9CDB" />
            <path d={`M 0 ${-r} Q ${-r * 0.4} 0 0 ${r} Q ${r * 0.4} 0 0 ${-r} Z`} fill="#FFFFFF" />
        </g>
    )
}

function Block({ x, y, letter, color }: { x: number; y: number; letter: string; color: string }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect x={-15} y={-30} width={30} height={30} rx={4} fill={color} />
            <text x={0} y={-8} textAnchor="middle" fontSize={20} fontWeight="bold" fill="#FFFFFF" fontFamily="Nunito, Arial, sans-serif">
                {letter}
            </text>
        </g>
    )
}

/** 家人站在左边，右边是他喜欢做的事；人物要与 familySong.ts 的 LIKES 一致 */
const LIKE_CARDS: Record<Like, { bg: string; card: (who: FamilyPerson) => React.ReactElement }> = {
    read: {
        bg: '#FFE0EC',
        card: (who) => <Person who={who} x={170} y={292} scale={0.84} pose={{ armR: 50, holdR: <g transform="rotate(50) translate(0 -24)"><OpenBook /></g> }} />,
    },
    cook: {
        bg: '#DCEBFA',
        card: (who) => (
            <g>
                <Person who={who} x={160} y={292} scale={0.8} pose={{ armR: 40, holdR: <g transform="rotate(40)"><FryingPan /></g> }}>
                    <ChefHat />
                </Person>
                <path d="M 296 150 q -8 -10 0 -20 q 8 -10 0 -20 M 314 154 q -8 -10 0 -20 q 8 -10 0 -20" stroke="#B0BEC5" strokeWidth={4} strokeLinecap="round" fill="none" />
            </g>
        ),
    },
    sing: {
        bg: '#EDE7F6',
        card: (who) => (
            <g>
                <Person who={who} x={170} y={292} scale={0.84} pose={{ mouth: 'open', armL: 135, armR: 135 }} />
                <Note x={262} y={96} color="#7E57C2" />
                <Note x={300} y={140} color="#EC407A" />
                <Note x={318} y={78} color="#29B6F6" />
                <Note x={84} y={84} color="#66BB6A" />
            </g>
        ),
    },
    play: {
        bg: '#F6E3F7',
        card: (who) => (
            <g>
                <Person who={who} x={160} y={290} scale={1.1} pose={{ mouth: 'open', armR: 45, holdR: <g transform="rotate(45) translate(18 -10)"><BeachBall r={24} /></g> }} />
                <Block x={282} y={290} letter="A" color="#EF5350" />
                <Block x={314} y={290} letter="B" color="#42A5F5" />
                <Block x={298} y={260} letter="C" color="#66BB6A" />
            </g>
        ),
    },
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
    cards.hello = <FamilyCard hello />
    cards['photo-hello'] = <HelloPhotoCard />
    for (const { activity, word } of LIKES) {
        const { bg, card } = LIKE_CARDS[activity]
        cards[`like-${activity}`] = <Card bg={bg}>{card(SONG_PERSON[word])}</Card>
    }
    for (const who of PEEK_MEMBERS) {
        cards[`peek-${who}`] = <PeekCard who={who} />
    }
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
