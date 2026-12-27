import { useId } from 'react'
import type { FC } from 'react'
import { FONT, Gutter } from './bookKit'
import type { BookArt, FlapPanel } from './bookKit'

const cream = '#FFF5DB'
const navy = '#344566'
const coral = '#D96D60'
const rose = '#C779A0'
const gold = '#E5AE52'
const blue = '#578FC0'
const teal = '#47968F'
const violet = '#7468A9'
const oak = '#E1AA71'

type Room = 'playroom' | 'breakfast' | 'coloring' | 'bathroom' | 'dinner'
type PersonStyle = {
    skin: string
    hair: string
    top: string
    pants: string
    cut?: 'bob' | 'pigtails' | 'side' | 'short'
    glasses?: boolean
}

const blockChild: PersonStyle = { skin: '#CE9468', hair: '#3A303A', top: '#E8A955', pants: '#487BAA' }
const blockFriend: PersonStyle = { skin: '#E9B888', hair: '#382F43', top: '#C673A3', pants: '#6D60A4', cut: 'bob' }
const cerealChild: PersonStyle = { skin: '#F1C4AB', hair: '#573C42', top: '#CA81AE', pants: '#657DA7', cut: 'bob' }
const cerealAdult: PersonStyle = { skin: '#DBA482', hair: '#38323D', top: '#A45E93', pants: '#685884', cut: 'side' }
const coloringChild: PersonStyle = { skin: '#F0C5A7', hair: '#975E3F', top: '#7666AA', pants: '#518D90' }
const coloringAdult: PersonStyle = { skin: '#EFC39C', hair: '#674647', top: '#CA80AA', pants: '#79A8BB', cut: 'side' }
const bathChild: PersonStyle = { skin: '#F1BD9E', hair: '#E4AC43', top: '#E598AD', pants: '#BF6D91', cut: 'pigtails' }
const bathAdult: PersonStyle = { skin: '#EAB498', hair: '#6B4348', top: '#D77B65', pants: '#62568C', cut: 'side' }
const father: PersonStyle = { skin: '#E5AD81', hair: '#493943', top: '#5673A9', pants: '#3C5578', cut: 'short', glasses: true }
const dinnerChild: PersonStyle = { skin: '#E6B48D', hair: '#543941', top: '#B74E55', pants: '#6B5A92' }

function Person({ x, y, scale = 1, angle = 0, style, sitting = false, worried = false, wave = false }: {
    x: number; y: number; scale?: number; angle?: number; style: PersonStyle; sitting?: boolean; worried?: boolean; wave?: boolean
}) {
    const { skin, hair, top, pants, cut, glasses } = style
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
            <ellipse cy={sitting ? 124 : 149} rx={61} ry={10} fill={navy} opacity=".15" />
            {sitting ? (
                <>
                    <path d="M-41 92q-7 41 38 43l35-10l32-20-11-18-40 18-21-9z" fill={pants} />
                    <path d="M53 89q11-8 17 3l7 17-18 9-13-19m-14 13q10 5 2 22l-14 4q-9-15 2-24" fill={cream} stroke="#B7A9A4" strokeWidth={2} />
                </>
            ) : (
                <>
                    <path d="M-40 94h80l4 50H10L0 115l-11 29h-34Z" fill={pants} />
                    <path d="M-45 139h29q7 8 4 14h-43q-5-8 10-14m63 0h28q15 8 11 14H14q-3-6 4-14" fill={cream} stroke="#B7A9A4" strokeWidth={1.7} />
                </>
            )}
            <path d="M-47 61q-19 8-30 19" fill="none" stroke={top} strokeWidth={22} strokeLinecap="round" />
            <circle cx={-79} cy={82} r={12} fill={skin} />
            <path d={wave ? 'M45 60q20 5 36-20' : 'M47 60q19 7 30 19'} fill="none" stroke={top} strokeWidth={20} strokeLinecap="round" />
            <circle cx={wave ? 82 : 78} cy={wave ? 36 : 79} r={12} fill={skin} />
            <path d="M-54 102l7-46Q-34 35 0 35t48 21l7 46Q0 120-54 102Z" fill={top} />
            <path d="M0 47l-14 6 12 13 17-13Z" fill={cream} />
            <path d="M0 67v34" stroke={cream} strokeOpacity=".7" strokeWidth={2} />
            <circle cx={5} cy={84} r={2.5} fill={cream} />
            <circle cx={5} cy={95} r={2.5} fill={cream} />
            {cut === 'bob' && <path d="M-65 35v-39q0-55 65-55T66 0v37l-23-5-88 2Z" fill={hair} />}
            {cut === 'side' && <path d="M-77 40q12-12 11-46Q-65-61-5-62q61-1 72 53q3 28 18 42q-26 13-48-2l-78-4q-15 17-36 13Z" fill={hair} />}
            {cut === 'pigtails' && <path d="M-53-5L-84-17l-7 31 33 13m115-31 29-7 5 32-33 9" fill={hair} />}
            <ellipse cy={3} rx={64} ry={53} fill={skin} />
            <ellipse cx={-63} cy={7} rx={11} ry={14} fill={skin} />
            <ellipse cx={63} cy={7} rx={11} ry={14} fill={skin} />
            <path d={cut === 'side'
                ? 'M-66 8Q-77-56-19-63Q49-75 64-18Q65-9 64 1Q43-6 34-30Q-2-13-23-28Q-40-8-66 8Z'
                : cut === 'short'
                    ? 'M-66 6q-7-61 46-61h40Q68-53 66 5l-9-17q-16-20-43-20h-26q-35 2-44 18Z'
                    : 'M-66 0Q-64-58 0-59Q66-57 66 0L27-4l-3-8-7 8-18-1-8-8-2 7Z'} fill={hair} />
            {cut === 'pigtails' && <path d="M-59-2l-7 12m124-9 7 13" fill="none" stroke={coral} strokeWidth={3} strokeLinecap="round" />}
            <circle cx={-23} cy={10} r={3.6} fill="#403544" />
            <circle cx={23} cy={10} r={3.6} fill="#403544" />
            <ellipse cx={0} cy={20} rx={5.5} ry={3.6} fill="#AB6E64" opacity=".5" />
            <ellipse cx={-37} cy={23} rx={9} ry={6} fill="#DA857C" opacity=".52" />
            <ellipse cx={37} cy={23} rx={9} ry={6} fill="#DA857C" opacity=".52" />
            {worried ? <ellipse cy={34} rx={7} ry={8} fill="#A04B50" /> : <path d="M-13 29q13 5 26 0q-2 12-13 13q-11-1-13-13Z" fill="#A94E54" />}
            {glasses && <path d="M-62 6l22 2m80 0 22-2M-10 10q10-7 20 0m-50 0a18 15 0 1 0 36 0a18 15 0 1 0-36 0m44 0a18 15 0 1 0 36 0a18 15 0 1 0-36 0" fill="none" stroke="#493F50" strokeWidth={2.4} />}
        </g>
    )
}

const rooms: Record<Room, { wall: string; pattern: string; floor: string; trim: string }> = {
    playroom: { wall: '#DFE9A7', pattern: '#C8D78F', floor: oak, trim: '#F5E9B9' },
    breakfast: { wall: '#FAE5A0', pattern: '#F4D77D', floor: oak, trim: '#FFF0BB' },
    coloring: { wall: '#CCD9F1', pattern: '#B3C5E7', floor: oak, trim: '#F2E8D6' },
    bathroom: { wall: '#C4E3E7', pattern: '#EBF7F4', floor: '#AFCA91', trim: '#DCEBDD' },
    dinner: { wall: '#CBDD97', pattern: '#B7D084', floor: '#BD986C', trim: '#ECF0C9' },
}

function Walls({ room }: { room: Room }) {
    const pattern = useId()
    const { wall, floor, pattern: line, trim } = rooms[room]
    const tiled = room === 'bathroom'
    const striped = room === 'playroom'
    const checked = room === 'coloring'
    return (
        <>
            <defs>
                <pattern id={pattern} width={striped ? 95 : 44} height={44} patternUnits="userSpaceOnUse">
                    {striped ? <path d="M16 0h19v44H16zm54 0h9v44h-9z" fill={line} /> :
                        tiled ? <path d="M0 0H44M0 0V44" fill="none" stroke={line} strokeWidth={2.6} /> :
                            checked ? <path d="M0 0h22v44H0ZM22 22H44V44H22Z" fill={line} opacity=".6" /> :
                                <path d="M22 0l12 22-12 22L10 22Z" fill={line} />}
                </pattern>
            </defs>
            <rect width={800} height={450} fill={wall} />
            <rect width={800} height={311} fill={`url(#${pattern})`} />
            {room === 'dinner' && <rect y={259} width={800} height={54} fill="#71B0AD" />}
            <rect y={306} width={800} height={9} fill={trim} />
            <rect y={315} width={800} height={135} fill={floor} />
            <path d="M0 353h193m76 7h149m35 29h142m38-41h167M0 419h118m43 5h165m152 12h198m21-31h103" fill="none" stroke={tiled ? '#83A477' : '#B18360'} strokeWidth={2} strokeLinecap="round" opacity=".38" />
            {tiled && <ellipse cx={430} cy={391} rx={330} ry={52} fill="#83BAC1" />}
        </>
    )
}

function Block({ x, y, color, w = 37, h = 34, angle = 0, shape = 'square' }: {
    x: number; y: number; color: string; w?: number; h?: number; angle?: number; shape?: 'square' | 'arch' | 'roof'
}) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle})`}>
            {shape === 'roof' ? (
                <>
                    <path d={`M0 0L${w / 2} ${-h}L${w} 0Z`} fill={color} />
                    <path d={`M${w / 2} ${-h}L${w} 0h-9Z`} fill={navy} opacity=".19" />
                </>
            ) : (
                <>
                    <path d={shape === 'arch' ? `M0 0h${w}v${h}H${w * .66}a${w * .16} ${h * .64} 0 0 0-${w * .32} 0H0Z` : `M0 0h${w}v${h}H0Z`} fill={color} />
                    <path d={`M${w - 6} 0h6v${h}h-6Z`} fill={navy} opacity=".2" />
                </>
            )}
        </g>
    )
}

function TowerBlocks({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <Block x={0} y={0} w={113} h={48} color={coral} shape="arch" />
            <Block x={8} y={-39} w={30} h={39} color={rose} />
            <Block x={75} y={-39} w={30} h={39} color={teal} />
            <Block x={5} y={-58} w={105} h={19} color="#A8BF58" />
            <Block x={24} y={-88} w={23} h={30} color={blue} />
            <Block x={70} y={-88} w={23} h={30} color={gold} />
            <Block x={16} y={-88} w={85} h={37} color={violet} shape="roof" />
        </g>
    )
}

function FallenBlocks({ x, y }: { x: number; y: number }) {
    return (
        <>
            <Block x={x} y={y} color={blue} w={59} h={28} angle={-16} />
            <Block x={x + 73} y={y + 15} color={gold} w={35} h={33} angle={13} />
            <Block x={x + 127} y={y + 2} color={coral} w={33} h={32} angle={-17} />
            <Block x={x + 173} y={y + 32} color={violet} w={47} h={24} angle={7} shape="roof" />
            <Block x={x + 226} y={y - 7} color={teal} w={44} h={25} angle={24} />
        </>
    )
}

function Cover() {
    return (
        <>
            <rect width={800} height={450} fill="#DFECF1" />
            <path d="M0 337Q223 272 430 343Q621 382 800 298V450H0Z" fill="#F5D396" />
            <path d="M0 362Q236 319 457 372Q640 405 800 354V450H0Z" fill="#EAB87F" />
            <path d="M34 103H472Q488 103 488 124V170Q488 196 466 196H134L102 229L103 196H45Q26 196 26 176V122Q26 103 34 103Z" fill={cream} stroke="#79A4B5" strokeWidth={3.2} />
            <text x={245} y={252} textAnchor="middle" fontFamily={FONT} fontSize={19} fontWeight={800} fill={navy}>Jill Ackerman · Michelle Berg</text>
            <Person x={660} y={216} scale={1.34} style={blockFriend} wave />
            <Person x={476} y={272} scale={1.12} style={blockChild} sitting />
            <TowerBlocks x={545} y={341} scale={.92} />
            <FallenBlocks x={153} y={373} />
            <path d="M507 154l-9-22m34 20 10-24m177-7 14-16m-3 33 27-7" fill="none" stroke={gold} strokeWidth={4.2} strokeLinecap="round" />
        </>
    )
}

function BlocksBase() {
    return (
        <>
            <Walls room="playroom" />
            <FallenBlocks x={52} y={364} />
            <Person x={671} y={205} scale={1.21} style={blockFriend} wave />
            <TowerBlocks x={451} y={290} scale={1.22} />
            <Block x={712} y={233} color={gold} w={28} h={44} angle={17} />
            <Block x={571} y={382} color={blue} w={54} h={24} angle={-13} />
            <Gutter />
        </>
    )
}

function BlocksFront() {
    return (
        <>
            <Walls room="playroom" />
            <Person x={581} y={237} scale={1.16} style={blockChild} sitting worried wave />
            <FallenBlocks x={465} y={368} />
            <Block x={697} y={178} w={32} h={27} color={blue} shape="roof" angle={20} />
            <Block x={716} y={221} w={36} h={30} color={rose} angle={24} />
            <Block x={652} y={276} w={30} h={34} color={coral} angle={-23} />
        </>
    )
}

function BlocksBack() {
    return (
        <>
            <Walls room="playroom" />
            <Person x={190} y={233} scale={1.21} style={blockChild} sitting wave />
            <Block x={275} y={244} w={32} h={34} color={coral} angle={-13} />
            <FallenBlocks x={57} y={375} />
        </>
    )
}

function Chair({ x, y }: { x: number; y: number }) {
    return (
        <g transform={`translate(${x} ${y})`} fill="none" stroke="#AE785E" strokeLinecap="round">
            <path d="M-80 106v-70Q-80-52 0-52T80 36v70" strokeWidth={8} />
            <path d="M-50 99V-26m34 123V-45m34 142V-45m33 144V-26" strokeWidth={4.5} />
        </g>
    )
}

function Clock({ x, y, morning = false }: { x: number; y: number; morning?: boolean }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <circle r={26} fill="#C98358" />
            <circle r={21} fill={cream} />
            <path d="M0-17v3M17 0h-3M0 17v-3M-17 0h3" stroke="#B49878" strokeWidth={2} strokeLinecap="round" />
            <path d={morning ? 'M0-13V0l-7 10' : 'M-9-10L0 0v12'} fill="none" stroke={navy} strokeWidth={2.2} strokeLinecap="round" />
            <circle r={2} fill={navy} />
        </g>
    )
}

function Table({ dinner = false }: { dinner?: boolean }) {
    return (
        <>
            <path d="M0 319Q371 293 800 320V450H0Z" fill={dinner ? '#9B8064' : '#BA996F'} />
            <path d="M0 319Q371 293 800 320" fill="none" stroke="#88694F" strokeWidth={3} />
        </>
    )
}

function Bowl({ x, y, full = false }: { x: number; y: number; full?: boolean }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <ellipse cy={25} rx={71} ry={10} fill={navy} opacity=".19" />
            <ellipse cy={-12} rx={70} ry={15} fill={full ? '#E8BD5C' : '#7DB5C5'} stroke="#6493A6" strokeWidth={2.3} />
            {full && <path d="M-54-14q6-9 15-3q13-11 26-3q12-9 25-3q12-7 25 1q17-4 20 8" fill="none" stroke="#F9D47C" strokeWidth={4} strokeLinecap="round" />}
            <path d="M-70-12Q-66 32 0 35Q66 32 70-12Q0 5-70-12Z" fill="#A5D3DA" stroke="#6FA4B3" strokeWidth={2.7} />
            <path d="M-50 6q14 16 31 18" fill="none" stroke="#E8F4EB" strokeWidth={3.5} strokeLinecap="round" />
        </g>
    )
}

function Spoon({ x, y, angle = 0, wood = false }: { x: number; y: number; angle?: number; wood?: boolean }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle})`} fill={wood ? '#B98054' : '#CFDFE1'}>
            <rect x={-3.5} y={-3} width={7} height={40} rx={3.5} />
            <ellipse cy={-11} rx={8.7} ry={12.7} />
        </g>
    )
}

function FruitPlate() {
    return (
        <>
            <ellipse cx={702} cy={388} rx={67} ry={28} fill={cream} stroke="#7EAFC1" strokeWidth={2} />
            {[[663, 378], [702, 393], [730, 368]].map(([x, y]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                    <path d="M-11-7Q0-12 10-8Q16-2 9 8Q3 16-3 14Q-14 8-15-1Z" fill="#C95262" />
                    <path d="M-7-7l5-8 4 7 8-3-5 7-8 1Z" fill="#629576" />
                    <path d="M-6 0h1m7 5h1m-8 2h1" stroke="#F5A08C" strokeWidth={1.5} strokeLinecap="round" />
                </g>
            ))}
        </>
    )
}

function Fridge() {
    return (
        <g>
            <rect x={-23} y={151} width={105} height={201} rx={13} fill="#94B1BA" />
            <path d="M0 227H80m-13-48v30m0 37v56" fill="none" stroke="#E8F2E8" strokeWidth={5} strokeLinecap="round" />
        </g>
    )
}

function CerealBase() {
    return (
        <>
            <Walls room="breakfast" />
            <Fridge />
            <Chair x={223} y={247} />
            <Chair x={610} y={249} />
            <Clock x={468} y={77} morning />
            <Person x={596} y={224} scale={1.12} style={cerealChild} wave />
            <Table />
            <path d="M178 369q18-28 54-19q32-16 59 2q29 4 33 19q-2 18-32 22q-19 10-43 2q-28 12-55 0q-38-8-16-26Z" fill="#E5BB54" />
            <g transform="translate(273 303) rotate(-23)">
                <path d="M-29-37h54l4 73h-58Z" fill="#91B5C8" stroke="#708AA7" strokeWidth={2} />
                <path d="M-29-37l11-14h35l8 14Z" fill="#BFD7DB" />
                <ellipse cy={2} rx={21} ry={15} fill="#F2D48B" />
                <path d="M-11 1q10-9 23 1m-20 6q8-5 17 0" fill="none" stroke="#BC9361" strokeWidth={2} />
            </g>
            {[[144, 370], [174, 405], [221, 420], [251, 404], [310, 413], [333, 381], [350, 390]].map(([cx, cy]) => (
                <circle key={cx} cx={cx} cy={cy} r={4.5} fill="#F1CD73" />
            ))}
            <Bowl x={555} y={322} full />
            <Spoon x={515} y={269} angle={-14} />
            <FruitPlate />
            <Gutter />
        </>
    )
}

function CerealFront() {
    return (
        <>
            <Walls room="breakfast" />
            <Chair x={610} y={249} />
            <Clock x={468} y={77} morning />
            <Person x={596} y={224} scale={1.12} style={cerealChild} worried />
            <Table />
            <Bowl x={548} y={337} />
            <Spoon x={455} y={372} angle={48} />
            <FruitPlate />
        </>
    )
}

function CerealBack() {
    return (
        <>
            <Walls room="breakfast" />
            <Fridge />
            <Chair x={224} y={243} />
            <Person x={225} y={194} scale={1.31} style={cerealAdult} wave />
            <Table />
            <path d="M124 313q-6-18 16-23q19-8 51-4q38-6 42 17q7 19-19 22q-41 8-76 1q-12-2-14-13Z" fill="#EAF3EA" stroke="#B2CBCA" strokeWidth={1.7} />
            <path d="M139 304l9 3m23-8 8 3m20 6 9-2" fill="none" stroke="#B6D3D2" strokeWidth={2} strokeLinecap="round" />
            <circle cx={169} cy={297} r={13} fill={cerealAdult.skin} />
            <circle cx={277} cy={321} r={4.5} fill="#F1CD73" />
            <circle cx={313} cy={313} r={4} fill="#F1CD73" />
        </>
    )
}

function Crayon({ x, y, color, angle = 0, scale = 1 }: { x: number; y: number; color: string; angle?: number; scale?: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
            <path d="M-22-7H14L24-4v8l-10 3h-36Z" fill={color} />
            <path d="M-16-7v14m26-14v14" fill="none" stroke={cream} strokeWidth={2.3} opacity=".85" />
            <path d="M17-5l7 1v8l-7 2Z" fill={navy} opacity=".19" />
        </g>
    )
}

function Drawing({ x, y, angle = 0 }: { x: number; y: number; angle?: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle})`}>
            <rect x={-64} y={-36} width={131} height={77} rx={3} fill="#FFF9DF" stroke="#D0B997" strokeWidth={2} />
            <circle cx={-36} cy={-13} r={11} fill="#F8CA62" stroke="#D09346" strokeWidth={1.8} />
            <path d="M-4 13L23-9l29 22H-4zm8 0v16h39V13m-20 16v-9h10v9" fill="none" stroke="#8077A7" strokeLinejoin="round" strokeWidth={2.3} />
            <path d="M-61 23q10-22 12-2t12-4q8-22 14-6t11 5m20 10q12-21 28-9t20-10" fill="none" stroke="#75A5BC" strokeWidth={3} strokeLinecap="round" />
        </g>
    )
}

function CrayonBox({ x, y }: { x: number; y: number }) {
    return (
        <g>
            {[violet, blue, teal, coral].map((color, i) => <Crayon key={color} x={x + 14 * i} y={y - 15} angle={-90} color={color} scale={.92} />)}
            <path d={`M${x - 14} ${y - 17}h70v61h-70Z`} fill={gold} />
            <ellipse cx={x + 22} cy={y + 10} rx={24} ry={11} fill="#F7D582" />
        </g>
    )
}

function Cloth({ x, y }: { x: number; y: number }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <path d="M-44 12q-12-11-17-27q7-16 27-13q21 3 31-7q17-7 32 7q16 11 24 19q7 13-13 20q-10-3-24 2q-28 14-60-1Z" fill="#EEF4E6" stroke="#A4C3C2" strokeWidth={2} />
            <path d="M-41-12q22 6 36-10m-23 23q24 4 40-8m11-13q6 8 15 11" fill="none" stroke="#BDCECB" strokeWidth={2.2} strokeLinecap="round" />
        </g>
    )
}

function ColoringBase() {
    return (
        <>
            <Walls room="coloring" />
            <CrayonBox x={103} y={275} />
            <Crayon x={92} y={386} color={blue} angle={18} />
            <Crayon x={47} y={355} color={gold} angle={-24} />
            <Person x={620} y={222} scale={1.17} angle={-7} style={coloringAdult} sitting />
            <Cloth x={534} y={356} />
            <circle cx={547} cy={330} r={13} fill={coloringAdult.skin} />
            <Crayon x={718} y={391} color={rose} angle={-9} />
            <Crayon x={670} y={415} color={teal} angle={19} />
            <path d="M451 361q12-19 19-6t10 11q15-21 22-10m11 21q12-17 26-5t16-2" fill="none" stroke="#9CB664" strokeWidth={3.5} strokeLinecap="round" />
            <Gutter />
        </>
    )
}

function ColoringFront() {
    return (
        <>
            <Walls room="coloring" />
            <Person x={618} y={239} scale={1.23} angle={13} style={coloringChild} sitting worried />
            <Drawing x={504} y={355} angle={-10} />
            <path d="M514 375q18-28 21-8t24-15q3-4 5 6t21-11q10-7 14-4m-118 48q14-13 23-8t16 10q12 3 16-10" fill="none" stroke="#638FB8" strokeWidth={4.2} strokeLinecap="round" />
            <Crayon x={547} y={321} color={violet} angle={32} />
            <Crayon x={701} y={400} color={rose} angle={-12} />
        </>
    )
}

function ColoringBack() {
    return (
        <>
            <Walls room="coloring" />
            <CrayonBox x={60} y={310} />
            <Drawing x={104} y={362} angle={-10} />
            <Person x={209} y={238} scale={1.13} style={coloringChild} sitting wave />
            <Crayon x={303} y={278} color={violet} angle={-68} />
            <Crayon x={52} y={413} color={blue} angle={16} />
        </>
    )
}

function Tub({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <path d="M-153 41l1 21q0 15 11 15t19-15l8-24m228 0 8 24q8 15 19 15t11-15l1-21" fill="#D9AC5B" />
            <path d="M-193-31H193l-17 61q-7 29-52 29h-248q-45 0-52-29Z" fill="#F4ECD9" stroke="#C0D2CF" strokeWidth={2.8} />
            <path d="M-161 25q15 19 52 19h206" fill="none" stroke="#D6DED5" strokeWidth={4} strokeLinecap="round" />
            <rect x={-207} y={-41} width={414} height={20} rx={10} fill="#FFF8E5" stroke="#C0D2CF" strokeWidth={2.5} />
        </g>
    )
}

function Boat({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <path d="M-36 6H36Q25 31-1 31Q-29 31-36 6Z" fill={violet} />
            <path d="M-3-44L-30 0H-3Zm6 4v40h30Z" fill={blue} />
            <path d="M5-26l9 9H5Zm0 15h14l7 9H5Z" fill={cream} />
            <path d="M0-46V7" stroke="#5B648F" strokeWidth={3} strokeLinecap="round" />
            <path d="M-34 9H34" stroke={cream} strokeWidth={2} />
        </g>
    )
}

function Soap({ x, y }: { x: number; y: number }) {
    return (
        <>
            <rect x={x - 11} y={y - 23} width={22} height={11} rx={2.5} fill="#A75182" />
            <rect x={x - 17} y={y - 13} width={34} height={49} rx={8} fill={rose} />
            <ellipse cx={x} cy={y + 12} rx={11} ry={14} fill="#EAAFC3" />
            <circle cx={x - 3} cy={y + 11} r={4} fill={cream} />
            <circle cx={x + 3} cy={y + 18} r={3} fill={cream} />
        </>
    )
}

function BathBase() {
    return (
        <>
            <Walls room="bathroom" />
            <Tub x={417} y={331} scale={1.24} />
            <Boat x={267} y={252} scale={.83} />
            <Soap x={139} y={363} />
            <ellipse cx={655} cy={414} rx={70} ry={11} fill="#9CD0D9" />
            <Person x={688} y={213} scale={1.22} style={bathAdult} />
            <Person x={552} y={322} scale={.68} style={bathChild} sitting />
            <path d="M495 338Q499 269 552 274Q608 276 621 339L601 346Q590 298 549 297Q515 302 513 343Z" fill="#D382A2" />
            <path d="M506 342q43 16 92 1l11 52h-100Z" fill="#DD91AE" />
            <path d="M517 361q34 12 77-6" fill="none" stroke="#B96C93" strokeWidth={2.2} />
            <circle cx={620} cy={305} r={12.5} fill={bathAdult.skin} />
            <Gutter />
        </>
    )
}

function BathFront() {
    const bathWaterline = useId()
    return (
        <>
            <Walls room="bathroom" />
            <defs><clipPath id={bathWaterline}><rect x={448} y={146} width={241} height={151} /></clipPath></defs>
            <g clipPath={`url(#${bathWaterline})`}>
                <Person x={563} y={229} scale={1.19} style={bathChild} worried />
            </g>
            <g fill="#FAF4DD" opacity=".9">
                {[[411, 293, 18], [439, 286, 23], [460, 298, 13], [486, 295, 20], [514, 296, 18], [539, 294, 23], [565, 298, 14], [589, 291, 18], [622, 292, 24], [647, 288, 17]].map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />)}
            </g>
            <Tub x={417} y={331} scale={1.24} />
            <g fill="#6BA8C7">
                <path d="M477 178q-6-16 4-12q8 4 4 13Z" />
                <path d="M665 191q8-13 15-9q10 9-7 14Z" />
                <path d="M701 258q17 2 15 10q-5 10-15-2Z" />
                <path d="M630 330q4-17 10-11q8 10-6 16Z" />
                <path d="M725 350q13-4 14 5q-3 11-14 2Z" />
            </g>
            <ellipse cx={704} cy={413} rx={52} ry={8} fill="#A5D2D9" />
        </>
    )
}

function BathBack() {
    return (
        <>
            <Walls room="bathroom" />
            <Tub x={244} y={331} scale={1.24} />
            <Boat x={103} y={341} scale={.92} />
            <Soap x={147} y={368} />
        </>
    )
}

function PlaceSetting() {
    return (
        <>
            <path d="M454 336l270 1v89H454Z" fill="#6881BC" />
            <path d="M461 351h257m-257 14h257m-257 14h257m-257 14h257m-257 14h257M474 340v83m19-83v83m19-83v83m19-83v83m19-83v83m19-83v83m19-83v83m19-83v83m19-83v83m19-83v83m19-83v83m19-83v83m19-83v83" fill="none" stroke="#9DB1D7" strokeWidth={2} opacity=".64" />
            <ellipse cx={595} cy={377} rx={90} ry={32} fill={cream} stroke={navy} strokeWidth={2.4} />
            <ellipse cx={595} cy={377} rx={76} ry={24} fill="none" stroke="#8FA4C8" strokeWidth={1.9} />
            <Spoon x={480} y={381} angle={183} />
            <path d="M739 346h35l-4 65h-27Z" fill="#D6EAE6" stroke="#EDF8F0" strokeWidth={2} />
            <path d="M744 371h25l-2 35h-20Z" fill="#82B5CB" />
        </>
    )
}

function Pasta() {
    return (
        <>
            <ellipse cx={216} cy={380} rx={115} ry={34} fill="#71563E" opacity=".37" />
            <path d="M111 363Q119 340 172 335Q246 320 298 352Q339 366 311 393Q264 410 186 399Q113 401 111 363Z" fill="#E6B55C" />
            <path d="M101 359q80-27 178-4t-3 33q-79 14-119-10t25-22q46 3 65 13t-64 17q-70-13-47-33q31-26 110-13q37 6 36 22t-36 15q-54 1-48-11t44-3q29 18 66 4m-153 20q-47 5-36 17m175-49q28-9 23-23" fill="none" stroke="#F6CD7C" strokeWidth={3.5} strokeLinecap="round" />
            {[[92, 391], [142, 358], [234, 376], [291, 360], [312, 409]].map(([x, y]) => (
                <g key={x}>
                    <ellipse cx={x} cy={y + 4} rx={13} ry={5} fill="#CA8054" />
                    <circle cx={x} cy={y} r={8.8} fill="#885644" />
                </g>
            ))}
        </>
    )
}

function DinnerBase() {
    return (
        <>
            <Walls room="dinner" />
            <Clock x={747} y={155} />
            <Person x={219} y={221} scale={1.27} style={father} worried />
            <Person x={615} y={231} scale={1.11} style={dinnerChild} wave />
            <Table dinner />
            <Pasta />
            <path d="M49 287h128q-5 51-39 51H83q-27-10-34-51Z" fill="#4E627E" />
            <path d="M39 287h169" stroke="#3D4D62" strokeWidth={8} strokeLinecap="round" />
            <Spoon x={108} y={230} angle={-21} wood />
            <g transform="translate(502 251) rotate(-16)">
                <rect x={-26} y={-35} width={52} height={72} rx={2.5} fill={coral} stroke={cream} strokeWidth={2} />
                <text y={-6} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={800} fill={cream}>PIZZA</text>
                <path d="M-17 7h33m-33 9h33m-33 9h22" stroke={cream} strokeWidth={1.5} strokeLinecap="round" />
            </g>
            <g transform="translate(712 259) rotate(23)" fill="#F1EFE0" stroke="#8AA9B4" strokeWidth={2}>
                <rect x={-11} y={-33} width={22} height={64} rx={5} />
                <path d="M4-32v-17M-5-18h10m-10 29h10m-10 7h10" fill="none" strokeLinecap="round" />
            </g>
            <PlaceSetting />
            <Gutter />
        </>
    )
}

function DinnerFront() {
    return (
        <>
            <Walls room="dinner" />
            <Clock x={752} y={155} />
            <Person x={615} y={231} scale={1.11} style={dinnerChild} worried />
            <Table dinner />
            <PlaceSetting />
        </>
    )
}

function DinnerBack() {
    return (
        <>
            <Walls room="dinner" />
            <Person x={219} y={221} scale={1.27} style={father} />
            <Table dinner />
            <Pasta />
        </>
    )
}

function FoldTab({ back = false }: { back?: boolean }) {
    return (
        <g transform={back ? 'translate(800 0) scale(-1 1)' : undefined}>
            <path d="M794 181h-20q-20 0-20 26t20 26h20Z" fill={cream} stroke="#8299A5" strokeWidth={2} />
            <path d="M780 198l-10 9 10 9" fill="none" stroke={navy} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
    )
}

function fullFlap(Front: FC, Back: FC): FlapPanel {
    return {
        x: 400, y: 0, w: 400, h: 450, hinge: 'left',
        label: { en: 'Turn the flap', zh: '翻动折页' },
        Front: () => <><Front /><FoldTab /><Gutter /></>,
        back: () => <><Back /><FoldTab back /><Gutter /></>,
    }
}

export const UH_OH_IM_SORRY_ART: BookArt = {
    cover: { Base: Cover, flaps: {} },
    blocks: { Base: BlocksBase, flaps: { rebuild: [fullFlap(BlocksFront, BlocksBack)] } },
    cereal: { Base: CerealBase, flaps: { breakfast: [fullFlap(CerealFront, CerealBack)] } },
    coloring: { Base: ColoringBase, flaps: { clean: [fullFlap(ColoringFront, ColoringBack)] } },
    bath: { Base: BathBase, flaps: { 'dry-off': [fullFlap(BathFront, BathBack)] } },
    dinner: { Base: DinnerBase, flaps: { pizza: [fullFlap(DinnerFront, DinnerBack)] } },
}
