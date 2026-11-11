import React from 'react'
import Bear from './Bear'
import { Kitchen } from './houseRooms'
import { Hearts } from './marryMeScenes'
import { Apple, Bananas, COUNTER_TOP, Market, Puzzle, ShoppingBag, ShoppingList, Street, ToyCar, ToyStall, Upright } from './marketArt'
import { FRUIT_STALL, TOY_STALL, ToyCarColor } from './marketThings'
import { Bob, PopIn, Scene, SlideIn, Sparkle } from './sceneKit'
import { MamaBear, PopBubble } from './socialScenes'

/**
 * 故事 "Go to the Market" 的动画。
 * Unit 1 共 6 幕：在厨房里妈妈拿出购物清单和袋子，小熊看到一个大袋子；
 * 走到街上说 "Let's go to the market!"；到了市场，把清单上的苹果和香蕉装进大袋子。
 * Unit 4 共 5 幕：在玩具摊，小熊想要红色小汽车，妈妈递给他；又看到一盒拼图，妈妈也递给他。
 * 每幕的台词见 marketThings.ts 的 STORY 和 TOY_STORY。
 */

/**
 * 每幕第二句台词开始的时间（秒），与 tools/generate_market_audio.py 的 SLOTS 一致，
 * 动作按这个时间出现，跟音频对上。
 */
const T = { list: 1.9, bag: 1.2, bigBag: 0.8, go: 1.8, market: 1.5, shop: 1.7, toys: 2.2, redCar: 1.1, hereCar: 1.3, puzzle: 1.2, lovePuzzle: 1.3 }

const GROUND = 400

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

function At({ x, y = GROUND, s = 1, children }: { x: number; y?: number; s?: number; children: React.ReactNode }) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
}

function Question({ x, y, begin }: { x: number; y: number; begin: number }) {
    return (
        <PopIn x={x} y={y} begin={begin}>
            <text x={0} y={16} textAnchor="middle" fontSize={48} fontWeight="bold" fill="#9B6BD6" fontFamily="Nunito, Arial, sans-serif">
                ?
            </text>
        </PopIn>
    )
}

function Sparkles({ x, y, begin }: { x: number; y: number; begin: number }) {
    return (
        <g>
            <Sparkle x={x - 50} y={y - 30} begin={begin} color="#FFD84D" />
            <Sparkle x={x + 50} y={y} size={0.8} begin={begin + 0.4} color="#FFD84D" />
            <Sparkle x={x} y={y - 70} size={0.7} begin={begin + 0.8} color="#FFD84D" />
        </g>
    )
}

/** 拿在左手、举到身前的购物清单 */
const listInLeftHand = (angle: number) => (
    <Upright side="L" angle={angle}>
        <g transform="translate(-44 6) scale(0.8)">
            <ShoppingList />
        </g>
    </Upright>
)

/** 提在手里的袋子，提手挂在掌心 */
const bagInHand = (side: 'L' | 'R', angle: number, scale: number) => (
    <Upright side={side} angle={angle}>
        <g transform={`translate(0 ${150 * scale - 8}) scale(${scale})`}>
            <ShoppingBag />
        </g>
    </Upright>
)

/** list：小熊问这是什么，妈妈举起写好的购物清单 */
export function ListScene() {
    return (
        <Scene>
            <Kitchen />
            <At x={200} s={0.9}>
                <Before at={T.list}>
                    <Bear eyes="open" mouth="o" />
                </Before>
                <After at={T.list}>
                    <Bear eyes="happy" mouth="smile" />
                </After>
            </At>
            <Before at={T.list}>
                <Question x={250} y={150} begin={0.3} />
            </Before>
            <At x={540} s={0.85}>
                <MamaBear eyes="happy" mouth="smile" armL={95} holdL={listInLeftHand(95)} />
            </At>
            <Sparkles x={400} y={260} begin={T.list} />
        </Scene>
    )
}

/** bag：妈妈拿出一个袋子 */
export function BagScene() {
    return (
        <Scene>
            <Kitchen />
            <At x={200} s={0.9}>
                <Before at={T.bag}>
                    <Bear eyes="open" mouth="o" />
                </Before>
                <After at={T.bag}>
                    <Bear eyes="happy" mouth="smile" />
                </After>
            </At>
            <Before at={T.bag}>
                <Question x={250} y={150} begin={0.2} />
            </Before>
            <At x={540} s={0.85}>
                <MamaBear eyes="happy" mouth="smile" armL={80} holdL={bagInHand('L', 80, 0.6)} />
            </At>
            <Sparkles x={420} y={300} begin={T.bag} />
        </Scene>
    )
}

/** big bag：妈妈手里是个小袋子，小熊指着墙边一个大袋子 */
export function BigBagScene() {
    return (
        <Scene>
            <Kitchen />
            <At x={420} s={0.85}>
                <MamaBear eyes="happy" mouth="smile" armL={25} holdL={bagInHand('L', 25, 0.55)} />
            </At>
            <At x={680} y={GROUND + 6} s={1.55}>
                <Bob dy={8} dur={0.5} begin={T.bigBag} repeat={3}>
                    <ShoppingBag />
                </Bob>
            </At>
            <At x={180} s={0.9}>
                <Bear eyes="happy" mouth="open" armR={100} />
            </At>
            <PopBubble x={150} y={110} text="Look!" tip={[190, 175]} begin={0.1} />
            <Sparkles x={680} y={220} begin={T.bigBag} />
        </Scene>
    )
}

/** 走路时一颠一颠 */
function Walk({ children }: { children: React.ReactNode }) {
    return (
        <Bob dy={6} dur={0.4} repeat={5}>
            {children}
        </Bob>
    )
}

/** 拿着清单的妈妈和举着大袋子的小熊；walking 为真时一颠一颠地走。单词卡 go.svg 也用它 */
export function GoCast({ walking = false }: { walking?: boolean }) {
    const step = (child: React.ReactNode) => (walking ? <Walk>{child}</Walk> : child)
    return (
        <g>
            <At x={190} s={0.8}>
                {step(<MamaBear eyes="happy" mouth="smile" armL={60} holdL={listInLeftHand(60)} />)}
            </At>
            <At x={380} s={0.85}>
                {step(<Bear eyes="happy" mouth="open" armR={130} holdR={bagInHand('R', 130, 0.95)} />)}
            </At>
        </g>
    )
}

/** go：出了家门，小熊举着大袋子、妈妈拿着清单，朝市场走去 */
export function GoScene() {
    return (
        <Scene>
            <Street />
            <SlideIn dx={-420} begin={0} dur={2} linear>
                <GoCast walking />
            </SlideIn>
            <PopBubble x={150} y={90} text="OK!" tip={[180, 170]} begin={T.go} />
        </Scene>
    )
}

/** market：到了市场，妈妈说这是市场，小熊高兴地举起手 */
export function MarketScene() {
    return (
        <Scene>
            <Market />
            <At x={180} s={0.85}>
                <MamaBear eyes="happy" mouth="open" armR={100} />
            </At>
            <At x={420} s={0.85}>
                <Before at={T.market}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={T.market}>
                    <Bear eyes="happy" mouth="big" armL={150} armR={150} armLMotion={{ values: [150, 125, 150], dur: 0.5 }} />
                </After>
            </At>
            <PopBubble x={540} y={150} text="Wow!" tip={[455, 215]} begin={T.market} />
        </Scene>
    )
}

/** 东西从 from 沿弧线飞到 to，飞到后消失 */
function Fly({ from, to, begin, dur, children }: { from: [number, number]; to: [number, number]; begin: number; dur: number; children: React.ReactNode }) {
    const mid = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 90]
    return (
        <g transform={`translate(${from[0]} ${from[1]})`}>
            <animateTransform
                attributeName="transform"
                type="translate"
                values={`${from[0]} ${from[1]};${mid[0]} ${mid[1]};${to[0]} ${to[1]}`}
                begin={`${begin}s`}
                dur={`${dur}s`}
                fill="freeze"
            />
            <set attributeName="opacity" to="0" begin={`${begin + dur}s`} fill="freeze" />
            {children}
        </g>
    )
}

/** shop：妈妈念清单上的苹果和香蕉，水果飞进小熊的大袋子，清单上一项项打勾 */
export function ShopScene() {
    const bag = { x: 470, s: 1.25 }
    const mouth: [number, number] = [bag.x, GROUND + 4 - 100 * bag.s]
    const crate = (i: number): [number, number] => [FRUIT_STALL.x + FRUIT_STALL.width * (i ? 0.72 : 0.28), 232]
    return (
        <Scene>
            <Market />
            <At x={150} s={0.85}>
                <MamaBear eyes="happy" mouth="open" armR={95} holdR={
                    <Upright side="R" angle={95}>
                        <g transform="translate(44 6) scale(0.8)">
                            <ShoppingList checkAt={[0.9, 1.5]} />
                        </g>
                    </Upright>
                } />
            </At>
            <At x={bag.x} y={GROUND + 4} s={bag.s}>
                <Before at={1.5}>
                    <ShoppingBag />
                </Before>
                <After at={1.5}>
                    <ShoppingBag full />
                </After>
            </At>
            <Fly from={crate(1)} to={mouth} begin={0.3} dur={0.6}>
                <Apple />
            </Fly>
            <Fly from={crate(0)} to={mouth} begin={0.9} dur={0.6}>
                <Bananas />
            </Fly>
            <At x={600} s={0.85}>
                <Before at={T.shop}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={T.shop}>
                    <Bear eyes="happy" mouth="big" armL={150} armR={150} />
                </After>
            </At>
            <Sparkles x={bag.x} y={250} begin={T.shop} />
        </Scene>
    )
}

// ===== Unit 4：玩具摊 =====

/** 拿在手里、保持正立的玩具小汽车，车身中心在掌心 */
export function CarInHand({ side, angle, color = 'red', scale = 1 }: { side: 'L' | 'R'; angle: number; color?: ToyCarColor; scale?: number }) {
    return (
        <Upright side={side} angle={angle}>
            <g transform={`translate(0 ${30 * scale}) scale(${scale})`}>
                <ToyCar color={color} />
            </g>
        </Upright>
    )
}

/** 拿在手里、保持正立的拼图，拼图中心在掌心 */
export function PuzzleInHand({ side, angle }: { side: 'L' | 'R'; angle: number }) {
    return (
        <Upright side={side} angle={angle}>
            <g transform="scale(0.75)">
                <Puzzle />
            </g>
        </Upright>
    )
}

/** 双手把拼图抱在胸前的小熊，熊掌盖在拼图两边；坐标同小熊 */
export function HuggingBear({ mouth = 'big' }: { mouth?: 'smile' | 'big' }) {
    return (
        <g>
            <Bear eyes="happy" mouth={mouth} armL={-25} armR={-25} />
            <g transform="translate(0 -84) scale(0.8)">
                <Puzzle />
            </g>
            {[-46, 46].map((x) => (
                <circle key={x} cx={x} cy={-76} r={17} fill="#6B3F20" stroke="#55311A" strokeWidth={3} />
            ))}
        </g>
    )
}

/** 柜台上的红色小汽车，从 begin 起跳几下 */
function BouncingRedCar({ begin }: { begin: number }) {
    return (
        <At x={TOY_STALL.cars.red} y={COUNTER_TOP}>
            <Bob dy={12} dur={0.5} begin={begin} repeat={3}>
                <ToyCar color="red" />
            </Bob>
        </At>
    )
}

/** toys：玩具摊上摆着小汽车，小熊指着说 "Look! A car!"，妈妈说 "This is a car." */
export function ToysScene() {
    return (
        <Scene>
            <ToyStall cars={['blue', 'yellow']} />
            <BouncingRedCar begin={T.toys} />
            <At x={110} s={0.85}>
                <MamaBear eyes="happy" mouth="smile" />
            </At>
            <At x={250} s={0.9}>
                <Before at={T.toys}>
                    <Bear eyes="open" mouth="open" armR={100} />
                </Before>
                <After at={T.toys}>
                    <Bear eyes="happy" mouth="smile" armR={100} />
                </After>
            </At>
            <Sparkles x={TOY_STALL.cars.red} y={250} begin={T.toys} />
        </Scene>
    )
}

/** red car：妈妈问要哪一辆，小熊指着红色小汽车说 "I want a red car!" */
export function RedCarScene() {
    return (
        <Scene>
            <ToyStall cars={['blue', 'yellow']} />
            <BouncingRedCar begin={T.redCar} />
            <At x={110} s={0.85}>
                <MamaBear eyes="open" mouth="open" />
            </At>
            <Before at={T.redCar}>
                <Question x={160} y={110} begin={0.2} />
            </Before>
            <At x={250} s={0.9}>
                <Before at={T.redCar}>
                    <Bear eyes="open" mouth="smile" />
                </Before>
                <After at={T.redCar}>
                    <Bear eyes="happy" mouth="big" armR={100} />
                </After>
            </At>
            <Sparkles x={TOY_STALL.cars.red} y={250} begin={T.redCar} />
        </Scene>
    )
}

/** here car：妈妈把红色小汽车递给小熊说 "Here you are!"，小熊举起小汽车说谢谢 */
export function HereCarScene() {
    return (
        <Scene>
            <ToyStall cars={['blue', 'yellow']} />
            <At x={150} s={0.85}>
                <Before at={T.hereCar}>
                    <MamaBear eyes="happy" mouth="open" armR={80} holdR={<CarInHand side="R" angle={80} />} />
                </Before>
                <After at={T.hereCar}>
                    <MamaBear eyes="happy" mouth="smile" armR={20} />
                </After>
            </At>
            <At x={330} s={0.9}>
                <Before at={T.hereCar}>
                    <Bear eyes="open" mouth="smile" armL={45} />
                </Before>
                <After at={T.hereCar}>
                    <Bear eyes="happy" mouth="big" armL={110} holdL={<CarInHand side="L" angle={110} />} />
                </After>
            </At>
            <Sparkles x={230} y={170} begin={T.hereCar} />
        </Scene>
    )
}

/** puzzle：小熊拿着小汽车，指着拼图问 "What's this?"，妈妈说 "This is a puzzle." */
export function PuzzleScene() {
    return (
        <Scene>
            <ToyStall cars={['blue', 'yellow']} puzzle={false} />
            <At x={TOY_STALL.puzzle} y={COUNTER_TOP - 50}>
                <Bob dy={12} dur={0.5} begin={T.puzzle} repeat={3}>
                    <g transform="scale(0.8)">
                        <Puzzle />
                    </g>
                </Bob>
            </At>
            <At x={110} s={0.85}>
                <Before at={T.puzzle}>
                    <MamaBear eyes="happy" mouth="smile" />
                </Before>
                <After at={T.puzzle}>
                    <MamaBear eyes="happy" mouth="open" />
                </After>
            </At>
            <At x={260} s={0.9}>
                <Before at={T.puzzle}>
                    <Bear eyes="open" mouth="o" armL={-15} holdL={<CarInHand side="L" angle={-15} />} armR={100} />
                </Before>
                <After at={T.puzzle}>
                    <Bear eyes="happy" mouth="smile" armL={-15} holdL={<CarInHand side="L" angle={-15} />} armR={100} />
                </After>
            </At>
            <Before at={T.puzzle}>
                <Question x={320} y={150} begin={0.2} />
            </Before>
            <Sparkles x={TOY_STALL.puzzle} y={170} begin={T.puzzle} />
        </Scene>
    )
}

/** love puzzle：妈妈把拼图递给小熊说 "Here you are!"，小熊抱着拼图说 "I love this puzzle!"，冒出爱心 */
export function LovePuzzleScene() {
    return (
        <Scene>
            <ToyStall cars={['blue', 'yellow']} puzzle={false} />
            <At x={150} s={0.85}>
                <Before at={T.lovePuzzle}>
                    <MamaBear eyes="happy" mouth="open" armR={80} holdR={<PuzzleInHand side="R" angle={80} />} />
                </Before>
                <After at={T.lovePuzzle}>
                    <MamaBear eyes="happy" mouth="smile" armR={20} />
                </After>
            </At>
            <At x={450} y={GROUND + 4}>
                <ToyCar color="red" />
            </At>
            <At x={350} s={0.9}>
                <Before at={T.lovePuzzle}>
                    <Bear eyes="open" mouth="smile" armL={35} />
                </Before>
                <After at={T.lovePuzzle}>
                    <HuggingBear />
                </After>
            </At>
            <Hearts x={420} y={190} begin={T.lovePuzzle} />
        </Scene>
    )
}
