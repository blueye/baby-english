/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Bird, Cat, Dog, Fish, Lion, Mouse } from '../src/components/story/Pets'

/**
 * 宠物主题单词卡的构图：白底、淡色圆形衬底、动物居中。
 * 由 tools/generate_pet_images.cjs 渲染成 public/images/pet/*.svg。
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

const HEART = 'M0 12 C-26 -6 -18 -30 0 -18 C18 -30 26 -6 0 12 Z'

const CARDS: Record<string, React.ReactElement> = {
    dog: (
        <Card bg="#FFE7C2">
            <g transform="translate(200 282) scale(1.62)">
                <Dog />
            </g>
        </Card>
    ),
    cat: (
        <Card bg="#FFE0CC">
            <g transform="translate(196 282) scale(1.55)">
                <Cat />
            </g>
        </Card>
    ),
    bird: (
        <Card bg="#D9F0FF">
            <g transform="translate(200 272) scale(1.85)">
                <Bird />
            </g>
        </Card>
    ),
    fish: (
        <Card bg="#D6F2FF">
            <g transform="translate(212 236) scale(2.3)">
                <Fish />
            </g>
            <circle cx="318" cy="96" r="9" fill="none" stroke="#7CC7F2" strokeWidth="3" />
            <circle cx="336" cy="62" r="6" fill="none" stroke="#7CC7F2" strokeWidth="3" />
        </Card>
    ),
    lion: (
        <Card bg="#FFE9A8">
            <g transform="translate(196 284) scale(1.5)">
                <Lion />
            </g>
        </Card>
    ),
    mouse: (
        <Card bg="#EDE7F6">
            <g transform="translate(192 280) scale(2.1)">
                <Mouse />
            </g>
        </Card>
    ),
    // pet 是统称，用小狗和小猫加一颗爱心表示"家里养的小动物"
    pet: (
        <Card bg="#FFDDE5">
            <g transform="translate(136 286) scale(1.3)">
                <Dog />
            </g>
            <g transform="translate(270 286) scale(1.25)">
                <Cat />
            </g>
            <path transform="translate(204 60) scale(1.6)" d={HEART} fill="#EB5757" />
        </Card>
    ),
}

export function renderCards(): Record<string, string> {
    return Object.fromEntries(Object.entries(CARDS).map(([word, card]) => [word, renderToStaticMarkup(card)]))
}
