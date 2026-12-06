/**
 * 主题 The Shape Song 的形状几何和配色，shapesArt.tsx、shapesScenes.tsx 和 tools/shapes-cards.tsx 共用。
 */

export type ShapeName = 'circle' | 'diamond' | 'heart' | 'square'

export const SHAPE_COLORS: Record<ShapeName, { fill: string; dark: string; light: string }> = {
    circle: { fill: '#F2994A', dark: '#D9792A', light: '#FDE3CC' },
    diamond: { fill: '#9B6BD6', dark: '#7B4DB8', light: '#E9DDF7' },
    heart: { fill: '#EF5B7B', dark: '#D23E60', light: '#FCDCE4' },
    square: { fill: '#4A90E2', dark: '#2F72C2', light: '#D7E8FB' },
}

export type Pt = [number, number]

/** 形状的轮廓点，大小约为 2r x 2r，心形最宽处约 2r */
function outline(shape: ShapeName, r: number): Pt[] {
    switch (shape) {
        case 'circle':
            return Array.from({ length: 64 }, (_, i) => {
                const t = (i / 64) * Math.PI * 2 - Math.PI / 2
                return [r * Math.cos(t), r * Math.sin(t)]
            })
        case 'diamond':
            return [
                [0, -r * 1.15],
                [r * 0.8, 0],
                [0, r * 1.15],
                [-r * 0.8, 0],
            ]
        case 'square':
            return [
                [-r * 0.88, -r * 0.88],
                [r * 0.88, -r * 0.88],
                [r * 0.88, r * 0.88],
                [-r * 0.88, r * 0.88],
            ]
        case 'heart':
            // 经典心形参数方程，从顶部凹口开始，s 把宽 32 的原始曲线缩放到 2r
            return Array.from({ length: 96 }, (_, i) => {
                const t = (i / 96) * Math.PI * 2
                const s = r / 16
                const x = 16 * Math.sin(t) ** 3
                const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
                return [x * s, -(y + 2.5) * s]
            })
    }
}

export const fmt = (n: number) => Math.round(n * 10) / 10
export const pathOf = (points: Pt[]) => `M ${points.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join(' L ')} Z`

export function shapePath(shape: ShapeName, r: number): string {
    return pathOf(outline(shape, r))
}

/**
 * 把闭合轮廓按弧长等分成 n 段，空中描形状时手掌匀速走过这些点，和虚线描出的进度一致。
 * 从最靠左下的点起笔，右手从左下方伸过来，手臂不挡住形状。
 */
export function tracePoints(shape: ShapeName, r: number, n = 24): { points: Pt[]; length: number } {
    const raw = outline(shape, r)
    const first = raw.reduce((best, [x, y], i) => (x - y < raw[best][0] - raw[best][1] - 1e-6 ? i : best), 0)
    const ring = [...raw.slice(first), ...raw.slice(0, first)]
    const closed = [...ring, ring[0]]
    const lengths = [0]
    for (let i = 1; i < closed.length; i++) {
        lengths.push(lengths[i - 1] + Math.hypot(closed[i][0] - closed[i - 1][0], closed[i][1] - closed[i - 1][1]))
    }
    const total = lengths[lengths.length - 1]
    const points: Pt[] = []
    let j = 1
    for (let k = 0; k <= n; k++) {
        const d = (k / n) * total
        while (j < closed.length - 1 && lengths[j] < d) j++
        const f = (d - lengths[j - 1]) / (lengths[j] - lengths[j - 1] || 1)
        points.push([fmt(closed[j - 1][0] + f * (closed[j][0] - closed[j - 1][0])), fmt(closed[j - 1][1] + f * (closed[j][1] - closed[j - 1][1]))])
    }
    return { points, length: total }
}

/** 两臂在头顶合成一个圈，用小熊的手掌坐标 */
export const CIRCLE_ARMS = { pawL: [-12, -266] as Pt, pawR: [12, -266] as Pt, elbowBulge: 0.75 }
