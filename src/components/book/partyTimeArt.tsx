import { useId } from 'react'
import type { ReactNode } from 'react'
import { FONT, Gutter, starPath } from './bookKit'
import type { BookArt, TapPanel } from './bookKit'

const berry = '#C64653'
const yellow = '#FFC547'
const mint = '#3E927A'
const blue = '#456BAF'
const cream = '#FFF5D9'
const partyColors = [berry, yellow, mint, blue]
const guests = [mint, blue, berry]

function At({ x, y, scale = 1, mirror = false, children }: { x: number; y: number; scale?: number; mirror?: boolean; children: ReactNode }) {
    return <g transform={`translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})`}>{children}</g>
}

function Garden({ horizon = 166, sky = '#D9F1EC' }: { horizon?: number; sky?: string }) {
    return (
        <>
            <rect width={800} height={450} fill={sky} />
            <path d={`M0 ${horizon + 14} Q110 ${horizon - 77} 254 ${horizon - 27} T530 ${horizon - 30} Q665 ${horizon - 78} 800 ${horizon - 8} V450H0Z`} fill="#B3D8A1" />
            <path d={`M0 ${horizon + 43} Q130 ${horizon - 2} 302 ${horizon + 18} T800 ${horizon + 9} V450H0Z`} fill="#D9E9B4" />
            <path d="M0 406Q162 359 283 393T555 390T800 379V450H0Z" fill="#BFDCAA" />
            <path d={`M0 ${horizon + 1} H800 M0 ${horizon + 24} H800`} fill="none" stroke="#F7F2D9" strokeWidth={5} />
            {Array.from({ length: 29 }, (_, i) => (
                <path key={i} d={`M${i * 28 + 4} ${horizon + 33} v-41 l5 -5 5 5 v41Z`} fill="#FFF9E7" />
            ))}
            {[[21, 272], [65, 278], [370, 278], [422, 278], [466, 421], [769, 211], [743, 390]].map(([x, y]) => (
                <path key={x} d={`M${x} ${y}q-5 -12 -10 -14 m12 14q-2 -14 1 -19 m1 19q4 -10 10 -11`} fill="none" stroke="#82AD7F" strokeWidth={2} strokeLinecap="round" />
            ))}
        </>
    )
}

function Pennants({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
    return (
        <At x={x} y={y} scale={scale}>
            <path d="M0 0Q115 61 230 3" fill="none" stroke="#766C56" strokeWidth={2.5} />
            <path d="M11 5l33 13-22 23z" fill={berry} />
            <path d="M55 22l33 7-20 27z" fill={yellow} />
            <path d="M101 30h34l-17 30z" fill={mint} />
            <path d="M147 29l35-8-12 33z" fill={blue} />
            <path d="M191 18l30-11-6 30z" fill={berry} />
        </At>
    )
}

function Mouse({ x, y, scale = 1, coat = blue, mirror = false }: { x: number; y: number; scale?: number; coat?: string; mirror?: boolean }) {
    return (
        <At x={x} y={y} scale={scale} mirror={mirror}>
            <ellipse cy={76} rx={35} ry={7} fill="#699477" opacity=".24" />
            <path d="M-20 52Q-48 65-49 46Q-47 39-54 34" fill="none" stroke="#887783" strokeWidth={2.5} strokeLinecap="round" />
            <path d="M-15 55l-4 17h-9m34-16l3 16h10" fill="none" stroke="#847887" strokeWidth={7} strokeLinecap="round" />
            <path d="M-25 51q0-26 14-29h18q18 5 17 31q-20 10-49-2Z" fill={coat} />
            <path d="M-4 24l-9 8-2-12zm1 0l10 7 1-11z" fill="#FBE3A3" />
            <path d="M7 41q10 9 26 7" fill="none" stroke="#AAA0AD" strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={-18} cy={-25} rx={13} ry={16} transform="rotate(-24 -18 -25)" fill="#AAA0AD" />
            <ellipse cx={8} cy={-29} rx={11} ry={14} transform="rotate(17 8 -29)" fill="#AAA0AD" />
            <ellipse cx={-18} cy={-25} rx={7} ry={10} transform="rotate(-24 -18 -25)" fill="#F4B9B0" />
            <ellipse cx={8} cy={-29} rx={6} ry={8} fill="#F4B9B0" />
            <path d="M-31 3Q-31-24-6-23Q14-25 23-7L39 4Q34 18 17 24Q-3 34-25 18Z" fill="#B9AEB8" stroke="#9D909C" strokeWidth={1.6} />
            <ellipse cx={10} cy={-6} rx={7.5} ry={9} fill="#FFFDF2" />
            <circle cx={12} cy={-5} r={3.5} fill="#3C343F" />
            <circle cx={-7} cy={10} r={7} fill="#E8A39A" />
            <circle cx={39} cy={3} r={4.7} fill="#56424C" />
            <path d="M21 12q5 4 10-2m-4-4 19 3m-19 0 16 6" fill="none" stroke="#6C5963" strokeWidth={1.4} strokeLinecap="round" />
        </At>
    )
}

function Bear({ x, y, scale = 1, mirror = false }: { x: number; y: number; scale?: number; mirror?: boolean }) {
    return (
        <At x={x} y={y} scale={scale} mirror={mirror}>
            <ellipse cy={112} rx={69} ry={10} fill="#6D956A" opacity=".26" />
            <path d="M-22 88l-3 19h-15m61-18 3 18h15" fill="none" stroke="#81513F" strokeWidth={15} strokeLinecap="round" />
            <path d="M-53 89l9-42q9-20 33-23h33q22 7 30 28l9 37q-55 24-114 0Z" fill="#FFF9E9" stroke="#DFC7A4" strokeWidth={2} />
            <path d="M-36 52q-13 33-34 17m113-25q15 15 32-4" fill="none" stroke="#FFF9E9" strokeWidth={23} strokeLinecap="round" />
            <ellipse cx={-69} cy={69} rx={13} ry={11} fill="#A4674D" />
            <ellipse cx={73} cy={40} rx={14} ry={11} transform="rotate(-28 73 40)" fill="#A4674D" />
            <path d="M-13 33l5 63" stroke="#DFC7A4" strokeWidth={2} />
            <path d="M-13 35l-19 15 6 13 20-16 15 13 10-10L1 34Z" fill={berry} />
            <circle cx={4} cy={66} r={3} fill="#C78B68" />
            <circle cx={6} cy={80} r={3} fill="#C78B68" />
            <circle cx={-39} cy={-27} r={19} fill="#A4674D" />
            <circle cx={40} cy={-28} r={18} fill="#A4674D" />
            <circle cx={-39} cy={-27} r={10} fill="#784A3B" />
            <circle cx={40} cy={-28} r={9} fill="#784A3B" />
            <path d="M-53-6Q-49-41-12-44Q25-49 43-20Q66 7 43 29Q23 47-13 39Q-57 36-53-6Z" fill="#A4674D" />
            <ellipse cx={-33} cy={12} rx={12} ry={9} fill="#C37F65" opacity=".8" />
            <ellipse cx={-2} cy={-7} rx={8} ry={10} fill="#FFF9E9" />
            <ellipse cx={25} cy={-9} rx={8} ry={10} fill="#FFF9E9" />
            <circle cx={1} cy={-6} r={3.7} fill="#412F34" />
            <circle cx={28} cy={-8} r={3.7} fill="#412F34" />
            <ellipse cx={34} cy={14} rx={24} ry={18} fill="#F7CC8F" />
            <ellipse cx={49} cy={6} rx={10} ry={6.5} fill="#412F34" />
            <path d="M21 17q12 15 24 0" fill="none" stroke="#654037" strokeWidth={2.4} strokeLinecap="round" />
            <path d="M-29-38l-4-22q-18-2-15-15q4-17 22-12q6-13 20-9q10 1 15 12q18-7 26 6q7 12-8 17l-5 25q-27-9-51-2Z" fill="#FFF9EB" stroke="#DFC7A4" strokeWidth={2.4} strokeLinejoin="round" />
            <path d="M-33-60q14 4 21-2q12 6 22 0q8 4 17 1" fill="none" stroke="#DFC7A4" strokeWidth={2} />
        </At>
    )
}

type PlateShape = 'round' | 'square' | 'heart'
type GlassShape = 'wavy' | 'straight' | 'round'

function Slice({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
    return (
        <At x={x} y={y} scale={scale}>
            <circle r={24} fill="#BA7547" />
            <circle r={20} fill="#F5C565" />
            <path d="M-9 15Q-23 7-14-9Q-5-21 10-12Q22-5 13 8Q8 15-2 10Q-11 6-6-2Q-2-8 4-4" fill="none" stroke="#FFF4CC" strokeWidth={4} strokeLinecap="round" />
        </At>
    )
}

const platePaths: Record<PlateShape, string> = {
    round: 'M0-43A43 43 0 1 1 0 43A43 43 0 1 1 0-43Z',
    square: 'M-31-41H31Q41-41 41-31V31Q41 41 31 41H-31Q-41 41-41 31V-31Q-41-41-31-41Z',
    heart: 'M0-24C-19-54-50-38-45-12C-41 11-19 27 0 44C19 27 41 11 45-12C50-38 19-54 0-24Z',
}

function Plate({ x, y, shape, scale = 1, cake = true }: { x: number; y: number; shape: PlateShape; scale?: number; cake?: boolean }) {
    const trim = { round: berry, square: mint, heart: '#D67B37' }[shape]
    return (
        <At x={x} y={y} scale={scale}>
            <path d={platePaths[shape]} fill={trim} />
            <path d={platePaths[shape]} transform="scale(.78)" fill="#FFF9E6" />
            {cake && <Slice x={0} y={shape === 'heart' ? 3 : 0} />}
        </At>
    )
}

const glassPaths: Record<GlassShape, string> = {
    wavy: 'M-30-39H30V-30C30-19 13-15 20-7C30 4 33 9 24 19C32 29 29 44 14 46H-14C-29 44-32 29-24 19C-33 9-30 4-20-7C-13-15-30-19-30-30Z',
    straight: 'M-27-42H27V38Q27 46 18 46H-18Q-27 46-27 38Z',
    round: 'M-18-40H18V-29C32-23 40-11 40 5C40 27 23 44 0 45C-23 44-40 27-40 5C-40-11-32-23-18-29Z',
}

function Glass({ x, y, shape, scale = 1, filled = false, animate = false, handle = false }: {
    x: number; y: number; shape: GlassShape; scale?: number; filled?: boolean; animate?: boolean; handle?: boolean
}) {
    const clip = useId()
    const profile = glassPaths[shape]
    return (
        <At x={x} y={y} scale={scale}>
            <defs><clipPath id={clip}><path d={profile} /></clipPath></defs>
            <ellipse cy={48} rx={shape === 'round' ? 41 : 31} ry={5} fill="#789F90" opacity=".25" />
            {handle && <path d="M23-14q36-4 31 18q-5 21-27 17" fill="none" stroke="#FFFDF0" strokeWidth={8} />}
            <path d={profile} fill="#E4F7F4" />
            <g clipPath={`url(#${clip})`}>
                <path d="M-21-49L-2-47-23 50H-32Z" fill="#FFFDF1" opacity=".74" />
                {filled && (
                    <g>
                        {animate && <animateTransform attributeName="transform" type="translate" from="0 65" to="0 0" dur=".62s" fill="freeze" />}
                        <rect x={-42} y={-15} width={84} height={63} fill="#ED982F" />
                        <ellipse cy={-15} rx={40} ry={4.4} fill="#FFC957" />
                        <circle cx={-11} cy={18} r={3.5} fill="#FFCB65" />
                        <circle cx={8} cy={7} r={5} fill="#FFD277" />
                        <circle cx={15} cy={28} r={2.8} fill="#FFD277" />
                    </g>
                )}
            </g>
            <path d={profile} fill="none" stroke="#527D7B" strokeWidth={2.4} />
            <path d={profile} transform="scale(.91 .92)" fill="none" stroke="#FFFCED" strokeWidth={3} opacity=".9" />
        </At>
    )
}

function Balloon({ x, y, scale = 1, color = berry, string = true }: { x: number; y: number; scale?: number; color?: string; string?: boolean }) {
    return (
        <At x={x} y={y} scale={scale}>
            {string && <path d="M0 50q-18 21 0 32t-6 35" fill="none" stroke="#696759" strokeWidth={2} strokeLinecap="round" />}
            <path d="M0 45C-23 33-48 14-48-11C-48-35-30-52 0-52C29-52 48-34 48-10C48 14 22 33 0 45Z" fill={color} />
            <path d="M0 43l-8 9q8 4 16 0Z" fill={color} />
            <path d="M-32-13q2-18 18-24" fill="none" stroke="#FFFBE3" strokeWidth={7} strokeLinecap="round" opacity=".57" />
            <path d="M35-6Q34 17 13 31" fill="none" stroke="#6F433A" strokeWidth={3} strokeLinecap="round" opacity=".17" />
        </At>
    )
}

function Ant({ x, y, mirror = false }: { x: number; y: number; mirror?: boolean }) {
    return (
        <At x={x} y={y} mirror={mirror}>
            <path d="M-5 3l-9 8m14-7-4 9m9-9 4 8M10-2l1-8m3 8 5-7" fill="none" stroke="#483B43" strokeWidth={1.7} strokeLinecap="round" />
            <ellipse cx={-10} cy={-1} rx={7} ry={5} fill="#55414A" />
            <circle r={4} fill="#55414A" />
            <circle cx={9} cy={-1} r={6} fill="#55414A" />
            <circle cx={11} cy={-2} r={1.2} fill="#FFF5D9" />
        </At>
    )
}

function Ice({ x, y, melted = false }: { x: number; y: number; melted?: boolean }) {
    return (
        <At x={x} y={y}>
            <ellipse rx={23} ry={14} fill="#C46A5B" />
            <ellipse cy={-1} rx={17} ry={10} fill="#ED9983" />
            {melted
                ? <path d="M-12-2Q-1-11 10-4Q21 4 0 5Q-19 5-12-2Z" fill="#91CFDA" />
                : <><path d="M-12-13l13-7 13 6v13L1 5l-13-6z" fill="#A9E0EB" /><path d="M-12-13l13 6 13-7v13L1 5l-13-6z" fill="#70BDCF" /><path d="M1-7V3" stroke="#DBF5F4" strokeWidth={2} /></>}
        </At>
    )
}

function Flowers({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
    return (
        <At x={x} y={y} scale={scale}>
            <path d="M-29-40Q-10-28 0 14Q7-32 25-55M0 7V-69" fill="none" stroke="#478066" strokeWidth={3} />
            <path d="M-2-11Q-27-40-40-30Q-36-18-2-11Zm4-3Q19-41 34-33Q33-21 2-14Z" fill="#609779" />
            {[[-29, -43], [0, -67], [25, -54]].map(([fx, fy]) => (
                <g key={fx} transform={`translate(${fx} ${fy})`}>
                    <path d="M0 10C-24 3-15-19 0-9C16-21 23 1 0 10Z" fill={berry} />
                    <circle r={3.7} fill="#FFC665" />
                </g>
            ))}
            <path d="M-21-3H21L17 19Q0 26-17 19Z" fill="#6BA9A5" stroke="#4C8180" strokeWidth={2} />
            <path d="M-13 4q5 10 13 10t13-10" fill="none" stroke="#C9E9D8" strokeWidth={2} />
        </At>
    )
}

function PartyTable({ x, y, scale = 1, drinks = false, melted = false }: { x: number; y: number; scale?: number; drinks?: boolean; melted?: boolean }) {
    return (
        <At x={x} y={y} scale={scale}>
            <ellipse cy={95} rx={122} ry={13} fill="#6C9678" opacity=".23" />
            <path d="M-98 32l-20 66m215-66 20 66" fill="none" stroke="#9F7256" strokeWidth={9} strokeLinecap="round" />
            <path d="M-150 4Q0-29 150 4v19q0 43-150 43t-150-43Z" fill="#F4AF9F" />
            <ellipse rx={150} ry={53} fill="#FFF4DA" stroke="#E8A28D" strokeWidth={2} />
            <path d="M-137 20Q0 98 136 20" fill="none" stroke="#CE7E70" strokeWidth={2.5} strokeDasharray="3 7" />
            <Plate x={-90} y={1} scale={.61} shape="round" />
            <Plate x={-31} y={26} scale={.59} shape="heart" />
            <Plate x={81} y={21} scale={.58} shape="square" />
            <Ice x={31} y={32} melted={melted} />
            <Flowers x={9} y={-12} scale={.84} />
            {drinks && (
                <>
                    <Glass x={-62} y={-23} shape="wavy" scale={.38} filled />
                    <Glass x={58} y={-26} shape="straight" scale={.43} filled />
                    <Glass x={110} y={-15} shape="round" scale={.39} filled />
                </>
            )}
        </At>
    )
}

function Cover() {
    return (
        <>
            <Garden horizon={206} sky="#BCE6E1" />
            <Pennants x={-15} y={23} scale={1.5} />
            <path d="M339 147Q342 90 417 80Q562 59 704 86Q779 101 779 168Q779 232 711 246Q569 275 406 248Q366 242 342 225L302 241L334 190Z" fill={berry} />
            <path d="M355 230Q506 285 717 249" fill="none" stroke="#85363E" strokeWidth={5} opacity=".3" />
            <text x={548} y={239} textAnchor="middle" fontFamily={FONT} fontSize={18} fontWeight={700} fill={cream}>Red Dot · Kim Heeyoung</text>
            <Balloon x={71} y={95} scale={.62} color={yellow} />
            <Balloon x={260} y={111} scale={.7} color={blue} />
            <Bear x={160} y={246} scale={1.58} />
            <PartyTable x={404} y={364} scale={.73} drinks />
            <Mouse x={580} y={334} scale={.74} coat={mint} />
            <Mouse x={687} y={339} scale={.76} coat={blue} mirror />
            <Mouse x={750} y={365} scale={.55} coat={berry} mirror />
            {[[312, 110], [383, 61], [741, 50], [777, 285], [594, 285], [298, 282]].map(([x, y], i) => (
                <path key={x} d={starPath(x, y, i % 2 ? 8 : 11)} fill={partyColors[(i + 1) % partyColors.length]} />
            ))}
        </>
    )
}

function CakePage() {
    return (
        <>
            <Garden horizon={141} />
            <ellipse cx={592} cy={359} rx={155} ry={29} fill="#E8F1C7" />
            <Bear x={101} y={253} scale={1.19} />
            <path d="M152 293H375V420Q264 440 152 420Z" fill="#DD887C" />
            <path d="M152 297H375V321Q264 342 152 321Z" fill="#F5A89A" />
            <path d="M171 413v-51m31 58v-63m117 63v-62m31 54v-52" stroke="#F2B2A5" strokeWidth={2} strokeDasharray="3 5" />
            {guests.map((coat, index) => (
                <Mouse key={coat} x={480 + 113 * index} y={254 - 12 * (index % 2)} scale={.92} coat={coat} mirror />
            ))}
            <Plate x={459} y={304} scale={.44} shape="round" cake={false} />
            <Plate x={571} y={294} scale={.44} shape="heart" cake={false} />
            <Plate x={685} y={304} scale={.44} shape="square" cake={false} />
            <Ant x={655} y={393} />
            <Ice x={690} y={387} />
            <Ant x={723} y={392} mirror />
            <Gutter />
        </>
    )
}

function CuttingCake({ open }: { open: boolean }) {
    return (
        <>
            <rect x={169} y={320} width={198} height={72} rx={23} fill="#895743" opacity=".24" />
            <rect x={167} y={313} width={199} height={74} rx={23} fill="#B78561" stroke="#936549" strokeWidth={2} />
            {open ? (
                <>
                    <path transform="translate(18 0)" d="M213 323l68-9q23 0 24 24t-20 25l-69 7Z" fill="#B1754F" />
                    {[[215, 343], [254, 349], [291, 341]].map(([x, y], index) => (
                        <g key={x}>
                            <animateTransform attributeName="transform" type="translate" from={`${(1 - index) * 23} 0`} to="0 0" begin=".26s" dur=".33s" fill="freeze" />
                            <Slice x={x} y={y} scale={.92} />
                        </g>
                    ))}
                    <Slice x={333} y={361} scale={.79} />
                </>
            ) : (
                <>
                    <path d="M206 324l90-14q25-3 29 23t-17 30l-90 16Z" fill="#B1754F" />
                    <path d="M223 330l71-11q20-4 22 14" fill="none" stroke="#E0AA68" strokeWidth={5} strokeLinecap="round" />
                    <Slice x={218} y={351} scale={1.14} />
                </>
            )}
            <g key={open ? 'cut' : 'ready'} transform={open ? 'translate(-2 14)' : undefined}>
                {open && <animateTransform attributeName="transform" type="translate" values="0 0;0 38;-2 14" keyTimes="0;.52;1" dur=".53s" fill="freeze" />}
                <path d="M234 275l116 3q16 0 13 9q-3 11-20 16l-109 2Z" fill="#F1F6EE" stroke="#697779" strokeWidth={2.4} />
                <path d="M246 299l96-2q14-3 17-9" fill="none" stroke="#AABEBE" strokeWidth={2.2} strokeLinecap="round" />
                <rect x={178} y={276} width={64} height={30} rx={11} fill={blue} stroke="#365483" strokeWidth={2} />
                <circle cx={191} cy={291} r={3} fill="#BCD9E5" />
                <circle cx={227} cy={291} r={3} fill="#BCD9E5" />
            </g>
        </>
    )
}

function SolidsPage() {
    return (
        <>
            <Garden horizon={118} sky="#F6ECCE" />
            <Pennants x={6} y={22} scale={1.49} />
            <rect x={417} y={19} width={370} height={187} rx={19} fill="#FFF7DE" />
            <ellipse cx={190} cy={257} rx={177} ry={50} fill="#E9F0CF" />
            {guests.map((coat, index) => (
                <Mouse key={coat} x={76 + index * 103} y={192} coat={coat} scale={.78} />
            ))}
            <Plate x={103} y={245} shape="round" scale={.8} />
            <Plate x={207} y={245} shape="square" scale={.8} />
            <Plate x={314} y={245} shape="heart" scale={.8} />
            <PartyTable x={607} y={318} scale={1.08} />
            <Ant x={434} y={390} />
            <Ant x={477} y={407} mirror />
            <Gutter />
        </>
    )
}

function JuicePage() {
    return (
        <>
            <Garden horizon={142} sky="#E4F2DC" />
            <Bear x={271} y={232} scale={1.17} mirror />
            <path d="M26 327H374V422Q197 444 26 422Z" fill="#CA754F" />
            <path d="M26 321Q188 313 374 321V348H26Z" fill="#EA9970" stroke="#B77252" strokeWidth={2} />
            <path d="M32 379q160 21 336 0m-336 17q160 21 336 0" fill="none" stroke="#E99773" strokeWidth={2.5} strokeDasharray="5 7" />
            <Glass x={116} y={246} shape="round" scale={1.48} filled handle />
            {guests.map((coat, index) => (
                <Mouse key={coat} x={481 + 112 * index} y={251} coat={coat} scale={.79} mirror />
            ))}
            <Ice x={716} y={390} />
            <Ant x={685} y={396} />
            <Gutter />
        </>
    )
}

function LiquidsPage() {
    return (
        <>
            <Garden horizon={131} sky="#E9F2E2" />
            <Pennants x={14} y={14} scale={1.53} />
            <rect x={24} y={148} width={352} height={125} rx={22} fill="#FFF8DD" stroke="#A8C98F" strokeWidth={2} />
            <path d="M139 166v86m118-86v86" fill="none" stroke="#C6D6A6" strokeWidth={2} strokeDasharray="3 5" />
            <PartyTable x={610} y={286} scale={1.04} drinks />
            <path d="M618 362q-5 11 0 14q5-3 0-14m-12 27q-6 12 0 15q6-3 0-15" fill="#70BDCF" />
            <Ant x={665} y={381} />
            <Gutter />
        </>
    )
}

function fillGlass(x: number, y: number, shape: GlassShape, scale = 1): TapPanel {
    const cups = { wavy: '波浪形杯', straight: '直筒杯', round: '圆形杯' }
    const w = 110 * scale
    const h = 120 * scale
    return {
        kind: 'tap', x: x - w / 2, y: y - h / 2, w, h,
        label: { en: `Fill the ${shape} glass`, zh: `给${cups[shape]}加果汁` },
        Art: ({ open }) => <Glass x={x} y={y} shape={shape} scale={scale} filled={open} animate />,
    }
}

function GasesPage() {
    return (
        <>
            <Garden horizon={164} sky="#DFEFE0" />
            <Pennants x={449} y={22} scale={1.45} />
            <Bear x={87} y={266} scale={1.12} />
            <path d="M145 324v-56q0-21 29-24v-25h20v25q28 5 28 24v56q0 22-39 22t-38-22Z" fill="#74B6C1" stroke="#4A899A" strokeWidth={2.5} />
            <path d="M171 220h28m-7 12h45" fill="none" stroke="#4A899A" strokeWidth={9} strokeLinecap="round" />
            <path d="M157 277v31" fill="none" stroke="#C3E7E7" strokeWidth={5} opacity=".72" strokeLinecap="round" />
            <path d="M96 395q20-20 38-7l29-4-10 12-24 3q-29 11-33-4Z" fill="#E29758" />
            <Mouse x={494} y={216} scale={.63} coat={blue} />
            <Mouse x={616} y={207} scale={.65} coat={berry} mirror />
            <path d="M482 268Q509 247 538 256Q577 241 615 251Q651 256 670 271L702 271L698 284L670 280Q619 295 580 286Q532 298 498 284Z" fill={yellow} stroke="#D99635" strokeWidth={2} />
            <path d="M502 272q20-5 41-1m65-6q22-3 40 5" fill="none" stroke="#FFF0A0" strokeWidth={3} strokeLinecap="round" />
            <Mouse x={554} y={277} scale={.5} coat={mint} />
            <Gutter />
        </>
    )
}

function InflatingBalloon({ open }: { open: boolean }) {
    return open ? (
        <At x={232} y={232}>
            <g>
                <animateTransform attributeName="transform" type="scale" from=".56 .26" to="1 1" dur=".65s" fill="freeze" />
                <g transform="translate(67 0) rotate(90)">
                    <Balloon x={0} y={0} scale={1.18} string={false} />
                </g>
            </g>
        </At>
    ) : (
        <path d="M230 229l26-3q26-20 59-8q27 11 52 6q2 18-41 24q-30 3-57-9l-39-3Z" fill={berry} stroke="#9C3B49" strokeWidth={2.1} strokeLinejoin="round" />
    )
}

function FloatPage() {
    return (
        <>
            <Garden horizon={185} sky="#CBE8EA" />
            <circle cx={652} cy={37} r={42} fill="#F9CF68" />
            <path d="M579 42H561m32 37-12 14m34-2-4 17m92-65h19m-34 30 13 14" fill="none" stroke="#F9CF68" strokeWidth={5} strokeLinecap="round" />
            <Pennants x={-12} y={19} scale={1.25} />
            <At x={113} y={145} scale={.98}>
                <g>
                    <animateTransform attributeName="transform" type="translate" values="0 0;3 -9;0 0" dur="4.4s" repeatCount="indefinite" />
                    <Balloon x={0} y={0} color={berry} />
                    <Mouse x={-8} y={108} scale={.49} coat={berry} />
                </g>
            </At>
            <At x={242} y={124} scale={.78}>
                <g>
                    <animateTransform attributeName="transform" type="translate" values="0 0;-3 -7;0 0" dur="4s" repeatCount="indefinite" />
                    <Balloon x={0} y={0} color="#E78148" />
                    <Mouse x={-8} y={108} scale={.51} coat={mint} />
                </g>
            </At>
            <Mouse x={319} y={287} scale={.5} coat={blue} />
            <Bear x={705} y={176} scale={.87} mirror />
            <PartyTable x={612} y={258} scale={1.04} drinks melted />
            <Ant x={679} y={302} mirror />
            <Ant x={580} y={309} />
            <Gutter />
        </>
    )
}

function FloatingBalloon({ open }: { open: boolean }) {
    return (
        <g key={open ? 'air' : 'ground'} transform={open ? 'translate(0 -88)' : undefined}>
            {open && <animateTransform attributeName="transform" type="translate" values="0 0;7 -94;0 -88" keyTimes="0;.8;1" dur=".92s" fill="freeze" />}
            <Balloon x={375} y={201} scale={1.25} color={yellow} />
        </g>
    )
}

export const PARTY_TIME_ART: BookArt = {
    cover: { Base: Cover, flaps: {} },
    'share-cake': {
        Base: CakePage,
        flaps: {
            'cake-knife': [{
                kind: 'tap', x: 163, y: 271, w: 209, h: 125,
                label: { en: 'Cut the cake', zh: '切蛋糕' }, Art: CuttingCake,
            }],
        },
    },
    solids: { Base: SolidsPage, flaps: {} },
    'share-juice': {
        Base: JuicePage,
        flaps: {
            'serve-straight-glass': [fillGlass(453, 297, 'straight', .67)],
            'serve-wavy-glass': [fillGlass(565, 297, 'wavy', .67)],
            'serve-round-glass': [fillGlass(677, 297, 'round', .67)],
        },
    },
    liquids: {
        Base: LiquidsPage,
        flaps: {
            'fill-wavy-glass': [fillGlass(82, 209, 'wavy')],
            'fill-straight-glass': [fillGlass(198, 209, 'straight')],
            'fill-round-glass': [fillGlass(316, 209, 'round')],
        },
    },
    gases: {
        Base: GasesPage,
        flaps: {
            'inflate-balloon': [{
                kind: 'tap', x: 224, y: 170, w: 150, h: 124,
                label: { en: 'Inflate the balloon', zh: '给气球充气' }, Art: InflatingBalloon,
            }],
        },
    },
    float: {
        Base: FloatPage,
        flaps: {
            'float-balloon': [{
                kind: 'tap', x: 306, y: 37, w: 139, h: 318,
                label: { en: 'Let the balloon float', zh: '让气球飞起来' }, Art: FloatingBalloon,
            }],
        },
    },
}
