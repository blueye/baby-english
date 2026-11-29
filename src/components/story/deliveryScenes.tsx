import type { ReactNode } from 'react'
import delivery from '@/data/delivery.json'
import Bear from './Bear'
import { After, At, Before } from './cueKit'
import { Bus, BusStop, Comb, DeliveryBear, DeliveryCap, Motorcycle, Parcel, Rocket, Scarf, Seaside, Ship, Smoke, Street, Train, Truck, WornScarf } from './deliveryArt'
import { Lion } from './Pets'
import { Bob, Living, PopIn, Scene, Shake, SlideIn, Sparkle } from './sceneKit'
import { Outdoor, Snowfall } from './seasonsArt'
import { MamaBear } from './socialScenes'

/**
 * 故事 "Happy Delivery"（交通主题 Unit 1-2）的 6 幕动画：妈妈让小熊把梳子送给狮子，小熊出发送货，
 * 依次坐公交车、火车、摩托车和火箭，最后把梳子交给狮子。每幕两句台词，第二句从 delivery.json 的 answerAt 开始，
 * 小熊在这时上车、出发。
 * 第 3 单元接着 3 幕：天冷了妈妈给小熊围上围巾，小熊坐卡车，到海边看见一艘大轮船。
 */

const answerAt = Object.fromEntries([...delivery.scenes, ...delivery.unit3.scenes].map((scene) => [scene.id, scene.answerAt]))

/** 抱着包裹等车的小熊，到 at 时上车消失 */
function Waiting({ x, y, s, at, scarf = false }: { x: number; y: number; s: number; at: number; scarf?: boolean }) {
    return (
        <Before at={at}>
            <At x={x} y={y} s={s}>
                <DeliveryBear eyes="open" mouth="smile" scarf={scarf} />
            </At>
        </Before>
    )
}

/** 小熊上车前后的同一辆车：上车前车窗是空的 */
function Boarding({ at, empty, full }: { at: number; empty: ReactNode; full: ReactNode }) {
    return (
        <g>
            <Before at={at}>{empty}</Before>
            <After at={at}>{full}</After>
        </g>
    )
}

export function DeliverScene() {
    const at = answerAt.deliver
    return (
        <Scene>
            <Living />
            <At x={250} s={0.9}>
                <Before at={at}>
                    <MamaBear eyes="happy" mouth="open" pawL={[-30, -84]} pawR={[30, -84]} />
                    <g transform="translate(0 -60) scale(1.15)">
                        <Parcel />
                    </g>
                </Before>
                <After at={at}>
                    <MamaBear eyes="happy" mouth="smile" armR={130} armRMotion={{ values: [130, 160, 130], dur: 0.6, begin: at, repeat: 3 }} />
                </After>
            </At>
            <At x={540} s={0.9}>
                <Before at={at}>
                    <Bear eyes="open" mouth="smile" />
                    <DeliveryCap />
                </Before>
                <After at={at}>
                    <Bob dy={24} dur={0.5} begin={at} repeat={2} bounce>
                        <DeliveryBear />
                    </Bob>
                </After>
            </At>
            <Sparkle x={620} y={130} begin={at} color="#FFE27A" />
        </Scene>
    )
}

export function BusScene() {
    const at = answerAt.bus
    return (
        <Scene>
            <Street />
            <At x={690} y={362}>
                <BusStop />
            </At>
            <Waiting x={610} y={366} s={0.62} at={at} />
            <SlideIn dx={-720} begin={0.2} dur={1.8}>
                <At x={340} y={418}>
                    <Boarding at={at} empty={<Bus />} full={<Bus passenger />} />
                </At>
            </SlideIn>
            <Sparkle x={290} y={230} begin={at} color="#FFE27A" />
        </Scene>
    )
}

export function TrainScene() {
    const at = answerAt.train
    return (
        <Scene>
            <Street rails />
            <Waiting x={690} y={380} s={0.6} at={at} />
            <SlideIn dx={-760} begin={0.2} dur={2.2}>
                <At x={330} y={404}>
                    <Boarding at={at} empty={<Train />} full={<Train passenger />} />
                    <g transform="translate(151 -150)">
                        <Smoke />
                    </g>
                </At>
            </SlideIn>
            <Sparkle x={390} y={210} begin={at} color="#FFE27A" />
        </Scene>
    )
}

export function MotorcycleScene() {
    const at = answerAt.motorcycle
    return (
        <Scene>
            <Street />
            <Waiting x={640} y={366} s={0.62} at={at} />
            <At x={360} y={424}>
                <Boarding
                    at={at}
                    empty={<Motorcycle rider={false} />}
                    full={
                        <Bob dy={5} dur={0.3}>
                            <Motorcycle spin />
                            <g transform="translate(-104 -66) scale(0.6)">
                                <Parcel />
                            </g>
                        </Bob>
                    }
                />
            </At>
            <After at={at}>
                <path d="M200 330 H250 M180 360 H240 M210 390 H255" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round">
                    <animate attributeName="opacity" values="1;0.2;1" dur="0.4s" repeatCount="indefinite" />
                </path>
            </After>
        </Scene>
    )
}

export function RocketScene() {
    const at = answerAt.rocket
    return (
        <Scene>
            <rect width={800} height={450} fill="#C5CAE9" />
            <rect width={800} height={200} fill="#9FA8DA" />
            {[
                [90, 60],
                [230, 120],
                [620, 50],
                [720, 140],
                [520, 100],
            ].map(([x, y]) => (
                <circle key={`${x}`} cx={x} cy={y} r={4} fill="#FFFFFF" />
            ))}
            <path d="M0 370 Q400 340 800 370 V450 H0 Z" fill="#90A4AE" />
            <rect x={330} y={380} width={140} height={18} rx={6} fill="#607D8B" />
            <Waiting x={620} y={400} s={0.62} at={at} />
            <At x={400} y={384} s={0.9}>
                <Boarding
                    at={at}
                    empty={<Rocket />}
                    full={
                        <g>
                            <animateTransform attributeName="transform" type="translate" values="0 0;0 -160" begin={`${at + 1}s`} dur="2s" fill="freeze" calcMode="spline" keySplines="0.5 0 0.8 1" />
                            <Rocket passenger flame />
                        </g>
                    }
                />
            </At>
        </Scene>
    )
}

export function CombScene() {
    const at = answerAt.comb
    return (
        <Scene>
            <Outdoor season="summer" />
            <At x={570} y={404} s={1.35}>
                <Lion />
            </At>
            <At x={290} s={0.85}>
                <Before at={at}>
                    <DeliveryBear eyes="open" mouth="open" />
                </Before>
                <After at={at}>
                    <Bear eyes="happy" mouth="big" armL={20} armR={110} />
                    <DeliveryCap />
                </After>
            </At>
            <PopIn x={470} y={170} begin={at}>
                <g transform="rotate(-20) scale(0.7)">
                    <Comb />
                </g>
            </PopIn>
            <Sparkle x={640} y={120} begin={at} color="#FFE27A" />
            <Sparkle x={520} y={240} size={0.8} begin={at + 0.3} color="#FFE27A" />
        </Scene>
    )
}

export function ScarfScene() {
    const at = answerAt.scarf
    return (
        <Scene>
            <Outdoor season="winter" />
            <Snowfall count={24} />
            <At x={260} s={0.9}>
                <Before at={at}>
                    <MamaBear eyes="happy" mouth="open" pawL={[-36, -90]} pawR={[36, -90]} />
                    <g transform="translate(0 -96) scale(0.55)">
                        <Scarf />
                    </g>
                </Before>
                <After at={at}>
                    <MamaBear eyes="happy" mouth="smile" />
                </After>
            </At>
            <At x={540} s={0.9}>
                <Before at={at}>
                    <Shake dx={3} dur={0.2}>
                        <DeliveryBear eyes="squeeze" mouth="o" />
                    </Shake>
                </Before>
                <After at={at}>
                    <DeliveryBear eyes="happy" mouth="big" scarf />
                </After>
            </At>
            <Sparkle x={600} y={250} begin={at} color="#FFE27A" />
            <Sparkle x={470} y={200} size={0.8} begin={at + 0.3} color="#FFE27A" />
        </Scene>
    )
}

export function TruckScene() {
    const at = answerAt.truck
    return (
        <Scene>
            <Street />
            <Waiting x={650} y={366} s={0.62} at={at} scarf />
            <SlideIn dx={-760} begin={0.2} dur={2}>
                <At x={330} y={418}>
                    <Boarding at={at} empty={<Truck />} full={<Truck passenger />} />
                </At>
            </SlideIn>
            <Sparkle x={420} y={260} begin={at} color="#FFE27A" />
        </Scene>
    )
}

export function ShipScene() {
    const at = answerAt.ship
    return (
        <Scene>
            <Seaside />
            <SlideIn dx={420} begin={0.2} dur={2.2}>
                <At x={560} y={300} s={0.95}>
                    <Bob dy={4} dur={1.6}>
                        <Ship />
                    </Bob>
                </At>
            </SlideIn>
            <At x={150} y={340} s={0.62}>
                <Before at={at}>
                    <Bear eyes="open" mouth="o" armR={60} />
                    <WornScarf />
                    <DeliveryCap />
                </Before>
                <After at={at}>
                    <Bob dy={24} dur={0.5} begin={at} repeat={2} bounce>
                        <Bear eyes="happy" mouth="big" armL={150} armR={150} />
                        <WornScarf />
                        <DeliveryCap />
                    </Bob>
                </After>
            </At>
            <At x={230} y={340} s={0.5}>
                <Parcel />
            </At>
            <Sparkle x={620} y={120} begin={at} color="#FFFFFF" />
            <Sparkle x={460} y={170} size={0.8} begin={at + 0.3} color="#FFFFFF" />
        </Scene>
    )
}
