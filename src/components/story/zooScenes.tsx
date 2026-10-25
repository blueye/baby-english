import Bear from './Bear'
import { ZOO_LAYOUT } from './animalThings'
import { Bob, PopIn, Scene, SlideIn, Sparkle } from './sceneKit'
import { Elephant, Giraffe, Goldfish, Hamster, Hippo, Leopard, Monkey, Panda, Turtle, Zebra } from './ZooAnimals'

/**
 * 动物故事 "At the Zoo" 的 10 幕动画：小熊逛动物园，站在左边指着右边，一幕一种动物，
 * 配上它的样子：猴子爬树、长颈鹿吃树叶、河马泡在水里、豹子飞跑进来、乌龟慢慢爬……
 * 对应 "I see a monkey. It can climb!"。ZooPanorama 是全部动物的全景图，给"动物园"关卡用。
 */

const GROUND = 410

/** 动物园的布景：天空、草地、远处的树和栅栏 */
export function ZooYard() {
    return (
        <g>
            <rect width={800} height={450} fill="#BFE6FF" />
            <g fill="#FFFFFF">
                <ellipse cx={130} cy={70} rx={44} ry={15} />
                <ellipse cx={158} cy={58} rx={28} ry={15} />
                <ellipse cx={640} cy={60} rx={40} ry={14} />
            </g>
            <ellipse cx={180} cy={330} rx={340} ry={90} fill="#A8DC8E" />
            <ellipse cx={660} cy={334} rx={340} ry={96} fill="#9BD382" />
            {[40, 300, 760].map((x) => (
                <g key={x}>
                    <rect x={x - 7} y={200} width={14} height={90} fill="#8B5E3C" />
                    <circle cx={x} cy={190} r={40} fill="#66BB6A" />
                </g>
            ))}
            <g fill="#D7B98E">
                <rect x={0} y={268} width={800} height={7} />
                <rect x={0} y={286} width={800} height={7} />
                {Array.from({ length: 17 }, (_, i) => (
                    <rect key={i} x={8 + i * 48} y={258} width={8} height={44} rx={2} />
                ))}
            </g>
            <rect y={300} width={800} height={150} fill="#8BD17C" />
        </g>
    )
}

function Narrator() {
    return (
        <g transform={`translate(170 ${GROUND}) scale(0.9)`}>
            <Bear mouth="open" armR={70} />
        </g>
    )
}

function Tree({ x, height }: { x: number; height: number }) {
    return (
        <g>
            <rect x={x - 14} y={GROUND - height} width={28} height={height} rx={6} fill="#8B5E3C" />
            <circle cx={x} cy={GROUND - height - 20} r={60} fill="#4CAF50" />
            <circle cx={x - 46} cy={GROUND - height + 6} r={36} fill="#66BB6A" />
            <circle cx={x + 48} cy={GROUND - height + 4} r={38} fill="#66BB6A" />
        </g>
    )
}

function ZooScene({ children }: { children: React.ReactNode }) {
    return (
        <Scene>
            <ZooYard />
            {children}
            <Narrator />
        </Scene>
    )
}

export function ElephantScene() {
    return (
        <ZooScene>
            <g transform={`translate(560 ${GROUND}) scale(1.15)`}>
                <SlideIn dx={420} begin={0.1} dur={1.4}>
                    <Bob dy={4} dur={0.5} repeat={3}>
                        <Elephant animate />
                    </Bob>
                </SlideIn>
            </g>
        </ZooScene>
    )
}

/** 猴子顺着树干爬上去 */
export function MonkeyScene() {
    return (
        <ZooScene>
            <Tree x={600} height={190} />
            <g transform="translate(600 0)">
                <animateTransform attributeName="transform" type="translate" values={`600 ${GROUND};600 ${GROUND - 150}`} dur="1.8s" begin="0.3s" fill="freeze" />
                <Bob dy={6} dur={0.3} repeat={6}>
                    <g transform="scale(0.9)">
                        <Monkey animate />
                    </g>
                </Bob>
            </g>
        </ZooScene>
    )
}

/** 长颈鹿伸着脖子够树顶的叶子 */
export function GiraffeScene() {
    return (
        <ZooScene>
            <Tree x={470} height={250} />
            <PopIn x={600} y={GROUND} begin={0.2}>
                <g transform="scale(1.1)">
                    <Bob dy={6} dur={1.2}>
                        <Giraffe animate />
                    </Bob>
                </g>
            </PopIn>
        </ZooScene>
    )
}

export function ZebraScene() {
    return (
        <ZooScene>
            <g transform={`translate(560 ${GROUND}) scale(1.15)`}>
                <SlideIn dx={420} begin={0.1} dur={1.2}>
                    <Bob dy={5} dur={0.4} repeat={3}>
                        <Zebra animate />
                    </Bob>
                </SlideIn>
            </g>
        </ZooScene>
    )
}

function Bamboo({ x }: { x: number }) {
    return (
        <g stroke="#7CB342" strokeWidth={10} strokeLinecap="round">
            <path d={`M ${x} ${GROUND} V ${GROUND - 190} M ${x + 26} ${GROUND} V ${GROUND - 150}`} />
            <path d={`M ${x - 6} ${GROUND - 60} h 12 M ${x - 6} ${GROUND - 120} h 12 M ${x + 20} ${GROUND - 80} h 12`} stroke="#558B2F" strokeWidth={4} />
            <g fill="#9CCC65" stroke="none">
                <ellipse cx={x + 18} cy={GROUND - 180} rx={18} ry={6} transform={`rotate(-30 ${x + 18} ${GROUND - 180})`} />
                <ellipse cx={x - 14} cy={GROUND - 150} rx={18} ry={6} transform={`rotate(30 ${x - 14} ${GROUND - 150})`} />
            </g>
        </g>
    )
}

/** 熊猫坐在竹子边，一边吃一边晃 */
export function PandaScene() {
    return (
        <ZooScene>
            <Bamboo x={680} />
            <PopIn x={560} y={GROUND} begin={0.2}>
                <g transform="scale(1.3)">
                    <Bob dy={4} dur={0.6}>
                        <Panda />
                    </Bob>
                </g>
            </PopIn>
        </ZooScene>
    )
}

/** 河马泡在池塘里，只露出上半身，冒泡泡 */
export function HippoScene() {
    return (
        <ZooScene>
            <ellipse cx={570} cy={GROUND - 10} rx={210} ry={56} fill="#7CC7F2" />
            <g transform={`translate(570 ${GROUND + 20}) scale(1.2)`}>
                <Bob dy={8} dur={1.6}>
                    <Hippo />
                </Bob>
            </g>
            <path d={`M 360 ${GROUND - 10} Q 570 ${GROUND + 34} 780 ${GROUND - 10} L 780 ${GROUND + 50} L 360 ${GROUND + 50} Z`} fill="#7CC7F2" />
            {[0, 0.6, 1.2].map((begin, i) => (
                <circle key={begin} cx={470 + i * 26} cy={GROUND - 30} r={6} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0}>
                    <animate attributeName="cy" values={`${GROUND - 20};${GROUND - 80}`} dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;0" dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" />
                </circle>
            ))}
        </ZooScene>
    )
}

/** 豹子一下子飞跑进来，后面拖着速度线 */
export function LeopardScene() {
    return (
        <ZooScene>
            <g transform={`translate(560 ${GROUND}) scale(1.15)`}>
                <SlideIn dx={460} begin={0.1} dur={0.45} linear>
                    <path d="M 110 -90 h 70 M 120 -60 h 90 M 110 -30 h 70" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.9}>
                        <animate attributeName="opacity" values="0.9;0" begin="0.6s" dur="0.5s" fill="freeze" />
                    </path>
                    <Leopard animate />
                </SlideIn>
            </g>
        </ZooScene>
    )
}

/** 乌龟慢慢地爬进来 */
export function TurtleScene() {
    return (
        <ZooScene>
            <g transform={`translate(560 ${GROUND}) scale(1.4)`}>
                <SlideIn dx={240} begin={0.1} dur={3.2} linear>
                    <Bob dy={2} dur={0.8} repeat={4}>
                        <Turtle />
                    </Bob>
                </SlideIn>
            </g>
        </ZooScene>
    )
}

/** 小小的仓鼠站在小熊脚边，一闪一闪 */
export function HamsterScene() {
    return (
        <ZooScene>
            <PopIn x={360} y={GROUND} begin={0.3}>
                <g transform="scale(1.2)">
                    <Bob dy={6} dur={0.5}>
                        <Hamster />
                    </Bob>
                </g>
            </PopIn>
            <Sparkle x={320} y={GROUND - 90} begin={0.8} color="#FFD84D" />
            <Sparkle x={410} y={GROUND - 110} begin={1.2} color="#FFD84D" />
        </ZooScene>
    )
}

/** 金鱼在鱼缸里游来游去，游到边上掉头 */
export function GoldfishScene() {
    return (
        <ZooScene>
            <path d="M470 330 V404 M650 330 V404" stroke="#B0835A" strokeWidth={10} strokeLinecap="round" />
            <rect x={450} y={318} width={220} height={14} rx={5} fill="#C88B4A" />
            <circle cx={560} cy={248} r={72} fill="#D6F2FF" stroke="#9ED8F0" strokeWidth={4} />
            <ellipse cx={560} cy={306} rx={46} ry={9} fill="#F2C94C" />
            <g transform="translate(560 274)">
                <g>
                    <animateTransform attributeName="transform" type="translate" values="-26 0;26 0;-26 0" dur="3s" repeatCount="indefinite" />
                    <g>
                        <animateTransform attributeName="transform" type="scale" values="1 1;-1 1" keyTimes="0;0.5" calcMode="discrete" dur="3s" repeatCount="indefinite" />
                        <g transform="scale(0.62)">
                            <Goldfish />
                        </g>
                    </g>
                </g>
            </g>
            <ellipse cx={560} cy={178} rx={38} ry={8} fill="none" stroke="#9ED8F0" strokeWidth={4} />
        </ZooScene>
    )
}

const PANORAMA: Record<string, React.FC<{ animate?: boolean }>> = {
    elephant: Elephant,
    monkey: Monkey,
    giraffe: Giraffe,
    zebra: Zebra,
    panda: Panda,
    hippo: Hippo,
    leopard: Leopard,
    turtle: Turtle,
    hamster: Hamster,
    goldfish: Goldfish,
}

/** 全部动物的全景图，位置见 ZOO_LAYOUT */
export function ZooPanorama() {
    return (
        <g>
            <ZooYard />
            <ellipse cx={150} cy={415} rx={110} ry={26} fill="#7CC7F2" />
            {ZOO_LAYOUT.map(({ who, x, y, scale }) => {
                if (who === 'goldfish') {
                    return (
                        <g key={who} transform={`translate(${x} ${y}) scale(${scale})`}>
                            <circle cx={0} cy={-60} r={58} fill="#D6F2FF" stroke="#9ED8F0" strokeWidth={5} />
                            <g transform="translate(4 -36) scale(0.7)">
                                <Goldfish />
                            </g>
                        </g>
                    )
                }
                const Animal = PANORAMA[who]
                return (
                    <g key={who} transform={`translate(${x} ${y}) scale(${scale})`}>
                        <Animal />
                    </g>
                )
            })}
        </g>
    )
}
