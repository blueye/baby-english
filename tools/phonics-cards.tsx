/* eslint-disable react-refresh/only-export-components -- 图片生成脚本的入口，不参与页面热更新 */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PhonicsArt, PhonicsArtName } from '../src/components/story/phonicsObjects'
import { UNSEEN_WORDS, WORD_LIST } from '../src/components/story/phonicsThings'
import GLYPHS from './letter-glyphs.json'

/**
 * 自然拼读第 1 单元的图片，由 tools/generate_phonics_images.cjs 渲染到 public/images/phonics/：
 * - word-{word}.svg  可拼读单词的图（ant、pan、pin……）
 * - {keyword}.svg    首音例词里其他主题没有的图（sun、igloo……）
 * - robot.svg        "机器人说话"关卡的提示图
 * - text-{word}.svg  竖版的单词卡，元音红色、辅音蓝色，每个字母下面一个圆点，翻牌配对时要读出来才能配上
 * - read-{word}.svg  横版的单词卡，单元小测里"听词选单词"的选项，也包括没学过的词（UNSEEN_WORDS）
 * - tricky-a.svg     认读词 a，上面一颗心标出它读音特殊（/ə/）
 * 图片卡白底、淡色圆形衬底、图居中，与其他主题的单词卡一致。
 * 字母画成 Andika 的轮廓（letter-glyphs.json，由 generate_letter_glyphs.py 生成），
 * 不用 SVG 文字：<img> 里的 SVG 只能用系统字体，有的系统字体里 t 没有弯钩。
 */

const CARD: Record<PhonicsArtName, { bg: string; scale: number; dy?: number }> = {
    ant: { bg: '#FDE2E2', scale: 2.0, dy: 10 },
    pan: { bg: '#E3F2FD', scale: 1.9 },
    pin: { bg: '#FFF8D6', scale: 2.0, dy: 6 },
    tin: { bg: '#FFE5CC', scale: 1.9 },
    tap: { bg: '#FFF1C9', scale: 1.9, dy: 18 },
    nap: { bg: '#E8EAF6', scale: 2.0, dy: 4 },
    sit: { bg: '#FFE0EC', scale: 2.0 },
    sip: { bg: '#FFF3E0', scale: 2.0, dy: -4 },
    pat: { bg: '#E3F2D7', scale: 2.0 },
    pit: { bg: '#F3E5D3', scale: 2.0 },
    sun: { bg: '#DDF0FB', scale: 1.7 },
    sock: { bg: '#FFE0EC', scale: 1.9 },
    alligator: { bg: '#E3F2D7', scale: 2.0 },
    igloo: { bg: '#DDF0FB', scale: 2.0, dy: -6 },
    insect: { bg: '#FFF1C9', scale: 1.9, dy: 10 },
    ink: { bg: '#E8EAF6', scale: 1.9 },
    nest: { bg: '#E3F2D7', scale: 2.1 },
    net: { bg: '#FFF8D6', scale: 1.9 },
    robot: { bg: '#E3F2FD', scale: 1.7, dy: 16 },
}

const KEYWORDS: PhonicsArtName[] = ['sun', 'sock', 'alligator', 'igloo', 'insect', 'ink', 'nest', 'net', 'robot']

function Card({ name }: { name: PhonicsArtName }) {
    const { bg, scale, dy = 0 } = CARD[name]
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <circle cx={200} cy={150} r={118} fill={bg} />
            <g transform={`translate(200 ${150 + dy}) scale(${scale})`}>
                <PhonicsArt name={name} />
            </g>
        </svg>
    )
}

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u'])

type Glyph = { d: string; advance: number; box: number[] }
const glyph = (char: string): Glyph => (GLYPHS.glyphs as Record<string, Glyph>)[char]

/** 一行字母的轮廓，基线在 baseline，整行水平居中于 cx；每个字母的颜色由 color 决定，dot 为 true 时字母下面画圆点 */
function Letters({ text, cx, baseline, size, color, dot = false }: { text: string; cx: number; baseline: number; size: number; color: (char: string) => string; dot?: boolean }) {
    const scale = size / GLYPHS.unitsPerEm
    // 字母间多留一点空，孩子更容易一个一个看
    const gap = dot ? size * 0.08 : 0
    const chars = text.split('')
    const width = chars.reduce((sum, char) => sum + glyph(char).advance * scale, 0) + gap * (chars.length - 1)
    let x = cx - width / 2
    return (
        <g>
            {chars.map((char, i) => {
                const { d, advance, box } = glyph(char)
                const left = x
                x += advance * scale + gap
                const middle = left + ((box[0] + box[2]) / 2) * scale
                return (
                    <g key={i}>
                        <path d={d} transform={`translate(${left.toFixed(1)} ${baseline}) scale(${scale.toFixed(4)})`} fill={color(char)} />
                        {dot && <circle cx={middle} cy={baseline + size * 0.36} r={10} fill="#FBBF24" />}
                    </g>
                )
            })}
        </g>
    )
}

const letterColor = (char: string) => (VOWELS.has(char) ? '#E53935' : '#1E5BB8')

function WordText({ word, width, height }: { word: string; width: number; height: number }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} width={width} height={height}>
            <rect width={width} height={height} fill="#FFFFFF" />
            <Letters text={word} cx={width / 2} baseline={height / 2 + 26} size={130} color={letterColor} dot />
        </svg>
    )
}

function TrickyA() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width={400} height={300} fill="#FFFFFF" />
            <path d="M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z" transform="translate(200 62) scale(1.6)" fill="#F06292" />
            <Letters text="a" cx={200} baseline={212} size={160} color={() => '#E53935'} />
            <Letters text="/ə/" cx={200} baseline={268} size={38} color={() => '#9E9E9E'} />
        </svg>
    )
}

export function renderCards(): Record<string, string> {
    const cards: Record<string, string> = {}
    for (const word of WORD_LIST) {
        cards[`word-${word}`] = renderToStaticMarkup(<Card name={word} />)
        cards[`text-${word}`] = renderToStaticMarkup(<WordText word={word} width={300} height={400} />)
    }
    for (const word of [...WORD_LIST, ...UNSEEN_WORDS]) cards[`read-${word}`] = renderToStaticMarkup(<WordText word={word} width={400} height={300} />)
    cards['tricky-a'] = renderToStaticMarkup(<TrickyA />)
    for (const name of KEYWORDS) cards[name] = renderToStaticMarkup(<Card name={name} />)
    return cards
}
