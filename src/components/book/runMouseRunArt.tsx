import { useId, useLayoutEffect, useRef } from 'react'
import { FONT, Gutter } from './bookKit'
import type { BookArt, TapPanel } from './bookKit'

const ivory = '#FFF3D9'
const indigo = '#314F77'
const teal = '#3C7D70'
const coral = '#CB605A'
const amber = '#F1BD60'
const plum = '#512941'

type MousePose = { x: number; y: number; scale?: number; angle?: number }

function Mouse({ x, y, scale = 1, angle = 0 }: MousePose) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
            <path d="M-23 7C-46 8-47-15-66-15Q-80-15-78-27" fill="none" stroke="#BF705C" strokeWidth={4} strokeLinecap="round" />
            <path d="M-23 11l-13 9-5-1m26-5-10 11m40-10 6 9 6 2m4-13 11 6" fill="none" stroke="#D49076" strokeWidth={3.7} strokeLinecap="round" />
            <path d="M-37 6Q-39-12-20-19Q-4-25 11-13Q30-10 34-1L49 7Q48 15 30 17Q13 21 2 15Q-23 24-37 6Z" fill="#91827F" stroke="#5D5055" strokeWidth={2} strokeLinejoin="round" />
            <path d="M-34 5q6 15 21 13q12 0 18-4q-18 2-29-11Z" fill="#AA9990" />
            <ellipse cx={24} cy={-13} rx={8} ry={12} transform="rotate(19 24 -13)" fill="#A49793" stroke="#69585B" strokeWidth={1.6} />
            <ellipse cx={24} cy={-14} rx={4.5} ry={8} transform="rotate(19 24 -14)" fill="#E5A78C" />
            <ellipse cx={10} cy={-11} rx={10} ry={13} transform="rotate(-33 10 -11)" fill="#9D8C88" stroke="#69585B" strokeWidth={1.8} />
            <ellipse cx={10} cy={-11} rx={5.8} ry={8.4} transform="rotate(-33 10 -11)" fill="#E8AB94" />
            <circle cx={31} cy={3} r={2.8} fill="#352B36" />
            <circle cx={47} cy={8} r={3.3} fill="#352B36" />
            <path d="M37 10l18 2m-19 0 15 5M25 12q3 4 8 3" fill="none" stroke="#645054" strokeWidth={1.3} strokeLinecap="round" />
        </g>
    )
}

interface MouseRoute {
    start: MousePose
    path: string
    duration: number
    hiddenAt?: number[]
}

function RunningMouse({ route }: { route: MouseRoute }) {
    const motion = useRef<SVGAnimateMotionElement>(null)
    const hide = useRef<SVGAnimateElement>(null)
    const seconds = `${route.duration}s`
    const steps = [0, ...(route.hiddenAt ?? [])]
    const opacity = steps.map((_, i) => i % 2 === 0 ? 1 : 0)

    // 从点按时刻开始，页面打开多久都能看到完整动画。
    useLayoutEffect(() => {
        motion.current?.beginElement()
        hide.current?.beginElement()
    }, [])

    return (
        <g>
            <animateMotion ref={motion} path={route.path} rotate="auto" begin="indefinite" dur={seconds} fill="freeze" />
            {route.hiddenAt && (
                <animate
                    ref={hide}
                    attributeName="opacity"
                    values={[...opacity, opacity[opacity.length - 1]].join(';')}
                    keyTimes={[...steps, 1].join(';')}
                    calcMode="discrete"
                    begin="indefinite"
                    dur={seconds}
                    fill="freeze"
                />
            )}
            <Mouse x={0} y={0} scale={route.start.scale} />
        </g>
    )
}

function routePanel(bounds: Pick<TapPanel, 'x' | 'y' | 'w' | 'h'>, label: TapPanel['label'], route: MouseRoute): TapPanel {
    return {
        kind: 'tap', ...bounds, label,
        Art: ({ open }) => open ? <RunningMouse route={route} /> : <Mouse {...route.start} />,
    }
}

function PaperGrain({ color, opacity = .24 }: { color: string; opacity?: number }) {
    const grain = useId()
    return (
        <>
            <defs>
                <pattern id={grain} width={59} height={47} patternUnits="userSpaceOnUse">
                    <path d="M2 9l6-1m14 6 4 1m16-12 2 2m6 21 4-1m-20 10 6 1m-27 4 3-1m-10-16 5 2" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
                    <circle cx={21} cy={5} r={1.1} fill={color} />
                    <circle cx={31} cy={24} r={1.4} fill={color} />
                    <circle cx={50} cy={41} r={1.1} fill={color} />
                </pattern>
            </defs>
            <rect width={800} height={450} fill={`url(#${grain})`} opacity={opacity} />
        </>
    )
}

function Room({ wall = '#EDC172', floor = indigo, line = 254 }: { wall?: string; floor?: string; line?: number }) {
    return (
        <>
            <rect width={800} height={450} fill={wall} />
            <path d={`M0 ${line}Q201 ${line + 13} 401 ${line + 3}T800 ${line}V450H0Z`} fill={floor} />
            <path d={`M0 ${line + 2}Q201 ${line + 16} 401 ${line + 6}T800 ${line + 3}`} stroke="#423745" strokeWidth={3} opacity=".3" fill="none" />
            <path d="M0 421L295 341m88 109 80-78m234 78-55-72M0 391l113-24m606 13 81 18" fill="none" stroke={ivory} strokeWidth={2} opacity=".13" />
            <PaperGrain color="#4B3B53" />
        </>
    )
}

function Tartan({ shape }: { shape: string }) {
    const weave = useId()
    return (
        <>
            <defs>
                <pattern id={weave} width={110} height={110} patternUnits="userSpaceOnUse" patternTransform="rotate(-19)">
                    <rect width={110} height={110} fill={indigo} />
                    <path d="M0 0H110V35H0ZM0 0H35V110H0Z" fill="#426C93" />
                    <path d="M0 19H110M19 0V110" fill="none" stroke="#EDD3A4" strokeWidth={4} opacity=".85" />
                    <path d="M0 27H110M27 0V110" fill="none" stroke="#EDD3A4" strokeWidth={1.7} opacity=".66" />
                    <path d="M0 82H110M82 0V110" fill="none" stroke="#D87E6D" strokeWidth={3.4} />
                </pattern>
            </defs>
            <path d={shape} fill={`url(#${weave})`} />
        </>
    )
}

function Mug({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <ellipse cx={-3} cy={79} rx={78} ry={12} fill="#21394F" opacity=".25" />
            <path d="M59-43Q93-63 111-39Q137-9 101 19L62 44" fill="none" stroke="#354B66" strokeWidth={21} />
            <path d="M59-43Q93-63 111-39Q137-9 101 19L62 44" fill="none" stroke="#EEE3C8" strokeWidth={15} />
            <path d="M-78-56L-69 60Q-66 77 0 77Q66 77 70 58L78-56Z" fill={ivory} stroke="#405E76" strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M49-38L43 71Q67 65 70 58L76-45Z" fill="#DAD9C9" />
            <ellipse cy={-56} rx={78} ry={27} fill="#F4E9D3" stroke="#405E76" strokeWidth={2.6} />
            <ellipse cy={-54} rx={63} ry={18} fill="#CCA47C" />
            <path d="M-41-60q38-17 81 0M-28-52q23-8 47 0" fill="none" stroke="#E6CDA6" strokeWidth={2.4} strokeLinecap="round" />
            {[[-45, -16, 10], [-7, -20, 12], [40, -15, 10], [-28, 23, 12], [22, 22, 12], [-1, 53, 11]].map(([cx, cy, r]) => (
                <circle key={cx} cx={cx} cy={cy} r={r} fill={coral} />
            ))}
        </g>
    )
}

function Cake({ x, y }: { x: number; y: number }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <ellipse cy={49} rx={84} ry={27} fill="#254358" opacity=".25" />
            <ellipse cy={42} rx={83} ry={27} fill={ivory} />
            <ellipse cy={41} rx={67} ry={20} fill="none" stroke="#6A959B" strokeWidth={3} />
            <path d="M-51-15L-42 36Q0 60 42 36L51-15Z" fill="#AB6748" stroke="#754736" strokeWidth={2.4} />
            <path d="M-28 0l6 40M-7 8v37M18 4l-2 38M37 0l-7 38" stroke="#D58B56" strokeWidth={6} strokeLinecap="round" />
            <path d="M-49-19Q-53-33-26-39Q-17-58 9-47Q37-40 48-25Q60-9 45-1Q34 5 23 0Q1 12-13 4Q-29 12-45 1Z" fill={ivory} />
            <circle cx={13} cy={-48} r={13} fill={coral} />
            <path d="M13-51q5-15 14-12" fill="none" stroke="#7E5342" strokeWidth={3} strokeLinecap="round" />
        </g>
    )
}

function Cover() {
    return (
        <>
            <rect width={800} height={450} fill="#B35271" />
            <path d="M0 0H800V102Q633 46 494 75T0 134Z" fill="#AC4669" />
            <path d="M0 364Q177 269 398 317T800 342V450H0Z" fill="#933862" />
            <path d="M805 252Q629 144 504 267T0 398" fill="none" stroke="#E59094" strokeWidth={2.6} strokeDasharray="5 10" opacity=".6" />
            <PaperGrain color="#512941" opacity={.3} />
            <path d="M16 115L488 107L497 214L21 222Z" fill={plum} />
            <path d="M62 231L305 225L313 269L59 275Z" fill="#E8AD9C" />
            <text x={186} y={256} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={800} fill={plum}>Petr Horáček</text>
            <ellipse cx={651} cy={309} rx={111} ry={17} fill={plum} opacity=".34" />
            <Mouse x={638} y={226} scale={2.35} angle={21} />
            <path d="M572 139l-26-12m48-17-29-16m108 254 28-9m-10 35 35-16" fill="none" stroke={amber} strokeWidth={4.4} strokeLinecap="round" />
        </>
    )
}

function ChairPage() {
    const stripes = useId()
    return (
        <>
            <Room wall="#F2E7D2" floor="#CBC8CA" line={279} />
            <defs>
                <pattern id={stripes} width={50} height={50} patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
                    <rect width={50} height={50} fill={coral} />
                    <rect width={23} height={50} fill={amber} />
                </pattern>
            </defs>
            <ellipse cx={599} cy={406} rx={176} ry={22} fill="#777986" opacity=".26" />
            <path d="M474 298L451 421L474 426L503 316M689 313L718 424L742 420L722 295" fill={teal} stroke="#2D635E" strokeWidth={2.7} />
            <path d="M495 287L486 145Q596 115 704 151L696 284Z" fill={teal} stroke="#2D635E" strokeWidth={3.8} />
            <path d="M515 264L507 157M554 260L551 150M597 260V146M642 264L645 150M679 272L683 156" fill="none" stroke="#70A08B" strokeWidth={4} strokeLinecap="round" />
            <path d="M462 290Q491 249 596 254Q700 254 726 290V319Q599 370 462 320Z" fill="#307064" stroke="#2D635E" strokeWidth={3.4} />
            <path d="M462 291Q491 247 596 253Q700 255 725 290Q697 333 596 333Q498 333 462 291Z" fill={`url(#${stripes})`} stroke="#B96354" strokeWidth={3} />
            <path d="M76 342l28 1m17 19 28 2m43-38 18-2" fill="none" stroke="#8D8090" strokeWidth={3} strokeLinecap="round" opacity=".5" />
            <Gutter />
        </>
    )
}

function TablePage() {
    return (
        <>
            <rect width={800} height={450} fill="#EFDDBA" />
            <Tartan shape="M0 65Q129 51 249 68T541 56Q708 41 800 54V450H0Z" />
            <PaperGrain color="#FFF1D4" />
            <Cake x={315} y={154} />
            <Mug x={591} y={211} scale={.95} />
            <path d="M191 341L613 337L622 405L186 412Z" fill={ivory} />
            <path d="M79 254l22 2m-11 18 12 1m26 23 20-2" fill="none" stroke="#FFF1D4" strokeWidth={3} strokeLinecap="round" opacity=".55" />
            <Gutter />
        </>
    )
}

function CupPage() {
    return (
        <>
            <rect width={800} height={450} fill="#D7DD8A" />
            <path d="M0 0H800V111Q596 55 414 111T0 118Z" fill="#E1E49D" />
            <Tartan shape="M0 450Q281 318 473 240T800 154V450Z" />
            <PaperGrain color="#5D774F" />
            <Mug x={549} y={246} scale={1.69} />
            <path d="M290 327q37-12 58-8m-77 38q39-15 60-12" fill="none" stroke="#F7EDCC" strokeWidth={3.5} strokeLinecap="round" opacity=".65" />
            <Gutter />
        </>
    )
}

function LegPage() {
    return (
        <>
            <Room wall="#E1D99C" floor="#A5B681" line={333} />
            <ellipse cx={179} cy={404} rx={117} ry={18} fill="#6E855D" opacity=".33" />
            <path d="M102 88H209L193 396L127 412Z" fill={teal} stroke="#32635E" strokeWidth={3} />
            <path d="M135 167l13 199m33-200-7 207" fill="none" stroke="#6F9B7F" strokeWidth={3.4} strokeLinecap="round" />
            <Tartan shape="M0 0H800V197Q562 221 402 183Q217 148 0 181Z" />
            <path d="M0 181Q217 148 402 183Q562 221 800 197" fill="none" stroke="#294965" strokeWidth={4.5} />
            <path d="M400 247L775 249L781 377L402 385Z" fill="#F1E4B3" />
            <Gutter />
        </>
    )
}

function Cookie({ x, y, angle }: { x: number; y: number; angle: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle})`}>
            <ellipse cy={9} rx={72} ry={38} fill="#493543" opacity=".35" />
            <path d="M-65 8Q-75-16-44-32Q-12-54 34-38Q74-29 69 9Q63 40 20 46Q-46 52-65 8Z" fill="#BD814E" stroke="#7A503B" strokeWidth={3} />
            <path d="M-51 0Q-49-28-12-35Q32-43 56-15M-56 14q24 27 76 19q28-3 38-17" fill="none" stroke="#E7AF68" strokeWidth={3} strokeLinecap="round" />
            <path d="M-39-9l11-4 6 6-12 5zM-3-22l9-7 9 4-7 7zM24-5l11-4 10 9-13 4zM-24 15l10-5 12 6-7 9zM12 26l9-10 9 4-3 8z" fill="#845239" />
        </g>
    )
}

function BoxPage() {
    return (
        <>
            <Room wall="#E8A055" line={253} />
            <path d="M0 0H800V30Q620 108 391 88T0 182Z" fill="#DC8150" opacity=".51" />
            <Cookie x={135} y={306} angle={-16} />
            <Cookie x={248} y={323} angle={18} />
            <path d="M173 367l10-4 6 7-9 7zM287 387l9-7 7 9-11 2zM345 349l11-4 5 9-13 3z" fill="#C78B54" />
            <ellipse cx={611} cy={329} rx={146} ry={25} fill="#2D4160" opacity=".46" />
            <path d="M483 172L441 136L523 124L554 149L665 139L704 96L755 123L716 169Z" fill="#E0AF80" stroke="#A77762" strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M483 167L515 137L666 128L716 158L639 201Z" fill="#6B453D" stroke="#A77D65" strokeWidth={2.3} />
            <path d="M510 162L539 145L663 138L692 156L626 182Z" fill="#392C36" />
            <path d="M484 165L639 193L715 158L727 305L649 342L471 316Z" fill="#F1D2A3" stroke="#B28267" strokeWidth={3} strokeLinejoin="round" />
            <path d="M639 193L715 158L727 305L649 342Z" fill="#D8A981" />
            <path d="M471 311L648 334L726 299M495 185v118" fill="none" stroke="#AD795E" strokeWidth={2.4} opacity=".52" />
            <path d="M575 248Q582 226 604 231Q622 231 626 247L629 276Q624 296 604 294L583 283Z" fill="#50363A" stroke="#AD795E" strokeWidth={4} strokeLinejoin="round" />
            <path d="M578 256q21 3 47 3" fill="none" stroke="#78524C" strokeWidth={2} opacity=".6" />
            <Gutter />
        </>
    )
}

function Hole({ x, y, w, h, warm = false }: { x: number; y: number; w: number; h: number; warm?: boolean }) {
    const outline = `M${x} ${y + h}v-${h * .42}a${w / 2} ${h * .58} 0 0 1 ${w} 0v${h * .42}Z`
    return (
        <g>
            <path d={outline} fill={warm ? '#AF6F50' : '#303245'} stroke={warm ? '#9F5D49' : '#514550'} strokeWidth={5} />
            <path d={`M${x + 10} ${y + h - 3}v-${h * .37}a${w / 2 - 10} ${h * .5} 0 0 1 ${w - 20} 0v${h * .37}Z`} fill={warm ? '#FFC977' : '#222B3E'} />
        </g>
    )
}

function ShoePage() {
    return (
        <>
            <Room wall="#F4C270" floor="#527D9A" line={288} />
            <path d="M0 0H800V145Q585 78 398 121T0 121Z" fill="#F8CC83" />
            <ellipse cx={309} cy={366} rx={238} ry={42} fill="#314F69" opacity=".3" />
            <path d="M510 314Q607 287 685 287l86 27-3 32q-137-27-253 19Z" fill="#6B98AF" opacity=".7" />
            <Hole x={637} y={188} w={99} h={109} />
            <path d="M92 327Q89 307 126 276L127 207Q130 158 206 141Q260 129 322 153L366 135L392 158L351 219Q371 249 416 267Q491 250 523 270Q552 288 546 321Q540 354 495 360Q275 390 121 373Z" fill="#BA654D" stroke="#773D3B" strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M91 329Q258 356 458 331Q521 326 546 308L546 336Q524 365 476 370Q286 405 121 383Q99 378 91 353Z" fill="#7A5651" stroke="#6C4342" strokeWidth={3} />
            <path d="M100 347Q272 382 471 346Q511 340 539 324" fill="none" stroke="#C49B82" strokeWidth={4} strokeLinecap="round" />
            <path d="M138 207Q157 159 225 154Q280 150 336 174L306 218Q256 187 211 206Q163 227 138 207Z" fill="#663D43" stroke="#DD9671" strokeWidth={4} />
            <path d="M411 276Q471 252 505 266Q538 275 546 310Q516 330 471 334L421 338Q397 318 411 276Z" fill="#D88461" />
            <path d="M296 222l-16 57m51-44-15 57m53-40-16 52m44-37-11 49" stroke="#9F4F48" strokeWidth={3} fill="none" />
            {[[302, 235], [331, 252], [367, 267], [401, 281]].map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r={8.5} fill="#694641" stroke="#E0AB74" strokeWidth={3} />
            ))}
            <path d="M302 235q-13 41 29 17q-13 45 36 15q-11 44 34 14m-99-46q-48 38-38 87q4 29-56 46" fill="none" stroke="#F7D5A5" strokeWidth={4} strokeLinecap="round" />
            <path d="M158 283Q166 259 191 261Q214 258 218 284Q212 306 185 310Q162 308 158 283Z" fill="#844A46" stroke="#D98B6B" strokeWidth={3.5} />
            <Gutter />
        </>
    )
}

function Cat() {
    return (
        <>
            <ellipse cx={599} cy={354} rx={168} ry={26} fill="#203B59" opacity=".43" />
            <path d="M522 218Q542 148 612 140Q725 126 752 221Q786 302 737 337Q695 366 638 353L559 353Q500 354 479 317Z" fill="#333343" stroke="#24364A" strokeWidth={4.6} />
            <path d="M672 173Q726 158 747 219Q767 253 751 285Q727 243 686 245Z" fill="#3C3E50" />
            <path d="M582 284Q573 338 525 349Q503 350 493 338Q490 321 517 308L545 270" fill="#333343" stroke="#24364A" strokeWidth={4.6} />
            <path d="M751 288Q785 366 711 373Q663 379 624 356Q596 345 569 361" fill="none" stroke="#27364B" strokeWidth={23} strokeLinecap="round" />
            <path d="M751 288Q785 366 711 373Q663 379 624 356Q596 345 569 361" fill="none" stroke="#3A3E52" strokeWidth={15} strokeLinecap="round" />
            <path d="M435 227Q422 203 421 151L469 176Q497 163 525 177L560 148Q570 198 555 227Q549 265 503 289Q470 306 440 263Z" fill="#303342" stroke="#24364A" strokeWidth={4} strokeLinejoin="round" />
            <path d="M433 168l28 14-20 11zm116-6 2 26-18-10z" fill="#806477" />
            <path d="M448 234q16 28 43 24q40 4 59-20q-8 36-52 52q-33 12-50-19Z" fill="#46566B" />
            <g fill="#CACD6D">
                <ellipse cx={461} cy={224} rx={15} ry={12} transform="rotate(11 461 224)" />
                <ellipse cx={514} cy={217} rx={16} ry={12} transform="rotate(-11 514 217)" />
                <animate attributeName="opacity" values="1;1;0;1;1" keyTimes="0;.67;.7;.73;1" dur="5.2s" repeatCount="indefinite" />
            </g>
            <g fill="#26334A">
                <ellipse cx={459} cy={223} rx={3.5} ry={10} transform="rotate(-10 459 223)" />
                <ellipse cx={511} cy={217} rx={4} ry={10} transform="rotate(-10 511 217)" />
                <animate attributeName="opacity" values="1;1;0;1;1" keyTimes="0;.67;.7;.73;1" dur="5.2s" repeatCount="indefinite" />
            </g>
            <path d="M474 244q9-7 19 0l-8 10z" fill="#D68879" />
            <path d="M484 252q-6 16-17 10m18-11q6 12 18 8" fill="none" stroke="#26364B" strokeWidth={2.4} strokeLinecap="round" />
            <path d="M469 250q-46-15-86-1m83 6q-48-4-87 13m91-6q-49 5-72 26m101-37q46-28 82-26m-84 30q49-15 90-12m-88 15q40-8 73-5" fill="none" stroke="#C9C5BC" strokeWidth={2.2} strokeLinecap="round" />
        </>
    )
}

function SafePage() {
    return (
        <>
            <Room wall="#F5C86E" floor="#355A7E" line={277} />
            <path d="M0 126Q158 68 330 126T686 129T800 112V0H0Z" fill="#F7D587" />
            <Hole x={203} y={154} w={102} h={126} warm />
            <Cat />
            <Gutter />
        </>
    )
}

function SafeMouse({ open }: { open: boolean }) {
    const opening = useId()
    const peek = useRef<SVGAnimateTransformElement>(null)
    useLayoutEffect(() => {
        if (open) peek.current?.beginElement()
    }, [open])
    return (
        <>
            <defs>
                <clipPath id={opening}>
                    <path d="M212 277v-55a42 53 0 0 1 84 0v55Z" />
                </clipPath>
            </defs>
            <g clipPath={`url(#${opening})`}>
                <g key={open ? 'peek' : 'hide'} transform={open ? 'translate(26 -22)' : undefined}>
                    {open && <animateTransform ref={peek} attributeName="transform" type="translate" from="0 0" to="26 -22" begin="indefinite" dur=".48s" fill="freeze" />}
                    <Mouse x={222} y={258} scale={.98} />
                </g>
            </g>
        </>
    )
}

export const RUN_MOUSE_RUN_ART: BookArt = {
    cover: { Base: Cover, flaps: {} },
    chair: {
        Base: ChairPage,
        flaps: {
            'run-over-chair': [routePanel({ x: 32, y: 108, w: 766, h: 275 }, { en: 'Run over the chair', zh: '翻过椅子' }, {
                start: { x: 155, y: 307, scale: .9 },
                path: 'M155 307C263 330 393 342 485 286C543 252 518 161 572 139C628 114 677 158 696 206C710 237 719 263 746 273',
                duration: 1.68,
            })],
        },
    },
    table: {
        Base: TablePage,
        flaps: {
            'run-across-table': [routePanel({ x: 49, y: 108, w: 652, h: 228 }, { en: 'Run across the table', zh: '跑过桌面' }, {
                start: { x: 137, y: 244, scale: .96 },
                path: 'M137 244C238 258 282 248 368 261S487 302 535 289S586 257 616 267',
                duration: 1.43,
            })],
        },
    },
    cup: {
        Base: CupPage,
        flaps: {
            'climb-up-cup': [routePanel({ x: 289, y: 75, w: 488, h: 323 }, { en: 'Climb up the cup', zh: '爬上杯子' }, {
                start: { x: 399, y: 330, scale: .87, angle: -23 },
                path: 'M399 330C426 303 415 246 415 198C413 153 416 128 445 131Q464 127 481 120',
                duration: 1.4,
            })],
        },
    },
    'table-leg': {
        Base: LegPage,
        flaps: {
            'climb-down-leg': [routePanel({ x: 53, y: 89, w: 321, h: 345 }, { en: 'Climb down the table leg', zh: '顺着桌腿下来' }, {
                start: { x: 166, y: 165, scale: .88, angle: 79 },
                path: 'M166 165C175 205 161 283 161 328Q165 373 202 383T290 388',
                duration: 1.32,
            })],
        },
    },
    box: {
        Base: BoxPage,
        flaps: {
            'through-box': [routePanel({ x: 409, y: 59, w: 366, h: 292 }, { en: 'Go into the box and out again', zh: '钻进盒子再钻出来' }, {
                start: { x: 472, y: 113, scale: .67 },
                path: 'M472 113Q516 104 550 150Q562 176 578 210Q599 257 629 261',
                duration: 1.52,
                hiddenAt: [.44, .8],
            })],
        },
    },
    shoe: {
        Base: ShoePage,
        flaps: {
            'shoe-to-hole': [routePanel({ x: 92, y: 128, w: 677, h: 296 }, { en: 'Run through the shoe and into the hole', zh: '穿过鞋子钻进墙洞' }, {
                start: { x: 241, y: 178, scale: .84 },
                path: 'M241 178Q291 169 316 209Q368 264 416 289Q460 337 509 340Q589 343 692 273',
                duration: 1.76,
                hiddenAt: [.17, .61, .94],
            })],
        },
    },
    safe: {
        Base: SafePage,
        flaps: {
            'peek-from-hole': [{
                kind: 'tap', x: 169, y: 142, w: 155, h: 156,
                label: { en: 'Peek out of the hole', zh: '从洞口探头' },
                Art: SafeMouse,
            }],
        },
    },
}
