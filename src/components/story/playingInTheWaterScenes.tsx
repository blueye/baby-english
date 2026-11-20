import React from 'react'
import unit3 from '@/data/waterUnit3.json'
import Bear from './Bear'
import { Bob, Living, PopIn, Scene, SlideIn, Sparkle } from './sceneKit'
import { MamaBear, PopBubble } from './socialScenes'
import { FishBowlStand, FishThought, InPool, MuddyDog, PoolSide, RainCloud, RainUmbrella, Splashes, SwimmingBear, SwimRing } from './waterArt'

/**
 * 故事 "Playing in the Water" 的动画，Unit 1 共 4 幕：
 * 小熊在家看鱼缸里的小鱼游来游去；妈妈带他到游泳池；小熊套着游泳圈下水划起来；
 * 小熊一边游一边想着小鱼，说自己也会游泳。每幕的台词见 waterThings.ts 的 STORY。
 */

/**
 * 每幕第二句台词开始的时间（秒），与 tools/generate_water_audio.py 的 SLOTS 一致，
 * 动作按这个时间出现，跟音频对上。
 */
const T = { fish: 3.0, pool: 1.9, swim: 1.3, too: 1.6 }

const GROUND = 400
/** 小熊在水里时水面的高度 */
const WATERLINE = 372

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

/** 腰上套着游泳圈的小熊，坐标同小熊 */
export function RingBear(props: React.ComponentProps<typeof Bear>) {
    return (
        <g>
            <g transform="translate(0 -62)">
                <SwimRing half="back" />
            </g>
            <Bear {...props} />
            <g transform="translate(0 -62)">
                <SwimRing half="front" />
            </g>
        </g>
    )
}

/** fish：在家里，小熊指着鱼缸说 "Look, Mama! A fish!"，妈妈说 "Fish can swim." */
export function FishScene() {
    return (
        <Scene>
            <Living />
            <At x={430}>
                <FishBowlStand />
            </At>
            <At x={180} s={0.9}>
                <Before at={T.fish}>
                    <Bear eyes="open" mouth="open" armR={95} />
                </Before>
                <After at={T.fish}>
                    <Bear eyes="happy" mouth="smile" armR={95} />
                </After>
            </At>
            <PopBubble x={290} y={120} text="Look!" tip={[215, 180]} begin={0.1} />
            <At x={650} s={0.85}>
                <Before at={T.fish}>
                    <MamaBear eyes="happy" mouth="smile" />
                </Before>
                <After at={T.fish}>
                    <MamaBear eyes="happy" mouth="open" armL={60} />
                </After>
            </At>
            <Sparkles x={430} y={170} begin={T.fish} />
        </Scene>
    )
}

/** pool：到了游泳池，套着游泳圈的小熊指着池水问这是什么，妈妈说 "It is a pool." */
export function PoolScene() {
    return (
        <Scene>
            <PoolSide />
            <At x={95} s={0.8}>
                <Before at={T.pool}>
                    <MamaBear eyes="happy" mouth="smile" />
                </Before>
                <After at={T.pool}>
                    <MamaBear eyes="happy" mouth="open" armR={100} />
                </After>
            </At>
            <At x={225} s={0.85}>
                <Before at={T.pool}>
                    <RingBear eyes="open" mouth="o" armR={100} />
                </Before>
                <After at={T.pool}>
                    <RingBear eyes="happy" mouth="big" armL={150} armR={150} armLMotion={{ values: [150, 125, 150], dur: 0.5 }} />
                </After>
            </At>
            <Before at={T.pool}>
                <Question x={290} y={150} begin={0.3} />
            </Before>
            <Sparkles x={560} y={360} begin={T.pool} />
        </Scene>
    )
}

/** swim：小熊在水里划水溅起水花，说 "I can swim!"；池对面的妈妈拍手说 "Wow! Good job!" */
export function SwimScene() {
    return (
        <Scene>
            <InPool />
            <At x={640} y={282} s={0.55}>
                <Before at={T.swim}>
                    <MamaBear eyes="open" mouth="smile" />
                </Before>
                <After at={T.swim}>
                    <MamaBear eyes="happy" mouth="open" armL={150} armR={150} armLMotion={{ values: [150, 120, 150], dur: 0.5 }} armRMotion={{ values: [150, 120, 150], dur: 0.5 }} />
                </After>
            </At>
            <At x={330} y={WATERLINE} s={0.9}>
                <SwimmingBear />
                <Splashes begin={0.1} every={1.2} />
            </At>
            <PopBubble x={560} y={110} text="Good job!" tip={[618, 170]} begin={T.swim + 0.5} />
            <Sparkles x={330} y={230} begin={T.swim} />
        </Scene>
    )
}

/** too：小熊游过泳池，想着鱼缸里的小鱼说 "Fish can swim."，再说 "I can swim, too!" */
export function TooScene() {
    return (
        <Scene>
            <InPool />
            <SlideIn dx={-280} begin={0} dur={3} linear>
                <At x={460} y={WATERLINE} s={0.9}>
                    <SwimmingBear />
                    <Splashes begin={0.3} every={1.2} />
                </At>
                <PopIn x={620} y={150} begin={0.2}>
                    <FishThought tip={[-110, 90]} />
                </PopIn>
            </SlideIn>
            <Sparkles x={460} y={240} begin={T.too} />
        </Scene>
    )
}

function RainyYard() {
    return (
        <g>
            <rect width={800} height={450} fill="#D6E9F4" />
            <path d="M0 260 Q180 160 350 260 Q620 163 800 247 V450 H0 Z" fill="#A5CAB3" />
            <path d="M0 295 Q240 246 466 305 Q667 340 800 267 V450 H0 Z" fill="#BAD9AA" />
            <path d="M0 407 Q141 337 395 367 Q651 396 800 333 V450 H0 Z" fill="#DCE7C5" />
            <ellipse cx={193} cy={419} rx={95} ry={13} fill="#8EC8E3" />
            <ellipse cx={660} cy={374} rx={96} ry={14} fill="#8EC8E3" />
            <path d="M123 419 Q158 413 209 417 M608 373 Q648 367 695 372" fill="none" stroke="#D5F2FB" strokeWidth={3} strokeLinecap="round" />
            <At x={392} y={83} s={1.26}>
                <RainCloud animate />
            </At>
            <At x={693} y={105} s={0.82}>
                <RainCloud animate />
            </At>
        </g>
    )
}

export function RainyScene() {
    const answerAt = unit3.scenes.rainy.answerAt
    return (
        <Scene>
            <RainyYard />
            <At x={331} s={0.82}>
                <Before at={answerAt}>
                    <Bear eyes="open" mouth="o" armR={80} />
                </Before>
                <After at={answerAt}>
                    <Bear eyes="happy" mouth="smile" />
                </After>
            </At>
            <At x={542} s={0.9}>
                <MamaBear eyes="open" mouth="smile" armR={55} />
            </At>
            <ellipse cx={661} cy={374} rx={21} ry={5} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0}>
                <animate attributeName="rx" values="12;56" begin={`${answerAt}s`} dur="0.9s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.9;0" begin={`${answerAt}s`} dur="0.9s" repeatCount="indefinite" />
            </ellipse>
        </Scene>
    )
}

export function UmbrellaScene() {
    const answerAt = unit3.scenes.umbrella.answerAt
    return (
        <Scene>
            <RainyYard />
            <At x={530} y={188} s={1.38}>
                <RainUmbrella />
            </At>
            <At x={313} s={0.83}>
                <MamaBear eyes="happy" mouth="smile" armR={75} />
            </At>
            <At x={477} s={0.84}>
                <Bear eyes="open" mouth="smile" pawR={[63, -100]} />
            </At>
            <Sparkle x={645} y={145} begin={answerAt} color="#FFF4A4" />
            <Sparkle x={462} y={107} size={0.65} begin={answerAt + 0.2} color="#FFF4A4" />
        </Scene>
    )
}

export function DirtyScene() {
    const answerAt = unit3.scenes.dirty.answerAt
    return (
        <Scene>
            <RainyYard />
            <ellipse cx={630} cy={407} rx={100} ry={16} fill="#A87450" />
            <path d="M565 408 Q602 399 635 408 M651 412 Q683 409 700 405" fill="none" stroke="#CCA480" strokeWidth={3} strokeLinecap="round" />
            <At x={279} s={0.78}>
                <MamaBear eyes="open" mouth="smile" />
            </At>
            <At x={421} s={0.78}>
                <Bear eyes="happy" mouth="open" armR={85} />
            </At>
            <SlideIn dx={155} begin={0.1} dur={0.8}>
                <At x={620} y={403} s={1.46}>
                    <Bob dy={18} begin={answerAt - 0.55} dur={0.55} repeat={1} bounce>
                        <MuddyDog animate />
                    </Bob>
                </At>
            </SlideIn>
        </Scene>
    )
}
