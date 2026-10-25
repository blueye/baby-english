/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Bear from '../src/components/story/Bear'
import { Dog } from '../src/components/story/Pets'
import { ACTION_POSES, BINGO_LETTERS } from '../src/components/story/bingoPoses'
import { LetterTile } from '../src/components/story/bingoScenes'

/**
 * Bingo 主题单词卡的构图：白底、淡色圆形衬底、小熊做动作。
 * 小熊的姿势与儿歌动画共用 ACTION_POSES（src/components/story/bingoPoses.ts）。
 * 由 tools/generate_bingo_images.cjs 渲染成 public/images/bingo/*.svg。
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

/** 动作线：从 (x, y) 向外画几道短线，angles 为角度（0 指向右，顺时针） */
function Burst({ x, y, r, angles, color }: { x: number; y: number; r: number; angles: number[]; color: string }) {
    return (
        <g stroke={color} strokeWidth={6} strokeLinecap="round">
            {angles.map((deg) => {
                const a = (deg * Math.PI) / 180
                const x1 = x + Math.cos(a) * r
                const y1 = y + Math.sin(a) * r
                return <line key={deg} x1={x1} y1={y1} x2={x1 + Math.cos(a) * 18} y2={y1 + Math.sin(a) * 18} />
            })}
        </g>
    )
}

/** 四角星，原点在中心 */
function Star({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
    return (
        <path
            transform={`translate(${x} ${y}) scale(${size / 16})`}
            d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16 Z"
            fill={color}
        />
    )
}

const BEAR_SCALE = 1.0

const CARDS: Record<string, React.ReactElement> = {
    clap: (
        <Card bg="#FFF0B3">
            <g transform={`translate(200 288) scale(${BEAR_SCALE})`}>
                <Bear {...ACTION_POSES.clap} />
            </g>
            <path d="M168 172 Q160 188 168 204 M232 172 Q240 188 232 204" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" fill="none" />
            <Star x={112} y={140} size={18} color="#F2B200" />
            <Star x={292} y={132} size={22} color="#F2B200" />
            <Star x={126} y={92} size={12} color="#F2B200" />
            <Star x={280} y={86} size={14} color="#F2B200" />
        </Card>
    ),
    jump: (
        <Card bg="#D9F0FF">
            <ellipse cx="200" cy="284" rx="62" ry="10" fill="#9FC9E6" />
            <g transform={`translate(200 250) scale(${BEAR_SCALE})`}>
                <Bear {...ACTION_POSES.jump} />
            </g>
            <path d="M160 262 V274 M200 264 V278 M240 262 V274" stroke="#5DADE2" strokeWidth={6} strokeLinecap="round" />
        </Card>
    ),
    head: (
        <Card bg="#FFE0CC">
            <g transform="translate(200 294) scale(0.92)">
                <Bear {...ACTION_POSES.head} />
            </g>
            <Burst x={200} y={84} r={56} angles={[-155, -125, -55, -25]} color="#F2994A" />
        </Card>
    ),
    legs: (
        <Card bg="#DFF5D8">
            <g transform={`translate(200 286) scale(${BEAR_SCALE})`}>
                <Bear {...ACTION_POSES.legs} />
            </g>
            <Burst x={162} y={258} r={26} angles={[180, 210, 240]} color="#43A047" />
            <Burst x={238} y={258} r={26} angles={[0, -30, -60]} color="#43A047" />
        </Card>
    ),
    tummy: (
        <Card bg="#FFDDE5">
            <g transform={`translate(200 288) scale(${BEAR_SCALE})`}>
                <Bear {...ACTION_POSES.tummy} />
            </g>
            <Burst x={200} y={218} r={52} angles={[175, 200, 5, -20]} color="#EB5757" />
        </Card>
    ),
    // 儿歌里农夫的小狗，头上一排 B-I-N-G-O 字母牌
    bingo: (
        <Card bg="#FFE7C2">
            <g transform="translate(200 292) scale(1.35)">
                <Dog />
            </g>
            {BINGO_LETTERS.map((letter, i) => (
                <g key={letter} transform={`translate(${96 + i * 52} ${50 + Math.abs(i - 2) * 10})`}>
                    <LetterTile letter={letter} index={i} size={46} />
                </g>
            ))}
        </Card>
    ),
}

export function renderCards(): Record<string, string> {
    return Object.fromEntries(Object.entries(CARDS).map(([word, card]) => [word, renderToStaticMarkup(card)]))
}
