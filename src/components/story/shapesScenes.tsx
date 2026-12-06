import shapes from '@/data/shapes.json'
import Bear, { Point } from './Bear'
import { After, At, Before } from './cueKit'
import { Heart } from './puddingArt'
import { Bob, PopIn, RoomWalls, Rug, Scene, Sparkle, Sway, Window } from './sceneKit'
import { Cloud, Outdoor } from './seasonsArt'
import { HeartBalloon, Kite, Plate, Sandwich, TracedShape, WallClock } from './shapesArt'
import { CIRCLE_ARMS, ShapeName, tracePoints } from './shapesThings'
import { MamaBear, Table } from './socialScenes'

/**
 * 儿歌 The Shape Song 的故事动画，放在小熊家里的日常：
 * 客厅里妈妈问能不能比个圆形，小熊两臂在头顶围成圈，像墙上的挂钟；
 * 户外放风筝，妈妈问哪里有菱形，小熊说风筝就是；
 * 早饭时妈妈问能不能比个正方形，小熊在空中画一个，像盘子里的三明治；
 * 妈妈问哪里有心形，小熊拿来心形气球送给妈妈。
 * 每幕两句台词，第二句从 shapes.json 的 answerAt 开始。歌词是唱片的版权内容，这里只用课堂给出的句型。
 */

const answerAt = Object.fromEntries(shapes.scenes.map((scene) => [scene.id, scene.answerAt]))

/** 右手在头的右上方空中描形状，center 和 r 用小熊自己的坐标 */
export function AirTrace({ shape, center, r, begin, dur = 1.6 }: { shape: ShapeName; center: Point; r: number; begin?: number; dur?: number }) {
    const { points } = tracePoints(shape, r)
    const at = (p: Point): Point => [center[0] + p[0], center[1] + p[1]]
    const start = at(points[0])
    return (
        <g>
            <g transform={`translate(${center[0]} ${center[1]})`}>
                <TracedShape shape={shape} r={r} begin={begin} dur={dur} />
            </g>
            <Bear
                eyes="happy"
                mouth="big"
                armL={20}
                pawR={start}
                pawRMotion={begin === undefined ? undefined : { values: points.map(at), dur, begins: [begin] }}
            />
        </g>
    )
}

export function CircleScene() {
    const at = answerAt.circle
    return (
        <Scene>
            <RoomWalls />
            <Rug />
            {/* 描出的圆圈画在挂钟后面，填色不盖住钟面 */}
            <g transform="translate(420 120)">
                <TracedShape shape="circle" r={68} begin={at + 1} dur={1} />
                <WallClock r={54} />
            </g>
            <At x={200} s={0.85}>
                <MamaBear eyes="happy" mouth="open" armR={60} armRMotion={{ values: [60, 85, 60], dur: 0.8, begin: 0.3, repeat: 2 }} />
            </At>
            <At x={600} s={0.9}>
                <Before at={at}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={at}>
                    <Bob dy={18} dur={0.5} begin={at + 0.2} repeat={2} bounce>
                        <Bear eyes="happy" mouth="big" {...CIRCLE_ARMS} />
                    </Bob>
                </After>
            </At>
            <Sparkle x={500} y={70} begin={at + 2} color="#FFE27A" />
        </Scene>
    )
}

/** 风筝线的手在小熊坐标里的位置，风筝在线的另一头，整体绕手轻轻摆 */
const KITE_PAW: Point = [70, -215]

export function DiamondScene() {
    const at = answerAt.diamond
    const bear = { x: 330, s: 0.9 }
    const paw = { x: bear.x + KITE_PAW[0] * bear.s, y: 400 + KITE_PAW[1] * bear.s }
    const kite = { dx: 620 - paw.x, dy: 100 - paw.y }
    return (
        <Scene>
            <Outdoor season="summer" />
            <Cloud x={300} y={80} size={0.9} />
            <Cloud x={700} y={230} size={0.7} />
            <At x={130} s={0.8}>
                <MamaBear eyes="open" mouth="open" armR={60} />
            </At>
            <g transform={`translate(${paw.x} ${paw.y})`}>
                <Sway deg={3} dur={3}>
                    <path d={`M0 0 Q${kite.dx * 0.5} ${kite.dy * 0.2} ${kite.dx} ${kite.dy}`} stroke="#FFFFFF" strokeWidth={2.5} fill="none" />
                    <g transform={`translate(${kite.dx} ${kite.dy})`}>
                        <Kite r={56} />
                    </g>
                </Sway>
            </g>
            <At x={bear.x} s={bear.s}>
                <Before at={at}>
                    <Bear eyes="open" mouth="o" pawR={KITE_PAW} />
                </Before>
                <After at={at}>
                    <Bob dy={20} dur={0.5} begin={at} repeat={2} bounce>
                        <Bear eyes="happy" mouth="big" armL={140} pawR={KITE_PAW} />
                    </Bob>
                </After>
            </At>
            <Sparkle x={560} y={60} begin={at} color="#FFE27A" />
            <Sparkle x={690} y={130} size={0.8} begin={at + 0.3} color="#FFE27A" />
        </Scene>
    )
}

export function SquareScene() {
    const at = answerAt.square
    return (
        <Scene>
            <RoomWalls />
            <Window />
            <At x={440} s={1.3}>
                <Table />
            </At>
            {/* 三明治立在盘子上正对着看，不压扁，看起来是正方形 */}
            <g transform="translate(440 250)">
                <Plate r={66} />
                <g transform="translate(0 -44)">
                    <Sandwich r={44} />
                </g>
            </g>
            <At x={660} s={0.85}>
                <MamaBear eyes="happy" mouth="open" armL={60} />
            </At>
            <At x={200} s={0.9}>
                <Before at={at}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={at}>
                    <AirTrace shape="square" center={[130, -250]} r={50} begin={at} />
                </After>
            </At>
            <Sparkle x={495} y={170} begin={at + 1.8} color="#FFE27A" />
        </Scene>
    )
}

/** 小熊左手举起气球递给左边的妈妈，气球在手的左上方 */
const BALLOON_PAW: Point = [-78, -190]

export function HeartScene() {
    const at = answerAt.heart
    return (
        <Scene>
            <RoomWalls />
            <Window />
            <Rug />
            <At x={180} s={0.85}>
                <Before at={at}>
                    <MamaBear eyes="open" mouth="open" armR={40} />
                </Before>
                <After at={at}>
                    <MamaBear eyes="happy" mouth="big" armR={110} />
                </After>
            </At>
            <rect x={600} y={300} width={120} height={80} rx={10} fill="#6FCF97" stroke="#4FAF77" strokeWidth={4} />
            <rect x={600} y={300} width={120} height={18} rx={8} fill="#4FAF77" />
            <Before at={at}>
                {/* 气球先系在玩具箱上 */}
                <g transform="translate(660 160)">
                    <Bob dy={10} dur={2}>
                        <HeartBalloon r={46} string={92} />
                    </Bob>
                </g>
            </Before>
            <At x={430} s={0.9}>
                <Before at={at}>
                    <Bear eyes="open" mouth="o" armR={95} />
                </Before>
                <After at={at}>
                    <g transform={`translate(${BALLOON_PAW[0]} ${BALLOON_PAW[1] - 158})`}>
                        <HeartBalloon r={46} string={100} />
                    </g>
                    <Bear eyes="happy" mouth="big" pawL={BALLOON_PAW} armR={30} />
                </After>
            </At>
            {[
                [300, 120, 0.6],
                [340, 70, 0.9],
                [250, 60, 1.2],
            ].map(([x, y, delay], i) => (
                <PopIn key={i} x={x} y={y} begin={at + delay}>
                    <Heart size={0.9} />
                </PopIn>
            ))}
        </Scene>
    )
}
