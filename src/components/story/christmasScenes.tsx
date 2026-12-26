import christmas from '@/data/christmas.json'
import Bear, { Point } from './Bear'
import { ChristmasRoom, ChristmasTree, FitThing, Gifts, Santa, ThoughtBubble } from './christmasArt'
import { Toy, WISH_PAWS } from './christmasThings'
import { After, At, Before } from './cueKit'
import { Bob, PopIn, Scene, SlideIn, Sparkle } from './sceneKit'

/**
 * 儿歌 What Do You Want for Christmas? 的故事动画，放在圣诞夜小熊家的客厅里：
 * 雪橇铃响，圣诞老人走进来说 "Ho, ho, ho! Merry Christmas!"，小熊跳起来喊 "Santa!"；
 * 接着圣诞老人问 "What do you want for Christmas?"，小熊合掌许愿，想要的玩具出现在想法泡泡里动起来。
 * 每幕第二句在 christmas.json 的 answerAt 开始。左上角会盖上单词卡，主要物体不放在那里。
 * 歌词是唱片的版权内容，这里只用课堂给出的词和句型。
 */

type Scene = (typeof christmas.scenes)[number]

const SCENE = Object.fromEntries(christmas.scenes.map((scene) => [scene.id, scene])) as Record<string, Scene>

const BEAR = { x: 260, s: 0.9 }
const SANTA = { x: 620, s: 0.8 }
const BUBBLE = { x: 440, y: 112, rx: 110, ry: 76 }
/** 小熊头顶右边，想法泡泡的小圆点连到这里 */
const BEAR_HEAD: Point = [BEAR.x + 40, 400 - 235 * BEAR.s]

function Room() {
    return (
        <g>
            <ChristmasRoom />
            <g transform="translate(750 372) scale(0.8)">
                <ChristmasTree />
            </g>
            <g transform="translate(730 396)">
                <Gifts />
            </g>
        </g>
    )
}

/** 圣诞老人说话时抬起靠小熊那边的手比划，说完笑着站好 */
function TalkingSanta({ until }: { until: number }) {
    return (
        <At x={SANTA.x} s={SANTA.s}>
            <Before at={until}>
                <Santa mouth="open" armL={30} armLMotion={{ values: [30, 70, 30], dur: 0.8, repeat: 2 }} />
            </Before>
            <After at={until}>
                <Santa armL={15} />
            </After>
        </At>
    )
}

function ToyScene({ toy }: { toy: Toy }) {
    const { answerAt } = SCENE[toy]
    return (
        <Scene>
            <Room />
            <TalkingSanta until={answerAt} />
            <At x={BEAR.x} s={BEAR.s}>
                <Before at={answerAt}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={answerAt}>
                    <Bob dy={10} dur={0.6} begin={answerAt} repeat={2}>
                        <Bear eyes="happy" mouth="big" {...WISH_PAWS} />
                    </Bob>
                </After>
            </At>
            <PopIn x={BUBBLE.x} y={BUBBLE.y} begin={answerAt + 0.2}>
                <ThoughtBubble x={0} y={0} rx={BUBBLE.rx} ry={BUBBLE.ry} from={[BEAR_HEAD[0] - BUBBLE.x, BEAR_HEAD[1] - BUBBLE.y]}>
                    <FitThing who={toy} size={toy === 'train' ? 150 : 112} play />
                </ThoughtBubble>
            </PopIn>
            <Sparkle x={570} y={60} begin={answerAt + 0.6} color="#FFE27A" />
        </Scene>
    )
}

/** 雪橇铃响时圣诞老人从右边走进来，到 cueAt 笑着打招呼，到 answerAt 小熊跳起来 */
export function SantaScene() {
    const { cueAt, answerAt } = SCENE.santa as Required<Scene>
    return (
        <Scene>
            <Room />
            <SlideIn dx={320} begin={0} dur={cueAt - 0.2}>
                <At x={SANTA.x} s={SANTA.s}>
                    <Before at={cueAt}>
                        <Santa armL={10} />
                    </Before>
                    <After at={cueAt}>
                        <Before at={answerAt}>
                            <Bob dy={6} dur={0.35} begin={cueAt} repeat={4}>
                                <Santa mouth="open" armR={40} armRMotion={{ values: [40, 120, 40], dur: 0.7, begin: cueAt, repeat: 3 }} />
                            </Bob>
                        </Before>
                        <After at={answerAt}>
                            <Santa armL={15} armR={15} />
                        </After>
                    </After>
                </At>
            </SlideIn>
            <At x={BEAR.x} s={BEAR.s}>
                <Before at={answerAt}>
                    <Bear eyes="open" mouth="o" />
                </Before>
                <After at={answerAt}>
                    <Bob dy={22} dur={0.5} begin={answerAt} repeat={2} bounce>
                        <Bear eyes="happy" mouth="big" armL={150} armR={150} />
                    </Bob>
                </After>
            </At>
            <Sparkle x={360} y={150} begin={answerAt} color="#FFE27A" />
            <Sparkle x={170} y={230} size={0.8} begin={answerAt + 0.3} color="#FFE27A" />
        </Scene>
    )
}

export const TrainScene = () => <ToyScene toy="train" />
export const RobotScene = () => <ToyScene toy="robot" />
export const TeddyScene = () => <ToyScene toy="teddy" />
export const RocketScene = () => <ToyScene toy="rocket" />
