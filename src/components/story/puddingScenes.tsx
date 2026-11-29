import React from 'react'
import pudding from '@/data/pudding.json'
import Bear from './Bear'
import { After, At, Before } from './cueKit'
import { Food, Heart, Yuck } from './puddingArt'
import { Bob, PopIn, RoomWalls, Scene, Shake, Sparkle, Window } from './sceneKit'
import { MamaBear, Table } from './socialScenes'

/**
 * 儿歌 Do You Like Pickle Pudding? 的故事动画：熊妈妈端上一样食物问小熊喜不喜欢。
 * 单样食物小熊都喜欢，举手蹦跳；拼在一起的古怪组合小熊皱眉摇头，说 "Yucky!"。
 * 每对食物三幕（两样各一幕，再一幕组合），共 12 幕，id 为 pudding-{食物}，空格换成 -。
 */

const COMBOS = new Set(pudding.pairs.map(({ combo }) => combo))

function FoodScene({ food }: { food: string }) {
    const likes = !COMBOS.has(food)
    const at = likes ? pudding.answerAt.food : pudding.answerAt.combo
    return (
        <Scene>
            <RoomWalls />
            <Window />
            <At x={420} s={1.3}>
                <Table />
            </At>
            <PopIn x={420} y={257} begin={0.3}>
                <g transform="scale(0.95)">
                    <Food name={food} />
                </g>
            </PopIn>
            <At x={650} s={0.9}>
                <MamaBear eyes="happy" mouth="open" armR={70} />
            </At>
            <At x={190} s={0.9}>
                <Before at={at}>
                    <Bear eyes="open" mouth="o" />
                </Before>
                <After at={at}>
                    {likes ? (
                        <Bob dy={30} dur={0.5} begin={at} repeat={3} bounce>
                            <Bear eyes="happy" mouth="big" armL={150} armR={150} />
                        </Bob>
                    ) : (
                        <Shake dx={6} dur={0.25} begin={at} repeat={6}>
                            <Bear eyes="squeeze" mouth="cry" armL={40} armR={40} />
                        </Shake>
                    )}
                </After>
            </At>
            <After at={at}>
                <g transform="translate(270 140)">{likes ? <Heart size={1.4} /> : <Yuck />}</g>
            </After>
            {likes && <Sparkle x={480} y={130} begin={at} color="#FFE27A" />}
        </Scene>
    )
}

const slug = (name: string) => name.replace(/ /g, '-')

export const PUDDING_SCENES: Record<string, React.FC> = Object.fromEntries(
    pudding.pairs
        .flatMap(({ foods, combo }) => [...foods, combo])
        .map((food) => [`pudding-${slug(food)}`, () => <FoodScene food={food} />]),
)
