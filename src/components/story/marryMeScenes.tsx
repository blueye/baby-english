import Bear from './Bear'
import { Bob, Living, PopIn, Scene, Sparkle } from './sceneKit'
import { MamaBear, PopBubble } from './socialScenes'
import { ThingArt } from './thingsObjects'

/**
 * 故事 "Marry Me" 的 10 幕动画：小熊和他的泰迪熊玩"结婚"游戏，一幕一个词：
 * 介绍泰迪熊、说爱它、跟它说话、求婚、送戒指、戴面纱，开心地大喊、被熊妈妈提醒小声说话，
 * 举杯喝牛奶，最后抛出捧花。求婚之后的几幕挂上爱心彩旗。
 */

const GROUND = 400
const BEAR_X = 270
const TEDDY_X = 500
const HEART = 'M0 10 C-22 -5 -15 -25 0 -15 C15 -25 22 -5 0 10 Z'

function At({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: React.ReactNode }) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
}

/**
 * 坐在地上的泰迪熊，(x, ground) 为它坐着的地面位置，scale 为放大倍数；
 * back 画在泰迪熊后面（面纱），children 画在前面（杯子）。
 */
function Teddy({
    x = TEDDY_X,
    ground = GROUND,
    scale = 1.5,
    back,
    children,
}: {
    x?: number
    ground?: number
    scale?: number
    back?: React.ReactNode
    children?: React.ReactNode
}) {
    return (
        <At x={x} y={ground - 46 * scale} s={scale}>
            {back}
            <ThingArt thing="toy" />
            {children}
        </At>
    )
}

/** 婚礼的爱心彩旗，挂在画面上方 */
function Garland() {
    return (
        <g>
            <path d="M 0 30 Q 400 110 800 30" stroke="#E0A0A8" strokeWidth={3} fill="none" />
            {Array.from({ length: 11 }, (_, i) => {
                const t = (i + 0.5) / 11
                const x = t * 800
                const y = 30 + 4 * 80 * t * (1 - t) + 6
                return i % 2 ? (
                    <polygon key={i} points={`${x - 14},${y - 4} ${x + 14},${y - 4} ${x},${y + 24}`} fill="#FFD54F" />
                ) : (
                    <path key={i} d={HEART} transform={`translate(${x} ${y + 10}) scale(0.9)`} fill="#F48FB1" />
                )
            })}
        </g>
    )
}

export function Hearts({ x, y, begin, count = 3 }: { x: number; y: number; begin: number; count?: number }) {
    return (
        <g>
            {Array.from({ length: count }, (_, i) => (
                <PopIn key={i} x={x + (i % 2 ? 30 : -24) + i * 6} y={y - i * 28} begin={begin + i * 0.25}>
                    <path d={HEART} transform={`scale(${1.3 - i * 0.15})`} fill="#F07AA8" />
                </PopIn>
            ))}
        </g>
    )
}

/** 盖在泰迪熊、杯子上的熊掌，坐标同小熊 */
function Paws({ at }: { at: Array<[number, number]> }) {
    return (
        <g>
            {at.map(([x, y]) => (
                <circle key={`${x},${y}`} cx={x} cy={y} r={17} fill="#6B3F20" stroke="#55311A" strokeWidth={3} />
            ))}
        </g>
    )
}

/** 泰迪熊的面纱：从头顶披到身后，画在泰迪熊后面，头顶别一个蝴蝶结；坐标同泰迪熊（ThingArt 的玩具） */
function Veil() {
    return (
        <g>
            <path d="M -22 -44 Q -50 -10 -48 46 L 48 46 Q 50 -10 22 -44 Q 0 -54 -22 -44 Z" fill="#FFFFFF" opacity={0.85} stroke="#D5DCE4" strokeWidth={1.5} />
            <g transform="translate(14 -44)">
                <polygon points="0,0 -12,-8 -12,8" fill="#E53935" />
                <polygon points="0,0 12,-8 12,8" fill="#E53935" />
                <circle r={4} fill="#C62828" />
            </g>
        </g>
    )
}

function RingBox({ open }: { open: number }) {
    return (
        <g>
            <rect x={-26} y={-18} width={52} height={30} rx={6} fill="#D81B60" />
            <rect x={-20} y={-14} width={40} height={10} rx={3} fill="#880E4F" />
            <g transform="translate(0 -16)">
                <circle r={11} fill="none" stroke="#F2C94C" strokeWidth={5} />
                <polygon points="-8,-12 8,-12 4,-22 -4,-22" fill="#4CAF50" stroke="#2E7D32" strokeWidth={1.5} />
            </g>
            <g>
                <animateTransform attributeName="transform" type="rotate" values="0 -26 -18;-110 -26 -18" begin={`${open}s`} dur="0.5s" fill="freeze" />
                <rect x={-28} y={-30} width={56} height={14} rx={5} fill="#EC407A" />
            </g>
        </g>
    )
}

function MilkCup() {
    return (
        <g>
            <path d="M -16 -40 L 16 -40 L 13 0 L -13 0 Z" fill="#E3F2FD" stroke="#90CAF9" strokeWidth={2.5} />
            <path d="M -15 -28 L 15 -28 L 13 0 L -13 0 Z" fill="#FFFFFF" />
        </g>
    )
}

function Bouquet() {
    return (
        <g>
            <path d="M -6 0 L 0 34 L 6 0 Z" fill="#66BB6A" />
            <path d="M -8 16 Q 0 22 8 16" stroke="#E53935" strokeWidth={4} fill="none" />
            {[
                [0, -10, '#F06292'],
                [-14, -2, '#FFD54F'],
                [14, -2, '#BA68C8'],
                [-8, -20, '#FFFFFF'],
                [9, -19, '#F48FB1'],
            ].map(([x, y, c]) => (
                <g key={`${x}${y}`}>
                    <circle cx={x as number} cy={y as number} r={10} fill={c as string} stroke="#E0E0E0" strokeWidth={1} />
                    <circle cx={x as number} cy={y as number} r={3.5} fill="#FFB300" />
                </g>
            ))}
        </g>
    )
}

// ===== 各幕 =====

/** teddy bear：小熊指着坐在地上的泰迪熊 */
export function TeddyBearScene() {
    return (
        <Scene>
            <Living />
            <PopIn x={TEDDY_X} y={GROUND} begin={0.2}>
                <Teddy x={0} ground={0} />
            </PopIn>
            <At x={BEAR_X} y={GROUND}>
                <Bear mouth="open" armR={70} />
            </At>
        </Scene>
    )
}

/** love：小熊抱住泰迪熊，冒出一串爱心 */
export function LoveScene() {
    return (
        <Scene>
            <Living />
            <At x={BEAR_X + 60} y={GROUND}>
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
            <Hearts x={BEAR_X + 160} y={210} begin={0.6} count={4} />
        </Scene>
    )
}

/** talk：小熊对着泰迪熊说话，两边轮流冒出小气泡 */
export function TalkScene() {
    return (
        <Scene>
            <Living />
            <Teddy />
            <At x={BEAR_X} y={GROUND}>
                <Bear mouth="open" armR={40} armRMotion={{ values: [40, 60, 40], dur: 0.8 }} />
            </At>
            <PopBubble x={360} y={110} text="Hi, Teddy!" tip={[300, 180]} size={26} begin={0.4} />
            <PopBubble x={590} y={130} text="♥" tip={[525, 250]} size={30} begin={1.6} />
        </Scene>
    )
}

/** marry：挂上彩旗，小熊捧着一颗大爱心问泰迪熊 */
export function MarryScene() {
    return (
        <Scene>
            <Living />
            <Garland />
            <Teddy />
            <At x={BEAR_X} y={GROUND}>
                <Bear mouth="open" pawL={[-16, -110]} pawR={[16, -110]} elbowBulge={1.6} />
                <PopIn x={0} y={-112} begin={0.5}>
                    <path d={HEART} transform="scale(1.8)" fill="#E53935" />
                </PopIn>
            </At>
            <PopIn x={380} y={140} begin={1.2}>
                <text fontSize={70} fontWeight="bold" fill="#F06292" fontFamily="Nunito, Arial, sans-serif" textAnchor="middle">
                    ?
                </text>
            </PopIn>
        </Scene>
    )
}

/** ring：小熊打开戒指盒，戒指闪闪发光 */
export function RingScene() {
    return (
        <Scene>
            <Living />
            <Garland />
            <Teddy />
            <At x={BEAR_X} y={GROUND}>
                <Bear eyes="happy" mouth="open" pawR={[70, -96]} />
                <g transform="translate(74 -116) scale(1.2)">
                    <RingBox open={0.6} />
                </g>
                <Paws at={[[70, -96]]} />
            </At>
            <Sparkle x={BEAR_X + 74} y={GROUND - 170} begin={1.0} color="#FFD84D" />
            <Sparkle x={BEAR_X + 110} y={GROUND - 150} begin={1.3} size={0.8} color="#FFFFFF" />
        </Scene>
    )
}

/** veil：泰迪熊戴上面纱，小熊高兴得拍手 */
export function VeilScene() {
    return (
        <Scene>
            <Living />
            <Garland />
            <Teddy
                back={
                    <PopIn x={0} y={-30} begin={0.5}>
                        <g transform="translate(0 30)">
                            <Veil />
                        </g>
                    </PopIn>
                }
            />
            <At x={BEAR_X} y={GROUND}>
                <Bear
                    eyes="happy"
                    mouth="big"
                    pawL={[-54, -96]}
                    pawR={[54, -96]}
                    elbowBulge={1.8}
                    pawLMotion={{ values: [[-54, -96], [-15, -100], [-54, -96]], dur: 0.4 }}
                    pawRMotion={{ values: [[54, -96], [15, -100], [54, -96]], dur: 0.4 }}
                />
            </At>
            <Sparkle x={TEDDY_X - 60} y={GROUND - 170} begin={1} color="#FFD84D" />
            <Sparkle x={TEDDY_X + 60} y={GROUND - 150} begin={1.3} color="#FFD84D" />
        </Scene>
    )
}

/** shout：小熊举起双手大喊 "Hooray!" */
export function ShoutScene() {
    return (
        <Scene>
            <Living />
            <Garland />
            <Teddy />
            <At x={BEAR_X} y={GROUND}>
                <Bob dy={12} dur={0.5} bounce>
                    <Bear eyes="squeeze" mouth="big" armL={150} armR={150} />
                </Bob>
            </At>
            <g stroke="#F2994A" strokeWidth={6} strokeLinecap="round">
                <path d={`M ${BEAR_X - 90} 170 l -24 -10 M ${BEAR_X - 96} 200 l -28 0 M ${BEAR_X + 90} 170 l 24 -10 M ${BEAR_X + 96} 200 l 28 0`} />
            </g>
            <PopBubble x={BEAR_X + 170} y={110} text="HOORAY!" tip={[BEAR_X + 50, 180]} size={40} begin={0.3} />
        </Scene>
    )
}

/** voice：熊妈妈把手指放在嘴边 "Shh!"，小熊乖乖小声说话 */
export function VoiceScene() {
    return (
        <Scene>
            <Living />
            <Garland />
            <At x={560} y={GROUND} s={0.9}>
                <MamaBear eyes="open" mouth="o" pawR={[4, -146]} armL={10} />
            </At>
            <At x={BEAR_X} y={GROUND}>
                <Bear eyes="down" mouth="o" />
            </At>
            <PopBubble x={620} y={90} text="Shh!" tip={[575, 150]} size={34} begin={0.4} />
        </Scene>
    )
}

/** milk：小熊和泰迪熊一起举杯喝牛奶 */
export function MilkScene() {
    return (
        <Scene>
            <Living />
            <Garland />
            <Teddy>
                <g transform="translate(34 -6) scale(0.7)">
                    <MilkCup />
                </g>
            </Teddy>
            <At x={BEAR_X} y={GROUND}>
                <Bear eyes="happy" mouth="open" pawR={[80, -176]} />
                <g transform="translate(80 -170)">
                    <animateTransform attributeName="transform" type="translate" values="80 -170;92 -184;80 -170" begin="1s" dur="0.6s" additive="replace" />
                    <MilkCup />
                </g>
                <Paws at={[[80, -168]]} />
            </At>
            <Sparkle x={BEAR_X + 140} y={GROUND - 210} begin={1.3} color="#FFD84D" />
        </Scene>
    )
}

/** throw：小熊把捧花高高抛出去，花瓣飘下来 */
export function ThrowScene() {
    return (
        <Scene>
            <Living />
            <Garland />
            <Teddy x={600} />
            <At x={BEAR_X} y={GROUND}>
                <Bear eyes="happy" mouth="big" armR={150} />
            </At>
            {/* 抛出前捧花在小熊举起的手上 */}
            <g transform={`translate(${BEAR_X + 60} ${GROUND - 250})`}>
                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`${BEAR_X + 60} ${GROUND - 250};${BEAR_X + 180} ${GROUND - 340};${BEAR_X + 300} ${GROUND - 300}`}
                    begin="0.6s"
                    dur="1.2s"
                    fill="freeze"
                />
                <g>
                    <animateTransform attributeName="transform" type="rotate" values="0;540" begin="0.6s" dur="1.2s" fill="freeze" />
                    <Bouquet />
                </g>
            </g>
            {[0, 0.4, 0.8, 1.2].map((delay, i) => (
                <circle key={delay} cx={BEAR_X + 120 + i * 50} cy={60} r={6} fill={i % 2 ? '#F48FB1' : '#FFD54F'} opacity={0}>
                    <animate attributeName="cy" values="60;380" begin={`${1.6 + delay}s`} dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;1;0" begin={`${1.6 + delay}s`} dur="2.4s" repeatCount="indefinite" />
                </circle>
            ))}
            <Hearts x={BEAR_X + 330} y={160} begin={1.8} />
        </Scene>
    )
}
