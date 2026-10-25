/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ColorItem, PaintPot, PaintThing, Splat } from '../src/components/story/colorObjects'
import { COLORS, COLOR_THINGS, ColorName, ITEM_KINDS } from '../src/components/story/colorThings'

/**
 * 颜色主题的图片，由 tools/generate_colors_images.cjs 渲染到 public/images/colors/：
 * - {color}.svg          单词卡：一摊颜料
 * - obj-{color}.svg      故事里这种颜色的东西（苹果、胡萝卜……），"说一说"和"翻一翻"用
 * - blank-{color}.svg    同一张图没上色的样子，"涂一涂"的题图；和 obj 的构图完全一样，换图时能对齐
 * - pot-{color}.svg      颜料罐
 * - item-{kind}-{color}.svg  "找一找"里的气球、小汽车、花、蜡笔
 * 东西的衬底统一用米色，不带颜色提示。
 */

function Svg({ size = [400, 300], children }: { size?: [number, number]; children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${size[0]} ${size[1]}`} width={size[0]} height={size[1]}>
            {children}
        </svg>
    )
}

function ThingCard({ color, blank }: { color: ColorName; blank: boolean }) {
    return (
        <Svg>
            <defs>
                <filter id="blank">
                    <feColorMatrix type="saturate" values="0" />
                    <feComponentTransfer>
                        <feFuncR type="linear" slope={0.14} intercept={0.76} />
                        <feFuncG type="linear" slope={0.14} intercept={0.76} />
                        <feFuncB type="linear" slope={0.14} intercept={0.76} />
                    </feComponentTransfer>
                </filter>
            </defs>
            <rect width={400} height={300} fill="#FFFFFF" />
            <circle cx={200} cy={150} r={118} fill="#F6F1E7" />
            <g transform="translate(200 150) scale(1.75)" filter={blank ? 'url(#blank)' : undefined}>
                <PaintThing kind={COLOR_THINGS[color].kind} />
            </g>
        </Svg>
    )
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {}
    for (const color of COLORS) {
        cards[color] = (
            <Svg>
                <rect width={400} height={300} fill="#FFFFFF" />
                <g transform="translate(200 150) scale(1.12)">
                    <Splat color={color} />
                </g>
            </Svg>
        )
        cards[`obj-${color}`] = <ThingCard color={color} blank={false} />
        cards[`blank-${color}`] = <ThingCard color={color} blank />
        cards[`pot-${color}`] = (
            <Svg size={[200, 200]}>
                <g transform="translate(100 108) scale(1.9)">
                    <PaintPot color={color} />
                </g>
            </Svg>
        )
        for (const kind of ITEM_KINDS) {
            cards[`item-${kind}-${color}`] = (
                <Svg size={[200, 200]}>
                    <g transform="translate(100 100) scale(1.75)">
                        <ColorItem kind={kind} color={color} />
                    </g>
                </Svg>
            )
        }
    }
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
