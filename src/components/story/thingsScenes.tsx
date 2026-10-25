import Bear from './Bear'
import { ThingArt } from './thingsObjects'
import { ROOM_LAYOUT, Thing } from './thingsThings'
import { Bob, Living, PopIn, RoomWalls, Scene, Sparkle, Window } from './sceneKit'

/**
 * 物品故事 "My Things" 的 10 幕动画：小熊一样一样地介绍自己的东西，边说边用：
 * 拍篮球、踢足球、看书、抱玩偶、坐椅子、戴帽子……对应 "This is my book. I like to read!"。
 * ThingsRoom 是摆满这些东西的房间，给"找一找"关卡用。
 */

const GROUND = 400
const BEAR_X = 300

function At({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: React.ReactNode }) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
}

/** 盖在玩偶、书上面的两只熊掌，画在小熊坐标里 */
function Paws({ at }: { at: Array<[number, number]> }) {
    return (
        <g>
            {at.map(([x, y]) => (
                <circle key={`${x}`} cx={x} cy={y} r={17} fill="#6B3F20" stroke="#55311A" strokeWidth={3} />
            ))}
        </g>
    )
}

function ThingsScene({ children }: { children: React.ReactNode }) {
    return (
        <Scene>
            <Living />
            {children}
        </Scene>
    )
}

export function BasketballScene() {
    return (
        <ThingsScene>
            <At x={BEAR_X} y={GROUND}>
                <Bear mouth="open" armR={36} armRMotion={{ values: [36, 14, 36], dur: 0.6 }} />
            </At>
            <At x={BEAR_X + 100} y={GROUND - 36} s={0.8}>
                <Bob dy={90} dur={0.6} bounce>
                    <ThingArt thing="basketball" />
                </Bob>
            </At>
        </ThingsScene>
    )
}

/** 小熊一脚把足球踢出去，足球边滚边转 */
export function FootballScene() {
    return (
        <ThingsScene>
            <At x={BEAR_X} y={GROUND}>
                <Bear mouth="open" eyes="happy" armL={40} armR={40} />
            </At>
            <g transform={`translate(${BEAR_X + 80} ${GROUND - 26})`}>
                <animateTransform attributeName="transform" type="translate" values={`${BEAR_X + 80} ${GROUND - 26};${BEAR_X + 380} ${GROUND - 26}`} begin="0.9s" dur="0.9s" fill="freeze" />
                <g transform="scale(0.6)">
                    <animateTransform attributeName="transform" type="rotate" values="0;360" begin="0.9s" dur="0.9s" fill="freeze" additive="sum" />
                    <ThingArt thing="football" />
                </g>
            </g>
            <PopIn x={BEAR_X + 120} y={GROUND - 70} begin={0.9}>
                <path d="M -20 -10 L -4 -2 M -22 6 L -4 6 M -20 20 L -4 12" stroke="#F2994A" strokeWidth={5} strokeLinecap="round" />
            </PopIn>
        </ThingsScene>
    )
}

/** 小熊捧着一本打开的书 */
export function BookScene() {
    return (
        <ThingsScene>
            <At x={BEAR_X} y={GROUND}>
                <Bear eyes="down" mouth="smile" pawL={[-48, -92]} pawR={[48, -92]} elbowBulge={0.8} />
                <g transform="translate(0 -92)">
                    <path d="M 0 -26 Q -24 -34 -46 -28 V 26 Q -24 20 0 28 Z" fill="#FFFFFF" stroke="#90CAF9" strokeWidth={3} />
                    <path d="M 0 -26 Q 24 -34 46 -28 V 26 Q 24 20 0 28 Z" fill="#FFFFFF" stroke="#90CAF9" strokeWidth={3} />
                    <path d="M -36 -14 H -10 M -36 -2 H -10 M -36 10 H -14 M 10 -14 H 36 M 10 -2 H 36 M 10 10 H 30" stroke="#BBDEFB" strokeWidth={3} strokeLinecap="round" />
                    <rect x={-48} y={-30} width={96} height={6} rx={3} fill="#1E88E5" opacity={0} />
                </g>
            </At>
            <Sparkle x={BEAR_X + 90} y={180} begin={1} color="#FFD84D" />
        </ThingsScene>
    )
}

/** 小熊抱着玩偶，冒出爱心 */
export function ToyScene() {
    return (
        <ThingsScene>
            <At x={BEAR_X} y={GROUND}>
                <Bear eyes="happy" mouth="smile" pawL={[-30, -84]} pawR={[30, -84]} />
                <g transform="translate(0 -84) scale(0.95)">
                    <ThingArt thing="toy" />
                </g>
                <Paws
                    at={[
                        [-30, -84],
                        [30, -84],
                    ]}
                />
            </At>
            {[0, 0.3, 0.6].map((delay, i) => (
                <PopIn key={delay} x={BEAR_X + 90 + i * 26} y={210 - i * 24} begin={0.8 + delay}>
                    <path d="M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z" fill="#F07AA8" />
                </PopIn>
            ))}
        </ThingsScene>
    )
}

/** 小熊坐在自己的椅子上 */
export function ChairScene() {
    return (
        <ThingsScene>
            <At x={BEAR_X + 60} y={314} s={1.3}>
                <ThingArt thing="chair" />
            </At>
            <At x={BEAR_X + 60} y={300} s={0.82}>
                <Bear sitting eyes="happy" mouth="open" armL={30} armR={30} />
            </At>
        </ThingsScene>
    )
}

/** 桌子上一盘饼干 */
export function TableScene() {
    return (
        <ThingsScene>
            <At x={500} y={342} s={1.2}>
                <ThingArt thing="table" />
                <ellipse cx={0} cy={-54} rx={44} ry={8} fill="#FFFFFF" stroke="#E0E0E0" strokeWidth={2} />
                {[-22, 0, 22].map((x) => (
                    <g key={x}>
                        <circle cx={x} cy={-60} r={10} fill="#DDA45F" stroke="#C98B4B" strokeWidth={2} />
                        <circle cx={x - 3} cy={-62} r={2} fill="#5D3A1A" />
                        <circle cx={x + 3} cy={-57} r={2} fill="#5D3A1A" />
                    </g>
                ))}
            </At>
            <At x={BEAR_X - 40} y={GROUND}>
                <Bear mouth="open" armR={70} />
            </At>
        </ThingsScene>
    )
}

/** 小熊拎起书包准备出发 */
export function BagScene() {
    return (
        <ThingsScene>
            <At x={BEAR_X} y={GROUND}>
                <Bear mouth="open" eyes="happy" pawR={[78, -86]} />
                <g transform="translate(80 -46) scale(0.7)">
                    <ThingArt thing="bag" />
                </g>
                <Paws at={[[78, -86]]} />
            </At>
        </ThingsScene>
    )
}

/** 小熊拿铅笔在桌上的纸上画画，纸上慢慢出现一道彩线 */
export function PencilScene() {
    const pencil = (
        <g transform="translate(0 18) rotate(90) scale(0.55)">
            <ThingArt thing="pencil" />
        </g>
    )
    return (
        <ThingsScene>
            <At x={520} y={342} s={1.1}>
                <ThingArt thing="table" />
                <rect x={-60} y={-60} width={110} height={16} rx={2} fill="#FFFFFF" stroke="#E0E0E0" strokeWidth={2} transform="skewX(-20)" />
                <path d="M -50 -54 q 15 -8 30 0 t 30 0 t 30 0" stroke="#E53935" strokeWidth={3} fill="none" strokeDasharray="120" strokeDashoffset="120">
                    <animate attributeName="stroke-dashoffset" values="120;0" begin="0.6s" dur="2s" fill="freeze" />
                </path>
            </At>
            <At x={BEAR_X + 40} y={GROUND}>
                <Bear mouth="smile" armR={70} armRMotion={{ values: [70, 84, 70], dur: 0.5 }} holdR={pencil} />
            </At>
        </ThingsScene>
    )
}

/** 小熊捧着杯子喝水 */
export function CupScene() {
    return (
        <ThingsScene>
            <At x={BEAR_X} y={GROUND}>
                <Bear eyes="happy" pawR={[20, -136]} />
                <g transform="translate(14 -132) scale(0.72)">
                    <ThingArt thing="cup" />
                </g>
                <Paws at={[[34, -118]]} />
            </At>
        </ThingsScene>
    )
}

/** 小熊戴上帽子，神气地晃一晃 */
export function HatScene() {
    return (
        <ThingsScene>
            <At x={BEAR_X} y={GROUND}>
                <Bob dy={6} dur={0.7}>
                    <Bear eyes="happy" mouth="big" armR={140} />
                    <PopIn x={0} y={-238} begin={0.4}>
                        <g transform="scale(0.95)">
                            <ThingArt thing="hat" />
                        </g>
                    </PopIn>
                </Bob>
            </At>
            <Sparkle x={BEAR_X - 90} y={150} begin={1} color="#FFD84D" />
            <Sparkle x={BEAR_X + 100} y={130} begin={1.3} size={1.2} color="#FFD84D" />
        </ThingsScene>
    )
}

/** 摆满东西的房间：帽子挂在墙上，玩偶坐在架子上，书、杯子、铅笔在桌上，球在地上 */
export function ThingsRoom() {
    return (
        <g>
            <RoomWalls />
            <g transform="translate(260 -10) scale(0.9)">
                <Window />
            </g>
            <rect x={80} y={196} width={130} height={12} rx={4} fill="#A0703F" />
            <rect x={600} y={150} width={80} height={10} rx={4} fill="#A0703F" />
            <circle cx={640} cy={146} r={6} fill="#8B5E3C" />
            {ROOM_LAYOUT.map(({ who, x, y, scale }) => (
                <At key={who} x={x} y={y} s={scale}>
                    <ThingArt thing={who as Thing} />
                </At>
            ))}
        </g>
    )
}
