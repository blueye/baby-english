import { useId } from 'react'
import type { BookArt } from './bookKit'
import { Crescent, Flit, FONT, Gutter, HappyFace, SleepyFace, Stars, Tower, Zzz } from './bookKit'

const INK = '#20253F'
const PAPER = '#F8E8C9'
const MOON = '#FFE6A0'
const RED = '#A45655'
const MOSS = '#789676'
const FRAME = '#BDD1D5'

type Point = [number, number]
interface Mark {
    x: number
    y: number
    scale?: number
    turn?: number
    flip?: boolean
}

function place({ x, y, scale = 1, turn = 0, flip = false }: Mark) {
    return `translate(${x} ${y}) rotate(${turn}) scale(${flip ? -scale : scale} ${scale})`
}

function Sky({ x = 0, width = 800, top, bottom }: { x?: number; width?: number; top: string; bottom: string }) {
    const id = useId()
    return (
        <>
            <defs><linearGradient id={id} x1="0" x2="0.17" y1="0" y2="1"><stop stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
            <rect x={x} width={width} height="450" fill={`url(#${id})`} />
        </>
    )
}

function Halo({ x, y, r, color = MOON }: { x: number; y: number; r: number; color?: string }) {
    const id = useId()
    return (
        <>
            <defs><radialGradient id={id}><stop stopColor={color} stopOpacity=".66" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient></defs>
            <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
        </>
    )
}

function Starscape({ x = 0, width = 800 }: { x?: number; width?: number }) {
    const points: Array<[number, number, number]> = [[0.04, 99, 6], [0.12, 39, 4], [0.18, 130, 5], [0.27, 80, 4], [0.34, 26, 3], [0.42, 113, 4], [0.62, 37, 4], [0.73, 104, 7], [0.79, 58, 3], [0.9, 84, 5], [0.95, 34, 6], [0.93, 149, 3]]
    return <Stars stars={points.map(([fraction, y, r]) => [x + fraction * width, y, r])} color="#FFECB5" />
}

function Skyline({ x, y, scale = 1, flip, dawn = false }: Mark & { dawn?: boolean }) {
    const buildings: Array<[number, number, number, number, 'spire' | 'step' | undefined]> = [
        [0, 39, 91, 0, 'step'], [41, 39, 143, 0, 'spire'], [81, 45, 69, 4, undefined], [129, 50, 106, 3, 'step'], [180, 32, 76, 1, 'spire'], [214, 39, 58, 1, undefined], [255, 48, 101, 3, 'step'], [306, 51, 134, 0, 'spire'], [360, 40, 84, 2, undefined],
    ]
    return (
        <g transform={place({ x, y, scale, flip })}>
            {buildings.map(([left, width, height, seed, roof], index) => (
                <Tower key={left} x={left} y={-height} w={width} h={height} seed={seed} roof={roof} fill={dawn ? '#68849B' : (index % 2 ? '#273659' : '#314763')} lit={dawn ? '#D4D1C6' : '#D9BD78'} dark={dawn ? '#748EA1' : '#415578'} />
            ))}
        </g>
    )
}

function Leaf({ x, y, scale, turn, flip, color = '#78A5A2' }: Mark & { color?: string }) {
    return (
        <g transform={place({ x, y, scale, turn, flip })}>
            <path d="M0 0C-28-13-32-52 0-84C32-58 31-17 0 0Z" fill={color} />
            <path d="M0 0q-9-35 0-78m-5 53-14-22m14 10 19-24m-17 15-11-16m10 48 20-22" fill="none" stroke="#E1E4CE" strokeWidth="1.6" opacity=".48" />
        </g>
    )
}

function Sprig({ x, y, scale, turn, flip, dawn = false }: Mark & { dawn?: boolean }) {
    return (
        <g transform={place({ x, y, scale, turn, flip })}>
            <path d="M0 0q-7-29 18-63q15-19 9-51" fill="none" stroke={dawn ? '#6D7561' : '#465E7A'} strokeWidth="4" strokeLinecap="round" />
            <Leaf x={0} y={-17} scale={0.61} turn={-55} color={dawn ? '#88A67B' : '#596D92'} />
            <Leaf x={7} y={-44} scale={0.65} turn={50} color={dawn ? '#9CB883' : '#68979D'} />
            <Leaf x={16} y={-59} scale={0.57} turn={-29} color={dawn ? '#597D71' : '#4A688B'} />
            <Leaf x={26} y={-82} scale={0.51} turn={39} color={dawn ? '#7CA18A' : '#82A2AF'} />
        </g>
    )
}

function Seeds({ x, y, scale, turn }: Mark) {
    const spokes: Point[] = [[-14,-2], [-11,-10], [-5,-14], [3,-15], [10,-10], [14,-3]]
    return (
        <g transform={place({ x, y, scale, turn })} stroke="#CADFD5" strokeWidth="1.4" fill="none" strokeLinecap="round">
            <path d="M0 46Q-13 18 0 0" opacity=".75" />
            {spokes.map(([a,b]) => <g key={a}><path d={`M0 1Q${a * 0.5} 0 ${a} ${b}`} /><circle cx={a} cy={b} r="1.8" fill="#DFE8D0" /></g>)}
        </g>
    )
}

function Tree({ x, y, scale, dawn = false }: Mark & { dawn?: boolean }) {
    return (
        <g transform={place({ x, y, scale })}>
            <path d="M-63-77q-44-69 15-103q29-23 60-11q28-20 67 13q32 29 17 68q16 45-27 66q-44 21-87-10q-30 14-45-23Z" fill={dawn ? '#A2B682' : '#6085A5'} />
            <path d="M-2 0q7-59 4-121m3 46q-22-49-45-62m47 41 37-53m-12 21 33-14m-67 46-27-5m31 45 54-33" stroke={dawn ? '#737358' : '#405A77'} strokeWidth="6" fill="none" strokeLinecap="round" />
            {([[ -35, -149, -57], [30,-144,40], [60,-128,30], [-35,-106,-58], [41,-112,55], [63,-88,51], [3,-134,3]] as Array<[number, number, number]>).map(([a,b,angle]) => (
                <Leaf key={b} x={a} y={b} turn={angle} scale={0.31} color={dawn ? '#769A7D' : '#82A4BB'} />
            ))}
        </g>
    )
}

function Streetlamp({ x, y, scale, lit = true }: Mark & { lit?: boolean }) {
    return (
        <g transform={place({ x, y, scale })}>
            {lit && <Halo x={0} y={-146} r={75} />}
            <path d="M0 0v-122m-10 122h20" stroke="#394854" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M-22-157l15-21H7l15 21-9 34h-26Z" fill={lit ? '#FFE5A2' : '#6A8BA7'} stroke="#394854" strokeWidth="3.4" strokeLinejoin="round" />
            <path d="M-22-157H22m-25-16-6 50m12-50 6 50m-13-58h8" stroke="#394854" strokeWidth="2.4" strokeLinecap="round" />
            {lit && <ellipse cx="0" cy="-142" rx="6" ry="10" fill="#FFF5D1" />}
        </g>
    )
}

function Owl({ x, y, scale, asleep = false }: Mark & { asleep?: boolean }) {
    return (
        <g transform={place({ x, y, scale })}>
            <path d="M-39-66q-3-32 39-36q43 5 39 35l-3 42Q32 4 1 6Q-33 5-38-25Z" fill="#99836C" stroke="#685866" strokeWidth="2.2" />
            <path d="M-34-71q5-21 23-20q8 1 12 9q8-11 20-8q17 3 14 23q-4 20-34 34q-32-5-35-38Z" fill="#F3E6C3" />
            {asleep ? <path d="M-24-69q6 7 13 0m21 0q7 7 13 0" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" /> : <>
                <circle cx="-14" cy="-70" r="12" fill="#E6C875" /><circle cx="15" cy="-70" r="12" fill="#E6C875" />
                <circle cx="-13" cy="-69" r="5.6" fill={INK} /><circle cx="14" cy="-69" r="5.6" fill={INK} />
                <circle cx="-15" cy="-72" r="2" fill="#FFF6D5" /><circle cx="12" cy="-72" r="2" fill="#FFF6D5" />
            </>}
            <path d="M-6-60l7 12 7-12q-7-5-14 0Z" fill="#B66F50" />
            <path d="M-25-32l5 4 5-5m9 1 5 4 5-5m8 1 5 4 5-5m-36 15 5 4 5-4m10 0 5 4 5-5" fill="none" stroke="#C6AA89" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M-11 4v7m-5-7v7m24-7v7m5-7v7" stroke="#D0A464" strokeWidth="2.3" strokeLinecap="round" />
        </g>
    )
}

function Fox({ x, y, scale, turn, flip, sniff = false }: Mark & { sniff?: boolean }) {
    return (
        <g transform={place({ x, y, scale, turn, flip })}>
            <path d="M-34-30q-28-24-60-22q-20 5-34 13q23 15 38 26q21 12 57-6Z" fill="#CE784F" />
            <path d="M-128-39q13-11 35-13q-12 12-9 24Z" fill="#F7DCAA" />
            <path d="M-62-31Q-39-54 6-45L35-30Q46-10 22-7h-80q-15 0-12-14Z" fill="#D78652" />
            <path d="M-52-13v26h-8v-30m74 0 3 30h-8L4-14" stroke="#77494E" strokeWidth="5" strokeLinejoin="round" />
            <g transform={sniff ? 'rotate(22 24 -36)' : 'rotate(-17 24 -36)'}>
                <path d="M12-34L-1-67l19 5l9 10l19-17l3 21l44 23l-42 11q-24 4-39-20Z" fill="#E09857" stroke="#9C6452" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M16-34q21 4 48 0l26 9l-46 13q-16 0-28-22Z" fill="#FDE3AE" />
                <path d="M82-31q13 4 12 7l-11 2Z" fill="#553D4D" />
                <path d="M33-39q4 4 9 0" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
                <path d="M8-60l8 4l-3 5Zm32-1-6 9 11-1Z" fill="#F6B68B" />
            </g>
        </g>
    )
}

function Pane({ x, y, w, h, fill = '#567B9C' }: { x: number; y: number; w: number; h: number; fill?: string }) {
    return (
        <>
            <rect x={x} y={y} width={w} height={h} rx="4" fill={fill} stroke={FRAME} strokeWidth="2.8" />
            <path d={`M${x + w / 2} ${y + 2}v${h - 4}M${x + 2} ${y + h / 2}h${w - 4}`} stroke={FRAME} strokeWidth="1.8" opacity=".87" />
        </>
    )
}

function Slats({ x, y, w, h, fill, seam }: { x: number; y: number; w: number; h: number; fill: string; seam: string }) {
    return (
        <>
            <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx="7" fill={fill} stroke={seam} strokeWidth="2" />
            {[0.2, 0.4, 0.6, 0.8].map((offset) => <path key={offset} d={`M${x + w * offset} ${y + 4}v${h - 8}`} stroke={seam} strokeWidth="1.4" opacity=".58" />)}
        </>
    )
}

function Bread({ x, y, scale, turn }: Mark) {
    return (
        <g transform={place({ x, y, scale, turn })}>
            <path d="M-17 4q0-14 17-16q16 1 17 14q1 6-17 7q-18 0-17-5Z" fill="#D39655" stroke="#AB6D59" strokeWidth="1.6" />
            <path d="M-10-5l4 5m3-8 4 6m4-7 4 6" stroke="#F7D39A" strokeWidth="2" strokeLinecap="round" />
        </g>
    )
}

function Cover() {
    return (
        <>
            <Sky top="#282847" bottom="#496D89" />
            <Starscape />
            <Halo x={400} y={74} r={101} />
            <Crescent x={407} y={78} r={40} fill={MOON} glow={false} />
            <text x="400" y="127" textAnchor="middle" fontFamily={FONT} fontSize="18" letterSpacing="5" fill="#F2CA95">PEEP INSIDE</text>
            <Skyline x={0} y={333} />
            <Skyline x={800} y={333} flip />
            <path d="M0 337q119-43 266-15q116 18 244-5t290 14v119H0Z" fill="#6D99A4" />
            <path d="M0 387q146-62 317-20q169 39 308-11q79-23 175-14v108H0Z" fill="#416B86" />
            <path d="M253 450q86-63 373-89q-105 59-115 89Z" fill="#A4B4A1" />
            <Tree x={88} y={440} scale={1.03} />
            <Tree x={684} y={439} scale={1.16} />
            <Tree x={179} y={380} scale={0.56} />
            <Tree x={546} y={381} scale={0.57} />
            <Owl x={108} y={367} scale={0.45} />
            <Streetlamp x={590} y={409} scale={0.79} />
            <ellipse cx="582" cy="405" rx="73" ry="14" fill="#E0C893" opacity=".46" />
            <Fox x={348} y={408} scale={0.68} />
            <Sprig x={213} y={450} scale={0.51} turn={-15} />
            <Sprig x={704} y={449} scale={0.73} turn={20} />
            <text x="400" y="238" textAnchor="middle" fontFamily={FONT} fontSize="15" fill="#F9EBD5" stroke="#2E3D5A" strokeWidth="3" paintOrder="stroke">Original illustrations by Simona Dimitri</text>
        </>
    )
}

function Baker({ x, y, scarf }: Mark & { scarf: string }) {
    return (
        <g transform={place({ x, y })}>
            <path d="M-12 29q.3-14 12-16q12 2 12 16v16h-24Z" fill={scarf} />
            <path d="M-6 29H7v16H-7Z" fill="#F5E3BA" />
            <HappyFace x={0} y={14} r={11} skin="#F4C99E" />
            <path d="M-10 8q-9-5-5-11q2-4 6-4q0-7 9-6q6-1 9 6q11 0 7 9l-6 5Z" fill="#FFF0D3" stroke="#D2AF8D" strokeWidth="1.3" />
            <path d="M-11 28l-9 9m31-8 8 8" stroke="#F3C9A2" strokeWidth="4" strokeLinecap="round" />
        </g>
    )
}

function Town() {
    return (
        <>
            <Sky top="#28365B" bottom="#547C94" />
            <Starscape />
            <Skyline x={0} y={304} scale={0.98} />
            <Crescent x={330} y={138} r={27} />
            <path d="M0 391q189-9 402 0t398-7v66H0Z" fill="#577A8A" />
            <path d="M0 418h800" stroke="#83A1A6" strokeWidth="3" />
            <path d="M16 210l85-45l89 45v195H16Z" fill="#7897AB" />
            <path d="M15 213l86-47l88 44" stroke="#536D87" strokeWidth="8" fill="none" />
            <path d="M193 229l68-60l113 60v176H193Z" fill="#948096" />
            <path d="M190 228l71-59l113 58" stroke="#686486" strokeWidth="8" fill="none" />
            <path d="M21 353h18m118-35h16m-144 60h10m299-98h31m-152-38h28m122 96h16" stroke="#C7C8D1" strokeWidth="4" opacity=".29" />
            <Pane x={50} y={221} w={93} h={92} fill="#876B8C" />
            <path d="M54 227h85v81H54Z" fill="#B38D94" />
            <path d="M53 266h85v43H53Z" fill="#776D95" />
            <path d="M54 293q17-25 42-20q30-3 43 17v16H54Z" fill="#BEC4AC" />
            <SleepyFace x={103} y={273} r={13} />
            <Zzz x={120} y={257} size={0.48} color="#FFF0BC" />
            <Pane x={193} y={260} w={38} h={46} fill="#49758F" />
            <rect x="235" y="246" width="106" height="155" rx="10" fill="#646688" />
            <rect x="240" y="283" width="95" height="114" rx="7" fill="#454C69" />
            <ellipse cx="293" cy="362" rx="31" ry="16" fill="#DBC092" />
            <ellipse cx="292" cy="350" rx="25" ry="13" fill="#B58472" />
            <path d="M282 351q-6-11-15-4q-6 6 5 10q9 4 16-4m3 1q7-5 14-4" stroke="#79576A" fill="none" strokeWidth="4" strokeLinecap="round" />
            <Zzz x={305} y={326} size={0.59} color="#E6D8AA" />
            <rect x="445" y="153" width="322" height="248" rx="11" fill="#536986" />
            <path d="M426 154l39-27h250l65 27Z" fill="#687193" stroke="#B3B2A9" strokeWidth="3" />
            <path d="M703 131v-31h24v35" fill="#9B706C" />
            <path d="M714 94q13-16-8-19q-26-6-41 9" fill="none" stroke="#D7D0BF" opacity=".42" strokeWidth="12" strokeLinecap="round" />
            <rect x="448" y="162" width="317" height="141" rx="7" fill="#E6BC7E" />
            <rect x="456" y="201" width="302" height="69" rx="7" fill="#F3CF90" />
            {([[482, '#B46263'], [530, '#657F87'], [579, '#759279'], [624, '#7B6D86']] as const).map(([x,scarf]) => <Baker key={x} x={x} y={203} scarf={scarf} />)}
            <path d="M459 251h186v15H459Z" fill="#A77668" />
            <path d="M671 204h69v58h-69Z" fill="#597086" stroke="#C7C4A3" strokeWidth="3" />
            <path d="M682 215h46v34h-46Z" fill="#BB7860" />
            <Bread x={702} y={239} scale={0.66} />
            <Bread x={532} y={246} scale={0.64} />
            <Bread x={602} y={246} scale={0.68} />
            <path d="M459 317h111v71H459Z" fill="#587889" stroke="#9AB5B8" strokeWidth="3" />
            <path d="M462 350h105" stroke="#A3BBBB" strokeWidth="2" />
            <Bread x={483} y={339} scale={0.76} /><Bread x={535} y={339} scale={0.82} /><Bread x={502} y={373} scale={0.83} /><Bread x={548} y={372} scale={0.57} />
            <Gutter />
        </>
    )
}

function TownWindow() {
    return (
        <>
            <Slats x={43} y={221} w={102} h={92} fill="#526B89" seam="#3E536F" />
            <Pane x={50} y={228} w={88} h={75} fill="#537593" />
            <path d="M54 231l28 40-10 26H54Zm80 0-29 40 10 26h19Z" fill="#9BB5BF" opacity=".56" />
        </>
    )
}

function TownDoor() {
    return (
        <>
            <Slats x={234} y={246} w={110} h={155} fill="#626883" seam="#4C5675" />
            <Pane x={267} y={258} w={44} h={57} fill="#6F8EA7" />
            <path d="M315 339h13" stroke="#DEBA7F" strokeWidth="5" strokeLinecap="round" />
        </>
    )
}

function BakeryFront() {
    return (
        <>
            <rect x="446" y="161" width="320" height="240" rx="7" fill="#65798F" stroke="#526B83" strokeWidth="2.5" />
            <path d="M447 203h317M447 271h317M447 315h317M462 165v35m68 6v63m80 3v40m68-146v36m59 68v41m-218 5v82" fill="none" stroke="#8296A8" strokeWidth="2.3" opacity=".57" />
            <Pane x={465} y={194} w={88} h={87} fill="#FFDE90" />
            <Pane x={566} y={194} w={82} h={87} fill="#F8CF82" />
            <Pane x={656} y={194} w={88} h={87} fill="#F5C989" />
            <rect x="577" y="304" width="68" height="93" rx="6" fill="#465E75" stroke={FRAME} strokeWidth="3" />
            <Pane x={589} y={313} w={44} h={45} fill="#EABE7F" />
            <path d="M626 372h8" stroke="#EDC892" strokeWidth="3" strokeLinecap="round" />
            <path d="M452 182h308" stroke="#3E5976" strokeWidth="7" />
        </>
    )
}

function Moth({ color }: { color: string }) {
    return (
        <>
            <path d="M0 2q-21-2-23-17q-2-16 12-10q10 5 11 20q2-15 12-20q13-5 11 10q-2 15-23 17Z" fill={color} stroke="#695C66" strokeWidth="1.5" />
            <path d="M0 2q-16-9-14 2q1 10 14 1q12 9 14-1q2-10-14-2Z" fill="#F3C886" />
            <ellipse cx="0" cy="-4" rx="3" ry="11" fill="#624E5F" />
            <path d="M-1-12l-4-5m6 5 4-5" stroke="#624E5F" fill="none" strokeWidth="1.4" />
            <circle cx="-13" cy="-16" r="3.3" fill="#DCA981" /><circle cx="13" cy="-16" r="3.3" fill="#DCA981" />
        </>
    )
}

function GlowWorm({ x, y, scale, turn }: Mark) {
    return (
        <g transform={place({ x, y, scale, turn })}>
            <Halo x={-14} y={0} r={25} color="#DFF2A1" />
            <path d="M-15 1q6 8 17 4q10-3 9-9q-2-8-10-4q-7 5-7 1Z" fill="#87A47B" stroke="#445D67" strokeWidth="1.3" />
            <circle cx="-14" cy="0" r="5.3" fill="#F5E77C">
                <animate attributeName="opacity" values="1;.55;1" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="7" cy="-5" r="1.1" fill={INK} />
        </g>
    )
}

function Bat({ x, y, scale, turn, open = false }: Mark & { open?: boolean }) {
    return (
        <g transform={place({ x, y, scale, turn })}>
            {open
                ? <>
                    <path d="M-8 4Q-39-33-124-45q20 20 22 49q26-15 44 17q20-17 42 13L1 20L16 34q23-27 43-13q17-31 43-17q2-29 22-49Q45-36 8 4Z" fill="#40506A" stroke="#334057" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M-14 13Q-44-13-111-39m97 54Q-42 4-56 19M14 13Q44-13 111-39M14 15Q42 4 56 19" fill="none" stroke="#687794" strokeWidth="2.3" strokeLinecap="round" />
                </>
                : <path d="M-4-57q-53 24-33 79q11 32 37 29q34-4 42-35Q55-22 8-57Z" fill="#415371" stroke="#2F3F59" strokeWidth="2" />}
            <path d="M-21-12l-7-25l18 12q11-7 21 0l18-11l-7 26q9 25-17 33q-19 2-29-10q-8-15 3-25Z" fill="#56556E" />
            <path d="M-22 0q4-14 14-9q6 3 8 11q7-17 17-10q10 8 3 20q-8 10-20 7q-12 2-20-7q-4-6-2-12Z" fill="#D4B392" />
            <path d={open ? 'M-10 2h.3m20 0h.3' : 'M-13 4q3 3 6 0m14 0q3 3 6 0'} stroke={INK} strokeWidth={open ? 3 : 1.8} fill="none" strokeLinecap="round" />
            <path d="M-3 7q3-4 6 0q-2 5-6 0Z" fill={INK} />
            <path d="M-4 13q4 4 8 0" fill="none" stroke={INK} strokeWidth="1.2" />
        </g>
    )
}

const lightDisk = 'M45 229q-4-62 40-94q43-30 108-30q72-3 120 31q51 37 44 94q2 59-49 90q-39 28-105 28q-67 1-109-26q-45-30-49-93Z'
const batFold = 'M510 210q20-47 84-45q70-8 104 31q23 27 11 71q-15 55-85 72q-52 12-93-12q-44-27-21-117Z'

function Lights() {
    return (
        <>
            <Sky x={0} width={400} top="#293D67" bottom="#5A7E96" />
            <Sky x={400} width={400} top="#F3E5C9" bottom="#E3D4B4" />
            <Starscape width={398} />
            <Skyline x={5} y={343} scale={0.93} />
            <path d="M0 352q58-27 168-17q80 14 232-5v120H0Z" fill="#405D78" />
            <path d={lightDisk} fill="#E2B96E" />
            <Halo x={200} y={199} r={122} color="#FFF2B2" />
            <Streetlamp x={200} y={356} scale={1.11} />
            <Flit path="M136 219a65 41 0 1 0 130 0a65 41 0 1 0-130 0" dur={6.4}><g transform="scale(.71)"><Moth color="#7795A0" /></g></Flit>
            <Flit path="M266 224a61 42 0 1 0-122 0a61 42 0 1 0 122 0" dur={8.6} begin={0.4}><g transform="scale(.66)"><Moth color="#D49569" /></g></Flit>
            <Flit path="M191 258a51 53 0 1 0 34-99a51 53 0 1 0-34 99" dur={10} begin={0.7}><g transform="scale(.52)"><Moth color="#779775" /></g></Flit>
            <Sprig x={24} y={450} scale={0.67} /><Sprig x={190} y={448} scale={0.8} /><Sprig x={369} y={446} scale={0.73} />
            <GlowWorm x={69} y={354} scale={1.15} />
            <GlowWorm x={295} y={354} scale={0.75} turn={-12} />
            <GlowWorm x={348} y={332} scale={0.84} turn={13} />
            <path d="M805 85q-51 54-159 38q-129-16-239 24m226-24q-31-40-85-61m186 62q15 25 60 50" stroke="#5B6069" fill="none" strokeWidth="11" strokeLinecap="round" />
            <Leaf x={460} y={132} scale={0.78} turn={-43} color="#8BAAAA" />
            <Leaf x={533} y={117} scale={0.51} turn={45} color="#6E869A" />
            <Leaf x={709} y={127} scale={0.82} turn={-20} color="#5D8491" />
            <Leaf x={759} y={140} scale={0.79} turn={101} color="#879DAA" />
            <Leaf x={789} y={91} scale={0.68} turn={-67} color="#64788B" />
            <Bat x={491} y={175} scale={0.43} turn={180} />
            <Bat x={741} y={192} scale={0.36} turn={180} />
            <path d="M521 289q77-42 171 39" stroke="#AC9C91" opacity=".42" strokeWidth="2" fill="none" />
            <Bat x={607} y={246} scale={0.83} open />
            <Sprig x={798} y={410} scale={0.73} flip turn={13} />
            <Gutter />
        </>
    )
}

function LightFront() {
    return (
        <>
            <path d={lightDisk} fill="#577A9E" />
            <path d="M47 256q27-15 63-11q22-15 52 2q26-10 57 4q43 5 136-10q-8 50-47 79q-49 32-112 26q-61 5-103-26q-37-27-46-64Z" fill="#456482" />
            <Streetlamp x={200} y={356} scale={1.11} lit={false} />
            <g transform="translate(109 176) rotate(-24) scale(.3)"><Moth color="#8CA5AA" /></g>
            <g transform="translate(280 237) rotate(14) scale(.35)"><Moth color="#789AA8" /></g>
            <g transform="translate(113 289) rotate(-27) scale(.28)"><Moth color="#97ACAC" /></g>
            <path d="M92 204h.2m38-61h.2m144 24h.2m-2 119h.2m49-75h.2" stroke="#DFD39D" strokeWidth="4" strokeLinecap="round" />
        </>
    )
}

function BatFront() {
    return (
        <>
            <path d={batFold} fill="#B4B9AB" stroke="#A7ADAA" strokeWidth="2" />
            <path d="M601 167q6-16 7-38" stroke="#555C6F" strokeWidth="4" fill="none" />
            <Bat x={607} y={250} turn={180} scale={1.36} />
            <Leaf x={523} y={303} scale={0.75} turn={-28} color="#83A1A4" />
            <Leaf x={691} y={205} scale={0.55} turn={95} color="#688C9B" />
        </>
    )
}

function FlyingOwl() {
    return (
        <>
            <path d="M170 213Q113 141 20 111Q4 129 24 150L51 181Q41 198 61 207L88 221Q83 243 104 245L175 261Zm84 1q66-87 150-109q18 13 3 31l-31 32q10 17-11 29l-30 14q-2 25-22 24l-63 21Z" fill="#C5A880" stroke="#927764" strokeWidth="3" />
            <path d="M31 133q60 14 137 100m-106-57q51 16 104 65m-78-24q44 9 80 30m230-126q-61 21-137 113m108-63q-52 27-110 68m76-28q-48 17-76 37" stroke="#E6CFA1" strokeWidth="3.1" fill="none" strokeLinecap="round" />
            <path d="M189 247l-38 38q30 21 74-3l18-24Z" fill="#AB8972" stroke="#897062" strokeWidth="2" />
            <Owl x={218} y={267} scale={1.36} />
        </>
    )
}

function Mouse({ x, y, scale, flip, turn, color = '#CDA77D' }: Mark & { color?: string }) {
    return (
        <g transform={place({ x, y, scale, flip, turn })}>
            <path d="M-38 0q-25 18-48 4q-11-6-16 0" stroke="#D5AA98" fill="none" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-17" cy="-10" rx="38" ry="21" fill={color} />
            <path d="M10-25Q26-25 43-9Q30 5 10 2Q-2-9 10-25Z" fill={color} />
            <ellipse cx="8" cy="-26" rx="10" ry="13" fill={color} />
            <ellipse cx="9" cy="-27" rx="5.5" ry="7.9" fill="#EAB394" />
            <circle cx="25" cy="-16" r="3.1" fill={INK} />
            <circle cx="42" cy="-9" r="3" fill="#594155" />
            <path d="M31-7l18-1m-18 4 16 3m-65-3q10 11 25 5" fill="none" stroke="#8A6B66" strokeWidth="1.3" strokeLinecap="round" />
            <ellipse cx="25" cy="-8" rx="4.5" ry="3.2" fill="#E5A58D" />
        </g>
    )
}

const mouseLeaf = 'M435 335Q417 263 451 207Q538 101 749 123q19 119-44 183q-82 83-270 29Z'

function OwlSpread() {
    return (
        <>
            <Sky top="#354C72" bottom="#667C9B" />
            <path d="M0 308q101-40 229-15q141 24 267-5q153-47 304-3v165H0Z" fill="#455C7B" />
            <path d="M414 366q81-89 236-81q80-8 150 12v153H413Z" fill="#374D6D" />
            <FlyingOwl />
            <Sprig x={462} y={440} scale={1.28} turn={-19} /><Sprig x={761} y={441} scale={1.23} turn={26} flip />
            <Sprig x={428} y={272} scale={0.73} turn={-22} />
            <Sprig x={786} y={249} scale={0.63} turn={34} />
            <Seeds x={500} y={105} scale={0.69} /><Seeds x={757} y={101} scale={0.87} /><Seeds x={689} y={72} scale={0.55} />
            <path d={mouseLeaf} fill="#496B78" />
            <path d="M437 330q103-82 293-112q-11 49-37 75q-78 70-256 37Z" fill="#6E6F77" />
            <path d="M461 323q108-41 250-57" stroke="#BAB799" strokeWidth="2.6" strokeDasharray="2 10" strokeLinecap="round" fill="none" />
            <Mouse x={609} y={267} scale={1.18} />
            <Mouse x={653} y={316} scale={0.81} flip color="#B79993" />
            <Mouse x={500} y={316} scale={0.66} />
            <path d="M669 270q8-17 20-10q6 4 2 13q-12 6-22-3Z" fill="#DDAD69" />
            <path d="M673 260q2-13 14-9q5 2 4 8Z" fill="#807D67" />
            <Gutter />
        </>
    )
}

function MouseLeafFront() {
    return (
        <>
            <path d={mouseLeaf} fill="#6489A1" stroke="#89A7AC" strokeWidth="2.8" />
            <path d="M438 335q93-125 312-208m-274 163-17-69m54 32q50 22 118 24m-79-60 4-63m46 39q67 9 95 21m-53-37 19-44" stroke="#A7BDBE" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M655 234q11-16 22-7q6 6-1 14q-13 7-21-7Z" fill="#506D85" />
            <path d="M661 236q8-9 13-7" stroke="#D0AF83" strokeWidth="2" fill="none" />
        </>
    )
}

function FoxWall() {
    return (
        <>
            <rect width="400" height="450" fill={PAPER} />
            <path d="M0 348q131-44 400-15v117H0Z" fill="#CDCABA" />
            <path d="M23 149h34m17 56h28m190-73h42m38 34h24m-43 35h22m-35 42h36m-364 61h22m315 5h19M34 237h18m13-97h19m278 146h24" stroke="#A4B6B4" strokeWidth="6" strokeLinecap="round" opacity=".55" />
        </>
    )
}

function Boot({ x, y, scale }: Mark) {
    return (
        <g transform={place({ x,y,scale })}>
            <path d="M-24-51h33l-3 34q27 3 31 15q3 10-21 10h-41q-7-1-5-13Z" fill="#C0A558" stroke="#817861" strokeWidth="2" />
            <path d="M-26-49q15-7 35 0l-1 5q-20 5-32-1Z" fill="#5D6E78" />
            <path d="M-31 0q23 3 62-1" fill="none" stroke="#877653" strokeWidth="3" />
        </g>
    )
}

function Frog({ x, y, scale, turn, open = false }: Mark & { open?: boolean }) {
    return (
        <g transform={place({ x,y,scale,turn })}>
            <ellipse cy="4" rx="44" ry="10" fill="#263E56" opacity=".46" />
            <path d="M-20-10q-26-12-33 4q-2 7 17 8h22m36-12q26-12 33 4q2 7-16 8H17" fill="#799A75" stroke="#416F68" strokeWidth="2" />
            <path d="M-34-28q6-27 34-27q27 0 33 26q8 28-34 28q-41-2-33-27Z" fill="#90AD73" />
            <path d="M-35-30q-14-8-7-22q5-10 15-9q6-8 15-8q13-1 18 4q16-6 24 6q16 2 14 15q0 13-17 18q-32 12-62-4Z" fill="#A6BB7B" stroke="#608879" strokeWidth="1.8" />
            <circle cx="-22" cy="-57" r="4.5" fill="#F7E7A5" /><circle cx="22" cy="-56" r="4.5" fill="#F7E7A5" />
            <circle cx="-21" cy="-58" r="2.1" fill={INK} /><circle cx="21" cy="-57" r="2.1" fill={INK} />
            {open ? <><ellipse cy="-38" rx="23" ry="11" fill="#6F5366" /><ellipse cy="-33" rx="12" ry="4.5" fill="#C68F92" /></> : <path d="M-24-42q24 16 49 0" fill="none" stroke="#466D63" strokeWidth="2.1" strokeLinecap="round" />}
            <path d="M-18-24q1 14 5 24m31-24q-1 14-5 24" stroke="#537D6D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </g>
    )
}

const reedsLeft = 'M427 257q-3-45 30-68q-1-38 32-42q25-1 37 21q45-17 63 26q11 28-7 46q27 39 8 71q-18 29-60 27q-41 32-68 11q-40-18-35-92Z'
const reedsRight = 'M611 243q-12-39 23-61q14-29 40-34q35-3 43 26q37 1 49 30q13 32-8 53q19 42-5 70q-24 36-60 22q-19 22-47 3q-52-9-35-109Z'

function FoxSpread() {
    return (
        <>
            <FoxWall />
            <Sky x={400} width={400} top="#273D62" bottom="#3C686E" />
            <Fox x={193} y={327} scale={1.19} sniff />
            <Boot x={326} y={333} scale={0.86} />
            <Seeds x={44} y={369} scale={0.72} /><Sprig x={367} y={449} turn={22} scale={0.77} />
            <path d="M411 344q26-61 69-65q59-7 76-58q39-57 120-58q65 6 124 68v219H400Z" fill="#537B8E" />
            <path d="M408 382q71-27 129 0q168 47 263-33v101H400Z" fill="#3F626D" />
            <path d="M400 113q102-7 183-6q153 6 217-16" fill="none" stroke="#466887" strokeWidth="8" />
            <path d="M587 91h68v15h-68Z" fill="#9A676A" /><path d="M659 91h46v15h-46Z" fill="#758FA2" />
            <path d="M595 95h8m13 0h8m13 0h8m24 0h9m12 0h8" stroke="#E5C48C" strokeWidth="3" />
            <Seeds x={427} y={389} scale={0.7} /><Seeds x={784} y={337} scale={0.61} />
            <Frog x={502} y={334} scale={1.08} open />
            <Frog x={657} y={307} scale={0.83} turn={-9} />
            <Frog x={724} y={333} scale={0.87} turn={10} />
            <path d="M436 358q38 7 75-1m98 13q58 9 126-5m-161 38q33 8 62 3" stroke="#94B4B4" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <Sprig x={738} y={444} scale={0.55} flip /><Sprig x={465} y={448} scale={0.65} turn={-25} />
            <Gutter />
        </>
    )
}

function FoxFront() {
    return (
        <>
            <FoxWall />
            <Fox x={190} y={327} scale={1.22} turn={-4} />
            <Boot x={326} y={333} scale={0.86} />
        </>
    )
}

function ReedCover({ side }: { side: 'left' | 'right' }) {
    const x = side === 'left' ? 425 : 606
    return (
        <>
            <path d={side === 'left' ? reedsLeft : reedsRight} fill={side === 'left' ? '#507587' : '#5B8790'} stroke="#416778" strokeWidth="2" />
            <path d={`M${x + 24} 350q9-54 53-95m17 95q2-44 34-65`} stroke="#A1BCAC" strokeWidth="2.4" fill="none" />
            <Sprig x={x + 62} y={352} scale={0.51} turn={-11} />
            <Sprig x={x + 119} y={335} scale={0.51} turn={24} />
            <Seeds x={x + 137} y={193} scale={0.57} />
            <Seeds x={x + 26} y={295} scale={0.55} />
        </>
    )
}

const FrogLeft = () => <ReedCover side="left" />
const FrogRight = () => <ReedCover side="right" />

function Tracks({ y, x = 0, w = 800 }: { y: number; x?: number; w?: number }) {
    return (
        <g strokeLinecap="round" fill="none">
            <path d={`M${x} ${y + 5}h${w}`} stroke="#3C3F55" strokeWidth="13" />
            <path d={`M${x} ${y + 4}h${w}`} stroke="#A38680" strokeWidth="8" strokeDasharray="3 16" />
            <path d={`M${x} ${y}h${w}M${x} ${y + 9}h${w}`} stroke="#89878F" strokeWidth="1.7" />
        </g>
    )
}

function Wheel({ x, y, scale }: Mark) {
    return (
        <g transform={place({ x,y,scale })}>
            <circle r="13" fill="#36475E" stroke="#6F7F8F" strokeWidth="3" />
            <path d="M-8 0H8M0-8V8m-6-6L6 6m0-12L-6 6" stroke="#728293" strokeWidth="1.5" />
            <circle r="3.6" fill="#AB9A89" />
        </g>
    )
}

function Bunk({ x, y, color }: Mark & { color: string }) {
    return (
        <>
            <rect x={x} y={y} width="91" height="58" rx="5" fill="#566E80" stroke="#8EA7AC" strokeWidth="2" />
            <path d={`M${x+4} ${y+9}q34-15 66 0v31h-66Z`} fill="#6F8793" />
            <rect x={x+6} y={y+32} width="31" height="16" rx="5" fill="#B9BFA1" />
            <SleepyFace x={x+28} y={y+35} r={10} />
            <path d={`M${x+38} ${y+47}v-10q16-12 46-8v18Z`} fill={color} />
            <path d={`M${x+50} ${y+35}v9m9-11v11m9-13v13m9-14v14`} stroke="#CED1B0" strokeWidth="1.3" opacity=".75" />
            <path d={`M${x+4} ${y+48}h82`} stroke="#CEAC91" strokeWidth="2" />
        </>
    )
}

function Orange({ x,y,scale }: Mark) {
    return (
        <g transform={place({x,y,scale})}>
            <circle r="11" fill="#E79F5D" stroke="#C27953" strokeWidth="1.3" />
            <path d="M0-8q7-8 12-3q-2 5-12 3Z" fill="#799777" />
            <path d="M-6-3h.2m7-2h.2m4 7h.2m-11 2h.2m6 1h.2" fill="none" stroke="#FCCE81" strokeWidth="1.5" strokeLinecap="round" />
        </g>
    )
}

function Worker({ x,y,scale,flip }: Mark) {
    return (
        <g transform={place({x,y,scale,flip})}>
            <path d="M-8 16l-3 27m18-27 6 27" stroke="#344960" strokeWidth="6" strokeLinecap="round" />
            <path d="M-19-5q22-12 37 1l-6 29h-24Z" fill="#B68C65" />
            <path d="M-15 9h26" stroke="#F0CC79" strokeWidth="3" />
            <HappyFace x={0} y={-16} r={11} />
            <path d="M-14-20q-1-17 14-17q15 0 15 17Z" fill="#E3AC62" />
            <path d="M-17-20h35" stroke="#CF925B" strokeWidth="3" strokeLinecap="round" />
            <path d="M13 0l19 7" stroke="#E1B593" strokeWidth="4" strokeLinecap="round" />
            <path d="M35-1l-10 39" stroke="#A98A76" strokeWidth="4" strokeLinecap="round" />
        </g>
    )
}

function Trains() {
    return (
        <>
            <Sky top="#2B3155" bottom="#53617E" />
            <Starscape />
            <path d="M0 141q63-26 174-18q111 4 219 22q234 24 407-32v337H0Z" fill="#3F5879" />
            <path d="M0 363q186-22 394 5q209 23 406-22v104H0Z" fill="#496D83" />
            <Tracks y={180} />
            <Tracks y={254} x={407} w={393} />
            <Tracks y={364} />
            <path d="M0 105h409q35 0 35 37v35H0Z" fill="#688D9E" />
            <path d="M113 107h2v69h-2Zm111 0h2v69h-2Zm110 0h2v69h-2Z" fill="#91ABB0" />
            {[[44,159],[179,157],[280,157],[386,156]].map(([x,y]) => <path key={x} d={`M${x-24} ${y-15}q17 19 47-8q-2 28-31 27q-12-4-16-19Z`} fill="#DABE70" stroke="#B6A774" strokeWidth="2" />)}
            <rect x="431" y="105" width="351" height="137" rx="11" fill="#62919B" stroke="#A5BAB5" strokeWidth="2" />
            {[458, 521, 691, 754].map((x) => <Wheel key={x} x={x} y={250} scale={0.85} />)}
            <rect x="500" y="113" width="244" height="123" rx="7" fill="#F0CB8C" stroke="#7C777B" strokeWidth="3" />
            <path d="M514 155h216v36H514Z" fill="#AC805C" />
            {[533, 559, 584, 618, 648, 673, 697, 721].map((x,i) => <Orange key={x} x={x} y={i % 2 ? 174 : 183} scale={0.75} />)}
            <path d="M411 271q90-30 389-9v83q-203 35-384 2Z" fill="#48587C" />
            <Worker x={493} y={330} scale={0.91} /><Worker x={584} y={322} scale={0.82} flip /><Worker x={724} y={327} scale={0.88} />
            <Streetlamp x={654} y={372} scale={0.6} />
            <path d="M441 368q51-9 88 0m156 11q44-9 81-1" stroke="#8F9A9E" fill="none" strokeWidth="2.8" strokeDasharray="2 6" strokeLinecap="round" />
            {[51, 110, 190, 246, 317, 357].map((x) => <Wheel key={x} x={x} y={357} />)}
            <rect x="22" y="181" width="350" height="167" rx="11" fill="#495870" stroke="#8C8090" strokeWidth="3" />
            <path d="M31 217h330v79H31Z" fill="#535971" />
            <Bunk x={45} y={229} color="#83A8A4" /><Bunk x={151} y={229} color="#81A0A8" /><Bunk x={257} y={229} color="#A1A481" />
            <Gutter />
        </>
    )
}

function CarriageFront() {
    return (
        <>
            <rect x="22" y="181" width="350" height="167" rx="11" fill="#A85E64" stroke="#75536B" strokeWidth="3" />
            <path d="M24 224h346M24 327h346" stroke="#D39F87" strokeWidth="3.7" />
            <Pane x={49} y={240} w={76} h={65} fill="#A1AF9C" />
            <Pane x={154} y={240} w={76} h={65} fill="#738A9C" />
            <Pane x={259} y={240} w={76} h={65} fill="#66829A" />
            <path d="M162 246q29 5 25 28q-2 14-14 27h-11Zm60 0q-27 4-22 28q4 14 13 27h9Z" fill="#B0B1A4" opacity=".62" />
            <path d="M129 318h16m91 0h16" stroke="#F0CD90" strokeWidth="4" strokeLinecap="round" />
        </>
    )
}

function WagonFront() {
    return (
        <>
            <Slats x={500} y={113} w={244} h={123} fill="#537B84" seam="#3F616F" />
            <path d="M510 165h224m-224 54h224" stroke="#95A9A5" strokeWidth="2.3" />
            <rect x="536" y="176" width="114" height="27" rx="4" fill="#446572" stroke="#93AAAA" strokeWidth="2" />
            <path d="M539 187h108" stroke="#B2C0AD" strokeWidth="4" opacity=".61" />
            <path d="M696 190h27" stroke="#DABC85" strokeWidth="6.4" strokeLinecap="round" />
        </>
    )
}

type ProduceName = 'pineapple' | 'strawberry' | 'tomato' | 'lettuce' | 'fig' | 'flower'

function Produce({ x,y,scale,turn, kind }: Mark & { kind: ProduceName }) {
    return (
        <g transform={place({x,y,scale,turn})}>
            {kind === 'pineapple' && <>
                <path d="M-7-12l-6-11 8 3 1-9 5 6 8-6-3 10 8-3-7 11Z" fill="#6A9774" />
                <ellipse cy="2" rx="11" ry="15" fill="#D6A85F" />
                <path d="M-8-6l14 17m-9-20 12 15m-17 1 12 7m3-21-13 16M9 2L0 13M4-10l-11 13" stroke="#9F7C59" fill="none" strokeWidth="1.3" />
            </>}
            {kind === 'strawberry' && <>
                <path d="M-12-5q8-12 16-4q9-4 10 7Q10 10 1 15Q-5 13-12-5Z" fill="#C36665" />
                <path d="M-7-10l3-5 4 3 2-6 3 6 6-1-5 7-7-1Z" fill="#759977" />
                <path d="M-7-3h.2m6 3h.2m6-4h.2m4 4h.2m-7 6h.2m-5 1h.2" stroke="#F2BF92" strokeWidth="1.6" strokeLinecap="round" />
            </>}
            {kind === 'lettuce' && <>
                <path d="M-4-13q8-4 12 2q9-1 10 7q8 6 0 12q-1 9-10 8q-7 7-13 0q-8 2-12-5q-6-5-1-11q-4-8 5-10q2-6 9-3Z" fill="#83A86D" stroke="#63916C" strokeWidth="1.6" />
                <path d="M-9 2q2-8 6-5q4-7 9-2q7-1 8 6q1 7-6 7q-4 5-8 2q-9 0-9-8Z" fill="#BBCE80" /><path d="M0 13q3-9 1-16" stroke="#E0DEA2" fill="none" strokeWidth="1.5" />
            </>}
            {kind === 'tomato' && <>
                <path d="M0-9q9-6 15 2q6 10-2 18q-5 5-13 3q-10 2-15-7q-5-10 4-15q5-3 11-1Z" fill="#CD745F" stroke="#A96B61" strokeWidth="1.3" />
                <path d="M0-7l-8 2 6 2 2 5 2-5 6-2-6-2 1-7Z" fill="#6C9570" />
            </>}
            {kind === 'fig' && <>
                <path d="M-10 2q1-7 9-16q12 6 13 16q0 10-11 12q-13-2-11-12Z" fill="#916784" stroke="#6E5675" strokeWidth="1.5" />
                <path d="M-6 4q1-7 7-13q7 8 7 12q-1 6-7 7q-7-1-7-6Z" fill="#F1AB9B" />
                <path d="M-2 2h.2m3-5h.2m3 6h.2m-4 3h.2" stroke="#AF6E76" strokeWidth="1.8" strokeLinecap="round" />
            </>}
            {kind === 'flower' && <>
                <path d="M0-3q-4 10 0 20m-2-5-7-5m11 4 9-7" stroke="#5D9378" strokeWidth="2.3" fill="none" strokeLinecap="round" />
                <path d="M0 0q-17 0-12-10q2-4 8-2q5-10 10-2q8-2 9 4q0 10-15 10Z" fill="#E3B28B" />
                <circle cx="1" cy="-8" r="4.1" fill="#F1D88F" />
            </>}
        </g>
    )
}

function Stall({ x, fill, kind }: { x: number; fill: string; kind: ProduceName }) {
    return (
        <>
            <rect x={x} y="241" width="151" height="65" rx="6" fill="#B38C69" />
            <rect x={x+5} y="247" width="141" height="23" rx="4" fill={fill} />
            <path d={`M${x+7} 271h138m-138 14h138m-83 8h20`} stroke="#896E66" strokeWidth="2.2" strokeLinecap="round" />
            {[21,57,94,127].map((dx,i) => <Produce key={dx} x={x+dx} y={254+(i%2)*4} scale={0.89} kind={kind} />)}
        </>
    )
}

function Seller({ x,y,shirt }: Mark & { shirt: string }) {
    return (
        <>
            <path d={`M${x-17} ${y+10}q17-11 34 0l6 40h-46Z`} fill={shirt} />
            <path d={`M${x-9} ${y+22}h18v27h-18Z`} fill="#E7D9B8" />
            <HappyFace x={x} y={y} r={15} skin="#EAC097" open />
        </>
    )
}

function CafeAwning({ x,y,w }: { x:number; y:number; w:number }) {
    return (
        <>
            <rect x={x} y={y} width={w} height="48" rx="5" fill="#F2D6A6" />
            {Array.from({length: 12},(_,i) => <path key={i} d={`M${x+i*w/12} ${y}h${w/24}v42q-${w/48} 8-${w/24} 0Z`} fill={RED} />)}
        </>
    )
}

const crateY = 280
const firstCrateY = 236
const crateBottom = 385
const crateXs = [426, 547, 668] as const

function CafeCrate({slot,open}: {slot:1|2|3;open:boolean}) {
    const x = crateXs[slot-1]
    const y = slot === 1 ? firstCrateY : crateY
    const height = crateBottom - y
    return open ? (
        <>
            <rect x={x} y={y} width="114" height={height} rx="8" fill="#E8C68C" stroke="#876D61" strokeWidth="2.5" />
            <rect x={x+6} y={y+6} width="102" height={height-54} rx="5" fill="#F6E0B1" />
            {[23,55,87].map((dx,i) => slot === 3
                ? <Bread key={dx} x={x+dx} y={y+36-(i%2)*10} scale={0.7} turn={i === 1 ? -12 : 10} />
                : <Produce key={dx} x={x+dx} y={y+36-(i%2)*9} scale={0.9} kind={slot === 2 ? 'fig' : (i === 1 ? 'lettuce' : 'tomato')} />)}
            {slot === 1 && <><Produce x={x+38} y={y+65} scale={1.05} kind="lettuce" /><Produce x={x+77} y={y+69} scale={0.98} kind="tomato" /></>}
        </>
    ) : (
        <>
            <Slats x={x} y={y} w={114} h={height} fill="#85644F" seam="#644F55" />
            <path d={`M${x+4} ${crateBottom - (slot === 1 ? 46 : 35)}h106`} stroke="#C0A27F" strokeWidth="4" />
            {slot !== 1 && <path d={`M${x+74} ${crateBottom-22}h24`} stroke="#E6CE9E" strokeWidth="6" />}
        </>
    )
}

function Market() {
    return (
        <>
            <Sky x={0} width={400} top="#313953" bottom="#63788D" />
            <Sky x={400} width={400} top="#E9CCA8" bottom="#F4E1B9" />
            <path d="M0 392q201-10 400 7q218-12 400 4v47H0Z" fill="#69878E" />
            <path d="M0 418q217-12 400 0q219-8 400 5" stroke="#A2B3A9" strokeWidth="2.6" fill="none" />
            <path d="M15 395V165q22-54 102-60h169q82 0 99 60v230Z" fill="#9CB0AA" stroke="#516777" strokeWidth="5" />
            <path d="M27 391V168q16-40 83-43h178q59 1 82 43v223Z" fill="#50647B" />
            <circle cx="392" cy="103" r="22" fill="#F1DAB0" stroke="#738797" strokeWidth="3.2" />
            <path d="M392 91v12l10 4" stroke="#596C7F" strokeWidth="2.7" fill="none" strokeLinecap="round" />
            <Seller x={113} y={203} shirt="#809676" /><Seller x={271} y={197} shirt="#AB7980" />
            <Stall x={39} fill="#CFBD83" kind="pineapple" /><Stall x={208} fill="#E1B987" kind="flower" />
            {[234,267,300,332].map((x) => <Produce key={x} x={x} y={335} kind="strawberry" scale={0.69} />)}
            <rect x="426" y="163" width="356" height="210" rx="6" fill="#E0D6A5" stroke="#8A8F8D" strokeWidth="2" />
            <path d="M419 164l57-62h254l60 62Z" fill="#A26464" stroke="#8B5D67" strokeWidth="3" />
            <path d="M437 146h337m-323-15h303m-286-14h272" stroke="#CC9181" strokeWidth="2.3" />
            <rect x="459" y="151" width="298" height="35" rx="4" fill="#F6E5BF" />
            <text x="608" y="177" textAnchor="middle" fontFamily={FONT} fontWeight="700" fontSize="21" fill="#705565">Sunrise Café</text>
            <CafeAwning x={426} y={188} w={356} />
            <path d="M504 258h220" stroke="#91ABA0" strokeWidth="5" />
            {[541,610,683,720].map((x) => <path key={x} d={`M${x-6} 246h14l-3 12h-8Z`} fill="#F7E7C3" stroke="#B7AE98" strokeWidth="1.2" />)}
            <CafeCrate slot={1} open /><CafeCrate slot={2} open /><CafeCrate slot={3} open />
            <Gutter />
        </>
    )
}

function MarketDoor({x,left}: {x:number;left?:boolean}) {
    return (
        <>
            <Slats x={x} y={125} w={171} h={267} fill={left ? '#7A635D' : '#886A5C'} seam="#5E5560" />
            <Pane x={x+52} y={180} w={68} h={63} fill="#E8CC93" />
            <Produce x={x+84} y={210} kind={left?'pineapple':'flower'} scale={0.84} />
            <path d={`M${x+12} 157h39m-39 206h39`} stroke="#A5AFAB" strokeWidth="6" strokeLinecap="round" />
            <circle cx={left ? x+151 : x+20} cy="280" r="5.2" fill="#E3C08B" />
        </>
    )
}

const MarketLeft = () => <MarketDoor x={28} left />
const MarketRight = () => <MarketDoor x={199} />
const CafeFront1 = () => <CafeCrate slot={1} open={false} />
const CafeFront2 = () => <CafeCrate slot={2} open={false} />
const CafeFront3 = () => <CafeCrate slot={3} open={false} />

function Bird({x,y,scale,turn,flip,color}: Mark & {color:string}) {
    return (
        <g transform={place({x,y,scale,turn,flip})}>
            <path d="M-23 0q-18 3-25-13q15 0 25 13Z" fill={color} />
            <path d="M-31 1q26-5 31-20q16-19 33-3q8 12-1 24q-14 17-40 14q-20-1-23-15Z" fill={color} />
            <path d="M-12 1q18-6 31 2q-14 13-27 7Z" fill="#F1D4A4" opacity=".63" />
            <path d="M31-15l17 6-16 5Z" fill="#D69565" />
            <circle cx="20" cy="-16" r="4.2" fill="#FFF1C7" /><circle cx="21" cy="-16" r="2" fill={INK} />
            <path d="M5 14l-3 9m14-9 3 8" stroke="#765E68" strokeWidth="2" strokeLinecap="round" />
        </g>
    )
}

function Morning() {
    return (
        <>
            <Sky top="#C3C9CD" bottom="#F9E6BD" />
            <Skyline x={0} y={299} dawn />
            <Halo x={723} y={101} r={130} color="#F9D28C" />
            <circle cx="725" cy="140" r="86" fill="#F1CA7D" />
            <path d="M0 373q180-19 400 9q225-16 400-4v72H0Z" fill="#789897" />
            <path d="M0 421q208-13 400 4q213-20 400-4" stroke="#9CB8AF" strokeWidth="4" fill="none" />
            <path d="M16 215h157v170H16Z" fill="#DFB7A4" />
            <path d="M6 216l80-57l98 57Z" fill="#AC706F" stroke="#916D76" strokeWidth="3" />
            <Pane x={40} y={231} w={112} h={72} fill="#E7C194" />
            <path d="M44 236h104v63H44Z" fill="#F5D5A1" />
            <HappyFace x={94} y={273} r={17} skin="#EDC094" />
            <path d="M70 299q24-25 50 0" fill="#9D827E" />
            <path d="M25 322h133v8H25Z" fill="#B99184" />
            <path d="M180 229l61-57l50 57v146H180Z" fill="#9CA5B4" />
            <path d="M176 230l66-58l52 58Z" fill="#6C91A7" />
            <Pane x={200} y={244} w={33} h={44} /><Pane x={245} y={245} w={33} h={43} />
            <path d="M221 306h38v70h-38Z" fill="#B38176" />
            <path d="M297 250l50-53l50 53v119H297Z" fill="#AD9BAD" />
            <Pane x={316} y={254} w={63} h={48} fill="#9CB2B9" />
            <path d="M325 316h43v53h-43Z" fill="#9B817E" />
            <rect x="60" y="381" width="239" height="41" rx="8" fill="#B96663" stroke="#97616D" strokeWidth="2" />
            {[78,127,176,225,269].map((x) => <rect key={x} x={x} y="386" width="25" height="17" rx="3" fill="#BED0CB" />)}
            <Wheel x={103} y={424} scale={0.72} /><Wheel x={258} y={424} scale={0.72} />
            <path d="M409 232l53-65h109l54 65v143H409Z" fill="#E5C5A0" stroke="#C1A797" strokeWidth="3" />
            <Pane x={440} y={243} w={94} h={65} fill="#86A7A4" />
            <CafeAwning x={415} y={212} w={196} />
            <path d="M609 450q39-63 36-113q-3-66-53-113q38 3 65 28q14-48 3-124q44 39 46 104q37-58 79-75q-44 41-63 105q-35 52-13 100q11 37 29 88Z" fill="#9C786B" />
            <path d="M664 347q24 72 15 94m-10-144q10-34 19-51m39-37q21-27 41-37" stroke="#B49275" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M603 211q-54 20-65-27q-44-16-17-52q8-21 47-13q24-29 57 1q31-17 57 12q29-25 64-9q36-18 51 12q16 50-19 66q-21 29-49 17q-39 27-80 1q-26 22-46-8Z" fill="#89A584" />
            <Leaf x={592} y={208} scale={0.84} turn={-38} color="#AABA81" /><Leaf x={663} y={200} scale={0.72} turn={-19} color={MOSS} />
            <Leaf x={727} y={211} scale={0.87} turn={31} color="#ADC088" /><Leaf x={787} y={198} scale={0.6} turn={5} color="#719787" />
            <Bird x={601} y={172} scale={0.56} turn={-5} color="#475C71" /><Bird x={672} y={159} scale={0.58} flip color="#C07D73" />
            <Bird x={735} y={194} scale={0.65} turn={5} color="#7FA6A8" /><Bird x={539} y={278} scale={0.62} flip color="#D5A966" />
            <Bird x={759} y={250} scale={0.49} turn={-9} color="#E2C46F" />
            <path d="M642 333q0-61 50-61q49 0 49 59q-4 44-50 41q-44 1-49-39Z" fill="#5C5266" />
            <Owl x={691} y={354} scale={0.73} asleep />
            <Zzz x={722} y={302} color="#F5E9CD" size={0.53} />
            <Tree x={357} y={425} scale={0.55} dawn />
            <Sprig x={585} y={447} scale={0.61} dawn /><Sprig x={792} y={451} scale={0.63} flip dawn />
            <Gutter />
        </>
    )
}

function MorningShutter({x}: {x:number}) {
    return (
        <>
            <Slats x={x} y={231} w={56} h={72} fill={x===40 ? '#AC6F70' : '#9F656F'} seam="#825962" />
            <path d={`M${x+5} 249h46m-46 8h46m-46 8h46m-46 8h46m-46 8h46`} stroke="#DBA289" strokeWidth="2.1" />
            <circle cx={x===40 ? 86 : 106} cy="287" r="3" fill="#E8C792" />
        </>
    )
}

const WakeLeft = () => <MorningShutter x={40} />
const WakeRight = () => <MorningShutter x={96} />

const hollow = 'M641 330q0-57 50-58q48 3 51 58q-2 42-50 44q-49-1-51-44Z'

function HollowFront() {
    return (
        <>
            <path d={hollow} fill="#986F69" stroke="#89666A" strokeWidth="2" />
            <path d="M660 347q4-49 16-66m7 76q15-13 18-57q9 5 8 23" stroke="#C6A081" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <Leaf x={696} y={344} scale={0.55} turn={43} color="#A6AE83" />
        </>
    )
}

export const NIGHT_TIME_2_ART: BookArt = {
    cover: { Base: Cover, flaps: {} },
    town: {
        Base: Town,
        flaps: {
            window: [{ x: 43, y: 221, w: 102, h: 92, hinge: 'left', angle: 126, Front: TownWindow, back: '#8895A4' }],
            door: [{ x: 234, y: 246, w: 110, h: 155, hinge: 'right', angle: 123, Front: TownDoor, back: '#6D7188' }],
            bakery: [{ x: 445, y: 161, w: 322, h: 240, hinge: 'bottom', angle: 124, Front: BakeryFront, back: '#697E90' }],
        },
    },
    lights: {
        Base: Lights,
        flaps: {
            glow: [{ x: 43, y: 104, w: 316, h: 246, hinge: 'left', angle: 110, shape: lightDisk, Front: LightFront, back: '#66859A' }],
            bat: [{ x: 501, y: 161, w: 214, h: 186, hinge: 'right', angle: 117, shape: batFold, Front: BatFront, back: '#66768A' }],
        },
    },
    owl: {
        Base: OwlSpread,
        flaps: {
            leaf: [{ x: 430, y: 118, w: 326, h: 240, hinge: 'right', angle: 116, shape: mouseLeaf, Front: MouseLeafFront, back: '#78979C' }],
        },
    },
    fox: {
        Base: FoxSpread,
        flaps: {
            fox: [{ x: 36, y: 146, w: 323, h: 206, hinge: 'left', angle: 116, Front: FoxFront, back: '#BCA58F' }],
            'grass-left': [{ x: 425, y: 146, w: 171, h: 213, hinge: 'left', angle: 112, shape: reedsLeft, Front: FrogLeft, back: '#63818B' }],
            'grass-right': [{ x: 606, y: 146, w: 171, h: 216, hinge: 'right', angle: 115, shape: reedsRight, Front: FrogRight, back: '#688F99' }],
        },
    },
    trains: {
        Base: Trains,
        flaps: {
            carriage: [{ x: 22, y: 181, w: 350, h: 167, hinge: 'bottom', angle: 121, Front: CarriageFront, back: '#8D6975' }],
            wagon: [{ x: 500, y: 113, w: 244, h: 123, hinge: 'right', angle: 115, Front: WagonFront, back: '#779496' }],
        },
    },
    market: {
        Base: Market,
        flaps: {
            'door-left': [{ x: 28, y: 125, w: 171, h: 267, hinge: 'left', angle: 116, Front: MarketLeft, back: '#8E786D' }],
            'door-right': [{ x: 199, y: 125, w: 171, h: 267, hinge: 'right', angle: 102, Front: MarketRight, back: '#967B70' }],
            'crate-1': [{ x: crateXs[0], y: firstCrateY, w: 114, h: crateBottom - firstCrateY, hinge: 'bottom', angle: 126, Front: CafeFront1, back: '#A4836D' }],
            'crate-2': [{ x: crateXs[1], y: crateY, w: 114, h: 105, hinge: 'bottom', angle: 126, Front: CafeFront2, back: '#A4836D' }],
            'crate-3': [{ x: crateXs[2], y: crateY, w: 114, h: 105, hinge: 'bottom', angle: 126, Front: CafeFront3, back: '#A4836D' }],
        },
    },
    morning: {
        Base: Morning,
        flaps: {
            shutters: [
                { x: 40, y: 231, w: 56, h: 72, hinge: 'left', Front: WakeLeft, back: '#B48479' },
                { x: 96, y: 231, w: 56, h: 72, hinge: 'right', Front: WakeRight, back: '#B48479' },
            ],
            hollow: [{ x: 640, y: 271, w: 103, h: 106, hinge: 'right', angle: 123, shape: hollow, Front: HollowFront, back: '#A48872' }],
        },
    },
}
