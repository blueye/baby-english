import Bear from './Bear'
import { FarmYard, StrawHat } from './bingoScenes'
import { FARM_BOX, FARM_INFO, FARM_LAYOUT, FARM_SLOTS, FarmAnimal } from './farmThings'
import { Chicken, Cow, Duck, FarmDog, Goat, Horse, Pig, Sheep } from './FarmAnimals'
import { Bob, PopIn, Scene, SlideIn } from './sceneKit'
import { PopBubble } from './socialScenes'

/**
 * 农场故事 "On the Farm" 的 8 幕动画：戴草帽的小熊站在左边，一幕一种动物登场，
 * 叫声在 FARM_SLOTS[1] 以气泡弹出，和音频里的 "Moo! Moo!" 对上。
 * FarmPanorama 是全部动物的全景图，给"农场"关卡用。
 */

const GROUND = 400
const ANIMAL_X = 500

const ANIMALS: Record<FarmAnimal, React.FC<{ animate?: boolean }>> = {
    cow: Cow,
    pig: Pig,
    sheep: Sheep,
    horse: Horse,
    chicken: Chicken,
    duck: Duck,
    goat: Goat,
    dog: FarmDog,
}

/** 每种动物登场的样子：走进来、蹦跳、啄米…… */
type Entrance = 'walk' | 'gallop' | 'hop' | 'pop' | 'peck' | 'float'

const SCENES: Record<FarmAnimal, { scale: number; entrance: Entrance }> = {
    cow: { scale: 1.25, entrance: 'walk' },
    pig: { scale: 1.3, entrance: 'pop' },
    sheep: { scale: 1.35, entrance: 'hop' },
    horse: { scale: 1.2, entrance: 'gallop' },
    chicken: { scale: 1.8, entrance: 'peck' },
    duck: { scale: 1.8, entrance: 'float' },
    goat: { scale: 1.3, entrance: 'hop' },
    dog: { scale: 1.35, entrance: 'gallop' },
}

function Mover({ entrance, children }: { entrance: Entrance; children: React.ReactNode }) {
    switch (entrance) {
        case 'walk':
            return (
                <SlideIn dx={400} begin={0.1} dur={1.4}>
                    <Bob dy={3} dur={0.5} repeat={3}>
                        {children}
                    </Bob>
                </SlideIn>
            )
        case 'gallop':
            return (
                <SlideIn dx={420} begin={0.1} dur={0.9}>
                    <Bob dy={10} dur={0.3} repeat={4} bounce>
                        {children}
                    </Bob>
                </SlideIn>
            )
        case 'hop':
            return (
                <PopIn x={0} y={0} begin={0.2}>
                    <Bob dy={18} dur={0.5} begin={0.7} bounce>
                        {children}
                    </Bob>
                </PopIn>
            )
        case 'peck':
            return (
                <PopIn x={0} y={0} begin={0.2}>
                    <g>
                        <animateTransform attributeName="transform" type="rotate" values="0 0 0;-18 0 0;0 0 0" dur="0.5s" begin="1s;2.5s;4s" />
                        {children}
                    </g>
                </PopIn>
            )
        case 'float':
            return (
                <PopIn x={0} y={0} begin={0.2}>
                    <Bob dy={5} dur={1.4}>
                        {children}
                    </Bob>
                </PopIn>
            )
        default:
            return (
                <PopIn x={0} y={0} begin={0.2}>
                    {children}
                </PopIn>
            )
    }
}

function FarmScene({ animal }: { animal: FarmAnimal }) {
    const { scale, entrance } = SCENES[animal]
    const Animal = ANIMALS[animal]
    const height = FARM_BOX[animal][1] * scale
    const tip: [number, number] = [ANIMAL_X - 30, GROUND - height + 10]
    return (
        <Scene>
            <FarmYard />
            {animal === 'duck' && <ellipse cx={ANIMAL_X + 10} cy={GROUND - 4} rx={140} ry={30} fill="#7CC7F2" />}
            {animal === 'pig' && <ellipse cx={ANIMAL_X + 20} cy={GROUND - 2} rx={130} ry={22} fill="#A1887F" />}
            <g transform={`translate(${ANIMAL_X} ${GROUND}) scale(${scale})`}>
                <Mover entrance={entrance}>
                    <Animal animate />
                </Mover>
            </g>
            <g transform={`translate(170 ${GROUND}) scale(0.9)`}>
                <Bear mouth="open" armR={70} />
                <StrawHat />
            </g>
            <PopBubble x={Math.min(640, tip[0] + 120)} y={Math.max(70, tip[1] - 60)} text={FARM_INFO[animal].call} tip={tip} size={32} begin={FARM_SLOTS[1]} />
        </Scene>
    )
}

export const CowScene = () => <FarmScene animal="cow" />
export const PigScene = () => <FarmScene animal="pig" />
export const SheepScene = () => <FarmScene animal="sheep" />
export const HorseScene = () => <FarmScene animal="horse" />
export const ChickenScene = () => <FarmScene animal="chicken" />
export const DuckScene = () => <FarmScene animal="duck" />
export const GoatScene = () => <FarmScene animal="goat" />
export const DogScene = () => <FarmScene animal="dog" />

/** 全部动物的全景图，位置见 FARM_LAYOUT；鸭子在池塘里，小猪在泥坑里 */
export function FarmPanorama() {
    return (
        <g>
            <FarmYard />
            <ellipse cx={660} cy={428} rx={90} ry={18} fill="#7CC7F2" />
            <ellipse cx={150} cy={432} rx={92} ry={14} fill="#A1887F" />
            {FARM_LAYOUT.map(({ who, x, y, scale }) => {
                const Animal = ANIMALS[who]
                return (
                    <g key={who} transform={`translate(${x} ${y}) scale(${scale})`}>
                        <Animal />
                    </g>
                )
            })}
        </g>
    )
}
