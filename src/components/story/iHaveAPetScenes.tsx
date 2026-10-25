import Bear from './Bear'
import { Bird, Cat, Dog, Fish, Lion, Mouse } from './Pets'
import { Bob, Living, PopIn, Scene, Shake, SlideIn, SpeechBubble } from './sceneKit'

/**
 * 儿歌 "I Have a Pet" 的 7 幕动画：小熊先说 "I have a pet!"，
 * 之后每幕一种动物登场，配上它的叫声。
 * 小熊站在左边，动物在右边出场，叫声气泡在动物上方。
 */

const FONT = 'Nunito, Arial, sans-serif'

/** pet：抱着一个会动的礼物盒，猜猜里面是什么宠物 */
export function PetScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(360 392) scale(0.95)">
                <Bear mouth="open" armL={-20} armR={-20} />
            </g>
            <g transform="translate(360 338)">
                <Shake dx={3} dur={0.2}>
                    <rect x={-55} y={-60} width={110} height={70} rx={6} fill="#EB5757" />
                    <rect x={-60} y={-74} width={120} height={18} rx={5} fill="#F07F7F" />
                    <rect x={-8} y={-74} width={16} height={84} fill="#FFD36B" />
                    <ellipse cx={-15} cy={-82} rx={15} ry={9} fill="#FFD36B" />
                    <ellipse cx={15} cy={-82} rx={15} ry={9} fill="#FFD36B" />
                    <circle cx={-32} cy={-24} r={4} fill="#A83A3A" />
                    <circle cx={-32} cy={-6} r={4} fill="#A83A3A" />
                    <circle cx={32} cy={-24} r={4} fill="#A83A3A" />
                    <circle cx={32} cy={-6} r={4} fill="#A83A3A" />
                </Shake>
            </g>
            {[
                [490, 190, 0.6],
                [560, 130, 0.9],
                [455, 110, 1.2],
            ].map(([x, y, begin]) => (
                <PopIn key={begin} x={x} y={y} begin={begin}>
                    <text x={0} y={18} textAnchor="middle" fontSize={54} fontWeight="bold" fill="#9B6BD6" fontFamily={FONT}>
                        ?
                    </text>
                </PopIn>
            ))}
            {[0, 0.8, 1.6].map((begin, i) => (
                <path
                    key={begin}
                    d="M0 6 C-13 -3 -9 -15 0 -9 C9 -15 13 -3 0 6 Z"
                    transform={`translate(${428 + i * 24} 300)`}
                    fill="#F07AA8"
                    opacity={0}
                >
                    <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${begin}s`} repeatCount="indefinite" />
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values={`${428 + i * 24} 300;${436 + i * 30} 220`}
                        dur="2.4s"
                        begin={`${begin}s`}
                        repeatCount="indefinite"
                    />
                </path>
            ))}
        </Scene>
    )
}

/** dog：小狗跑进来，蹦蹦跳跳摇尾巴 */
export function DogScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(240 392) scale(0.95)">
                <Bear mouth="open" armR={60} />
            </g>
            <g transform="translate(540 392) scale(1.15)">
                <SlideIn dx={380} begin={0.2} dur={0.9}>
                    <Bob dy={12} dur={0.5} begin={1.1}>
                        <Dog animate />
                    </Bob>
                </SlideIn>
            </g>
            <PopIn x={650} y={140} begin={1.2}>
                <SpeechBubble x={0} y={0} text="Woof! Woof!" color="#9C6231" />
            </PopIn>
        </Scene>
    )
}

/** cat：小猫出现在坐垫上，尾巴摆来摆去 */
export function CatScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(250 392) scale(0.95)">
                <Bear eyes="happy" />
            </g>
            <ellipse cx={540} cy={390} rx={86} ry={20} fill="#9B7FD0" />
            <ellipse cx={540} cy={382} rx={80} ry={16} fill="#B39DDB" />
            <PopIn x={540} y={384} begin={0.3}>
                <g transform="scale(1.1)">
                    <Cat animate />
                </g>
            </PopIn>
            <PopIn x={660} y={150} begin={1.1}>
                <SpeechBubble x={0} y={0} text="Meow!" color="#D9822B" />
            </PopIn>
        </Scene>
    )
}

/** bird：小鸟扇着翅膀飞来，落在鸟架上 */
export function BirdScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(250 392) scale(0.95)">
                <Bear mouth="open" armR={110} />
            </g>
            <ellipse cx={560} cy={392} rx={40} ry={8} fill="#8B5E3C" />
            <rect x={556} y={252} width={8} height={140} fill="#B0835A" />
            <rect x={505} y={246} width={110} height={9} rx={4} fill="#B0835A" />
            <g transform="translate(560 248) scale(0.95)">
                <SlideIn dx={260} dy={-220} begin={0.2} dur={1.2}>
                    <Bob dy={5} dur={0.6}>
                        <Bird animate />
                    </Bob>
                </SlideIn>
            </g>
            <PopIn x={650} y={130} begin={1.4}>
                <SpeechBubble x={0} y={0} text="Tweet! Tweet!" color="#3C8DC5" />
            </PopIn>
        </Scene>
    )
}

/** fish：金鱼在鱼缸里游来游去，游到边上掉头 */
export function FishScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(250 392) scale(0.95)">
                <Bear eyes="happy" mouth="open" />
            </g>
            <path d="M470 312 V390 M630 312 V390" stroke="#B0835A" strokeWidth={10} strokeLinecap="round" />
            <rect x={450} y={300} width={200} height={14} rx={5} fill="#C88B4A" />
            <circle cx={550} cy={238} r={64} fill="#D6F2FF" stroke="#9ED8F0" strokeWidth={4} />
            <ellipse cx={550} cy={290} rx={42} ry={9} fill="#F2C94C" />
            <path d="M520 290 Q512 262 522 240 M526 290 Q532 268 526 250" stroke="#6FBF73" strokeWidth={5} strokeLinecap="round" fill="none" />
            <g transform="translate(550 266)">
                <g>
                    <animateTransform attributeName="transform" type="translate" values="-22 0;22 0;-22 0" dur="3s" repeatCount="indefinite" />
                    <g>
                        <animateTransform attributeName="transform" type="scale" values="1 1;-1 1" keyTimes="0;0.5" calcMode="discrete" dur="3s" repeatCount="indefinite" />
                        <g transform="scale(0.55)">
                            <Fish />
                        </g>
                    </g>
                </g>
            </g>
            {[0, 0.7, 1.4].map((begin, i) => (
                <circle key={begin} cx={556 + i * 8} cy={236} r={5} fill="none" stroke="#7CC7F2" strokeWidth={2.5} opacity={0}>
                    <animate attributeName="cy" values="236;186" dur="2.1s" begin={`${begin}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;0" dur="2.1s" begin={`${begin}s`} repeatCount="indefinite" />
                </circle>
            ))}
            <ellipse cx={550} cy={176} rx={34} ry={7} fill="none" stroke="#9ED8F0" strokeWidth={4} />
            <PopIn x={680} y={140} begin={1.2}>
                <SpeechBubble x={0} y={0} text="Blub! Blub!" color="#FF8C42" />
            </PopIn>
        </Scene>
    )
}

/** lion：狮子冒出来一声大吼，小熊吓一跳 */
export function LionScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(230 392) scale(0.95)">
                <Shake dx={3} dur={0.15}>
                    <Bear eyes="open" mouth="o" armL={150} armR={150} />
                </Shake>
            </g>
            <PopIn x={560} y={392} begin={0.3}>
                <g transform="scale(1.35)">
                    <animateTransform attributeName="transform" type="scale" values="1.35;1.5;1.35" begin="0.9s" dur="0.5s" repeatCount="3" />
                    <Lion />
                </g>
            </PopIn>
            <PopIn x={680} y={110} begin={0.9}>
                <SpeechBubble x={0} y={0} text="ROAR!" color="#D9472F" size={40} />
            </PopIn>
        </Scene>
    )
}

/** mouse：小老鼠窜向奶酪，吱吱叫 */
export function MouseScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(250 392) scale(0.95)">
                <Bear
                    eyes="happy"
                    mouth="big"
                    armL={120}
                    armR={120}
                    armLMotion={{ values: [120, 100, 120], dur: 0.6 }}
                    armRMotion={{ values: [100, 120, 100], dur: 0.6 }}
                />
            </g>
            <polygon points="440,392 500,392 500,356" fill="#F7C948" stroke="#E0A91B" strokeWidth={2} />
            <circle cx={488} cy={382} r={5} fill="#E0A91B" />
            <circle cx={476} cy={387} r={3} fill="#E0A91B" />
            <g transform="translate(570 392)">
                <SlideIn dx={300} begin={0.2} dur={1.0} linear>
                    <Bob dy={4} dur={0.2}>
                        <Mouse />
                    </Bob>
                </SlideIn>
            </g>
            <PopIn x={660} y={250} begin={1.2}>
                <SpeechBubble x={0} y={0} text="Squeak!" color="#7A7A8C" size={24} />
            </PopIn>
        </Scene>
    )
}
