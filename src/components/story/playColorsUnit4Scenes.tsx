import type { ReactNode } from 'react'
import unit4 from '@/data/playColorsUnit4.json'
import Bear from './Bear'
import { BlueSky, Dress, Grass, Star } from './playColorsUnit4Art'
import { Bob, PopIn, Scene, Sparkle } from './sceneKit'

const [grass, dress, star] = unit4.scenes

function PicnicScene({ children }: { children: ReactNode }) {
    return (
        <Scene>
            <BlueSky />
            <path d="M0 259Q163 155 360 260Q563 161 800 236V450H0Z" fill="#ABE299" />
            <path d="M0 317Q234 239 494 321Q658 278 800 310V450H0Z" fill="#83CD70" />
            <path d="M96 371H363L418 423H51Z" fill="#FFEBAB" stroke="#E6BD61" strokeWidth={4} strokeLinejoin="round" />
            <path d="M151 372L121 422M211 372L198 422M270 372L275 422M330 372L352 422M81 388H380M64 405H400" stroke="#F0CB78" strokeWidth={3} />
            <g transform="translate(245 393) scale(1.04)">
                <Bear eyes="happy" mouth="big" armR={75} />
            </g>
            {children}
        </Scene>
    )
}

export function GrassScene() {
    return (
        <PicnicScene>
            <g transform="translate(556 313) scale(1.27)">
                <Bob dy={10} dur={0.55} begin={grass.answerAt} repeat={1}>
                    <Grass />
                </Bob>
            </g>
            <Sparkle x={590} y={274} begin={grass.answerAt} color="#FFF0AA" />
        </PicnicScene>
    )
}

export function DressScene() {
    return (
        <PicnicScene>
            <path d="M482 396H612M547 396V121Q547 105 562 105" stroke="#93623D" strokeWidth={9} strokeLinecap="round" fill="none" />
            <path d="M546 151V138Q546 128 554 126" stroke="#93623D" strokeWidth={5} strokeLinecap="round" fill="none" />
            <g transform="translate(547 240) scale(1.37)">
                <Dress color="pink" />
            </g>
            <Sparkle x={643} y={210} begin={dress.answerAt} color="#FFFFFF" />
            <Sparkle x={461} y={300} begin={dress.answerAt + 0.35} size={0.7} color="#FFFADE" />
        </PicnicScene>
    )
}

export function StarScene() {
    return (
        <PicnicScene>
            <g transform="rotate(-8 549 252)">
                <rect x={416} y={132} width={266} height={240} rx={21} fill="#FFF5CD" stroke="#E6BD61" strokeWidth={5} />
                <rect x={432} y={148} width={234} height={208} rx={14} fill="none" stroke="#E6BD61" strokeWidth={2} strokeDasharray="5 8" />
                <PopIn x={549} y={250} begin={star.answerAt - 0.45}>
                    <Star color="purple" />
                </PopIn>
            </g>
            <Sparkle x={675} y={151} begin={star.answerAt} color="#FFFFFF" />
        </PicnicScene>
    )
}
