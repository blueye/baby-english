import React from 'react'

/**
 * 按台词时间切换画面的小工具，时间从所在 <svg> 挂载时算起（秒）。
 * 用于一幕两句台词的故事：第二句开始时（answerAt）换表情、换动作。
 */

export const GROUND = 400

/** 到 at 时消失 */
export function Before({ at, children }: { at: number; children: React.ReactNode }) {
    return (
        <g>
            <set attributeName="opacity" to="0" begin={`${at}s`} fill="freeze" />
            {children}
        </g>
    )
}

/** 到 at 时出现 */
export function After({ at, children }: { at: number; children: React.ReactNode }) {
    return (
        <g opacity={0}>
            <set attributeName="opacity" to="1" begin={`${at}s`} fill="freeze" />
            {children}
        </g>
    )
}

export function At({ x, y = GROUND, s = 1, children }: { x: number; y?: number; s?: number; children: React.ReactNode }) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
}
