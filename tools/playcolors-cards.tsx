/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ColorName } from '../src/components/story/colorThings'
import { Dino, DinoProps } from '../src/components/story/dinoArt'
import { BLANK_DINO, DINO_IN_CARD, DinoColors, PartWord, STORY_DINO } from '../src/components/story/playColorsThings'
import { BlueSky, Dress, Grass, Star } from '../src/components/story/playColorsUnit4Art'

/**
 * 玩颜色主题的图片，由 tools/generate_playcolors_images.cjs 渲染到 public/images/playcolors/：
 * - dino.svg             故事里画好的恐龙（蓝身子、红尾巴、黄翅膀、白后背），也是"点一点"的大图和贴纸
 * - tail.svg / wings.svg / back.svg  单词卡：只有这一块上了色并带光晕，其余是浅灰线稿；也配三句重点句
 * - dino-blue.svg        只突出蓝色的身子，故事第一幕和"翻一翻"的蓝色用
 * - blank.svg            全白的恐龙，"涂一涂"的第一张题图
 * - paint-{n}-{k}.svg    "涂一涂"第 n 只恐龙涂好 k 块的样子，和 blank、dino 的构图完全一样，换图时能对齐
 * - dino-{part}-{color}.svg  故事里的恐龙只把这一块换个颜色，"哪只恐龙"和"说颜色"用
 */

const SIZE = { w: 400, h: 300 }

/** "涂一涂"两只恐龙依次涂的部位和颜色，与 src/data/lessons/playcolors.ts 的 PAINT_ROUNDS 一致 */
const PAINT_ORDER: Array<Array<[keyof DinoColors, ColorName]>> = [
    [
        ['body', 'blue'],
        ['tail', 'red'],
        ['wings', 'yellow'],
    ],
    [
        ['back', 'red'],
        ['wings', 'blue'],
        ['tail', 'yellow'],
    ],
]

/** "哪只恐龙"和"说颜色"里换掉的颜色，与 src/data/lessons/playcolors.ts 的 VARIANTS 一致 */
const VARIANTS: Array<[PartWord, ColorName]> = [
    ['tail', 'yellow'],
    ['tail', 'white'],
    ['wings', 'red'],
    ['wings', 'blue'],
    ['back', 'yellow'],
    ['back', 'red'],
]

function DinoCard(props: DinoProps) {
    const { x, y, s } = DINO_IN_CARD
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${SIZE.w} ${SIZE.h}`} width={SIZE.w} height={SIZE.h}>
            <rect width={SIZE.w} height={SIZE.h} fill="#FFFFFF" />
            <ellipse cx={200} cy={160} rx={176} ry={128} fill="#F6F1E7" />
            <ellipse cx={x - 10} cy={y} rx={150} ry={10} fill="#E6DCCB" />
            <g transform={`translate(${x} ${y}) scale(${s})`}>
                <Dino {...props} />
            </g>
        </svg>
    )
}

function PicnicCard({ children }: { children: React.ReactNode }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width={400} height={300}>
            <rect width={400} height={300} fill="white" />
            <ellipse cx={200} cy={150} rx={171} ry={127} fill="#FFF3DC" />
            <g transform="translate(200 150) scale(1.43)">{children}</g>
        </svg>
    )
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, React.ReactElement> = {
        dino: <DinoCard colors={STORY_DINO} />,
        tail: <DinoCard colors={STORY_DINO} focus="tail" />,
        wings: <DinoCard colors={STORY_DINO} focus="wings" />,
        back: <DinoCard colors={STORY_DINO} focus="back" />,
        'dino-blue': <DinoCard colors={STORY_DINO} focus="body" />,
        blank: <DinoCard colors={BLANK_DINO} />,
        grass: <PicnicCard><g transform="translate(0 -31)"><Grass /></g></PicnicCard>,
        'dress-pink': <PicnicCard><Dress color="pink" /></PicnicCard>,
        'dress-purple': <PicnicCard><Dress color="purple" /></PicnicCard>,
        'dress-blue': <PicnicCard><Dress color="blue" /></PicnicCard>,
        'star-purple': <PicnicCard><Star color="purple" /></PicnicCard>,
        'star-pink': <PicnicCard><Star color="pink" /></PicnicCard>,
        'star-yellow': <PicnicCard><Star color="yellow" /></PicnicCard>,
        sky: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width={400} height={300}>
                <g transform="scale(0.5 0.67)"><BlueSky /></g>
                <path d="M0 249Q103 194 204 247Q313 191 400 237V300H0Z" fill="#ABE299" />
            </svg>
        ),
    }
    PAINT_ORDER.forEach((steps, n) => {
        let colors = BLANK_DINO
        steps.forEach(([part, color], k) => {
            colors = { ...colors, [part]: color }
            cards[`paint-${n + 1}-${k + 1}`] = <DinoCard colors={colors} />
        })
    })
    for (const [part, color] of VARIANTS) {
        cards[`dino-${part}-${color}`] = <DinoCard colors={{ ...STORY_DINO, [part]: color }} />
    }
    return Object.fromEntries(Object.entries(cards).map(([name, card]) => [name, renderToStaticMarkup(card)]))
}
