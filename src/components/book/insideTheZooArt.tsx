import type { BookArt, FlapPanel } from './bookKit'
import { Crescent, FONT, Gutter, Stars, Zzz } from './bookKit'

const PAPER = '#FFF3D8'
const PINE = '#285B52'
const MOSS = '#568769'
const LIME = '#A7B86A'
const INK = '#27374B'
const DENIM = '#526F89'
const WATER = '#86CAD9'
const GOLD = '#F2B755'
const RUST = '#9E503D'

interface Figure {
    x: number
    y: number
    scale?: number
    turn?: number
    flip?: boolean
}

function pose({ x, y, scale = 1, turn = 0, flip = false }: Figure) {
    return `translate(${x} ${y}) rotate(${turn}) scale(${flip ? -scale : scale} ${scale})`
}

function Leaf({ x, y, scale, turn, fill = MOSS }: Figure & { fill?: string }) {
    return (
        <g transform={pose({ x, y, scale, turn })}>
            <path d="M0 0C-27-13-38-51 0-88C34-61 35-21 0 0Z" fill={fill} />
            <path d="M0 0Q-8-37 0-77M-5-30L-21-48M-6-43L16-63M-4-19L17-37" fill="none" stroke="#F4EDBD" strokeOpacity=".45" strokeWidth="1.5" />
        </g>
    )
}

function Sprig({ x, y, scale, flip, dark = false }: Figure & { dark?: boolean }) {
    return (
        <g transform={pose({ x, y, scale, flip })}>
            <path d="M0 0Q-6 57 96 113M41 79Q50 40 83 20M71 99Q111 94 132 65" fill="none" stroke={dark ? '#373B56' : PINE} strokeWidth="4" />
            <Leaf x={21} y={62} scale={0.58} turn={-46} fill={dark ? '#444B73' : MOSS} />
            <Leaf x={35} y={75} scale={0.5} turn={-103} fill={dark ? '#5B6E82' : LIME} />
            <Leaf x={53} y={55} scale={0.5} turn={22} fill={dark ? '#63618D' : '#4B938E'} />
            <Leaf x={82} y={22} scale={0.46} turn={54} fill={dark ? '#444B73' : PINE} />
            <Leaf x={94} y={109} scale={0.54} turn={145} fill={dark ? '#565783' : '#6EA392'} />
            <Leaf x={103} y={89} scale={0.58} turn={65} fill={dark ? '#546984' : LIME} />
            <Leaf x={132} y={65} scale={0.47} turn={18} fill={dark ? '#373F66' : PINE} />
        </g>
    )
}

function Grass({ x, y, scale, turn, fill = MOSS }: Figure & { fill?: string }) {
    return (
        <g transform={pose({ x, y, scale, turn })} fill="none" stroke={fill} strokeWidth="2.5" strokeLinecap="round">
            <path d="M0 0q-2-12-8-17M4 0q0-15 4-26M8 0q4-11 11-14" />
        </g>
    )
}

function Rock({ x, y, scale, fill = '#8C9AA2' }: Figure & { fill?: string }) {
    return (
        <g transform={pose({ x, y, scale })}>
            <path d="M-39 0Q-32-19-14-28Q13-39 28-17L42 0Q3 11-39 0Z" fill={fill} />
            <path d="M-29-7Q-14-26 10-27Q-8-18-4-7Z" fill="#FFF9DF" opacity=".23" />
        </g>
    )
}

function Ripples({ x, y, scale, fill = '#E7F5ED' }: Figure & { fill?: string }) {
    return <path transform={pose({ x, y, scale })} d="M-28-4Q-16 4-7-4Q2 4 11-4Q20 3 27-6M-10 9q12 5 27 0" fill="none" stroke={fill} strokeWidth="2.5" strokeLinecap="round" />
}

function Flowers({ x, y, scale, flip }: Figure) {
    return (
        <g transform={pose({ x, y, scale, flip })}>
            <path d="M-18 0Q-21-26-31-36M1 0Q2-27 0-48M21 0Q21-18 31-27" stroke={MOSS} strokeWidth="3" fill="none" />
            <ellipse cx="-30" cy="-38" rx="7" ry="11" transform="rotate(-30 -30 -38)" fill="#CB6B76" />
            <path d="M0-43C-22-44-13-66 0-56C15-70 25-44 0-43Z" fill={GOLD} />
            <ellipse cx="31" cy="-28" rx="7" ry="10" transform="rotate(25 31 -28)" fill="#719CBB" />
            <ellipse cx="1" cy="-46" rx="4" ry="3" fill={RUST} />
        </g>
    )
}

function Fence({ x, y, width, color = '#53807A' }: { x: number; y: number; width: number; color?: string }) {
    return (
        <g transform={`translate(${x} ${y})`} stroke={color} strokeWidth="2.2" fill="none">
            <path d={`M0 0 Q${width / 2} 20 ${width} 0 M0 31 Q${width / 2} 51 ${width} 31`} />
            {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * width / 10} ${40 * (i / 10) * (1 - i / 10)}v31`} />)}
        </g>
    )
}

function Panda({ x, y, scale, flip }: Figure) {
    return (
        <g transform={pose({ x, y, scale, flip })}>
            <ellipse cy="2" rx="40" ry="11" fill="#2E5B4B" opacity=".22" />
            <ellipse cy="-35" rx="30" ry="37" fill={INK} />
            <ellipse cx="3" cy="-28" rx="20" ry="23" fill="#FFFAE9" />
            <ellipse cx="-24" cy="-7" rx="17" ry="10" transform="rotate(-21 -24 -7)" fill={INK} />
            <ellipse cx="22" cy="-7" rx="18" ry="10" transform="rotate(22 22 -7)" fill={INK} />
            <circle cx="-26" cy="-83" r="12" fill={INK} />
            <circle cx="25" cy="-84" r="12" fill={INK} />
            <ellipse cy="-70" rx="32" ry="26" fill="#FFFAE9" />
            <ellipse cx="-13" cy="-69" rx="9" ry="11" transform="rotate(24 -13 -69)" fill={INK} />
            <ellipse cx="13" cy="-69" rx="9" ry="11" transform="rotate(-24 13 -69)" fill={INK} />
            <circle cx="-11" cy="-71" r="2.4" fill="#FFF8DC" />
            <circle cx="11" cy="-71" r="2.4" fill="#FFF8DC" />
            <path d="M-5-59Q0-65 5-59Q0-53-5-59M-7-55q6 8 14 0" stroke={INK} strokeWidth="1.8" fill="none" />
            <path d="M-46-29L28-62" stroke="#6C9B59" strokeWidth="5" strokeLinecap="round" />
            <Leaf x={-39} y={-33} scale={0.32} turn={-53} fill={LIME} />
            <Leaf x={-31} y={-36} scale={0.26} turn={-143} />
            <ellipse cx="-18" cy="-40" rx="12" ry="8" transform="rotate(-27 -18 -40)" fill={INK} />
        </g>
    )
}

function Seal({ x, y, scale, turn, flip }: Figure) {
    return (
        <g transform={pose({ x, y, scale, turn, flip })}>
            <path d="M-53 3Q-75 7-80-8Q-62-3-53 3Q-70-18-61-21Q-50-17-44-5C-9 2-6-36 16-45C34-54 44-37 39-23Q34-1 6 9Q-19 19-53 3Z" fill="#557F9C" stroke="#446780" strokeWidth="2" />
            <path d="M5-9Q-23-1-17 14Q-6 19 9-2" fill="#426982" />
            <ellipse cx="32" cy="-33" rx="9" ry="7" fill="#94ADBC" />
            <circle cx="27" cy="-37" r="2.8" fill={INK} />
            <path d="M36-37l7 3-5 4M39-28l13-4m-12 7 13 1" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
            <Ripples x={-26} y={17} scale={0.9} />
        </g>
    )
}

function Lion({ x, y, scale, flip, asleep = false }: Figure & { asleep?: boolean }) {
    return (
        <g transform={pose({ x, y, scale, flip })}>
            <path d="M-59-10Q-98-12-98-39Q-98-48-89-51" stroke="#C78242" fill="none" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="-89" cy="-51" rx="8" ry="6" fill="#8B4938" />
            <path d="M-76-14Q-81-42-39-48L13-37Q35-28 30-13L42-12Q55-10 52 0H-61Q-70-1-76-14Z" fill="#DB9444" />
            <ellipse cx="-11" cy="3" rx="53" ry="7" fill="#714835" opacity=".18" />
            <path d="M3-72Q9-88 24-78Q37-87 45-75Q62-76 61-59Q78-52 67-36Q76-22 63-16Q59 1 44-3Q29 8 20-3Q6 2 1-11Q-16-16-9-31Q-23-42-12-52Q-19-68 3-72Z" fill="#9C5239" />
            <ellipse cx="28" cy="-43" rx="30" ry="26" fill="#EFAE50" />
            <circle cx="8" cy="-62" r="7" fill="#F8C76D" />
            <circle cx="49" cy="-64" r="7" fill="#F8C76D" />
            <ellipse cx="29" cy="-29" rx="19" ry="12" fill="#FFE4A9" />
            <path d="M22-34q7-6 15 0q-8 11-15 0Z" fill={INK} />
            {asleep ? <path d="M12-45q5 5 10 0m15 0q5 5 10 0" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" /> : <path d="M16-46h.4m25 0h.4" stroke={INK} strokeWidth="5" strokeLinecap="round" />}
            <path d="M29-30v5m0 0q-6 5-10 0m10 0q6 5 11 0" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        </g>
    )
}

function Elephant({ x, y, scale, flip, asleep = false, fill = '#8898B3' }: Figure & { asleep?: boolean; fill?: string }) {
    return (
        <g transform={pose({ x, y, scale, flip })}>
            <ellipse cx="2" cy="3" rx="79" ry="9" fill={INK} opacity=".15" />
            <path d="M-75-63q-19 6-24 31" stroke={fill} strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d={asleep
                ? 'M-77-10Q-95-46-62-71Q-33-96 4-74Q37-87 63-63Q88-46 82-24C91-18 102-24 101-35Q109-42 112-30Q117-4 94 1Q79 6 62-8L50 0H-70Z'
                : 'M-75-38C-88-73-59-107-20-103Q6-104 25-86Q50-102 72-75Q91-61 91-40Q114-22 126-65Q131-74 140-67C137-30 122-13 98-15Q74-18 68-38L63 0H41L37-28H-31L-34 0H-58L-63-38Z'} fill={fill} stroke="#495C70" strokeOpacity=".44" strokeWidth="2" />
            <path d="M16-69Q-5-62 7-39Q17-23 38-34Q53-43 47-61Q43-77 27-78Q13-78 16-69Z" fill="#B9B7C8" opacity=".84" />
            {asleep ? <path d="M58-48q5 5 10 0" stroke={INK} strokeWidth="2.2" fill="none" /> : <circle cx="66" cy="-62" r="2.8" fill={INK} />}
            <circle cx="73" cy={asleep ? -38 : -48} r="5" fill="#CC8599" opacity=".65" />
            {!asleep && <path d="M-58-1q3-8 8 0q3-8 8 0q3-8 8 0M42-1q3-8 8 0q3-8 8 0q3-8 6 0" fill="#F4E6D8" />}
        </g>
    )
}

function Giraffe({ x, y, scale, flip, feeding = false }: Figure & { feeding?: boolean }) {
    return (
        <g transform={pose({ x, y, scale, flip })}>
            <ellipse cy="2" rx="49" ry="8" fill="#963F28" opacity=".16" />
            <path d="M-42-56q-16 7-17 39" stroke="#B67243" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M-51-18q-10-2-13 5q7 7 13-5Z" fill="#90503D" />
            <path d="M-50-42Q-57-70-12-66L5-65L22-151L38-150L30-53L45-35L40 0H32L32-35L18-41L12 0H3L3-42H-21L-28 0H-36L-34-44L-41-40L-45 0H-54Z" fill="#EAB04E" stroke="#B77340" strokeWidth="2" strokeLinejoin="round" />
            <path d="M13-107q10-8 17-1l-2 12q-12 3-17-5m6-23q7-7 15-3l-2 11q-9 2-13-2m3-22q8-6 15 1l-2 7q-10 3-14-3M7-87q7-7 17-4l-2 10q-9 5-17-1m-2 9q17-7 20 6q-8 9-20 3m-43 5q10-11 18 1q-2 9-15 8m18-6q13-8 18 2q-8 9-19 4m21-7q16-5 14 9q-11 3-17-2m21-3l12-2 6 11-12 2Z" fill="#A66642" />
            <path d="M21-155l-3-14m15 13 5-13" stroke="#9A5A45" strokeWidth="5" strokeLinecap="round" />
            <path d="M24-148Q2-166 5-151q7 10 18 9" fill="#E6A651" />
            <path d={feeding ? 'M19-154Q35-171 44-171L60-178Q70-175 65-164L42-142Q24-132 19-154Z' : 'M20-155Q30-163 46-155L65-147Q73-136 60-131L35-137Q22-136 20-155Z'} fill="#F5BB58" stroke="#B77340" strokeWidth="2" />
            <ellipse cx={feeding ? 59 : 60} cy={feeding ? -169 : -140} rx="6" ry="5" fill="#C88149" />
            <circle cx="39" cy="-151" r="2.5" fill={INK} />
            {feeding && <path d="M64-171q8-4 6-14q-2-8 4-14" stroke="#684457" strokeWidth="3.5" fill="none" strokeLinecap="round" />}
        </g>
    )
}

function Penguin({ x, y, scale, turn, flip }: Figure) {
    return (
        <g transform={pose({ x, y, scale, turn, flip })}>
            <path d="M-20-5l-8 13 21-2 3-10m14-4 8 14 16-2-16-13" fill="#DB9357" />
            <path d="M-22-24l-25 6 28 7" fill="#354968" />
            <ellipse cy="-33" rx="29" ry="42" fill="#344C70" />
            <ellipse cx="7" cy="-31" rx="20" ry="32" fill="#FFF1CE" />
            <path d="M-20-57Q-51-51-54-24Q-34-29-18-43Z" fill="#45648B" />
            <path d="M21-56Q45-57 50-42Q33-39 25-43Z" fill="#344C70" />
            <ellipse cx="9" cy="-79" rx="26" ry="24" fill="#344C70" />
            <ellipse cx="19" cy="-79" rx="15" ry="17" fill="#FFF5D8" />
            <path d="M30-82l21 5-19 9Z" fill="#C8834D" />
            <circle cx="21" cy="-81" r="3" fill={INK} />
            <circle cx="15" cy="-73" r="3.4" fill="#E3A99D" opacity=".72" />
        </g>
    )
}

function Butterfly({ x, y, scale, turn, fill = '#69AFC5', large = false }: Figure & { fill?: string; large?: boolean }) {
    return (
        <g transform={pose({ x, y, scale, turn })}>
            {[1, -1].map((side) => (
                <g key={side} transform={`scale(${side} 1)`}>
                    <path d="M0 5C15-39 66-59 81-31C94-2 65 12 44 13C66 18 75 39 57 57C35 75 10 49 0 5Z" fill="#274762" />
                    <path d="M6 2C20-32 60-46 71-27Q83-7 57 6Q36 10 17 13Q54 16 60 37Q62 51 48 55Q22 56 6 2Z" fill={fill} />
                    <path d="M9 2Q32 7 68-16M11 14q23 8 40 30" stroke="#FFF7CD" strokeOpacity=".45" strokeWidth="2" fill="none" />
                    {large && <path d="M36-30q10-5 18-5m9 5 4 5m-12 65 2-6m-15 17-6-3" stroke="#F4E8CE" strokeWidth="5" strokeLinecap="round" />}
                </g>
            ))}
            <ellipse cy="8" rx="5" ry="23" fill={INK} />
            <path d="M-2-11q-9-19-14-13m18 13q8-19 14-13" stroke={INK} strokeWidth="2" fill="none" />
        </g>
    )
}

function Fish({ x, y, scale, turn, flip, fill = '#FFE0A0' }: Figure & { fill?: string }) {
    return (
        <g transform={pose({ x, y, scale, turn, flip })}>
            <path d="M-12 0L-24-9v18ZM-15 0Q1-22 18 0Q1 21-15 0Z" fill={fill} />
            <path d="M4-9q-6 9 0 18" stroke="#855D48" strokeOpacity=".42" fill="none" strokeWidth="2" />
            <circle cx="10" cy="-2" r="1.7" fill={INK} />
        </g>
    )
}

function Monkey({ x, y, scale, turn, flip }: Figure) {
    return (
        <g transform={pose({ x, y, scale, turn, flip })}>
            <path d="M-16-38Q-61-37-56-18Q-49-6-36-17Q-30-24-39-25" stroke="#914B4F" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M-12-55Q-45-65-43-103M14-57Q54-69 53-108M-13-26Q-37-11-34 8M14-26Q42-18 38 7" stroke="#914B4F" strokeWidth="12" fill="none" strokeLinecap="round" />
            <ellipse cy="-46" rx="27" ry="33" fill="#914B4F" />
            <ellipse cy="-39" rx="16" ry="19" fill="#D99559" />
            <circle cx="-21" cy="-81" r="10" fill="#914B4F" />
            <circle cx="22" cy="-81" r="10" fill="#914B4F" />
            <ellipse cy="-77" rx="29" ry="26" fill="#914B4F" />
            <path d="M-24-73Q-23-90-8-87Q-2-86 0-82Q10-94 23-84Q31-76 23-63Q12-48-9-53Q-22-55-24-73Z" fill="#F7C675" />
            <path d="M-11-74h.3m20 0h.3" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <path d="M-5-67q5-5 10 0q-5 7-10 0" fill="#693E43" />
            <path d="M-13-62q12 13 24 0" stroke="#693E43" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
    )
}

function GorillaFace({ x, y, scale, asleep = false }: Figure & { asleep?: boolean }) {
    return (
        <g transform={pose({ x, y, scale })}>
            <circle cx="-40" cy="4" r="12" fill="#4B4353" />
            <circle cx="40" cy="3" r="12" fill="#4B4353" />
            <path d="M-44 1Q-48-39-8-49Q37-53 45-16Q52 21 28 36Q-4 52-32 30Q-46 21-44 1Z" fill="#474557" />
            <path d="M-33-1Q-37-23-17-26Q-9-27 0-19Q9-31 23-24Q39-20 32-2Q39 10 31 22Q19 36 0 33Q-23 33-32 21Q-41 10-33-1Z" fill="#ACA8AE" />
            {asleep ? <path d="M-22-5q5 4 10 0m23 0q5 4 10 0" stroke={INK} fill="none" strokeWidth="2.5" strokeLinecap="round" /> : <path d="M-17-6h.4m33 0h.4" stroke={INK} strokeWidth="6" strokeLinecap="round" />}
            <path d="M-8 8h.5m15 0h.5" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <path d="M-12 18q11 8 23 0" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
    )
}

function Parrot({ x, y, scale, turn, flip, fill, wing, nut = false }: Figure & { fill: string; wing: string; nut?: boolean }) {
    return (
        <g transform={pose({ x, y, scale, turn, flip })}>
            <path d="M-17-17Q-33 35-55 59Q-37 64-11 36L10-19Z" fill={wing} />
            <path d="M-29-33Q-28-57-12-74Q-19-110 13-115Q39-120 48-93L38-61Q42-34 22-15Q-12 6-29-33Z" fill={fill} />
            <path d="M-24-53Q-3-69 12-42Q1-14-26-9Q-37-25-24-53Z" fill={wing} />
            <path d="M-22-39l14-11M-23-27l17-14M-20-18l15-12" stroke="#FFE5AF" strokeOpacity=".45" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M34-105Q62-106 70-83L69-66Q57-86 38-83Q30-82 34-105M44-76Q56-72 60-60Q48-59 40-67Z" fill="#3A3F54" />
            <circle cx="23" cy="-95" r="8" fill="#FFF4D4" />
            <circle cx="25" cy="-96" r="3.3" fill={INK} />
            <path d="M-6-15q-5 7-5 15m14-17q-4 7-3 15" stroke="#A35C44" strokeWidth="4" fill="none" strokeLinecap="round" />
            {nut && <path d="M55-80q11-10 20 0q5 9-4 16q-14 7-16-16Z" fill="#A16B4B" stroke="#684939" strokeWidth="2" />}
            {nut && <path d="M69-84l-6 8 7 3-5 8" fill="none" stroke="#F6D18C" strokeWidth="2" />}
        </g>
    )
}

function Tiger({ x, y, scale }: Figure) {
    return (
        <g transform={pose({ x, y, scale })}>
            <ellipse cx="5" cy="2" rx="93" ry="9" fill="#675442" opacity=".2" />
            <path d="M72-39Q108-32 118-52Q122-61 116-63" stroke="#DE8A4E" strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M99-35l-1-9m14 1-5-8m11-3-6-3" stroke="#744544" strokeWidth="5" />
            <path d="M-56-53Q5-67 58-60Q92-52 82-27L82 0H64L59-22L46-24L42 0H26L26-23L-24-18L-35 0H-55L-51-27Z" fill="#E9A046" stroke="#A76044" strokeWidth="2" />
            <path d="M-15-58q11 12 11 34q-12-15-19-31m32-7q15 15 8 38q-10-21-17-37m31-1q15 12 12 32q-13-12-20-31m32 2q19 9 13 27q-10-16-21-27M63-18l18 4v6l-17-3m-109-6 14 4-4 6-15-3" fill="#6F4341" />
            <circle cx="-77" cy="-67" r="13" fill="#A75F48" />
            <circle cx="-28" cy="-68" r="13" fill="#A75F48" />
            <ellipse cx="-53" cy="-47" rx="36" ry="30" fill="#EEAC57" />
            <path d="M-86-50l23 6-17-12m58 3-21 9 19-16m-41-12 10 12 10-12" fill="#6F4341" />
            <ellipse cx="-53" cy="-34" rx="26" ry="13" fill="#FFE8B8" />
            <path d="M-64-50h.4m24 0h.4" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M-61-40q8-4 16 0q-8 10-16 0Z" fill="#573B3F" />
            <path d="M-53-35v5q-6 6-11 1m11-1q7 6 12 1m-24-7-24-2m25 6-24 4m47-8 24-2m-24 6 24 4" stroke="#684843" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
    )
}

function Cover() {
    return (
        <>
            <rect width="800" height="450" fill="#DCE8CB" />
            <path d="M0 266Q169 203 307 274T800 248V450H0Z" fill="#AABB7D" />
            <path d="M0 357Q201 289 359 347T800 335V450H0Z" fill="#759B74" />
            <path d="M91 450Q267 345 380 340Q488 344 675 450Z" fill="#F4D99E" />
            <path d="M216 371V204a184 152 0 0 1 368 0v167Z" fill="#FDF1D3" stroke="#39776B" strokeWidth="7" />
            <path d="M234 364V207a166 137 0 0 1 332 0v157" fill="none" stroke="#D2B77B" strokeWidth="2" />
            <text x="400" y="120" textAnchor="middle" fontFamily={FONT} fontSize="27" fontWeight="800" letterSpacing="4" fill="#943F58">peep inside</text>
            <path d="M219 287Q295 255 400 294Q505 255 581 287V388H219Z" fill="#2E655D" />
            <path d="M235 294q84-26 165 10q82-36 165-10M233 365h333M400 299v87" fill="none" stroke="#6DA297" strokeWidth="3" />
            <path d="M254 289v77m33-82v82m35-83v83m38-72v72m83-72v72m37-83v83m34-82v82m34-73v73" stroke="#4B867B" strokeWidth="3" />
            <circle cx="381" cy="332" r="7" fill={GOLD} />
            <circle cx="419" cy="332" r="7" fill={GOLD} />
            <rect x="201" y="267" width="23" height="129" rx="6" fill="#506A74" />
            <rect x="576" y="267" width="23" height="129" rx="6" fill="#506A74" />
            <Sprig x={46} y={-18} scale={1.28} />
            <Sprig x={758} y={-12} scale={1.3} flip />
            <Sprig x={-23} y={110} scale={1.32} />
            <Sprig x={822} y={92} scale={1.31} flip />
            <Giraffe x={130} y={305} scale={0.99} />
            <Monkey x={685} y={233} scale={0.82} turn={12} />
            <path d="M634 141q56-9 113-36" stroke="#65747A" strokeWidth="6" fill="none" strokeLinecap="round" />
            <Panda x={370} y={294} scale={0.67} flip />
            <Elephant x={630} y={404} scale={0.72} flip />
            <Lion x={182} y={420} scale={0.95} />
            <Flowers x={67} y={437} scale={1.27} />
            <Flowers x={739} y={436} scale={1.24} flip />
            <Butterfly x={503} y={223} scale={0.24} turn={26} fill="#DC866B" />
            <Butterfly x={305} y={250} scale={0.17} turn={-23} />
        </>
    )
}

function Visit() {
    return (
        <>
            <rect width="800" height="450" fill="#E6E3AF" />
            <path d="M0 101Q96 45 221 101T446 109Q564 65 800 73V176Q574 147 537 243Q319 329 214 301Q120 281 0 346Z" fill={PAPER} />
            <path d="M0 203Q68 179 157 202Q243 221 222 291Q194 350 0 378Z" fill="#638D9A" />
            <path d="M0 214Q92 183 171 220Q230 248 193 298Q108 343 0 341Z" fill={WATER} />
            <Seal x={79} y={289} scale={0.72} turn={-10} />
            <Seal x={167} y={326} scale={0.56} flip />
            <Seal x={177} y={246} scale={0.46} turn={15} />
            <circle cx="47" cy="242" r="12" fill="#D96E61" />
            <path d="M43 230q-7 12 4 24q13-4 1-24Z" fill="#FFF3DB" />
            <Ripples x={32} y={312} scale={0.6} />
            <path d="M181 141Q208 93 316 106Q371 106 395 145L409 246Q307 288 211 253Z" fill="#ABC575" />
            <path d="M398 154Q494 76 616 87Q704 114 672 183Q591 242 398 221Z" fill="#94BA7F" />
            <path d="M419 173l40-31 45 3 43 30m-126 3 2 30m37-62 4 49m40-48v48m41-18v19" stroke="#90684A" strokeWidth="9" strokeLinecap="round" fill="none" />
            <Panda x={572} y={177} scale={0.52} />
            <Fence x={390} y={191} width={232} />
            <Panda x={289} y={204} scale={0.62} />
            <Rock x={222} y={190} scale={0.43} />
            <Rock x={353} y={196} scale={0.48} />
            <ellipse cx="348" cy="361" rx="27" ry="10" fill="#C8B67C" />
            <rect x="328" y="316" width="40" height="42" rx="6" fill="#D7AA5F" />
            <path d="M325 316q1-19 23-27q20 8 23 27Z" fill="#568A9D" />
            <rect x="334" y="322" width="28" height="18" rx="3" fill="#5D7280" />
            <path d="M340 326l5-1 6 3 6-1v9l-6 1-6-3-5 1Z" fill="#FFF0BE" />
            <path d="M345 326v9m6-7v9" stroke="#B99562" fill="none" strokeWidth="1" />
            <path d="M630 64Q651 37 737 48Q803 58 800 119Q731 154 646 113Z" fill="#9DD4D8" />
            <path d="M665 81q46 13 86-14q-12 25-67 23l-12 8-7-2 8-9Zm28 28q24 8 67-10q-7 17-49 19l-13 6-4-3 7-7Z" fill="#628F64" />
            <path d="M414 365Q386 298 431 263Q464 217 562 234Q593 173 662 192Q736 158 800 234V450H416Z" fill="#9DA4AF" />
            <path d="M415 376Q485 337 550 359Q627 366 800 335V450H411Z" fill="#C3BD79" />
            <rect x="596" y="198" width="182" height="215" rx="12" fill="#E1BB75" stroke="#627584" strokeWidth="4" />
            <Lion x={682} y={316} scale={0.9} flip />
            <Lion x={503} y={365} scale={0.94} asleep />
            <Sprig x={-52} y={-53} scale={0.64} />
            <Sprig x={789} y={-31} scale={0.78} flip />
            <Flowers x={313} y={435} scale={1.2} />
            <Grass x={30} y={423} scale={1.24} />
            <Grass x={409} y={430} scale={1.9} />
            <Grass x={785} y={423} scale={1.4} />
            <Leaf x={768} y={449} scale={0.85} turn={-31} />
            <Leaf x={783} y={449} scale={1.05} turn={18} fill="#568F91" />
            <Gutter />
        </>
    )
}

const pandaBush = 'M204 197Q203 173 219 163Q207 138 231 131Q247 121 265 134Q283 108 304 122Q328 113 339 137Q372 134 372 169Q384 191 367 203Q378 225 356 249Q313 278 236 268Q202 264 204 227Z'

function PandaFront() {
    return (
        <>
            <path d={pandaBush} fill="#648F56" />
            <path d="M211 225Q253 206 277 231Q306 185 369 176Q378 231 354 252Q284 278 225 258Z" fill="#4C7854" />
            <Leaf x={263} y={248} scale={0.91} turn={-21} fill="#92AC5C" />
            <Leaf x={287} y={257} scale={1.27} turn={24} fill="#729C69" />
            <Leaf x={317} y={246} scale={0.86} turn={51} fill="#A7B86A" />
        </>
    )
}

function Gate({ x, y, w, h, fill = DENIM }: { x: number; y: number; w: number; h: number; fill?: string }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${w / 180} ${h / 212})`}>
            <rect x="2" y="2" width="176" height="208" rx="10" fill={fill} stroke="#394B63" strokeWidth="4" />
            <path d="M31 5v202M63 5v202M95 5v202M127 5v202M154 5v202" stroke="#DDE2CC" strokeOpacity=".22" strokeWidth="2" />
            <path d="M5 36h44M5 169h44" stroke="#3E5066" strokeWidth="10" strokeLinecap="round" />
            <path d="M11 36h.2m30 0h.2M11 169h.2m30 0h.2" stroke="#BFBCAC" strokeWidth="3" strokeLinecap="round" />
            <circle cx="145" cy="109" r="7" fill="#DFB47C" />
            <circle cx="142" cy="107" r="2" fill="#FFF2C9" />
        </g>
    )
}

function LionGateFront() {
    return (
        <>
            <Gate x={596} y={198} w={182} h={215} />
            <circle cx="637" cy="286" r="7" fill="#34475C" />
            <circle cx="659" cy="286" r="7" fill="#CC9D62" />
            <circle cx="681" cy="286" r="7" fill="#D39851" />
        </>
    )
}

const doorway = 'M16 409V268A170 136 0 0 1 356 268V409Z'
const giraffeLeft = 'M16 409V268A170 136 0 0 1 186 132V409Z'
const giraffeRight = 'M186 132A170 136 0 0 1 356 268V409H186Z'
const elephantSplash = 'M635 307Q639 282 661 269Q633 249 645 233Q674 220 689 242Q683 187 705 179Q725 176 726 221Q751 165 766 163Q789 174 752 233Q779 224 774 245Q770 277 735 294Q689 318 635 307Z'

function TallAndBig() {
    return (
        <>
            <rect width="400" height="450" fill={PAPER} />
            <path d="M400 0H800V450H400Z" fill="#D9EBE4" />
            <path d="M0 354Q172 341 400 369V450H0Z" fill="#F5DA90" />
            <path d="M400 353Q570 330 800 348V450H400Z" fill="#A2BB73" />
            <path d={doorway} fill="#F5E6BA" stroke="#AC9F84" strokeWidth="9" />
            <path d="M17 278h339m-321 28h300" stroke="#D2BB8D" strokeWidth="3" opacity=".75" />
            <path d="M26 107h30m16-17h23m21 22h34m109-13h32m36 13h30M14 166h29m289-10h33M17 227h21m313 18h30" stroke="#C4B7A2" strokeWidth="8" strokeLinecap="round" />
            <Giraffe x={102} y={331} scale={0.78} />
            <Giraffe x={188} y={334} scale={0.56} flip />
            <Giraffe x={281} y={333} scale={0.81} feeding />
            <path d="M387 164q-28 7-50 18" stroke={PINE} strokeWidth="4" fill="none" />
            <Leaf x={346} y={179} scale={0.37} turn={-136} fill={LIME} />
            <Fence x={414} y={310} width={385} color="#77ABA0" />
            <Elephant x={520} y={348} scale={1.08} />
            <Elephant x={709} y={383} scale={0.47} flip fill="#9FAABC" />
            <path d="M655 278Q710 216 762 260M653 283Q721 235 770 286M654 287Q704 261 748 310" stroke="#65AACC" strokeWidth="5" strokeLinecap="round" strokeDasharray="9 8" fill="none" />
            {[[698, 282], [720, 297], [746, 282], [770, 302]].map(([x, y]) => (
                <ellipse key={x} cx={x} cy={y} rx="3.6" ry="7" fill="#75BBDA" transform={`rotate(-26 ${x} ${y})`}>
                    <animate attributeName="cy" values={`${y};${y + 12};${y}`} dur="1.7s" repeatCount="indefinite" />
                </ellipse>
            ))}
            <path d="M577 438q28-36 104-17q60 13 74-17" stroke="#D6B45D" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M734 404h33l-4 25h-25Z" fill="#A76059" />
            <path d="M738 406q16 18 27 0" stroke="#F6E3BF" fill="none" strokeWidth="2" />
            <Flowers x={361} y={438} scale={0.74} />
            <Grass x={435} y={424} scale={0.95} />
            <Sprig x={823} y={-73} scale={0.75} flip />
            <Gutter />
        </>
    )
}

function GiraffeLeftDoor() {
    return (
        <>
            <path d={giraffeLeft} fill="#64748E" />
            <path d="M37 405V262Q45 184 104 161V405m33 0V149M17 347h167" stroke="#A4A9B1" strokeWidth="2.5" fill="none" opacity=".64" />
            <path d="M111 239q8-22 27-22t27 22v37h-54Z" fill="#3E526A" stroke="#C4BA9E" strokeWidth="4" />
            <path d="M140 276l11-39m-12 18 19-7" stroke="#E5B369" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="167" cy="310" r="6" fill="#EAC381" />
        </>
    )
}

function GiraffeRightDoor() {
    return (
        <>
            <path d={giraffeRight} fill="#74859D" />
            <path d="M232 405V149m47 256V160q60 34 57 94v151m-150-58h168" stroke="#B2B6BD" strokeWidth="2.5" fill="none" opacity=".67" />
            <path d="M209 239q8-22 27-22t27 22v37h-54Z" fill="#3E526A" stroke="#C4BA9E" strokeWidth="4" />
            <circle cx="229" cy="259" r="6" fill="#E5B369" />
            <circle cx="204" cy="310" r="6" fill="#EAC381" />
        </>
    )
}

function ElephantWaterFront() {
    return (
        <>
            <path d={elephantSplash} fill="#A4D9E6" stroke="#7CB9D3" strokeWidth="2" />
            <path d="M653 294Q680 283 701 266T746 223M675 287q23 0 52-25" stroke="#EAF9EF" strokeWidth="5" fill="none" strokeLinecap="round" />
            <ellipse cx="709" cy="204" rx="4" ry="10" fill="#EDF8E9" />
            <ellipse cx="754" cy="199" rx="4" ry="10" fill="#EDF8E9" transform="rotate(23 754 199)" />
        </>
    )
}

const nibbledLeaf = 'M22 267Q25 184 58 153Q90 124 176 122Q187 139 178 159Q164 161 170 172Q156 175 165 187Q153 192 161 203Q149 211 155 220Q134 289 82 307Q41 314 22 267Z'
const chrysalisShape = 'M266 162Q288 154 312 170Q350 173 368 222Q378 264 351 310Q322 339 270 333Q224 319 218 272Q208 201 266 162Z'
const foldedWings = 'M479 216Q447 151 513 150Q558 149 601 198Q659 134 713 154Q760 167 737 214Q759 262 735 307Q677 380 606 358Q537 389 476 340Q431 289 479 216Z'

function Caterpillar() {
    return (
        <g>
            <path d="M34 227Q67 181 169 179Q150 240 80 260Z" fill="#9DB66F" />
            <path d="M40 235Q103 208 163 181" stroke="#658E61" fill="none" strokeWidth="2" />
            <path d="M55 220q27 13 45-9q14-18 38-16" fill="none" stroke="#56653F" strokeWidth="5" strokeLinecap="round" />
            {[[60, 220], [74, 221], [88, 217], [99, 207], [111, 198], [124, 195], [139, 195]].map(([x, y], i) => (
                <ellipse key={x} cx={x} cy={y} rx={i === 6 ? 12 : 10} ry="10" fill={i % 2 ? '#A4C06A' : '#759E64'} stroke="#5E8156" strokeWidth="1.5" />
            ))}
            <path d="M137 186l-2-9m9 10 4-8m-6 16h.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
    )
}

function Butterflies() {
    return (
        <>
            <rect width="800" height="450" fill="#FAEFD4" />
            <path d="M0 345Q145 309 239 351T434 350Q583 287 800 341V450H0Z" fill="#AAC68B" />
            <path d="M0 404Q94 350 247 394Q417 444 536 378Q661 324 800 382V450H0Z" fill="#6FA287" />
            <path d="M800 130Q730 103 677 143Q620 175 503 154M0 342q67-37 145-40q114-3 201-144l50-73" fill="none" stroke={PINE} strokeWidth="7" strokeLinecap="round" />
            <Sprig x={-13} y={-52} scale={0.64} />
            <Sprig x={825} y={-75} scale={0.76} flip />
            <Caterpillar />
            <path d="M288 175Q276 203 282 241" fill="none" stroke="#7B9E56" strokeWidth="4" strokeLinecap="round" />
            <path d="M274 196q-23 15-14 46q6 17 29 17q14-7 18-23-17 8-32-6-9-7-1-34Z" fill="#E7A06E" />
            <Butterfly x={312} y={231} scale={0.43} turn={21} fill="#DC7763" />
            <g>
                <animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="4s" repeatCount="indefinite" />
                <Butterfly x={601} y={248} scale={1.39} large />
            </g>
            <Butterfly x={415} y={272} scale={0.28} turn={-30} fill="#E7A755" />
            <Butterfly x={755} y={104} scale={0.24} turn={25} fill="#DA856A" />
            <Flowers x={56} y={439} scale={1.4} />
            <Flowers x={368} y={427} scale={0.94} />
            <Flowers x={742} y={437} scale={1.25} />
            <Leaf x={92} y={450} scale={1.29} turn={-35} fill={PINE} />
            <Leaf x={713} y={450} scale={1.14} turn={34} />
            <Leaf x={665} y={449} scale={0.95} turn={-22} fill="#4D8290" />
            <Gutter />
        </>
    )
}

function NibbledLeafFront() {
    return (
        <>
            <path d={nibbledLeaf} fill="#8DAE55" />
            <path d="M39 287Q74 251 169 142M72 253l-9-43m29 28q35 2 65-19m-47-6-3-48m24 22 29-6" stroke="#D6DE87" strokeWidth="3" fill="none" />
            <ellipse cx="107" cy="202" rx="19" ry="9" transform="rotate(-39 107 202)" fill="#577B53" />
            <path d="M93 211q9 0 19-12" stroke="#6B624E" strokeWidth="5" strokeLinecap="round" fill="none" />
        </>
    )
}

function ChrysalisFront() {
    return (
        <>
            <path d={chrysalisShape} fill="#C4CF83" />
            <path d="M217 301q81-35 152-80v45q-21 54-107 66Z" fill="#A7BE72" />
            <path d="M293 169l-1 35" stroke={PINE} strokeWidth="3" />
            <path d="M293 199q31 15 19 45-5 15-18 30-22-9-24-38-2-25 23-37Z" fill="#E9AE69" stroke="#BD7D52" strokeWidth="2" />
            <path d="M274 225q18 9 38-2m-41 14q16 10 41 0m-34 13q13 7 28 1" stroke="#C68755" strokeWidth="2" fill="none" />
            <Leaf x={273} y={314} scale={0.56} turn={-36} />
            <Leaf x={325} y={310} scale={0.53} turn={37} fill={MOSS} />
        </>
    )
}

function WingsFront() {
    return (
        <>
            <path d={foldedWings} fill="#CDD8A0" />
            <path d="M466 317q108 33 278-58l-14 47q-105 117-244 49Z" fill="#A9BC7E" />
            <g transform="rotate(20 608 257)">
                <path d="M568 265Q484 175 542 163Q612 143 654 226Q712 215 705 270Q695 345 608 334Q566 332 568 265Z" fill="#605572" stroke="#4B475D" strokeWidth="4.2" />
                <path d="M569 265Q533 240 541 200m47 70q38-24 48-42m-52 61q40 27 77 13" fill="none" stroke="#AF8C91" strokeWidth="3" />
                <ellipse cx="570" cy="211" rx="28" ry="24" fill="#AEC0B6" />
                <ellipse cx="570" cy="211" rx="18" ry="16" fill="#7896A5" />
                <circle cx="568" cy="211" r="9" fill={INK} />
                <circle cx="565" cy="208" r="3" fill="#F9E9C9" />
                <ellipse cx="657" cy="271" rx="24" ry="21" fill="#9FB8BA" />
                <circle cx="657" cy="271" r="13" fill="#7193A6" />
                <circle cx="657" cy="271" r="7" fill={INK} />
                <circle cx="655" cy="268" r="2.6" fill="#F9E9C9" />
                <path d="M594 178Q635 188 672 232" stroke="#343D54" strokeWidth="9" strokeLinecap="round" fill="none" />
                <path d="M595 179q-7-21-19-21m19 21q6-19 19-18" stroke="#343D54" strokeWidth="2.5" fill="none" />
            </g>
        </>
    )
}

const poolShape = 'M420 248Q432 154 503 143Q560 126 625 142Q722 134 755 169Q787 212 773 268Q756 302 775 336Q781 389 733 409Q667 427 592 405Q552 401 501 414Q438 415 420 370Q439 311 420 248Z'

function Penguins() {
    return (
        <>
            <rect width="800" height="450" fill="#B3C580" />
            <path d="M0 113Q202 96 407 132Q544 152 800 125V0H0Z" fill="#D5DDA0" />
            <path d="M0 394Q235 390 304 280Q384 144 479 130Q583 107 688 123Q769 131 800 170V450H0Z" fill="#F4DEA5" />
            <path d="M0 410Q218 404 308 304Q370 213 427 174Q513 116 667 135Q770 139 800 186V450H0Z" fill="#8BC9D9" />
            <path d={poolShape} fill="#A0D7DE" />
            <path d="M408 348Q507 316 603 341T800 329V450H395Z" fill="#78BCD2" opacity=".63" />
            <Ripples x={119} y={424} scale={0.93} />
            <Ripples x={307} y={363} scale={1.23} />
            <Ripples x={374} y={408} scale={0.68} />
            <Rock x={123} y={174} scale={0.7} fill="#788D86" />
            <Rock x={339} y={185} scale={0.5} fill="#6A8A82" />
            <Rock x={732} y={105} scale={0.58} fill="#64877D" />
            <Grass x={28} y={275} scale={1.65} />
            <Grass x={338} y={224} scale={1.05} />
            <Grass x={590} y={113} scale={0.96} />
            <Penguin x={93} y={351} scale={1.17} />
            <g transform="translate(207 325)">
                <g>
                    <animateTransform attributeName="transform" type="rotate" values="-4;4;-4" dur="2.6s" repeatCount="indefinite" />
                    <Penguin x={0} y={0} scale={1.18} />
                </g>
            </g>
            <Penguin x={344} y={230} scale={0.62} flip />
            <Penguin x={41} y={430} scale={0.69} />
            <Penguin x={732} y={109} scale={0.61} flip />
            <circle cx="266" cy="343" r="21" fill="#DB8553" stroke="#AD6955" strokeWidth="2" />
            <path d="M248 334q20 10 33-3m-35 11q21 10 37-2" stroke="#F7BD73" strokeWidth="2" fill="none" />
            <path d="M530 81h46l-6 38h-34Z" fill="#C98352" />
            <path d="M532 84q19 28 42 2" stroke="#FFF0CA" strokeWidth="3" fill="none" />
            <Fish x={547} y={83} scale={0.46} turn={-52} />
            <Fish x={564} y={79} scale={0.43} turn={-75} />
            <g>
                <animateTransform attributeName="transform" type="translate" values="-8 0;9 0;-8 0" dur="4.8s" repeatCount="indefinite" />
                <Penguin x={500} y={270} scale={0.67} turn={68} />
                <Penguin x={648} y={328} scale={0.74} turn={-58} flip />
            </g>
            <Fish x={574} y={279} scale={0.49} turn={-8} />
            <Fish x={681} y={246} scale={0.57} turn={21} />
            <Fish x={481} y={330} scale={0.55} turn={-13} flip />
            <Fish x={721} y={343} scale={0.43} turn={-18} flip />
            <Ripples x={571} y={325} scale={0.91} />
            <Gutter />
        </>
    )
}

function PoolFront() {
    return (
        <>
            <path d={poolShape} fill="#8BC9D9" stroke="#6DACC8" strokeWidth="2" />
            <path d="M426 343Q546 302 669 328Q727 342 769 318L774 342Q782 388 731 407Q663 425 592 404Q553 398 502 413Q444 414 423 369Z" fill="#72B6D0" opacity=".45" />
            <Penguin x={502} y={259} scale={0.73} turn={132} />
            <Penguin x={729} y={146} scale={0.62} turn={-114} />
            <Penguin x={708} y={322} scale={0.85} turn={-35} flip />
            <Ripples x={481} y={258} scale={0.95} />
            <Ripples x={577} y={317} scale={1.03} />
            <Ripples x={657} y={380} scale={0.96} />
            <Ripples x={477} y={380} scale={0.56} />
            <Fish x={541} y={362} scale={0.34} turn={31} />
            <Fish x={721} y={254} scale={0.36} turn={-33} flip />
        </>
    )
}

const tyreShape = 'M60 224a134 133 0 1 0 268 0a134 133 0 1 0-268 0Z'
const gorillaArms = 'M461 219Q474 191 497 196Q531 208 566 235Q608 203 668 194Q708 179 732 198Q754 216 733 237Q750 249 738 262Q753 285 724 289Q697 315 660 309Q623 306 596 284Q550 318 509 304Q466 290 461 219Z'

function Primates() {
    return (
        <>
            <rect width="400" height="450" fill="#F6ECD4" />
            <rect x="400" width="400" height="450" fill="#DBE6D4" />
            <path d="M0 356Q112 332 225 346T400 369V450H0Z" fill="#CFD19A" />
            <path d="M400 338Q593 325 800 349V450H400Z" fill="#EBC780" />
            <path d="M0 76Q134 124 255 68Q302 47 400 57" stroke="#70514B" strokeWidth="12" fill="none" />
            <path d="M45 99Q152 146 289 112M165 67Q243 105 367 66M404 102Q511 196 774 142M780 0Q786 103 712 149" stroke="#AE815A" strokeWidth="5" fill="none" />
            <path d="M213 68q2 68 6 142M139 91q-7 74 8 134" stroke="#B7845B" strokeWidth="7" fill="none" />
            <Sprig x={-5} y={-17} scale={0.78} />
            <Sprig x={384} y={-34} scale={0.98} flip />
            <Monkey x={194} y={298} scale={1.12} turn={-11} />
            <Monkey x={345} y={164} scale={0.44} turn={18} flip />
            <Monkey x={42} y={339} scale={0.45} turn={-9} />
            <path d="M111 385q48 8 62-20q3 30-30 35q-24 3-32-15m60 25q24-11 27-26q5 29-19 34q-9 1-8-8" fill="#E9AC51" stroke="#A97944" strokeWidth="2" />
            <circle cx="246" cy="399" r="15" fill="#CC7460" />
            <path d="M244 386q-1-9 4-15" stroke={PINE} fill="none" strokeWidth="3" strokeLinecap="round" />
            <Grass x={46} y={429} scale={0.87} />
            <Grass x={333} y={401} scale={1.15} />
            <Fence x={470} y={149} width={320} color="#9DACA0" />
            <ellipse cx="613" cy="337" rx="134" ry="20" fill="#B39370" opacity=".37" />
            <path d="M490 293Q478 242 489 197Q498 159 537 165Q592 141 657 163Q689 159 725 182Q759 206 739 253L736 298Q758 329 725 350Q697 367 661 340L603 324Q539 370 502 345Q471 326 490 293Z" fill="#575363" />
            <path d="M536 217Q586 174 650 218Q677 241 649 286Q617 323 552 299Q516 283 536 217Z" fill="#7F7985" />
            <GorillaFace x={587} y={157} scale={1.23} />
            <GorillaFace x={588} y={249} scale={0.6} asleep />
            <path d="M721 275Q702 265 697 288Q692 288 688 284Q680 279 677 292L678 318Q675 338 695 344Q719 352 727 327Z" fill="#ACA7AD" />
            <path d="M686 300q5-8 9-4m4-5q5-8 10-4m0 6q5-6 10-3" fill="none" stroke="#716975" strokeWidth="2.7" />
            <path d="M435 411q32 9 47-16q-3 32-35 33q-10-3-12-17Z" fill="#F4B953" stroke="#B28243" strokeWidth="2" />
            <Rock x={765} y={359} scale={0.26} fill="#AC9C87" />
            <Gutter />
        </>
    )
}

function TyreFront() {
    return (
        <>
            <path d={`${tyreShape} M156 222a38 38 0 1 0 76 0a38 38 0 1 0-76 0Z`} fillRule="evenodd" fill="#536F8D" stroke="#435D7C" strokeWidth="4" />
            <path d="M72 198Q88 139 131 120m110-5q51 15 74 66M79 262q13 35 47 64m114 9q44-23 68-66" stroke="#88A2B0" strokeWidth="8" fill="none" strokeLinecap="round" opacity=".65" />
            <path d="M80 177l35 16m-14-50 29 26m-8-47 26 27m134 1-32 31m51-11-33 25m43 0-34 18M75 252l42-9m-28 38 34-22m144 18 30 17m-46 9 23 23" stroke="#405C7D" strokeWidth="3" fill="none" />
            <path d="M188 93l5 89 11-1-4-89Z" fill="#BE9163" stroke="#856B54" strokeWidth="2" />
        </>
    )
}

function GorillaArmsFront() {
    return (
        <>
            <path d={gorillaArms} fill="#575363" stroke="#4A4659" strokeWidth="3" />
            <path d="M469 221Q498 247 547 262Q572 275 602 277M726 209Q666 233 643 266q-18 22-43 23" stroke="#716B7B" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M620 267l29 20m-19-28 31 18m-21-28 30 14m-126-9-25 19m38-14-23 22m40-17-24 22" stroke="#484557" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
    )
}

const parrotLeaf = 'M439 417Q432 311 482 250Q549 172 764 188Q785 240 773 285Q755 365 681 402Q588 442 439 417Z'

function Parrots() {
    return (
        <>
            <rect width="800" height="450" fill="#F8EDD0" />
            <path d="M0 405Q102 347 249 398Q380 437 538 382Q688 365 800 388V450H0Z" fill="#D5DDAF" />
            <path d="M-9 160Q98 151 174 78Q228 29 308 19M-4 352Q212 408 355 282Q461 170 528 153Q673 116 818 154M406 448Q488 402 542 366Q649 340 800 349" stroke="#75544D" strokeWidth="15" fill="none" strokeLinecap="round" />
            <path d="M0 157Q99 150 170 84M0 349Q203 398 350 279Q465 160 528 150Q679 116 806 147M404 441Q538 332 799 341" stroke="#A27661" strokeWidth="3" fill="none" strokeLinecap="round" />
            <Parrot x={60} y={150} scale={0.79} fill="#E4A94B" wing="#5E9ABD" />
            <Parrot x={27} y={345} scale={0.69} fill="#86A658" wing="#477E72" />
            <Parrot x={343} y={277} scale={0.91} flip fill="#F0BE51" wing="#659DC4" />
            <Parrot x={441} y={195} scale={0.83} fill="#8EB05D" wing="#528975" />
            <Parrot x={528} y={159} scale={0.75} flip fill="#CC6A61" wing="#A94E58" />
            <Parrot x={601} y={150} scale={0.67} flip fill="#D89058" wing="#D4AC66" />
            <Parrot x={775} y={158} scale={0.86} flip fill="#83A858" wing="#43877D" />
            <Sprig x={7} y={-34} scale={0.85} />
            <Sprig x={822} y={-56} scale={0.83} flip />
            <Sprig x={284} y={-41} scale={0.75} />
            <path d={parrotLeaf} fill="#E8E8B7" />
            <Parrot x={530} y={353} scale={1.15} fill="#587BBC" wing="#47639E" nut />
            <path d="M455 374Q523 351 613 350" stroke="#866155" strokeWidth="11" fill="none" strokeLinecap="round" />
            <Leaf x={461} y={410} scale={0.96} turn={-45} fill="#6B9B88" />
            <Leaf x={711} y={406} scale={0.59} turn={48} fill="#95AA61" />
            <Leaf x={356} y={450} scale={1.24} turn={-27} fill="#83AD74" />
            <Leaf x={392} y={438} scale={1.07} turn={15} fill="#6F9F8A" />
            <Leaf x={785} y={450} scale={1.15} turn={16} fill="#4C8291" />
            <Butterfly x={153} y={421} scale={0.17} turn={-15} fill="#D78A76" />
            <Gutter />
        </>
    )
}

function ParrotLeafFront() {
    return (
        <>
            <path d={`${parrotLeaf} M559 288q18-19 42-12q17 5 5 17q-16 14-41 11q-15-3-6-16Z`} fillRule="evenodd" fill="#527D53" stroke="#3E704B" strokeWidth="2" />
            <path d="M451 408Q505 373 559 324Q635 276 761 196M492 379q14-21 12-58m56 6q26 11 69 8m-19-42q17-35 10-57m52 29q34 9 66-6" stroke="#A9C07D" strokeWidth="3" strokeOpacity=".62" fill="none" />
            <path d="M464 416q131 30 224-17q41-24 66-60q-135 80-290 77Z" fill="#436D4E" />
        </>
    )
}

const torchShape = 'M24 171L366 285L24 402Z'
const stableShape = 'M506 182h246v212H506Z'

function ZooAtNight() {
    return (
        <>
            <rect width="800" height="450" fill="#344667" />
            <path d="M0 225Q144 156 269 204Q382 224 508 174Q670 125 800 199V450H0Z" fill="#4B6080" />
            <path d="M0 364Q208 300 446 351Q647 394 800 340V450H0Z" fill="#687F9A" />
            <path d="M0 418Q210 350 348 373Q463 412 800 407V450H0Z" fill="#3B5676" />
            <Crescent x={754} y={70} r={25} fill="#F8E5A7" />
            <Stars stars={[[377, 42, 4], [355, 132, 5], [683, 71, 4], [750, 107, 3], [786, 118, 4], [410, 104, 4], [297, 123, 3]]} />
            <Sprig x={-10} y={-65} scale={0.82} dark />
            <Sprig x={782} y={-44} scale={0.74} dark flip />
            <Sprig x={397} y={-59} scale={0.71} dark />
            <path d="M350 202q18-29 37 0m-10-10 9 7 8-8m-8 8-1 12" stroke="#263C59" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M440 392Q480 339 439 272Q427 314 422 402" fill="#344E69" />
            <path d="M395 289Q379 261 405 235Q398 197 431 196Q467 193 473 222Q508 232 490 268Q477 301 440 295Q416 309 395 289Z" fill="#60658C" />
            <Fence x={284} y={314} width={212} color="#2B455F" />
            <path d="M485 399V182L627 105L773 182V400Z" fill="#87A1B0" stroke="#637891" strokeWidth="4" />
            <path d="M476 181L628 103L781 181Z" fill="#657195" stroke="#586488" strokeWidth="4" />
            <path d="M520 159h215m-177-19h139m-110-16h71" stroke="#8C92AF" strokeWidth="2" />
            <rect x="615" y="98" width="26" height="40" rx="3" fill="#ADB3BE" />
            <circle cx="628" cy="113" r="9" fill="#F3E5BD" stroke="#5F6B80" strokeWidth="2" />
            <path d="M628 107v6h4" stroke="#5F6B80" strokeWidth="1.5" fill="none" />
            <path d={stableShape} fill="#46516A" />
            <path d="M509 363Q623 335 752 350V395H506Z" fill="#B39B74" />
            <path d="M518 378l12-4m6 11 14-5m141 4 18 2m9-14 12 3m-112 9 12 1" stroke="#DAC49A" strokeWidth="2" strokeLinecap="round" />
            <Elephant x={596} y={355} scale={0.91} asleep fill="#8DA4B7" />
            <Elephant x={674} y={367} scale={0.57} asleep fill="#A7B3C6" />
            <Zzz x={657} y={272} color="#E7EFF7" />
            <Zzz x={714} y={315} size={0.64} color="#E7EFF7" />
            <path d={torchShape} fill="#F3D587" />
            <path d="M24 346L366 285L24 402Z" fill="#D3AE6C" opacity=".6" />
            <Tiger x={139} y={327} scale={0.9} />
            <path d="M366 285l14 10 9-16-17-4Z" fill="#E6BE77" />
            <path d="M380 286q25-12 34-4" stroke="#33435B" strokeWidth="10" strokeLinecap="round" />
            <circle cx="412" cy="245" r="12" fill="#D6BCA6" />
            <path d="M400 245q-4-14 13-17q12 3 13 13Z" fill="#384967" />
            <path d="M400 260q14-7 26 5l2 49-35 1Z" fill="#526783" />
            <path d="M401 312l-6 29m24-29 6 29" stroke="#34435B" strokeWidth="8" strokeLinecap="round" />
            <Leaf x={20} y={444} scale={1.3} turn={12} fill="#456C73" />
            <Leaf x={43} y={449} scale={0.93} turn={43} fill="#5C7B7D" />
            <Rock x={290} y={433} scale={0.48} fill="#596587" />
            <Grass x={757} y={444} scale={1.43} fill="#9DACA8" />
            <Gutter />
        </>
    )
}

function TorchFront() {
    return (
        <>
            <path d={torchShape} fill="#596282" />
            <path d="M24 171L366 285L24 357Z" fill="#596989" />
            <path d="M26 343q54-52 103-12q68-28 110-22L24 402Z" fill="#445975" />
            <path d="M23 347q38-9 93-13m86-17 40-9" fill="none" stroke="#708398" strokeWidth="3" strokeLinecap="round" />
            <Leaf x={50} y={380} scale={1.05} turn={-20} fill="#476E70" />
            <Leaf x={65} y={372} scale={0.85} turn={38} fill="#658782" />
        </>
    )
}

function StableFront() {
    return <Gate x={506} y={182} w={246} h={212} fill="#557589" />
}

const giraffeDoor: Pick<FlapPanel, 'y' | 'w' | 'h' | 'angle' | 'back'> = { y: 132, w: 170, h: 277, angle: 120, back: '#AAA293' }

export const INSIDE_THE_ZOO_ART: BookArt = {
    cover: { Base: Cover, flaps: {} },
    visit: {
        Base: Visit,
        flaps: {
            panda: [{ x: 204, y: 117, w: 170, h: 155, hinge: 'top', angle: 122, shape: pandaBush, Front: PandaFront, back: '#6A9256' }],
            'lion-gate': [{ x: 596, y: 198, w: 182, h: 215, hinge: 'right', angle: 123, Front: LionGateFront, back: '#52677B' }],
        },
    },
    'tall-and-big': {
        Base: TallAndBig,
        flaps: {
            'giraffe-doors': [
                { ...giraffeDoor, x: 16, hinge: 'left', shape: giraffeLeft, Front: GiraffeLeftDoor },
                { ...giraffeDoor, x: 186, hinge: 'right', shape: giraffeRight, Front: GiraffeRightDoor },
            ],
            'elephant-water': [{ x: 635, y: 163, w: 142, h: 149, hinge: 'right', angle: 120, shape: elephantSplash, Front: ElephantWaterFront, back: '#88BDD0' }],
        },
    },
    butterflies: {
        Base: Butterflies,
        flaps: {
            'nibbled-leaf': [{ x: 22, y: 120, w: 168, h: 190, hinge: 'left', angle: 124, shape: nibbledLeaf, Front: NibbledLeafFront, back: '#708E54' }],
            chrysalis: [{ x: 216, y: 159, w: 156, h: 177, hinge: 'bottom', angle: 118, shape: chrysalisShape, Front: ChrysalisFront, back: '#95A767' }],
            wings: [{ x: 447, y: 150, w: 305, h: 230, hinge: 'bottom', angle: 126, shape: foldedWings, Front: WingsFront, back: '#645975' }],
        },
    },
    penguins: {
        Base: Penguins,
        flaps: {
            pool: [{ x: 420, y: 132, w: 357, h: 285, hinge: 'bottom', angle: 126, shape: poolShape, Front: PoolFront, back: '#7CB8D2' }],
        },
    },
    primates: {
        Base: Primates,
        flaps: {
            tyre: [{ x: 60, y: 91, w: 268, h: 266, hinge: 'left', angle: 123, shape: tyreShape, Front: TyreFront, back: '#526C85' }],
            'gorilla-arms': [{ x: 461, y: 186, w: 292, h: 125, hinge: 'bottom', angle: 119, shape: gorillaArms, Front: GorillaArmsFront, back: '#575363' }],
        },
    },
    parrots: {
        Base: Parrots,
        flaps: {
            'parrot-leaf': [{ x: 439, y: 186, w: 336, h: 233, hinge: 'bottom', angle: 122, shape: parrotLeaf, Front: ParrotLeafFront, back: '#64865C' }],
        },
    },
    night: {
        Base: ZooAtNight,
        flaps: {
            torchlight: [{ x: 24, y: 171, w: 342, h: 231, hinge: 'bottom', angle: 123, shape: torchShape, Front: TorchFront, back: '#555D80' }],
            'stable-door': [{ x: 506, y: 182, w: 246, h: 212, hinge: 'right', angle: 120, shape: stableShape, Front: StableFront, back: '#536A82' }],
        },
    },
}
