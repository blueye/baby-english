import { useId } from 'react'
import Bear from './Bear'
import { PaintThing } from './colorObjects'
import { ANSWER_AT, COLOR_HEX, COLOR_THINGS, ColorName, PAINT_DUR, PAINT_START } from './colorThings'
import { Living, PopIn, Scene, Sparkle } from './sceneKit'

/**
 * 颜色故事 "Little Bear Paints" 的 10 幕动画：一幕一种颜色。
 * 画架上先是一张没上色的灰色图，小熊挥着画笔，颜色从左往右刷上去；
 * 老师问 "What color is it?"，刷完后小熊说 "It's red! A red apple!"，画架边冒出星星。
 */

const CANVAS = { x: 420, y: 60, w: 300, h: 250 }

/** 小熊左手的调色板，物品坐标里 +y 指向手臂延伸方向 */
export function Palette() {
    return (
        <g transform="rotate(-70)">
            <ellipse cx={0} cy={14} rx={28} ry={19} fill="#E8C28E" stroke="#C8A27A" strokeWidth={2} />
            {(['red', 'yellow', 'blue', 'green', 'white'] as ColorName[]).map((c, i) => (
                <circle key={c} cx={-14 + (i % 3) * 13} cy={6 + Math.floor(i / 3) * 14} r={5} fill={COLOR_HEX[c].fill} stroke="#00000022" />
            ))}
        </g>
    )
}

/** 小熊右手的画笔，笔尖蘸着这一幕的颜色 */
export function Brush({ color }: { color: ColorName }) {
    return (
        <g>
            <rect x={-3.5} y={-8} width={7} height={46} rx={3} fill="#A1887F" />
            <rect x={-5} y={36} width={10} height={9} fill="#B0BEC5" />
            <path d="M -5 45 Q 0 66 5 45 Z" fill={COLOR_HEX[color].fill} stroke={COLOR_HEX[color].dark} strokeWidth={1.5} />
        </g>
    )
}

function PaintScene({ color }: { color: ColorName }) {
    // 两幕交叉淡入时会同时在页面上，滤镜和裁剪区域的 id 不能重复
    const uid = useId().replace(/:/g, '')
    const { kind } = COLOR_THINGS[color]
    const thing = (
        <g transform={`translate(${CANVAS.x + CANVAS.w / 2} ${CANVAS.y + CANVAS.h / 2}) scale(1.7)`}>
            <PaintThing kind={kind} />
        </g>
    )

    return (
        <Scene>
            <Living />
            <defs>
                {/* 没上色：去掉颜色，压到很浅的灰，白色的东西也比画布深一点 */}
                <filter id={`${uid}-blank`}>
                    <feColorMatrix type="saturate" values="0" />
                    <feComponentTransfer>
                        <feFuncR type="linear" slope={0.14} intercept={0.76} />
                        <feFuncG type="linear" slope={0.14} intercept={0.76} />
                        <feFuncB type="linear" slope={0.14} intercept={0.76} />
                    </feComponentTransfer>
                </filter>
                <clipPath id={`${uid}-paint`}>
                    <rect x={CANVAS.x} y={CANVAS.y} width={0} height={CANVAS.h}>
                        <animate attributeName="width" from={0} to={CANVAS.w} begin={`${PAINT_START}s`} dur={`${PAINT_DUR}s`} fill="freeze" />
                    </rect>
                </clipPath>
            </defs>

            {/* 画架 */}
            <path d="M 470 300 L 430 404 M 670 300 L 710 404 M 570 300 L 570 410" stroke="#A0703F" strokeWidth={10} strokeLinecap="round" />
            <rect x={CANVAS.x - 10} y={CANVAS.y + CANVAS.h - 4} width={CANVAS.w + 20} height={12} rx={4} fill="#8B5E3C" />
            <rect x={CANVAS.x} y={CANVAS.y} width={CANVAS.w} height={CANVAS.h} rx={8} fill="#FFFDF5" stroke="#C8A27A" strokeWidth={8} />

            <g filter={`url(#${uid}-blank)`}>{thing}</g>
            <g clipPath={`url(#${uid}-paint)`}>{thing}</g>

            <g transform="translate(320 392) scale(0.95)">
                <Bear
                    mouth="open"
                    armR={80}
                    armRMotion={{ values: [80, 112, 80], dur: PAINT_DUR / 4, begin: PAINT_START, repeat: 4 }}
                    holdR={<Brush color={color} />}
                    armL={25}
                    holdL={<Palette />}
                />
            </g>

            <Sparkle x={CANVAS.x + 18} y={CANVAS.y + 20} begin={ANSWER_AT} color="#FFD84D" />
            <Sparkle x={CANVAS.x + CANVAS.w - 16} y={CANVAS.y + 34} begin={ANSWER_AT + 0.3} size={1.2} color="#FFD84D" />
            <PopIn x={CANVAS.x + CANVAS.w + 36} y={CANVAS.y + CANVAS.h - 30} begin={ANSWER_AT}>
                <circle r={26} fill={COLOR_HEX[color].fill} stroke={COLOR_HEX[color].dark} strokeWidth={4} />
            </PopIn>
        </Scene>
    )
}

export const RedScene = () => <PaintScene color="red" />
export const OrangeScene = () => <PaintScene color="orange" />
export const YellowScene = () => <PaintScene color="yellow" />
export const GreenScene = () => <PaintScene color="green" />
export const BlueScene = () => <PaintScene color="blue" />
export const PurpleScene = () => <PaintScene color="purple" />
export const PinkScene = () => <PaintScene color="pink" />
export const BrownScene = () => <PaintScene color="brown" />
export const BlackScene = () => <PaintScene color="black" />
export const WhiteScene = () => <PaintScene color="white" />
