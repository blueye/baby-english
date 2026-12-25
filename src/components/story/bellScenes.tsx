import bell from '@/data/bell.json'
import Bear, { Point } from './Bear'
import { Bell, RingingBear } from './bellArt'
import { ACTIONS, Action, REST_PAW, RingName, ringOf } from './bellThings'
import { After, At, Before } from './cueKit'
import { Bob, Living, Scene, Sparkle } from './sceneKit'
import { MamaBear } from './socialScenes'

/**
 * 儿歌 Jingle Jingle Little Bell 的故事动画，放在小熊家的客厅里：
 * 妈妈拿出一个小铃铛，小熊接过来摇一摇；接着妈妈一句一句说，小熊照着做：
 * 快快地摇、慢慢地摇、举高摇、放低摇、在身边摇、伸到身体另一边摇。
 * 每幕妈妈先说，到 bell.json 的 ringAt 小熊摆好姿势开始摇，每一下摇动对着音频里的一下铃声。
 * 左上角会盖上单词卡，主要物体不放在那里。歌词是唱片的版权内容，这里只用课堂给出的词和句型。
 */

type Scene = (typeof bell.scenes)[number]

const SCENE = Object.fromEntries(bell.scenes.map((scene) => [scene.id, scene])) as Record<string, Scene>

const MAMA = { x: 190, s: 0.85 }
const BEAR = { x: 480, s: 0.95 }

/** 妈妈说话时抬手比划，说完笑着看 */
function Mama({ until }: { until: number }) {
    return (
        <At x={MAMA.x} s={MAMA.s}>
            <Before at={until}>
                <MamaBear eyes="open" mouth="open" armR={40} armRMotion={{ values: [40, 75, 40], dur: 0.8, repeat: 2 }} />
            </Before>
            <After at={until}>
                <MamaBear eyes="happy" mouth="smile" armR={20} />
            </After>
        </At>
    )
}

function ActionScene({ action }: { action: Action }) {
    const { ringAt, ring } = SCENE[action]
    const { paw, reach, swing, bear } = ACTIONS[action]
    const ringing = <RingingBear paw={paw} reach={reach} swing={swing} ring={ringOf(ring as RingName, ringAt)} {...bear} />
    return (
        <Scene>
            <Living />
            <Mama until={ringAt} />
            <At x={BEAR.x} s={BEAR.s}>
                <Before at={ringAt}>
                    <RingingBear paw={REST_PAW} eyes="open" mouth="smile" />
                </Before>
                <After at={ringAt}>
                    {/* 举高时踮起脚 */}
                    {action === 'high' ? (
                        <Bob dy={14} dur={0.6} begin={ringAt} repeat={2}>
                            {ringing}
                        </Bob>
                    ) : (
                        ringing
                    )}
                </After>
            </At>
            <Sparkle x={660} y={190} begin={ringAt + 0.3} color="#FFE27A" />
        </Scene>
    )
}

/** 妈妈手里提着铃铛给小熊看，到 ringAt 小熊接过来摇，最后说 "Jingle, jingle, little bell!" */
export function BellScene() {
    const { ringAt, answerAt } = SCENE.bell as Required<Scene>
    // 妈妈的右手掌在她自己的坐标里，换算成画面坐标后把铃铛挂上去
    const mamaPaw: Point = [100, -150]
    const scale = MAMA.s * 1.15
    return (
        <Scene>
            <Living />
            <At x={MAMA.x} s={MAMA.s}>
                <Before at={ringAt}>
                    <MamaBear eyes="happy" mouth="open" pawR={mamaPaw} />
                </Before>
                <After at={ringAt}>
                    <MamaBear eyes="happy" mouth="smile" armR={20} />
                </After>
            </At>
            <Before at={ringAt}>
                <g transform={`translate(${MAMA.x + mamaPaw[0] * scale} ${400 + mamaPaw[1] * scale})`}>
                    <Bell size={BEAR.s} />
                </g>
            </Before>
            <At x={BEAR.x} s={BEAR.s}>
                <Before at={ringAt}>
                    <Bear eyes="open" mouth="o" />
                </Before>
                <After at={ringAt}>
                    <Before at={answerAt}>
                        <RingingBear paw={ACTIONS.fast.paw} ring={ringOf('ring', ringAt)} eyes="open" mouth="smile" />
                    </Before>
                    <After at={answerAt}>
                        <Bob dy={18} dur={0.5} begin={answerAt} repeat={2} bounce>
                            <RingingBear paw={ACTIONS.fast.paw} eyes="happy" mouth="big" armL={130} />
                        </Bob>
                    </After>
                </After>
            </At>
            <Sparkle x={600} y={150} begin={answerAt} color="#FFE27A" />
            <Sparkle x={690} y={220} size={0.8} begin={answerAt + 0.3} color="#FFE27A" />
        </Scene>
    )
}

export const FastScene = () => <ActionScene action="fast" />
export const SlowScene = () => <ActionScene action="slow" />
export const HighScene = () => <ActionScene action="high" />
export const LowScene = () => <ActionScene action="low" />
export const HereScene = () => <ActionScene action="here" />
export const ThereScene = () => <ActionScene action="there" />
