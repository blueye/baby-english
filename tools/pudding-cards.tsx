/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import pudding from '../src/data/pudding.json'
import Bear from '../src/components/story/Bear'
import { Food, Heart, Yuck } from '../src/components/story/puddingArt'
import { Card, renderAll } from './cardKit'

/**
 * 儿歌 Do You Like Pickle Pudding? 的图片，由 `node tools/generate_cards.cjs pudding` 渲染到 public/images/pudding/：
 * - {food}.svg      8 种食物和 4 种组合，文件名里的空格换成 -，如 pickle-pudding.svg
 * - bear-{food}.svg 食物旁边小熊的表情：单样食物都喜欢，古怪组合都嫌弃，"说一说"看表情回答
 * - yes.svg / no.svg  喜欢和嫌弃的小熊，家庭活动里点了听回答
 */

const slug = (name: string) => name.replace(/ /g, '-')

const FOODS = pudding.pairs.flatMap(({ foods, combo }) => [...foods, combo])
const COMBOS = new Set(pudding.pairs.map(({ combo }) => combo))

function BearFace({ likes }: { likes: boolean }) {
    return (
        <g>
            <Bear headOnly eyes={likes ? 'happy' : 'squeeze'} mouth={likes ? 'big' : 'cry'} />
            <g transform="translate(62 -228)">{likes ? <Heart size={1.1} /> : <Yuck />}</g>
        </g>
    )
}

const CARDS: Record<string, React.ReactElement> = {
    yes: (
        <Card bg="#FCE4EC">
            <g transform="translate(200 330) scale(1.1)">
                <BearFace likes />
            </g>
        </Card>
    ),
    no: (
        <Card bg="#E8F5E9">
            <g transform="translate(200 330) scale(1.1)">
                <BearFace likes={false} />
            </g>
        </Card>
    ),
}

for (const food of FOODS) {
    const likes = !COMBOS.has(food)
    CARDS[slug(food)] = (
        <Card bg="#FFF3DC">
            <g transform="translate(200 236) scale(1.3)">
                <Food name={food} />
            </g>
        </Card>
    )
    CARDS[`bear-${slug(food)}`] = (
        <Card bg={likes ? '#FCE4EC' : '#E8F5E9'}>
            <g transform="translate(132 238)">
                <Food name={food} />
            </g>
            <g transform="translate(280 290) scale(0.82)">
                <BearFace likes={likes} />
            </g>
        </Card>
    )
}

export function renderCards(): Record<string, string> {
    return renderAll(CARDS)
}
