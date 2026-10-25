import Bear, { Slipper } from './Bear'
import { Bob, Living, Picture, PopIn, RoomWalls, Scene, Shake, SlideIn, Sparkle, Sway } from './sceneKit'

/**
 * 故事 "Go to the Toilet" 的 10 幕动画，每幕对应 Habit 单元的一个目标词。
 *
 * 每幕是一个独立的 <svg>，由 StoryPlayer 在切换时重新挂载，
 * 所以 SMIL 动画的 begin 时间都从这一幕出现时算起。
 * 场景里不用 React 状态，全部动作写在 SVG 里，渲染成静态标记后也能照常播放。
 * 画布 800 x 450，地面从 y = 340 开始。
 */

const FONT = 'Nunito, Arial, sans-serif'

/** 描线动画：路径从无到有画出来 */
function DrawPath({ d, stroke, width, begin, dur }: { d: string; stroke: string; width: number; begin: number; dur: number }) {
    return (
        <path
            d={d}
            stroke={stroke}
            strokeWidth={width}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
        >
            <animate attributeName="stroke-dashoffset" values="1;0" begin={`${begin}s`} dur={`${dur}s`} fill="freeze" />
        </path>
    )
}

function BigToilet() {
    const line = { stroke: '#B9D0D8', strokeWidth: 3 }
    return (
        <g>
            <rect x={60} y={215} width={100} height={70} rx={10} fill="#FFFFFF" {...line} />
            <rect x={100} y={205} width={20} height={10} rx={3} fill="#B9D0D8" />
            <path d="M50 300 H170 Q168 350 130 362 H90 Q52 350 50 300 Z" fill="#FFFFFF" {...line} />
            <ellipse cx={110} cy={298} rx={64} ry={12} fill="#FFFFFF" {...line} />
            <rect x={88} y={358} width={44} height={22} rx={4} fill="#FFFFFF" {...line} />
        </g>
    )
}

function Bathroom() {
    const tiles = [
        ...Array.from({ length: 16 }, (_, i) => `M${i * 50} 0 V332`),
        ...Array.from({ length: 7 }, (_, i) => `M0 ${i * 50} H800`),
    ].join(' ')
    return (
        <g>
            <rect width={800} height={450} fill="#E4F4F8" />
            <path d={tiles} stroke="#C9E6EE" strokeWidth={2} />
            <rect y={332} width={800} height={10} fill="#BFDDE6" />
            <rect y={340} width={800} height={110} fill="#CFE2EA" />
            <path d="M0 380 H800 M0 420 H800 M100 340 V450 M250 340 V450 M400 340 V450 M550 340 V450 M700 340 V450" stroke="#BBD3DC" strokeWidth={2} />
            <rect x={740} y={112} width={10} height={10} rx={3} fill="#9DB4C0" />
            <rect x={715} y={120} width={60} height={92} rx={8} fill="#F7A6B8" />
            <rect x={715} y={186} width={60} height={10} fill="#F38BA3" />
            <BigToilet />
        </g>
    )
}

function PooIcon() {
    return (
        <g>
            <ellipse cx={0} cy={0} rx={34} ry={12} fill="#9A5B2E" />
            <ellipse cx={0} cy={-14} rx={26} ry={11} fill="#A8663A" />
            <ellipse cx={0} cy={-27} rx={17} ry={9} fill="#B57244" />
            <path d="M-4 -34 Q4 -48 11 -40 Q6 -36 2 -34 Z" fill="#B57244" />
            <circle cx={-9} cy={-15} r={4} fill="#FFFFFF" />
            <circle cx={-8} cy={-15} r={2} fill="#2A1A12" />
            <circle cx={9} cy={-15} r={4} fill="#FFFFFF" />
            <circle cx={10} cy={-15} r={2} fill="#2A1A12" />
            <path d="M-8 -5 Q0 1 8 -5" stroke="#5A2F14" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
    )
}

function Block({ color, letter }: { color: string; letter: string }) {
    return (
        <g>
            <rect x={-21} y={-21} width={42} height={42} rx={6} fill={color} stroke="rgba(0,0,0,0.15)" strokeWidth={2} />
            <text x={0} y={9} textAnchor="middle" fontSize={26} fontWeight="bold" fill="#FFFFFF" fontFamily={FONT}>
                {letter}
            </text>
        </g>
    )
}

function Crayon() {
    return (
        <g>
            <rect x={-5} y={0} width={10} height={24} rx={3} fill="#EB5757" />
            <polygon points="-5,24 5,24 0,34" fill="#EB5757" />
            <rect x={-5} y={6} width={10} height={4} fill="#FFFFFF" opacity={0.6} />
        </g>
    )
}

function Potty() {
    return (
        <g>
            <path d="M-62 -48 Q-60 -2 -34 0 H34 Q60 -2 62 -48 Z" fill="#4FA3E0" />
            <ellipse cx={0} cy={-48} rx={66} ry={13} fill="#7CC0EE" />
            <ellipse cx={0} cy={-48} rx={50} ry={8} fill="#2F7FBF" />
            <path d="M-6 -30 L0 -40 L6 -30 L16 -28 L8 -21 L10 -11 L0 -16 L-10 -11 L-8 -21 L-16 -28 Z" fill="#FFFFFF" opacity={0.85} />
        </g>
    )
}

function Burst({ text, color }: { text: string; color: string }) {
    return (
        <g>
            <polygon
                points="0,-52 14,-30 40,-38 30,-14 56,0 30,12 40,38 14,28 0,52 -14,28 -40,38 -30,12 -56,0 -30,-14 -40,-38 -14,-30"
                fill="#FFE27A"
                stroke="#F2C94C"
                strokeWidth={3}
            />
            <text x={0} y={10} textAnchor="middle" fontSize={28} fontWeight="bold" fill={color} fontFamily={FONT}>
                {text}
            </text>
        </g>
    )
}

// ===== 10 幕 =====

/** playing：坐在地毯上玩积木和球 */
export function PlayingScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(215 0)">
                <Bob dy={80} dur={0.9} bounce>
                    <g transform="translate(0 363)">
                        <circle r={22} fill="#EB5757" />
                        <path d="M-21 -6 Q0 8 21 -6" stroke="#FFFFFF" strokeWidth={5} fill="none" />
                    </g>
                </Bob>
            </g>
            <PopIn x={512} y={365} begin={0.4}>
                <Block color="#4FA3E0" letter="A" />
            </PopIn>
            <PopIn x={566} y={365} begin={0.9}>
                <Block color="#F2C94C" letter="B" />
            </PopIn>
            <PopIn x={539} y={323} begin={1.4}>
                <Block color="#EB5757" letter="C" />
            </PopIn>
            <g transform="translate(370 392) scale(0.95)">
                <Sway deg={3} dur={1.6}>
                    <Bear
                        sitting
                        mouth="open"
                        armL={100}
                        armR={30}
                        armLMotion={{ values: [100, 140, 100], dur: 0.9 }}
                        armRMotion={{ values: [30, 70, 30], dur: 0.9 }}
                    />
                </Sway>
            </g>
        </Scene>
    )
}

/** drawing：站在画板前，一笔一笔画出太阳和小花 */
export function DrawingScene() {
    return (
        <Scene>
            <Living />
            <path d="M470 300 L450 388 M600 300 L620 388 M535 300 V392" stroke="#C88B4A" strokeWidth={8} strokeLinecap="round" />
            <rect x={440} y={140} width={190} height={160} rx={6} fill="#FFFFFF" stroke="#C88B4A" strokeWidth={8} />
            <DrawPath d="M500 170 a20 20 0 1 0 0.1 0" stroke="#F2C94C" width={6} begin={0.3} dur={0.8} />
            <DrawPath d="M500 158 V148 M522 172 L530 165 M524 192 H534 M478 172 L470 165 M476 192 H466" stroke="#F2C94C" width={5} begin={1.1} dur={0.6} />
            <DrawPath d="M590 285 V242" stroke="#6FBF73" width={6} begin={1.7} dur={0.4} />
            <DrawPath d="M590 218 a12 12 0 1 0 0.1 0" stroke="#F07AA8" width={7} begin={2.1} dur={0.5} />
            <DrawPath d="M455 288 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12" stroke="#6FBF73" width={4} begin={2.6} dur={0.7} />
            <g transform="translate(345 392) scale(0.95)">
                <Bear
                    armL={15}
                    armR={120}
                    armRMotion={{ values: [114, 128, 114], dur: 0.7 }}
                    holdR={<Crayon />}
                />
            </g>
        </Scene>
    )
}

/** reading：坐着捧书，书页一页页翻过去 */
export function ReadingScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(400 392)">
                <Bear sitting eyes="down" armL={-45} armR={-45} />
                <g transform="translate(0 -66)">
                    <path d="M0 -30 L-62 -36 L-62 26 L0 32 Z" fill="#FFFFFF" stroke="#4FA3E0" strokeWidth={4} strokeLinejoin="round" />
                    <path d="M0 -30 L62 -36 L62 26 L0 32 Z" fill="#FFFFFF" stroke="#4FA3E0" strokeWidth={4} strokeLinejoin="round" />
                    <path d="M-52 -20 L-12 -17 M-52 -6 L-12 -3 M-52 8 L-12 11" stroke="#C9DDF0" strokeWidth={3} />
                    <circle cx={30} cy={-2} r={12} fill="#EB5757" />
                    <path d="M30 -14 Q34 -22 40 -20" stroke="#6FBF73" strokeWidth={3} fill="none" />
                    <g>
                        <animateTransform attributeName="transform" type="scale" values="1 1;-1 1;-1 1" keyTimes="0;0.35;1" dur="2.4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.9;1" dur="2.4s" repeatCount="indefinite" />
                        <path d="M0 -30 L60 -35 L60 25 L0 31 Z" fill="#F4F9FF" stroke="#4FA3E0" strokeWidth={3} strokeLinejoin="round" />
                    </g>
                </g>
            </g>
        </Scene>
    )
}

/** driving：开着玩具车从左边开进来，按喇叭 */
export function DrivingScene() {
    return (
        <Scene>
            <Living rug={false} />
            <g transform="translate(390 400)">
                <SlideIn dx={-560} begin={0.2} dur={1.6}>
                    <Bob dy={4} dur={0.3}>
                        <g transform="translate(-10 -40) scale(0.85)">
                            <Bear
                                sitting
                                mouth="open"
                                armL={-45}
                                armR={-45}
                                armLMotion={{ values: [-45, -35, -45], dur: 0.8 }}
                                armRMotion={{ values: [-45, -55, -45], dur: 0.8 }}
                            />
                        </g>
                        <circle cx={-10} cy={-80} r={17} fill="none" stroke="#333333" strokeWidth={5} />
                        <rect x={-120} y={-70} width={240} height={52} rx={24} fill="#EB5757" />
                        <rect x={-120} y={-70} width={240} height={14} rx={7} fill="#F07F7F" />
                        <circle cx={112} cy={-48} r={8} fill="#FFE08A" />
                        {[-70, 70].map((cx) => (
                            <g key={cx}>
                                <circle cx={cx} cy={-16} r={22} fill="#333333" />
                                <circle cx={cx} cy={-16} r={9} fill="#CCCCCC" />
                                <path d={`M${cx - 16} -16 H${cx + 16} M${cx} -32 V0`} stroke="#666666" strokeWidth={3}>
                                    <animateTransform attributeName="transform" type="rotate" values={`0 ${cx} -16;360 ${cx} -16`} dur="0.5s" repeatCount="indefinite" />
                                </path>
                            </g>
                        ))}
                    </Bob>
                </SlideIn>
                <g opacity={0}>
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.6;1" begin="1.9s" dur="0.8s" repeatCount="indefinite" />
                    <path d="M132 -62 L150 -74 M136 -48 H158 M132 -34 L150 -22" stroke="#F2994A" strokeWidth={5} strokeLinecap="round" />
                </g>
                <PopIn x={195} y={-110} begin={1.9}>
                    <rect x={-44} y={-22} width={88} height={40} rx={20} fill="#FFFFFF" stroke="#F2994A" strokeWidth={3} />
                    <text x={0} y={6} textAnchor="middle" fontSize={22} fontWeight="bold" fill="#F2994A" fontFamily={FONT}>
                        Beep!
                    </text>
                </PopIn>
            </g>
        </Scene>
    )
}

/** poo：捂着肚子，想到要拉便便了 */
export function PooScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(360 392)">
                <Shake dx={3} dur={0.18}>
                    <Bear eyes="squeeze" mouth="o" armL={-28} armR={-28} />
                </Shake>
            </g>
            {[0, 0.6].map((begin) => (
                <path key={begin} d="M425 190 Q431 202 425 206 Q419 202 425 190 Z" fill="#7CC7F2" opacity={0}>
                    <animate attributeName="opacity" values="0;1;0" dur="1.2s" begin={`${begin}s`} repeatCount="indefinite" />
                    <animateTransform attributeName="transform" type="translate" values="0 0;4 26" dur="1.2s" begin={`${begin}s`} repeatCount="indefinite" />
                </path>
            ))}
            <PopIn x={432} y={176} begin={0.4}>
                <circle r={7} fill="#FFFFFF" stroke="#9DB4C0" strokeWidth={3} />
            </PopIn>
            <PopIn x={458} y={146} begin={0.6}>
                <circle r={11} fill="#FFFFFF" stroke="#9DB4C0" strokeWidth={3} />
            </PopIn>
            <PopIn x={570} y={110} begin={0.8}>
                <g stroke="#9DB4C0" strokeWidth={3} fill="#FFFFFF">
                    <circle cx={-50} cy={0} r={42} />
                    <circle cx={0} cy={-15} r={48} />
                    <circle cx={50} cy={2} r={40} />
                    <circle cx={0} cy={25} r={40} />
                </g>
                <g fill="#FFFFFF">
                    <circle cx={-50} cy={0} r={40} />
                    <circle cx={0} cy={-15} r={46} />
                    <circle cx={50} cy={2} r={38} />
                    <circle cx={0} cy={25} r={38} />
                </g>
                <g transform="translate(-14 30)">
                    <Sway deg={6} dur={0.8}>
                        <PooIcon />
                    </Sway>
                </g>
                <text x={48} y={26} textAnchor="middle" fontSize={56} fontWeight="bold" fill="#EB5757" fontFamily={FONT}>
                    !
                </text>
            </PopIn>
        </Scene>
    )
}

/** slippers：小黄鸭拖鞋滑到脚下，穿好后开心地跳 */
export function SlippersScene() {
    return (
        <Scene>
            <Living />
            <g transform="translate(380 392)">
                <Bob dy={16} dur={0.45} begin={1.5} repeat={2}>
                    <Bear armLMotion={{ values: [15, 150], dur: 0.3, begin: 1.4, repeat: 1 }} armRMotion={{ values: [15, 150], dur: 0.3, begin: 1.4, repeat: 1 }} />
                    <SlideIn dx={420} begin={0.3} dur={1.1}>
                        <Slipper x={-28} y={-3} />
                        <Slipper x={28} y={-3} />
                    </SlideIn>
                </Bob>
            </g>
            <Sparkle x={320} y={372} begin={1.4} color="#FFE27A" />
            <Sparkle x={446} y={362} size={0.8} begin={1.7} color="#FFE27A" />
        </Scene>
    )
}

/** toilet：穿着拖鞋走到挂着 Toilet 牌子的门口，门打开 */
export function ToiletScene() {
    return (
        <Scene>
            <RoomWalls />
            <Picture />
            <rect x={560} y={105} width={150} height={237} fill="#9FD3E3" />
            <path d="M560 160 H710 M560 215 H710 M610 105 V342 M660 105 V342" stroke="#C9E6EE" strokeWidth={2} />
            <g transform="translate(560 0)">
                <g>
                    <animateTransform attributeName="transform" type="scale" values="1 1;0.16 1" begin="2.5s" dur="0.5s" fill="freeze" />
                    <rect x={0} y={105} width={150} height={237} rx={6} fill="#F2A65A" stroke="#D98A3D" strokeWidth={4} />
                    <rect x={18} y={125} width={114} height={80} rx={6} fill="none" stroke="#E3954A" strokeWidth={4} />
                    <rect x={18} y={225} width={114} height={95} rx={6} fill="none" stroke="#E3954A" strokeWidth={4} />
                    <circle cx={128} cy={232} r={7} fill="#FFD36B" />
                </g>
            </g>
            <rect x={585} y={60} width={100} height={36} rx={8} fill="#E4574B" />
            <text x={635} y={86} textAnchor="middle" fontSize={22} fontWeight="bold" fill="#FFFFFF" fontFamily={FONT}>
                Toilet
            </text>
            <g transform="translate(480 392) scale(0.92)">
                <SlideIn dx={-360} begin={0.2} dur={2.2} linear>
                    <Bob dy={7} dur={0.37} repeat={6}>
                        <Bear
                            slippers
                            armLMotion={{ values: [25, 0, 25], dur: 0.74, repeat: 3 }}
                            armRMotion={{ values: [0, 25, 0], dur: 0.74, repeat: 3 }}
                        />
                    </Bob>
                </SlideIn>
            </g>
        </Scene>
    )
}

/** potty：坐在小马桶上用力，扑通一声拉出来，笑了 */
export function PottyScene() {
    return (
        <Scene>
            <Bathroom />
            <g transform="translate(440 392)">
                <Potty />
                <g transform="translate(0 -40) scale(0.9)">
                    <Shake dx={2} dur={0.16} repeat={11}>
                        <Bear sitting eyes="squeeze" mouth="o" armL={-20} armR={-20} />
                        {/* 拉出来之后换成笑脸：同一位置叠一张头像，到时间再显示 */}
                        <g opacity={0}>
                            <set attributeName="opacity" to="1" begin="1.8s" fill="freeze" />
                            <g transform="translate(0 18)">
                                <Bear headOnly eyes="happy" mouth="big" />
                            </g>
                        </g>
                    </Shake>
                </g>
            </g>
            {[-40, 0, 40].map((dx, i) => (
                <PopIn key={dx} x={440 + dx} y={335 - (i === 1 ? 14 : 0)} begin={1.85}>
                    <path d="M0 -10 Q7 2 0 6 Q-7 2 0 -10 Z" fill="#7CC7F2" />
                </PopIn>
            ))}
            <PopIn x={600} y={235} begin={1.8}>
                <Burst text="Plop!" color="#9A5B2E" />
            </PopIn>
        </Scene>
    )
}

/** mirror：在洗手池边搓出泡泡，镜子里也有一只小熊 */
export function MirrorScene() {
    return (
        <Scene>
            <Bathroom />
            <rect x={600} y={300} width={40} height={80} fill="#FFFFFF" stroke="#B9D0D8" strokeWidth={3} />
            <path d="M540 300 H700 Q695 345 620 348 Q545 345 540 300 Z" fill="#FFFFFF" stroke="#B9D0D8" strokeWidth={3} />
            <ellipse cx={620} cy={300} rx={80} ry={12} fill="#F4FAFC" stroke="#B9D0D8" strokeWidth={3} />
            <path d="M614 300 V278 H642 V288" stroke="#9DB4C0" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M642 292 V304" stroke="#7CC7F2" strokeWidth={4} strokeLinecap="round" strokeDasharray="4 6">
                <animate attributeName="stroke-dashoffset" values="0;-20" dur="0.4s" repeatCount="indefinite" />
            </path>
            <defs>
                <clipPath id="gtt-mirror-clip">
                    <ellipse cx={620} cy={165} rx={62} ry={78} />
                </clipPath>
            </defs>
            <ellipse cx={620} cy={165} rx={62} ry={78} fill="#D6F0F8" />
            <g clipPath="url(#gtt-mirror-clip)">
                <g transform="translate(620 280) scale(-0.62 0.62)">
                    <Bear headOnly eyes="open" mouth="smile" />
                </g>
                <path d="M575 120 L600 95 M580 145 L620 105" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
            </g>
            <ellipse cx={620} cy={165} rx={62} ry={78} fill="none" stroke="#B5653E" strokeWidth={10} />
            <Sparkle x={668} y={108} size={0.9} begin={1.2} />
            <g transform="translate(470 392) scale(0.95)">
                <Bear
                    slippers
                    mouth="open"
                    armL={-40}
                    armR={-40}
                    armLMotion={{ values: [-40, -28, -40], dur: 0.5 }}
                    armRMotion={{ values: [-28, -40, -28], dur: 0.5 }}
                />
            </g>
            {[
                [0, -14],
                [0.5, 10],
                [1, -4],
                [1.5, 16],
            ].map(([begin, dx]) => (
                <circle key={begin} cx={470 + dx} cy={320} r={9} fill="#FFFFFF" stroke="#9ED8F0" strokeWidth={2} opacity={0}>
                    <animate attributeName="cy" values="320;200" dur="2s" begin={`${begin}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;0.95;0" dur="2s" begin={`${begin}s`} repeatCount="indefinite" />
                </circle>
            ))}
        </Scene>
    )
}

/** smiling：大大的笑脸，光芒和星星，Good habit! */
export function SmilingScene() {
    const rays = Array.from({ length: 16 }, (_, i) => {
        const a1 = (i * 2 * Math.PI) / 16
        const a2 = a1 + Math.PI / 16
        const r = 700
        return `M0 0 L${(Math.cos(a1) * r).toFixed(1)} ${(Math.sin(a1) * r).toFixed(1)} L${(Math.cos(a2) * r).toFixed(1)} ${(Math.sin(a2) * r).toFixed(1)} Z`
    }).join(' ')

    return (
        <Scene>
            <rect width={800} height={450} fill="#FFE7A3" />
            <g transform="translate(400 300)">
                <path d={rays} fill="#FFD86B">
                    <animateTransform attributeName="transform" type="rotate" values="0;360" dur="24s" repeatCount="indefinite" />
                </path>
            </g>
            <g transform="translate(400 480) scale(1.4)">
                <Bob dy={5} dur={1}>
                    <Bear
                        eyes="happy"
                        mouth="big"
                        armL={150}
                        armR={150}
                        armLMotion={{ values: [150, 125, 150], dur: 0.8 }}
                        armRMotion={{ values: [125, 150, 125], dur: 0.8 }}
                    />
                </Bob>
            </g>
            <Sparkle x={180} y={120} size={1.3} begin={0} />
            <Sparkle x={640} y={150} size={1.1} begin={0.4} />
            <Sparkle x={130} y={300} size={0.9} begin={0.8} />
            <Sparkle x={690} y={320} size={1.2} begin={0.2} />
            <Sparkle x={560} y={70} size={0.8} begin={0.6} />
            <PopIn x={400} y={58} begin={1.2}>
                <rect x={-120} y={-30} width={240} height={56} rx={28} fill="#EB5757" />
                <text x={0} y={10} textAnchor="middle" fontSize={30} fontWeight="bold" fill="#FFFFFF" fontFamily={FONT}>
                    Good habit!
                </text>
            </PopIn>
        </Scene>
    )
}
