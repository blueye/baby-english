import type { BookArt } from './bookKit'
import { FONT, Gutter } from './bookKit'

const PAPER = '#FBF3E1'
const INK = '#463239'
const SKIN = '#E7A05B'
const BLUSH = '#D67D60'
const SHIRT = '#728052'
const SEAM = '#4C5D42'
const BLUE = '#6596A5'

interface Placement {
    x: number
    y: number
    scale?: number
    turn?: number
    flip?: boolean
}

function place({ x, y, scale = 1, turn = 0, flip = false }: Placement) {
    return `translate(${x} ${y}) rotate(${turn}) scale(${flip ? -scale : scale} ${scale})`
}

function Paper({ right = PAPER }: { right?: string }) {
    return (
        <>
            <rect width="400" height="450" fill={PAPER} />
            <rect x="400" width="400" height="450" fill={right} />
            <path d="M0 439Q162 435 400 441Q610 437 800 438v12H0Z" fill="#D9AF74" opacity=".13" />
        </>
    )
}

function Petal({ x, y, scale, turn, fill = '#C58B78' }: Placement & { fill?: string }) {
    return (
        <g transform={place({ x, y, scale, turn })} fill="none" stroke={fill} strokeWidth="1.5">
            <path d="M0 0q-15 0-11-8q6-7 11 8q-2-16 6-15q10 3-6 15q17-8 18 1q-1 8-18-1q8 13 0 15q-8 0 0-15Z" />
            <circle r="1.8" fill={fill} />
        </g>
    )
}

function Lollipop({ x, y, scale, turn }: Placement) {
    return (
        <g transform={place({ x, y, scale, turn })}>
            <path d="M0 11v36" stroke="#805550" strokeWidth="3.7" strokeLinecap="round" />
            <path d="M-9 14q-12-5-9-18q3-14 17-14q15 0 19 13q4 13-8 19q-10 5-19 0Z" fill="#D689A0" stroke="#9F4D68" strokeWidth="1.7" />
            <path d="M13-3q-1-10-12-10q-12 0-13 11q-1 10 9 12q12 2 12-8q0-8-7-8q-7 0-7 5q0 6 6 5q3-1 2-4" fill="none" stroke="#8F3B61" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M-13-7q2-5 9-6" stroke="#FFE5CB" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
    )
}

function Cheek({ x, y, scale = 1 }: Placement) {
    return (
        <g transform={place({ x, y, scale })}>
            <path d="M-17-3q0-8 15-11q15-2 20 8q5 12-11 17q-19 5-24-6Z" fill={BLUSH} />
            <path d="M-12-2h.2m7-5h.2m4 6h.2m7-7h.2m7 6h.2m-9 7h.2m-11-1h.2" fill="none" stroke="#AC604D" strokeWidth="1.8" strokeLinecap="round" />
        </g>
    )
}

function MomoHead({ happy }: { happy: boolean }) {
    return (
        <>
            <ellipse cx="-75" cy="-37" rx="13" ry="10" fill={SKIN} />
            <ellipse cx="75" cy="-39" rx="13" ry="10" fill={SKIN} />
            <path d="M-75-54Q-81-85-65-105Q-43-123-6-121Q44-126 66-108Q81-91 76-47Q77-19 66-7Q29 5-14 4Q-51 5-74-6Z" fill={SKIN} />
            <path d="M-77-40q-6-4-5 3q0 3 4 4m156-10q6-3 5 3q0 3-4 4" fill="none" stroke="#AD6C56" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M-72-88q40 22 103-25M-79-100q38 19 95-18M-62-108q25 13 62-12M-44-116q17 8 33-4" fill="none" stroke="#654737" strokeWidth="4.1" strokeLinecap="round" />
            <path d="M-63-82q30 11 62-2q25-7 46-24m-116 1q13 6 23 6" stroke="#97613F" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <path d={happy ? 'M-46-58l11-2m66-2 11-4' : 'M-48-50q7-1 13-6m65-1q8 3 13 2'} stroke={INK} strokeWidth="2.3" fill="none" strokeLinecap="round" />
            <path d="M-39-44h.4m77-2h.4" stroke={INK} strokeWidth="4.7" strokeLinecap="round" />
            <Cheek x={-47} y={-25} />
            <Cheek x={47} y={-26} />
            <path d="M-3-35q-2 6 4 5" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
            {happy
                ? <path d="M-22-25q18 26 46-2" stroke={INK} fill="none" strokeWidth="2.6" strokeLinecap="round" />
                : <ellipse cx="1" cy="-17" rx="5" ry="6" fill="#AA5755" stroke={INK} strokeWidth="1.7" />}
        </>
    )
}

function Hand({ x, y, scale, turn, flip }: Placement) {
    return (
        <path transform={place({ x, y, scale, turn, flip })} d="M-9 2q-4-4-4-12q1-3 4 1l3 3q-1-9 2-10q3-1 4 8q0-11 3-10q4 0 2 11q4-8 7-6q2 2-2 9q6-5 7-2q-1 7-8 12q-8 5-18-2Z" fill={SKIN} stroke="#BC7850" strokeWidth="1.4" strokeLinejoin="round" />
    )
}

type MomoPose = 'stand' | 'think' | 'wave' | 'search' | 'found'

function Momo({ x, y, scale, turn, flip, mood = 'stand' }: Placement & { mood?: MomoPose }) {
    const handAtChin = mood === 'think' || mood === 'search' || mood === 'wave'
    const handUp = mood === 'wave' || mood === 'found'
    const leftSleeve = handAtChin ? 'M-59 14Q-49 60-30 59Q-18 57-4 2' : 'M-58 16Q-80 45-65 84'
    const rightSleeve = handUp ? 'M57 16Q82 30 91-29' : 'M58 16Q88 53 62 78'
    return (
        <g transform={place({ x, y, scale, turn, flip })}>
            <path d="M-47 88h26l-2 44h-27Zm66 0h27l4 44H23Z" fill="#454754" />
            <path d="M-50 119h26l-2 20q-1 10-16 8q-19-4-18-12q0-4 10-5Zm73 0h26l6 15q9 0 10 5q-2 8-19 9q-16-1-20-10Z" fill={SKIN} />
            <path d="M-61 4Q0-6 62 4L67 116Q13 125-67 115Z" fill={SHIRT} stroke={SEAM} strokeWidth="2.2" />
            <path d="M-60 13q62 7 121-1M-58 107q64 7 118 0" fill="none" stroke="#8A9468" strokeWidth="2" strokeLinecap="round" />
            <path d="M-59-3q61 11 118-2l2 12Q0 20-61 8Z" fill="#F0E8CA" stroke={SEAM} strokeWidth="2" />
            <path d="M-50 0v10m10-8v10m10-8v10m10-8v10m10-8v10M0 5v10m10-10v10m10-10v10m10-12v10m10-12v10m10-13v10" fill="none" stroke={SEAM} strokeWidth="1.35" />
            <path d="M-46 82l22 1-1 19-23-1Zm70 1 23-3 2 21-23 2Z" fill="#7B885A" stroke={SEAM} strokeWidth="1.5" />
            {mood !== 'found' && mood !== 'search' && <Lollipop x={40} y={36} scale={0.43} turn={194} />}
            <path d="M28 35q13 4 23-2l1 21q-12 5-24 0Z" fill="#87915F" stroke={SEAM} strokeWidth="1.5" />
            <path d="M31 40q7 5 17-1" fill="none" stroke={SEAM} strokeWidth="1.45" strokeDasharray="2.5 2" />
            <MomoHead happy={handUp} />
            <path d={leftSleeve} fill="none" stroke={SEAM} strokeWidth="22" strokeLinecap="round" />
            <path d={leftSleeve} fill="none" stroke={SHIRT} strokeWidth="18" strokeLinecap="round" />
            <path d={rightSleeve} fill="none" stroke={SEAM} strokeWidth="23" strokeLinecap="round" />
            <path d={rightSleeve} fill="none" stroke={SHIRT} strokeWidth="18" strokeLinecap="round" />
            {mood === 'found' && <Lollipop x={94} y={-79} scale={1.08} turn={3} />}
            <Hand x={handAtChin ? -5 : -65} y={handAtChin ? -3 : 88} scale={0.88} turn={handAtChin ? 12 : 168} />
            <Hand x={handUp ? 92 : 60} y={handUp ? -33 : 82} scale={0.91} turn={handUp ? 14 : 164} />
        </g>
    )
}

function Car({ x, y, scale, turn }: Placement) {
    return (
        <g transform={place({ x, y, scale, turn })} fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-51 11v-14q2-5 18-6q3-17 12-19h36q9 1 15 18l17 2q6 1 6 19Z" fill="#FAE7AC" stroke="#B48047" />
            <path d="M-21-23h13v11h-19Zm17 0h14q4 1 9 11H-4Z" stroke="#B48047" fill="#FFF4D9" />
            <circle cx="-30" cy="12" r="6" stroke="#57726C" fill="#B4BF99" />
            <circle cx="34" cy="12" r="6" stroke="#57726C" fill="#B4BF99" />
        </g>
    )
}

function Brick({ x, y, scale, turn, fill = '#DA9D73' }: Placement & { fill?: string }) {
    return (
        <g transform={place({ x, y, scale, turn })} fill="none" stroke={fill} strokeWidth="2.2" strokeLinejoin="round">
            <path d="M-24 2l30-8l18 9l-30 9Zm0 0v12l18 8v-10m0 10 30-9V3M-14-1v-6l8-2v6m4-1v-6l8-2v6m4 3v-6l8-2v7" />
        </g>
    )
}

function Bone({ x, y, scale, turn }: Placement) {
    return (
        <path transform={place({ x, y, scale, turn })} d="M-22-8q-9-7-12 0q-3 5 4 8q-6 4-2 9q5 5 11-2h39q7 7 12 2q4-4-2-9q7-4 3-9q-5-4-12 2Z" fill="#D59473" stroke="#B76D62" strokeWidth="1.4" />
    )
}

function Puppy({ x, y, scale, flip, floppy = true }: Placement & { floppy?: boolean }) {
    return (
        <g transform={place({ x, y, scale, flip })}>
            <ellipse cx="-3" cy="96" rx="91" ry="12" fill="#515845" opacity=".2" />
            <path d="M-57 77q-22 28-57 6" stroke="#7D5046" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M-49 0q-36 17-37 60q-2 31 32 40h77q13 0 17-11l-11-48Q13 4-6-11Z" fill="#B67154" />
            <path d="M-77 65q28-42 68-14q12 10 8 35q-6 17-41 12q-32-3-35-33" fill="#BE7A59" stroke="#975843" strokeWidth="2" />
            <path d="M14 12q11 22 14 47l11 26q14 0 12 10H24q-11-5-14-17L-1 40m33-31q9 25 15 46l15 30q15 1 16 11H51q-10-4-15-19L19 42" fill="#BF7A58" stroke="#975843" strokeWidth="2" strokeLinejoin="round" />
            <path d="M39-53q49-3 60 25q6 18-14 21q-20-2-48-22Z" fill="#74484C" />
            <path d="M-66-35q5-40 52-43q42-4 60 26q11 18 16 30q38 2 39 28q-8 32-52 31q-45-2-67-12q-53-6-48-60Z" fill="#C4825B" stroke="#9E5A47" strokeWidth="1.7" />
            <path d="M-37-52q16-8 26 10q18 24 0 39q-19 12-30-5q-10-20 4-44Z" fill="#654A50" />
            <ellipse cx="-21" cy="-27" rx="9" ry="9" fill="#FFF2CC" />
            <ellipse cx="30" cy="-31" rx="8" ry="8" fill="#FFF2CC" />
            <circle cx="-18" cy="-28" r="3.3" fill={INK} />
            <circle cx="33" cy="-31" r="3" fill={INK} />
            <path d="M85 0q18 0 17 10q-5 11-17 8q-12-8 0-18Z" fill="#543840" />
            <path d="M96 17q-19 11-38 8" stroke="#76494A" fill="none" strokeWidth="1.8" strokeLinecap="round" />
            {floppy && <path d="M-59-53q-15-13-32 4q-36 39-34 64q1 23 23 26q33-5 47-40q10-32-4-54Z" fill="#754B4D" stroke="#5C4045" strokeWidth="2" />}
        </g>
    )
}

function LittleCroc({ x, y, scale, flip }: Placement) {
    return (
        <g transform={place({ x, y, scale, flip })}>
            <path d="M-86 21q23-18 53-9q8-23 38-21q27 0 40 12q30-1 44 3q8 8-6 13h-50v8H-53Z" fill="#51846D" stroke="#315C50" strokeWidth="1.7" />
            <path d="M-38 23l-5 13m37-13-4 13m41-12 3 12" stroke="#3F7563" strokeWidth="6" strokeLinecap="round" />
            <path d="M35 19h45l-6 4-7-4-6 5-6-5-6 4-5-4-4 4Z" fill="#FFF2CD" />
            <circle cx="23" cy="0" r="4" fill="#F1CF76" />
            <circle cx="24" cy="0" r="1.8" fill={INK} />
            <path d="M-33 18l6-4m5-2 6-4m7 5 6-3m7 7 6-4m-12 9 6-1" stroke="#A6A768" fill="none" strokeWidth="2" strokeLinecap="round" />
        </g>
    )
}

function Duck({ x, y, scale, flip, wing = true }: Placement & { wing?: boolean }) {
    return (
        <g transform={place({ x, y, scale, flip })}>
            <path d="M-35 65l-4 34-13 10 28 3-6-14 7-30m38-2-2 30-12 14 28-2-8-11 7-33" fill="#CB7849" stroke="#B76A47" strokeWidth="1.15" />
            <path d="M-103-59q-1-37 28-42q34-3 42 24q6 19 2 46q-2 14 32 18q53-2 104-18q3 42-13 72q-20 32-82 39q-53 4-80-14q-37-26-31-64q11-30 7-53Z" fill="#EAB153" stroke="#CD914F" strokeWidth="1.7" />
            <path d="M-101-62q-23 2-31 20q18 1 34-7Z" fill="#CE7448" stroke="#AC5E46" strokeWidth="1.3" />
            <path d="M-96-50q-22 12-34 7q4 9 28 4Z" fill="#D9884C" />
            <circle cx="-78" cy="-76" r="3.3" fill={INK} />
            <ellipse cx="-71" cy="-58" rx="9" ry="6" fill="#DC8B55" />
            <path d="M-74-30q5 23 1 43m15 35q20 17 44 18" fill="none" stroke="#F7D383" strokeWidth="2.2" strokeLinecap="round" />
            {wing && <path d="M-53 20q44-36 119-21q13 8 2 16q28 1 23 16q-4 8-22 8q17 11 8 18q-10 12-56 7q-61-6-74-44Z" fill="#F5C775" stroke="#D59655" strokeWidth="2" />}
        </g>
    )
}

function BabyFace({ x, y, scale }: Placement) {
    return (
        <g transform={place({ x, y, scale })}>
            <ellipse cx="-67" cy="-31" rx="10" ry="9" fill={SKIN} />
            <ellipse cx="67" cy="-31" rx="10" ry="9" fill={SKIN} />
            <path d="M-67-48q-6-44 28-56q35-10 77 1q31 13 31 49v32Q63 4 6 7Q-53 8-65-16Z" fill={SKIN} />
            <path d="M-68-70q23 7 44-4q13-6 18-26q7 20 29 24q16 3 29-7m-116 1q20 2 33-6q10-6 11-18m-31 6-15-9m19 7-5-15m70 13q12 13 27 8m-15-8 6-11" fill="none" stroke="#6B4B3A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-32-47h.4m63 0h.4" stroke={INK} strokeWidth="4.7" strokeLinecap="round" />
            <Cheek x={-43} y={-30} scale={0.7} />
            <Cheek x={43} y={-30} scale={0.7} />
            <path d="M-3-38q-2 4 3 5m-22 7q22 23 43-1" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
    )
}

function BabyChair({ x, y, scale, bib = true }: Placement & { bib?: boolean }) {
    return (
        <g transform={place({ x, y, scale })}>
            <path d="M-73 107l-20 57m165-57 19 56m-171-19q72 31 160-1" stroke="#4C7885" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M-89 87l1-139q3-43 44-51q39-9 91 2q32 7 41 43l6 148Z" fill="#77A5A6" stroke="#5B8B8B" strokeWidth="2.3" />
            <path d="M-76-74l5 124m13-140 5 135m13-142 5 142m15-145 3 145m16-144 4 144m15-142 3 143m12-139 6 143m10-137 8 137m10-116 4 116" fill="none" stroke="#56888C" strokeWidth="2.1" opacity=".75" />
            <path d="M-49-10q52-18 94 0l17 96q-62 29-125 0Z" fill="#CE8184" stroke="#AF626D" strokeWidth="2" />
            <path d="M-56 8l-27 34m142-35 26 23" stroke="#C27881" strokeWidth="19" strokeLinecap="round" />
            <Hand x={-88} y={42} scale={0.65} turn={-92} />
            <Hand x={88} y={26} scale={0.65} turn={59} />
            <path d="M-42 93l-1 47q-1 11 13 10q12-4 12-13l6-43Zm57 4 9 43q3 10 19 8q9-2 8-10l-10-43Z" fill={SKIN} />
            <BabyFace x={0} y={0} />
            {bib && <path d="M-54 3q53 5 108-1q13 50-31 66q-38 11-67-11q-20-16-10-54Z" fill="#F3C875" stroke="#FFF2D3" strokeWidth="4" />}
            {bib && <Petal x={-16} y={32} scale={0.62} fill="#BD835C" />}
            {bib && <Petal x={22} y={42} scale={0.55} fill="#BD835C" />}
            <path d="M-91 68q80 8 183-2l-4 32q-86 22-174 0Z" fill="#AE5A68" stroke="#914D5D" strokeWidth="2" />
            <path d="M-86 84q76 14 171 0" stroke="#D88C91" strokeWidth="4" fill="none" />
        </g>
    )
}

function Cover() {
    return (
        <>
            <rect width="800" height="450" fill="#F2D273" />
            <path d="M19 35Q201 8 402 26Q628 13 772 36L782 174Q601 187 399 164Q237 182 24 158Z" fill="#F9E39E" />
            <path d="M0 324q126-50 252-26q169 36 287 6t261-28v174H0Z" fill="#E8B961" />
            <path d="M296 366Q453 317 610 341Q698 351 800 325v125H244Z" fill="#F7DB8B" />
            <text x="400" y="133" textAnchor="middle" fontFamily={FONT} fontSize="17" fontWeight="700" fill="#754C3E">
                Written by Janine Lee · Illustrated by Yu Hye Kyeong
            </text>
            <Momo x={209} y={331} scale={1.36} turn={-7} mood="think" />
            <BabyChair x={525} y={275} scale={0.68} />
            <LittleCroc x={392} y={378} scale={0.65} />
            <Puppy x={611} y={382} scale={0.53} />
            <Duck x={711} y={373} scale={0.55} />
            <Lollipop x={678} y={217} scale={1.16} turn={30} />
            <Brick x={412} y={284} scale={0.58} turn={12} fill="#A27957" />
            <Brick x={466} y={416} scale={0.6} turn={-25} fill="#A27957" />
            <Bone x={92} y={372} scale={0.55} turn={-31} />
            <Petal x={351} y={207} scale={0.86} turn={-10} fill="#B68653" />
            <Petal x={762} y={233} scale={0.64} turn={23} fill="#B68653" />
            <Petal x={72} y={224} scale={0.72} turn={18} fill="#B68653" />
        </>
    )
}

function Looking() {
    return (
        <>
            <Paper right="#F9F0D9" />
            <ellipse cx="161" cy="413" rx="106" ry="14" fill="#DEBC99" opacity=".24" />
            <Momo x={159} y={263} scale={1.01} mood="stand" />
            <Momo x={613} y={333} scale={1.8} turn={-5} mood="think" />
            <Car x={302} y={344} scale={0.9} turn={-5} />
            <path d="M272 410h74" stroke="#CF8980" strokeWidth="7" strokeLinecap="round" transform="rotate(-13 272 410)" />
            <path d="M266 410l6-4v8Z" fill="#A16756" transform="rotate(-13 272 410)" />
            <ellipse cx="331" cy="144" rx="23" ry="18" fill="#8FAD83" transform="rotate(25 331 144)" />
            <path d="M314 135q15 5 30-2m-31 12q12 5 34-2m-27 13q12 5 27-3" stroke="#64846A" fill="none" strokeWidth="2.1" strokeLinecap="round" />
            <ellipse cx="288" cy="241" rx="15" ry="11" fill={BLUE} transform="rotate(-31 288 241)" />
            <path d="M43 216q-13-6-14-21m29 11q-7-6-8-13m209-1q-2 10-11 16m25-12q-3 13-16 21" stroke="#A77663" strokeWidth="2.1" fill="none" strokeLinecap="round" />
            <path d="M439 205q-1-14 12-12q16 1 11 14q-3 5-10 7v7m0 10h.2" stroke="#B26869" strokeWidth="3.3" fill="none" strokeLinecap="round" />
            <Gutter />
        </>
    )
}

const earShape = 'M546 160q-27-15-46 1q-48 37-57 103q-5 31 19 47q21 15 51-4q47-38 49-119q-2-19-16-28Z'

function PuppySpread() {
    return (
        <>
            <Paper right="#A2B17B" />
            <path d="M400 296q119 58 400 3v151H400Z" fill="#8EA573" />
            <Momo x={171} y={-28} scale={1.4} turn={9} />
            <path d="M45 201q127-29 311 4q-12 31-3 76q-130 23-305 1q7-26-3-81Z" fill="#F5E5C6" />
            <path d="M55 286q99 16 218 4" stroke="#D7AF7D" strokeWidth="2" fill="none" strokeLinecap="round" />
            <Bone x={57} y={344} scale={0.67} turn={-18} />
            <Bone x={284} y={366} scale={0.96} turn={-33} />
            <Bone x={354} y={414} scale={0.6} turn={20} />
            <Puppy x={624} y={244} scale={1.23} floppy={false} />
            <path d="M529 161q13-14 35-10q11 1 14 9q-20-3-36 16Z" fill="#C4825B" />
            <path d="M538 168q-17-11-38 12q-27 29-33 70q-4 21 11 30q17 8 38-17q30-35 31-76Z" fill="#92594F" stroke="#744A4A" strokeWidth="2" />
            <path d="M532 181q-12-9-26 9q-20 25-24 56q-3 15 6 18q13 3 29-25q12-23 15-58Z" fill="#D79583" />
            <path d="M506 207q-12 18-16 34" fill="none" stroke="#AD6C65" strokeWidth="2.5" strokeLinecap="round" />
            <Bone x={730} y={364} scale={0.68} turn={15} />
            <Gutter />
        </>
    )
}

function PuppyEarFront() {
    return (
        <>
            <path d={earShape} fill="#784D52" stroke="#68454A" strokeWidth="2" />
            <path d="M533 173q-44 17-69 101q-5 17 4 26m60-100q-19 21-29 49" stroke="#AF7668" strokeWidth="3" strokeOpacity=".66" fill="none" strokeLinecap="round" />
        </>
    )
}

const mouthShape = 'M477 159Q539 151 620 156Q692 149 749 159L764 279Q769 345 728 365Q681 389 624 362Q567 389 523 366Q478 347 475 286Z'
const teeth = [[504, 199, 12, 17], [504, 236, 12, 16], [510, 278, 13, 16], [733, 200, -13, 17], [737, 237, -13, 16], [732, 279, -13, 16], [547, 344, 13, -14], [583, 354, 15, -14], [654, 354, 15, -14], [691, 343, 13, -15]]

function CrocodileSpread() {
    return (
        <>
            <Paper right="#79A5B3" />
            <path d="M401 343Q534 298 674 344Q747 371 800 346v104H400Z" fill="#6E96A9" />
            <path d="M425 405q35-11 66 0m203-12q41 12 86-2m-325-55q15-4 33 1" stroke="#B9CCD0" strokeWidth="3" fill="none" strokeLinecap="round" />
            <Momo x={130} y={302} scale={1.43} turn={19} mood="think" />
            <path d="M210 389q48-19 78-13" stroke="#AE8874" strokeWidth="2" strokeDasharray="4 5" fill="none" />
            <Car x={323} y={373} scale={0.7} turn={-7} />
            <path d="M477 296q-49-76-49-171q12-38 37-30q-2 57 32 130m231 11q40-80 41-145q21 7 25 30q2 99-36 164" fill="#527F6C" stroke="#426E62" strokeWidth="2" />
            <path d="M467 164l-27 19m28 43-22 15m326-77 23 19m-35 34 25 21" stroke="#AC8A65" strokeWidth="4" opacity=".7" />
            <path d="M477 160q-7-59 6-88q16-36 59-32q33 1 65 22q28-27 68-25q67 1 75 119l-20 40-210 3Z" fill="#57836B" stroke="#435F53" strokeWidth="3" strokeLinejoin="round" />
            <ellipse cx="545" cy="85" rx="34" ry="21" fill="#ECC779" />
            <ellipse cx="679" cy="82" rx="34" ry="21" fill="#ECC779" />
            <path d="M522 78q23-11 47 1m87-3q23-11 46 0" stroke="#B99058" strokeWidth="2" fill="none" strokeLinecap="round" />
            <ellipse cx="549" cy="86" rx="6" ry="8" fill={INK} />
            <ellipse cx="676" cy="85" rx="6" ry="8" fill={INK} />
            <path d={mouthShape} fill="#6D9478" stroke="#426C59" strokeWidth="2.7" />
            <path d="M491 169q29 20 115 18q67 1 133-23l14 111q3 65-33 81q-35 17-96-5q-50 22-95 5q-38-18-43-71Z" fill="#713D50" />
            <path d="M558 334q-7-33 16-62q18-20 49 0q34-22 51 2q23 25 17 61q-29 22-66 8q-29 13-67-9Z" fill="#D78A89" />
            <path d="M624 276q-6 22 0 47" fill="none" stroke="#AC6077" strokeWidth="3" strokeLinecap="round" />
            {teeth.map(([x, y, dx, dy]) => <path key={`${x}-${y}`} d={`M${x} ${y}l${dx} ${dy}l${-dx} 4Z`} fill="#FFF0D2" />)}
            <Gutter />
        </>
    )
}

function CrocodileJawFront() {
    return (
        <>
            <path d={mouthShape} fill="#548068" stroke="#426553" strokeWidth="2.7" />
            <path d="M492 170q73 13 129 4q67-10 113-4m-230 123q11 40 45 51m172-51q-14 36-37 45" stroke="#8BA078" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M537 313q14-16 28 0q1 10-14 11q-17 0-14-11Zm145 0q13-16 27 0q2 10-14 10q-16 1-13-10Z" fill="#3B6253" stroke="#A9A871" strokeWidth="2" />
            <path d="M526 208q9 10 18-3m13 30q11 11 18-2m8-26q9 11 16-3m20 32q12 11 24-3m9-25q11 11 18-3m21 33q12 12 19-1m-131 33q11 9 17-3m47 7q10 9 17-4m65-75q8 8 16-5" stroke="#AF9D65" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M485 218l-10-9 4 20Zm0 25-10-8 4 19Zm272-24 11-10-5 23Zm0 25 11-8-6 20Z" fill="#FFF2D5" />
        </>
    )
}

const wingShape = 'M536 247q38-42 111-50q78-10 99 14q14 16-5 31q28 1 29 18q-2 18-33 21q24 15 14 30q-12 21-72 18q-101-3-143-82Z'

function DuckSpread() {
    return (
        <>
            <Paper right="#8C4D6A" />
            <path d="M400 358q144-62 400-24v116H400Z" fill="#7D445F" />
            <Momo x={151} y={257} scale={1.13} turn={-11} mood="wave" />
            <path d="M61 397q105-21 171 6q-69 25-171 5Z" fill="#DBBA9A" opacity=".26" />
            <Brick x={302} y={192} scale={0.73} turn={17} fill="#7A9B91" />
            <Brick x={294} y={374} scale={0.78} turn={-19} fill="#C27875" />
            <Brick x={330} y={393} scale={0.6} turn={27} fill="#CB9E60" />
            <Duck x={609} y={233} scale={1.37} wing={false} />
            <path d="M554 246q55-35 146-29q32 1 43 18q-5 10-22 12q26 4 20 17q-6 11-25 13q12 12 4 22q-12 14-60 10q-65-1-106-63Z" fill="#F8D985" stroke="#DBA557" strokeWidth="2" />
            <path d="M578 254q35-17 66-13m-54 28q56-8 89-5m-62 20q41 6 77 0m-39 15q29 5 43-1" stroke="#D59D60" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <Gutter />
        </>
    )
}

function DuckWingFront() {
    return (
        <>
            <path d={wingShape} fill="#F3C670" stroke="#C88E51" strokeWidth="2.4" />
            <path d="M556 250q54-40 128-40m-117 52q76-34 151-23m-132 36q75-18 155-9m-135 26q64-8 120 5" stroke="#F9DF92" fill="none" strokeWidth="3.1" strokeLinecap="round" />
            <path d="M618 250q44-16 95-15m-64 40q55-8 85-5" stroke="#D49A55" fill="none" strokeWidth="1.6" strokeLinecap="round" />
        </>
    )
}

const bibShape = 'M535 216q75 18 151-5q20 2 27 31q13 50-13 72q-32 26-85 25q-61-2-89-26q-29-26-12-71q5-15 21-26Z'

function BabySpread() {
    return (
        <>
            <Paper right="#FCEDD4" />
            <Momo x={151} y={319} scale={1.61} turn={-7} mood="think" />
            <BabyChair x={613} y={216} scale={1.06} bib={false} />
            <path d="M575 229q38 20 75-3m-74 22q33 19 79-5m-80 23q47 21 84-8" stroke="#F4B3A7" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <Petal x={455} y={78} scale={0.98} turn={13} fill="#779A9E" />
            <Petal x={740} y={103} scale={0.85} turn={-18} />
            <Petal x={463} y={197} scale={0.66} turn={9} fill="#CFA267" />
            <Petal x={758} y={208} scale={0.75} turn={-12} fill="#779A9E" />
            <Petal x={490} y={356} scale={0.62} turn={18} />
            <Gutter />
        </>
    )
}

function BibFront() {
    return (
        <>
            <path d={bibShape} fill="#F1C577" stroke="#FEF3D8" strokeWidth="7" />
            <path d={bibShape} fill="none" stroke="#BB8A57" strokeWidth="1.9" strokeDasharray="3 5" />
            {[[554, 248, -20, 0.62], [598, 247, 8, 0.64], [652, 247, -10, 0.62], [689, 272, 20, 0.6], [570, 285, 8, 0.72], [624, 274, -26, 0.66], [659, 301, 14, 0.66], [603, 314, 10, 0.61]].map(([x, y, turn, scale]) => (
                <Petal key={x} x={x} y={y} turn={turn} scale={scale} fill="#BD815B" />
            ))}
        </>
    )
}

function Couch() {
    return (
        <>
            <path d="M48 211l-4 17m290-16 4 16" stroke="#54717B" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M65 170q-9-52 2-88q8-27 45-31q74-8 179 0q36 6 43 31q12 33 1 89Z" fill="#78A2AD" stroke="#648B9B" strokeWidth="2.4" />
            {[[99, 77], [149, 66], [198, 85], [247, 71], [295, 80], [118, 113], [172, 117], [224, 111], [281, 116], [309, 138], [89, 147], [154, 148]].map(([x, y]) => (
                <g key={x} stroke="#598396" strokeWidth="2">
                    <circle cx={x} cy={y} r="5.7" fill="none" />
                    <circle cx={x} cy={y} r="1.5" fill="#5E899B" />
                </g>
            ))}
            <path d="M56 166q83-19 150-3q69-15 127 1l10 45q-144 21-295 3Z" fill="#598798" stroke="#4A7488" strokeWidth="2.2" />
            <path d="M58 196q138 9 276-1m-253 5v15m16-15v16m17-15v16m17-16v17m17-16v16m18-16v17m18-18v18m19-17v17m18-17v17m18-17v16m17-17v17m18-18v17m20-18v17m19-18v15" fill="none" stroke="#8CACB5" strokeWidth="2.7" />
            <path d="M46 174q-17-20 0-31q10-6 25 3l-1 45q-17 10-30 0Zm286-31q18-11 29 0q9 14-1 28v21q-8 8-26 0Z" fill="#789FAA" stroke="#4A7488" strokeWidth="2.2" />
            <path d="M85 122l57-15 13 41-58 15Z" fill="#BA7481" stroke="#A16377" strokeWidth="2.2" />
            <path d="M92 133l54-15m-51 25 54-15m-41-15 11 44m2-47 11 44m2-48 11 44" stroke="#E2A1A1" strokeWidth="1.6" fill="none" />
            <LittleCroc x={122} y={172} scale={0.48} />
            <Puppy x={208} y={149} scale={0.43} />
            <Duck x={282} y={161} scale={0.39} />
        </>
    )
}

function Wagon() {
    return (
        <>
            <path d="M581 309q19 52 37 49q13 0-10-15" stroke="#77564C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <LittleCroc x={473} y={291} scale={0.43} />
            <Duck x={553} y={287} scale={0.36} />
            <path d="M422 295l164-8-9 83-148 6Z" fill="#BD6B7C" stroke="#9E5669" strokeWidth="2" />
            <path d="M425 306q85 3 158-8l-2 12q-72 13-153 9Zm4 41q80 1 151-8l-2 11q-75 12-148 9Z" fill="#A95168" />
            <path d="M445 330l115-5" stroke="#D69098" strokeWidth="3" strokeLinecap="round" />
            <Puppy x={503} y={287} scale={0.34} flip />
            <circle cx="455" cy="382" r="15" fill="#5C879E" stroke="#466D86" strokeWidth="2.2" />
            <circle cx="553" cy="376" r="15" fill="#5C879E" stroke="#466D86" strokeWidth="2.2" />
            <path d="M443 382h23m-11-12v22m-8-19 15 16m0-16-15 16m95-13h22m-11-11v22m-8-19 15 15m0-15-15 16" stroke="#AAC0C0" strokeWidth="1.6" />
        </>
    )
}

function Found() {
    return (
        <>
            <Paper right="#FBF0D6" />
            <Couch />
            <ellipse cx="178" cy="364" rx="132" ry="14" fill="#E7CBAA" opacity=".38" />
            <Momo x={177} y={280} scale={0.85} turn={59} mood="search" />
            <Lollipop x={327} y={330} scale={0.83} turn={-133} />
            <path d="M300 311l-13-6m19-4-7-9m25 67 6-7m-15 5 3-8" stroke="#B5766F" strokeWidth="2.1" strokeLinecap="round" />
            <BabyChair x={473} y={164} scale={0.56} />
            <Brick x={528} y={233} scale={0.62} turn={-17} fill="#7A9B91" />
            <Brick x={565} y={210} scale={0.51} turn={16} fill="#C99759" />
            <Wagon />
            <Momo x={675} y={266} scale={1.02} mood="found" />
            <Gutter />
        </>
    )
}

export const WHERE_IS_MY_CANDY_ART: BookArt = {
    cover: { Base: Cover, flaps: {} },
    looking: { Base: Looking, flaps: {} },
    puppy: {
        Base: PuppySpread,
        flaps: {
            'puppy-ear': [{ x: 441, y: 152, w: 124, h: 167, hinge: 'top', angle: 130, shape: earShape, Front: PuppyEarFront, back: '#A66E6A' }],
        },
    },
    crocodile: {
        Base: CrocodileSpread,
        flaps: {
            'crocodile-mouth': [{ x: 472, y: 152, w: 295, h: 225, hinge: 'top', angle: 98, shape: mouthShape, Front: CrocodileJawFront, back: '#8C5863' }],
        },
    },
    duck: {
        Base: DuckSpread,
        flaps: {
            'duck-wing': [{ x: 533, y: 193, w: 240, h: 141, hinge: 'top', angle: 136, shape: wingShape, Front: DuckWingFront, back: '#E9AA62' }],
        },
    },
    baby: {
        Base: BabySpread,
        flaps: {
            'baby-bib': [{ x: 502, y: 207, w: 218, h: 137, hinge: 'bottom', angle: 113, shape: bibShape, Front: BibFront, back: '#DCAD68' }],
        },
    },
    found: { Base: Found, flaps: {} },
}
