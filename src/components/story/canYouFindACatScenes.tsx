import React from 'react'
import Bear from './Bear'
import { Bird, Cat, Dog } from './Pets'
import { Bob, PopIn, Scene, Shake, SlideIn, Sparkle } from './sceneKit'
import { PopBubble } from './socialScenes'
import { Bathroom, Bedroom, BedroomWindow, Curtain, FishBowl, House, Kitchen, Magnifier, Placed } from './houseRooms'
import { HOUSE_LAYOUTS, PLACE, housePlace } from './houseThings'

/**
 * 儿歌 "Can You Find a Cat?" 的 5 幕动画：前 4 幕各找一只动物，
 * 老师问 "Can you find a cat?"，小熊拿着放大镜找 "Where is the cat?"，
 * 动物从藏身的地方出来时小熊说 "The cat is in the bedroom!"，再学一声叫；
 * 最后一幕在房子剖面图里把四只动物都找齐。
 * 小熊站在左边，房间里的东西和动物在右边。
 */

const FONT = 'Nunito, Arial, sans-serif'

/**
 * 每句台词开始的时间（秒），与 tools/generate_house_audio.py 的 SLOTS、FINALE_SLOTS 一致：
 * where 是 "Where is the cat?"，found 是 "The cat is in the bedroom!"，sound 是叫声。
 */
const T = { where: 1.8, found: 3.3, sound: 5.4 }
const FINALE = { yes: 1.6, list: 3.3 }

const SEEKER_X = 170

function Before({ at, children }: { at: number; children: React.ReactNode }) {
    return (
        <g>
            <set attributeName="opacity" to="0" begin={`${at}s`} fill="freeze" />
            {children}
        </g>
    )
}

function After({ at, children }: { at: number; children: React.ReactNode }) {
    return (
        <g opacity={0}>
            <set attributeName="opacity" to="1" begin={`${at}s`} fill="freeze" />
            {children}
        </g>
    )
}

/** 拿着放大镜的小熊：找到之前东张西望，头上冒问号；找到后举起双手欢呼 */
function Seeker() {
    return (
        <g>
            <g transform={`translate(${SEEKER_X} 400) scale(0.9)`}>
                <Before at={T.found}>
                    <Bear eyes="open" mouth="o" armR={100} armRMotion={{ values: [80, 120, 80], dur: 1.4 }} holdR={<Magnifier />} />
                </Before>
                <After at={T.found}>
                    <Bear eyes="happy" mouth="big" armL={150} armR={150} armLMotion={{ values: [150, 125, 150], dur: 0.5 }} holdR={<Magnifier />} />
                </After>
            </g>
            <Before at={T.found}>
                {[0, 0.4].map((delay, i) => (
                    <PopIn key={delay} x={SEEKER_X + 40 + i * 34} y={150 - i * 28} begin={T.where + delay}>
                        <text x={0} y={16} textAnchor="middle" fontSize={44 + i * 8} fontWeight="bold" fill="#9B6BD6" fontFamily={FONT}>
                            ?
                        </text>
                    </PopIn>
                ))}
            </Before>
            <PopIn x={SEEKER_X + 56} y={140} begin={T.found}>
                <text x={0} y={18} textAnchor="middle" fontSize={56} fontWeight="bold" fill="#EB5757" fontFamily={FONT}>
                    !
                </text>
            </PopIn>
        </g>
    )
}

function Found({ x, y }: { x: number; y: number }) {
    return (
        <g>
            <Sparkle x={x - 50} y={y - 20} begin={T.found} color="#FFD84D" />
            <Sparkle x={x + 50} y={y + 10} size={0.8} begin={T.found + 0.4} color="#FFD84D" />
            <Sparkle x={x + 10} y={y - 60} size={0.7} begin={T.found + 0.8} color="#FFD84D" />
        </g>
    )
}

/** cat：被子里鼓起一个包，露出一截尾巴，掀开是小猫 */
export function CatScene() {
    const { x, y, scale } = PLACE.bedroom.cat
    return (
        <Scene>
            <Bedroom />
            <Before at={T.found}>
                <g transform={`translate(${x} ${y + 4})`}>
                    <Shake dx={3} dur={0.3}>
                        <path d="M60 -6 Q84 -10 86 -36 Q87 -48 78 -44" stroke="#F2A65A" strokeWidth={10} strokeLinecap="round" fill="none">
                            <animateTransform attributeName="transform" type="rotate" values="-8 60 -6;10 60 -6;-8 60 -6" dur="0.8s" repeatCount="indefinite" />
                        </path>
                        <ellipse cx={0} cy={-8} rx={52} ry={30} fill="#9FA8DA" />
                        <ellipse cx={-6} cy={-24} rx={30} ry={10} fill="#C5CAE9" />
                    </Shake>
                </g>
            </Before>
            <PopIn x={x} y={y} begin={T.found}>
                <g transform={`scale(${scale})`}>
                    <Cat animate />
                </g>
            </PopIn>
            <Found x={x} y={y - 70} />
            <PopBubble x={620} y={110} text="Meow!" tip={[x + 30, y - 120]} begin={T.sound} />
            <Seeker />
        </Scene>
    )
}

/** dog：浴缸里全是泡泡，泡泡上一条尾巴在摇，小狗从泡泡里钻出来 */
export function DogScene() {
    const { x, y, scale } = PLACE.bathroom.dog
    return (
        <Scene>
            <Bathroom
                tub={
                    <g>
                        {/* 小狗从缸底钻上来，缸壁下面露出来的部分裁掉 */}
                        <clipPath id="dog-in-tub">
                            <rect x={430} y={0} width={290} height={330} />
                        </clipPath>
                        <g clipPath="url(#dog-in-tub)">
                            <g transform={`translate(${x} ${y})`}>
                                <SlideIn dy={130} dx={0} begin={T.found} dur={0.6}>
                                    <g transform={`scale(${scale})`}>
                                        <Dog animate />
                                    </g>
                                </SlideIn>
                            </g>
                        </g>
                    </g>
                }
            />
            <Before at={T.found}>
                <path d="M600 262 Q612 236 632 228" stroke="#E8B77D" strokeWidth={11} strokeLinecap="round" fill="none">
                    <animateTransform attributeName="transform" type="rotate" values="-18 600 262;18 600 262;-18 600 262" dur="0.4s" repeatCount="indefinite" />
                </path>
                <circle cx={634} cy={226} r={7} fill="#FFF4E0" />
                <g fill="#FFFFFF" stroke="#CDE6EF" strokeWidth={2}>
                    <circle cx={556} cy={250} r={22} />
                    <circle cx={586} cy={256} r={16} />
                </g>
            </Before>
            {[0, 0.5, 1, 1.5].map((begin, i) => (
                <circle key={begin} cx={500 + i * 50} cy={250} r={8 + (i % 2) * 4} fill="#FFFFFF" stroke="#CDE6EF" strokeWidth={2} opacity={0}>
                    <animate attributeName="cy" values="250;150" dur="2s" begin={`${begin}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;0" dur="2s" begin={`${begin}s`} repeatCount="indefinite" />
                </circle>
            ))}
            <Found x={x} y={y - 120} />
            <PopBubble x={660} y={100} text="Woof! Woof!" tip={[x + 30, y - 120]} begin={T.sound} />
            <Seeker />
        </Scene>
    )
}

/** 一盒麦片挡在鱼缸前面，原点在盒底中间 */
function CerealBox() {
    return (
        <g>
            <rect x={-40} y={-104} width={80} height={104} rx={4} fill="#FFCA28" stroke="#F2A900" strokeWidth={3} />
            <rect x={-40} y={-104} width={80} height={24} fill="#EB5757" />
            <ellipse cx={0} cy={-46} rx={28} ry={22} fill="#FFFFFF" />
            {[
                [-10, -50],
                [8, -40],
                [6, -56],
                [-8, -36],
            ].map(([cx, cy]) => (
                <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={6} fill="none" stroke="#F2994A" strokeWidth={4} />
            ))}
        </g>
    )
}

/** fish：麦片盒挡住了鱼缸，只看见气泡往上冒；挪开麦片盒，原来小鱼在这里 */
export function FishScene() {
    const { x, y, scale } = PLACE.kitchen.fish
    return (
        <Scene>
            <Kitchen />
            <Placed animal="fish" room="kitchen">
                <FishBowl swim />
            </Placed>
            <g transform={`translate(${x} ${y})`}>
                <g>
                    <animateTransform attributeName="transform" type="translate" values="0 0;-70 0" begin={`${T.found}s`} dur="0.4s" fill="freeze" />
                    <animate attributeName="opacity" values="1;0" begin={`${T.found + 0.2}s`} dur="0.3s" fill="freeze" />
                    <CerealBox />
                </g>
            </g>
            <Before at={T.found}>
                {[0, 0.6, 1.2].map((begin, i) => (
                    <circle key={begin} cx={x - 6 + i * 10} cy={y - 104} r={6} fill="none" stroke="#7CC7F2" strokeWidth={3} opacity={0}>
                        <animate attributeName="cy" values={`${y - 100};${y - 150}`} dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0;1;0" dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" />
                    </circle>
                ))}
            </Before>
            <Found x={x} y={y - 54 * scale} />
            <PopBubble x={600} y={96} text="Blub! Blub!" tip={[x + 30, y - 80]} begin={T.sound} />
            <Seeker />
        </Scene>
    )
}

/** bird：窗帘一抖一抖，下面露出蓝色的尾巴，小鸟飞出来落在床尾 */
export function BirdScene() {
    const { x, y, scale } = PLACE.bedroom.bird
    return (
        <Scene>
            <Bedroom curtains={false} />
            <BedroomWindow />
            <Curtain side="L" />
            <Before at={T.found}>
                <path d="M572 196 L588 222 L600 198 Z" fill="#3C8DC5">
                    <animateTransform attributeName="transform" type="rotate" values="-10 586 198;10 586 198;-10 586 198" dur="0.5s" repeatCount="indefinite" />
                </path>
                <Shake dx={3} dur={0.35}>
                    <Curtain side="R" />
                </Shake>
            </Before>
            <After at={T.found}>
                <Curtain side="R" />
            </After>
            <After at={T.found}>
                <g transform={`translate(${x} ${y})`}>
                    <SlideIn dx={-60} dy={-90} begin={T.found} dur={0.8}>
                        <Bob dy={5} dur={0.6}>
                            <g transform={`scale(${scale})`}>
                                <Bird animate />
                            </g>
                        </Bob>
                    </SlideIn>
                </g>
            </After>
            <Found x={x} y={y - 60} />
            <PopBubble x={660} y={100} text="Tweet! Tweet!" tip={[x - 10, y - 100]} begin={T.sound} />
            <Seeker />
        </Scene>
    )
}

/** 最后一幕：房子剖面图里四只动物都找到了，说到谁谁就亮一下 */
export function AllScene() {
    const layout = HOUSE_LAYOUTS[0]
    const SCALE = 0.75
    const DX = 100
    // 与 FINALE_LINES 第三句 "Cat, dog, fish and bird!" 里点名的顺序和大致时间一致
    const calls = [
        { animal: 'cat', at: 0 },
        { animal: 'dog', at: 0.6 },
        { animal: 'fish', at: 1.2 },
        { animal: 'bird', at: 2.0 },
    ] as const
    return (
        <Scene>
            <rect width={800} height={450} fill="#CDEBFF" />
            <rect y={417} width={800} height={33} fill="#8BC98B" />
            <g transform={`translate(${DX} 0) scale(${SCALE})`}>
                <House animals={layout} />
            </g>
            {calls.map(({ animal, at }) => {
                const { x, y, scale } = housePlace(animal, layout[animal])
                const cx = DX + x * SCALE
                const cy = (y - 70 * scale) * SCALE
                return (
                    <g key={animal}>
                        <circle cx={cx} cy={cy} r={34} fill="none" stroke="#FFD84D" strokeWidth={6} opacity={0}>
                            <animate attributeName="opacity" values="0;1;1;0.7" keyTimes="0;0.2;0.8;1" begin={`${FINALE.list + at}s`} dur="0.8s" fill="freeze" />
                            <animate attributeName="r" values="20;38;34" begin={`${FINALE.list + at}s`} dur="0.5s" fill="freeze" />
                        </circle>
                        <Sparkle x={cx + 30} y={cy - 30} size={0.7} begin={FINALE.list + at} color="#FFD84D" />
                    </g>
                )
            })}
            {[
                [60, 120],
                [740, 150],
                [90, 330],
                [720, 360],
            ].map(([x, y], i) => (
                <Sparkle key={x} x={x} y={y} size={1.2} begin={FINALE.yes + i * 0.3} color="#FFFFFF" />
            ))}
        </Scene>
    )
}
