/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import fs from 'fs'
import path from 'path'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FRUIT_SIZE, STALL_HEIGHT, STALL_LAYOUT, STALL_WIDTH } from '../src/components/story/fruitThings'

/**
 * 水果主题新增的图片，由 tools/generate_fruits_images.cjs 渲染到 public/images/fruits/：
 * - stall.svg  水果店：条纹遮阳篷、两层货架，摆着十二种水果，"水果店"关卡在上面点水果
 * 水果直接嵌入原有的单张水果图（200 x 200），所以和单词卡上的一模一样。
 */

/** 生成脚本在项目根目录运行（打包后的代码里没有 __dirname） */
const FRUIT_DIR = path.join(process.cwd(), 'public', 'images', 'fruits')

/** 取出水果图 <svg> 标签里面的内容，嵌到水果店图里 */
function fruitInner(name: string): string {
    const text = fs.readFileSync(path.join(FRUIT_DIR, `${name}.svg`), 'utf8')
    const open = text.indexOf('>', text.indexOf('<svg')) + 1
    return text.slice(open, text.lastIndexOf('</svg>'))
}

function Stall() {
    const stripes = Array.from({ length: 10 }, (_, i) => i)
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${STALL_WIDTH} ${STALL_HEIGHT}`} width={STALL_WIDTH} height={STALL_HEIGHT}>
            <rect width={STALL_WIDTH} height={STALL_HEIGHT} fill="#FFF3DC" />
            <rect y={410} width={STALL_WIDTH} height={40} fill="#EFC690" />
            {/* 遮阳篷 */}
            {stripes.map((i) => (
                <path key={i} d={`M ${i * 80} 20 H ${i * 80 + 80} V 100 Q ${i * 80 + 40} 128 ${i * 80} 100 Z`} fill={i % 2 ? '#FFFFFF' : '#EB5757'} />
            ))}
            <rect y={10} width={STALL_WIDTH} height={14} fill="#C0392B" />
            {/* 两层货架 */}
            {[272, 396].map((y) => (
                <g key={y}>
                    <rect x={50} y={y} width={700} height={16} rx={4} fill="#A0703F" />
                    <rect x={50} y={y + 16} width={700} height={8} fill="#8B5E3C" />
                </g>
            ))}
            <path d="M 60 120 V 420 M 740 120 V 420" stroke="#8B5E3C" strokeWidth={12} strokeLinecap="round" />
            {STALL_LAYOUT.map(({ who, x, y }) => (
                <svg
                    key={who}
                    x={x - FRUIT_SIZE / 2}
                    y={y - FRUIT_SIZE / 2}
                    width={FRUIT_SIZE}
                    height={FRUIT_SIZE}
                    viewBox="0 0 200 200"
                    dangerouslySetInnerHTML={{ __html: fruitInner(who) }}
                />
            ))}
        </svg>
    )
}

export function renderCards(): Record<string, string> {
    return { stall: renderToStaticMarkup(<Stall />) }
}
