import picnic from '@/data/picnic.json'
import Bear from './Bear'
import { After, At, Before } from './cueKit'
import { BearInBed, MilkGlass, PicnicBasket, PicnicBlanket, Sink, Snore, Splash } from './picnicArt'
import { Bob, PopIn, RoomWalls, Scene, SlideIn, Sparkle, Window } from './sceneKit'
import { Cloud, Outdoor, Sun, SunFace } from './seasonsArt'
import { MamaBear, SkyWindow, Table } from './socialScenes'

/**
 * 故事 "A Sunny Morning"（Picnic Unit 1）的 5 幕动画：妈妈叫小熊起床；小熊问早上天气，太阳出来了；
 * 洗脸；喝牛奶；天气好，出门野餐。每幕两句台词，第二句从 picnic.json 的 answerAt 开始。
 */

const answerAt = Object.fromEntries(picnic.scenes.map((scene) => [scene.id, scene.answerAt]))

export function WakeScene() {
    const at = answerAt.wake
    return (
        <Scene>
            <RoomWalls />
            <SkyWindow x={300} y={60} night={false} />
            <At x={560}>
                <Before at={at}>
                    <BearInBed awake={false} />
                </Before>
                <After at={at}>
                    <BearInBed awake />
                </After>
            </At>
            <Before at={at}>
                <Snore x={570} y={200} />
            </Before>
            <At x={170} s={0.85}>
                <MamaBear eyes="happy" mouth="open" armR={60} armRMotion={{ values: [60, 90, 60], dur: 0.8, begin: 0.3, repeat: 2 }} />
            </At>
            <Sparkle x={470} y={110} begin={at} color="#FFE27A" />
            <Sparkle x={660} y={150} size={0.7} begin={at + 0.3} color="#FFE27A" />
        </Scene>
    )
}

export function SunnyScene() {
    const at = answerAt.sunny
    return (
        <Scene>
            <Outdoor season="summer" />
            <Cloud x={170} y={90} />
            <Cloud x={460} y={70} size={0.8} drift={-30} dur={9} />
            <Sun x={650} y={100} r={44} begin={at} />
            <At x={320} s={0.85}>
                <Before at={at}>
                    <Bear eyes="open" mouth="o" armR={110} />
                </Before>
                <After at={at}>
                    <Bear eyes="happy" mouth="big" armL={150} armR={150} />
                </After>
            </At>
            <At x={500} s={0.9}>
                <Before at={at}>
                    <MamaBear eyes="open" mouth="smile" />
                </Before>
                <After at={at}>
                    <MamaBear eyes="happy" mouth="open" armR={145} />
                </After>
            </At>
        </Scene>
    )
}

function Bathroom() {
    return (
        <g>
            <rect width={800} height={450} fill="#E3F3F8" />
            <g stroke="#C7E3EE" strokeWidth={3}>
                {Array.from({ length: 9 }, (_, i) => (
                    <path key={`h${i}`} d={`M0 ${i * 40} H800`} />
                ))}
                {Array.from({ length: 21 }, (_, i) => (
                    <path key={`v${i}`} d={`M${i * 40} 0 V340`} />
                ))}
            </g>
            <rect y={340} width={800} height={110} fill="#B8D7E4" />
            <path d="M0 340 H800" stroke="#9CC2D3" strokeWidth={4} />
            <rect x={110} y={150} width={110} height={8} rx={4} fill="#9AA9B5" />
            <path d="M126 158 H204 V250 Q165 262 126 250 Z" fill="#F7A6B8" />
            <path d="M126 236 Q165 248 204 236" stroke="#FFFFFF" strokeWidth={4} fill="none" />
        </g>
    )
}

export function FaceScene() {
    const at = answerAt.face
    return (
        <Scene>
            <Bathroom />
            <At x={400}>
                <Before at={at}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={at}>
                    <Bear
                        eyes="squeeze"
                        mouth="big"
                        pawL={[-36, -152]}
                        pawR={[36, -152]}
                        pawLMotion={{ values: [[-36, -152], [-28, -166], [-36, -152]], dur: 0.6 }}
                        pawRMotion={{ values: [[36, -152], [28, -166], [36, -152]], dur: 0.6 }}
                    />
                    <g transform="translate(0 -170)">
                        <Splash begin={at} />
                    </g>
                </After>
            </At>
            <At x={400} s={0.85}>
                <Sink />
            </At>
            <At x={640} s={0.85}>
                <MamaBear eyes="open" mouth="smile" />
            </At>
        </Scene>
    )
}

export function MilkScene() {
    const at = answerAt.milk
    return (
        <Scene>
            <RoomWalls />
            <Window />
            <At x={320} s={0.95}>
                <Before at={at}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={at}>
                    <Bear eyes="happy" mouth="o" pawR={[24, -136]} />
                    <g transform="translate(44 -116) rotate(-28)">
                        <MilkGlass level={0.6} />
                    </g>
                </After>
            </At>
            <At x={400} s={1.2}>
                <Before at={at}>
                    <SlideIn dx={130} begin={0.3} dur={0.8}>
                        <g transform="translate(26 -110)">
                            <MilkGlass />
                        </g>
                    </SlideIn>
                </Before>
                <Table />
            </At>
            <At x={630} s={0.9}>
                <MamaBear eyes="happy" mouth="open" armL={45} />
            </At>
            <Sparkle x={420} y={150} begin={at} color="#FFFFFF" />
        </Scene>
    )
}

export function PicnicScene() {
    const at = answerAt.picnic
    return (
        <Scene>
            <Outdoor season="summer" />
            <g transform="translate(680 90)">
                <SunFace r={40} />
            </g>
            <Cloud x={200} y={80} />
            <At x={440} y={402}>
                <PicnicBlanket />
            </At>
            <PopIn x={560} y={398} begin={0.4}>
                <g transform="scale(0.9)">
                    <PicnicBasket />
                </g>
            </PopIn>
            <At x={220} s={0.85}>
                <MamaBear eyes="happy" mouth="open" armR={120} />
            </At>
            <At x={400} s={0.8}>
                <Before at={at}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={at}>
                    <Bob dy={36} dur={0.55} begin={at} repeat={3} bounce>
                        <Bear eyes="happy" mouth="big" armL={155} armR={155} />
                    </Bob>
                </After>
            </At>
            <Sparkle x={330} y={170} begin={at} color="#FFE27A" />
            <Sparkle x={480} y={140} size={0.8} begin={at + 0.3} color="#FFE27A" />
        </Scene>
    )
}
